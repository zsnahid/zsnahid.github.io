import { type APIRequestContext, expect, type Locator, type Page, test } from '@playwright/test';
import { NEWSLETTER_FORM_ACTION, SHOW_NEWSLETTER_FORM } from '../src/consts';
import { CATEGORY_SLUGS } from '../src/lib/categories';

// Read real articles from the site so these tests don't depend on particular posts.
async function newestArticle(request: APIRequestContext) {
	const articles: { title: string; url: string }[] = await (await request.get('/search.json')).json();
	expect(articles.length).toBeGreaterThan(0);
	return articles[0];
}

async function pagePaths(request: APIRequestContext) {
	const sitemap = await (await request.get('/sitemap-0.xml')).text();
	return [...sitemap.matchAll(/<loc>([^<]+)/g)].map((match) => new URL(match[1]).pathname);
}

test('internal links and assets all resolve', async ({ request }) => {
	const seen = new Set<string>();
	const broken: string[] = [];
	let queue = ['/', ...(await pagePaths(request))];
	while (queue.length) {
		const batch = [...new Set(queue)].filter((path) => !seen.has(path));
		queue = [];
		for (const path of batch) seen.add(path);
		await Promise.all(
			batch.map(async (path) => {
				const response = await request.get(path);
				if (!response.ok()) broken.push(`${response.status()} ${path}`);
				if (!response.headers()['content-type']?.includes('html')) return;
				const html = await response.text();
				for (const [, link] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#]*)/g)) queue.push(link);
			}),
		);
	}
	expect(broken).toEqual([]);
});

for (const width of [320, 1024, 1440]) {
	test(`no page errors or sideways scrolling at ${width}px`, async ({ page, request }) => {
		const problems: string[] = [];
		page.on('pageerror', (error) => problems.push(`${page.url()}: ${error.message}`));
		await page.setViewportSize({ width, height: 800 });
		for (const path of await pagePaths(request)) {
			await page.goto(path);
			const extra = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
			);
			if (extra > 0) problems.push(`${path}: ${extra}px too wide`);
		}
		expect(problems).toEqual([]);
	});
}

test.describe('search', () => {
	const parts = (page: Page) => {
		const search = page.getByRole('search');
		return { search, input: search.getByRole('searchbox'), results: search.getByRole('link') };
	};
	const width = (part: Locator) => part.evaluate((el) => el.getBoundingClientRect().width);

	for (const size of [320, 1024, 1440]) {
		test(`field expands on click and stays on screen at ${size}px`, async ({ page }) => {
			await page.setViewportSize({ width: size, height: 800 });
			await page.goto('/');
			const { search, input } = parts(page);
			const closed = await width(input);
			await input.click();
			await expect.poll(() => width(input)).toBeGreaterThan(closed + 80);
			await input.fill('zzqxzzqx');
			await expect(search.getByRole('status')).toContainText('No articles match');
			expect((await search.locator('.panel').boundingBox())!.x).toBeGreaterThanOrEqual(0);
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
			).toBeLessThanOrEqual(0);
			await search.getByRole('button', { name: 'Close search' }).click();
			await expect.poll(() => width(input)).toBeCloseTo(closed, 0);
			await expect(input).toHaveValue('');
		});
	}

	test('finds an article and opens it with Enter', async ({ page, request }) => {
		const article = await newestArticle(request);
		await page.goto('/');
		const { input, results } = parts(page);
		await input.click();
		await input.fill(article.title);
		await expect(results.first()).toContainText(article.title);
		await page.keyboard.press('Enter');
		await expect(page).toHaveURL(article.url);
	});

	test('Esc closes it from a result and keeps focus in the field', async ({ page, request }) => {
		const article = await newestArticle(request);
		await page.goto('/');
		const { search, input, results } = parts(page);
		await input.click();
		await input.fill(article.title);
		await expect(results.first()).toBeVisible();
		await page.keyboard.press('ArrowDown');
		await expect(results.first()).toBeFocused();
		await page.keyboard.press('Escape');
		await expect(results).toHaveCount(0);
		await expect(search).not.toHaveClass(/open/);
		await expect(input).toBeFocused();
		await page.keyboard.type('a');
		await expect(search).toHaveClass(/open/);
	});

	test('closes on a click outside or when tabbing away', async ({ page }) => {
		await page.goto('/');
		const { search, input } = parts(page);
		await input.click();
		await expect(search).toHaveClass(/open/);
		await page.mouse.click(10, 890);
		await expect(search).not.toHaveClass(/open/);
		await input.focus();
		await expect(search).toHaveClass(/open/);
		await page.keyboard.press('Shift+Tab');
		await expect(search).not.toHaveClass(/open/);
	});

	test('the wordmark still works while it is open', async ({ page }) => {
		await page.goto('/blog/');
		const { input } = parts(page);
		await input.click();
		await expect.poll(() => width(input)).toBeGreaterThan(200);
		const link = page.locator('header .home');
		await link.hover();
		await page.mouse.down();
		await page.waitForTimeout(500); // a slow press: the link must not move away
		await page.mouse.up();
		await expect(page).toHaveURL('/');
	});
});

test('newsletter form explains a missing email, then clears the error', async ({ page }) => {
	test.skip(!SHOW_NEWSLETTER_FORM, 'The form is hidden');
	await page.goto('/blog/');
	const form = page.locator('.newsletter form');
	const errors = form.locator('.field-error:visible');
	await expect(errors).toHaveCount(0);
	await form.getByRole('button').click();
	await expect(errors).toHaveCount(1);
	await expect(form.getByLabel('Email address')).toHaveAttribute('aria-invalid', 'true');

	await form.getByLabel('Email address').fill('test@example.com');
	await expect(errors).toHaveCount(0);
});

test('unconnected newsletter form says nothing was sent', async ({ page }) => {
	test.skip(!SHOW_NEWSLETTER_FORM, 'The form is hidden');
	test.skip(NEWSLETTER_FORM_ACTION !== '', 'The form is connected to a service');
	await page.goto('/blog/');
	const form = page.locator('.newsletter form');
	await form.getByLabel('Email address').fill('test@example.com');
	await form.getByRole('button').click();
	await expect(form.getByRole('status')).toContainText('nothing was sent');
});

test('the writing line is signed only after subscribing', async ({ page }) => {
	test.skip(!SHOW_NEWSLETTER_FORM, 'The form is hidden');
	// Keeps the page open if the form is connected to a service
	await page.route('**/*', (route) => (route.request().method() === 'POST' ? route.abort() : route.continue()));
	await page.goto('/blog/');
	const form = page.locator('.newsletter form');
	const field = form.getByLabel('Email address');
	const flourish = form.locator('.flourish path');
	await form.getByRole('button').click();
	await expect(form).not.toHaveAttribute('data-submitted');
	await field.fill('test@example.com');
	await page.waitForTimeout(500);
	await expect(flourish).toHaveCSS('opacity', '0');
	await form.getByRole('button').click();
	await expect(flourish).toHaveCSS('opacity', '1');
	await expect(flourish).toHaveCSS('stroke-dashoffset', '0px');
	await field.fill('test@example.org');
	await expect(flourish).toHaveCSS('opacity', '0');
	await expect(form.getByRole('status')).toBeEmpty();
});

test('category links filter the articles and feature the newest one', async ({ page, request }) => {
	const articles: { title: string; category: string }[] = await (await request.get('/search.json')).json();
	const categories = page.getByRole('navigation', { name: 'Categories' }).getByRole('link');
	const titles = page.locator('.articles h3');
	await page.goto('/');
	await expect(titles).toHaveText(articles.slice(0, 10).map(({ title }) => title));
	for (const name of await categories.allInnerTexts()) {
		await categories.getByText(name, { exact: true }).click();
		await expect(categories.and(page.locator('[aria-current=page]'))).toHaveText(name);
		const expected = articles.filter(({ category }) => name === 'All' || category === name);
		// An empty category says so, and suggests the newest articles from the others
		const shown = expected.length ? expected.slice(0, name === 'All' ? 10 : undefined) : articles.slice(0, 3);
		await expect(titles).toHaveText(shown.map(({ title }) => title));
		await expect(page.getByRole('heading', { name: `Nothing in ${name} yet` })).toHaveCount(
			expected.length ? 0 : 1,
		);
		await expect(page.locator('.articles > .featured')).toHaveCount(
			expected.length ? 1 : 0,
		);
	}
});

test('pointing at an article row shows its excerpt, and the featured article stays as it is', async ({ page }) => {
	await page.goto('/');
	const height = (part: Locator) => part.evaluate((el) => el.getBoundingClientRect().height);
	const [featured, row] = [page.locator('.articles > .featured'), page.locator('.articles > .row').first()];
	const closed = await height(row);
	const before = await height(featured);
	await row.hover();
	await expect.poll(() => height(row)).toBeGreaterThan(closed + 20);
	await expect(row.locator('.more')).toHaveCSS('opacity', '1');
	await featured.hover();
	await expect.poll(() => height(row)).toBeCloseTo(closed, 0);
	expect(await height(featured)).toBeCloseTo(before, 1);
	await row.getByRole('link').focus();
	await page.keyboard.press('Shift+Tab');
	await page.keyboard.press('Tab');
	await expect.poll(() => height(row)).toBeGreaterThan(closed + 20);
});

test.describe('category figures', () => {
	const paths = CATEGORY_SLUGS.map((slug) => `/categories/${slug}/`);

	for (const path of paths) {
		test(`${path} draws a figure that answers the pointer`, async ({ page }) => {
			const errors: string[] = [];
			page.on('pageerror', (error) => errors.push(error.message));
			await page.emulateMedia({ reducedMotion: 'reduce' }); // no tour, so only the pointer moves it
			await page.goto(path);
			const stage = page.locator('[data-figure]');
			const read = page.locator('[data-read]');
			await expect(stage.locator('svg .hi')).toHaveCount(1);
			await expect(read).toHaveText('');
			const rest = await stage.innerHTML();
			await stage.hover();
			await expect(read).not.toHaveText('');
			await expect(stage.locator('svg .hi')).toHaveCount(1);
			await expect.poll(() => stage.innerHTML()).not.toBe(rest);
			await page.locator('.headline').hover();
			await expect(read).toHaveText('');
			await expect.poll(() => stage.innerHTML()).toBe(rest);
			expect(errors).toEqual([]);
		});
	}

	test('the tour plays once, then stops', async ({ page }) => {
		await page.clock.install();
		await page.goto(paths[0]);
		const read = page.locator('[data-read]');
		await expect(page.locator('[data-figure] svg .hi')).toHaveCount(1);
		await page.clock.runFor(3000);
		await expect(read).not.toHaveText('');
		await page.clock.runFor(12_000);
		await expect(read).toHaveText('');
		for (let i = 0; i < 10; i++) {
			await page.clock.runFor(1000);
			expect(await read.textContent()).toBe('');
		}
	});
});

test('reading progress bar follows the scroll', async ({ page, request }) => {
	await page.setViewportSize({ width: 1440, height: 500 });
	await page.goto((await newestArticle(request)).url);
	const width = () =>
		page.locator('[data-progress]').evaluate((bar) => bar.getBoundingClientRect().width);
	expect(await width()).toBeLessThan(1);
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await expect.poll(width).toBeGreaterThan(1400);
});

test('the first time an article is finished, the bar leaves an end mark, and only then', async ({ page, request }) => {
	await page.goto((await newestArticle(request)).url);
	const mark = page.locator('.prose .end-mark');
	const toEnd = () => page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	// Counts the falling drops, which are gone again within a second
	const countDrops = () =>
		page.evaluate(() => {
			(window as any).drops = 0;
			new MutationObserver((changes) => {
				for (const { addedNodes } of changes)
					for (const node of addedNodes) if ((node as Element).matches?.('.ink')) (window as any).drops++;
			}).observe(document.body, { childList: true });
		});
	const drops = () => page.evaluate(() => (window as any).drops);

	// Stop where the text ends, so that the last line is in the window
	await countDrops();
	await expect(mark).toHaveCSS('opacity', '0');
	await page.evaluate(() => {
		const track = document.querySelector<HTMLElement>('.track')!;
		scrollTo(0, Math.ceil(parseFloat(track.style.getPropertyValue('--read-end'))));
	});
	await expect(mark).toHaveCSS('opacity', '1');
	expect(await drops()).toBe(1);

	await page.evaluate(() => scrollTo(0, 0));
	await toEnd();
	await page.waitForTimeout(1500);
	expect(await drops()).toBe(1);

	await page.reload();
	await countDrops();
	await expect(mark).toHaveCSS('opacity', '1');
	await page.evaluate(() => scrollTo(0, 0));
	await toEnd();
	await page.waitForTimeout(1500);
	expect(await drops()).toBe(0);
});

test('article outline links to each main heading and marks the current one', async ({ page, request }) => {
	const articles: { url: string }[] = await (await request.get('/search.json')).json();
	for (const { url } of articles) {
		await page.goto(url);
		const headings = page.locator('.prose h2[id]:not(#footnote-label)');
		const links = page.getByRole('navigation', { name: 'In this article' }).getByRole('link');
		await expect(links).toHaveText(await headings.allTextContents());
		if (!(await links.count())) continue;
		await links.last().click();
		await expect(headings.last()).toBeInViewport();
		await expect(links.last()).toHaveAttribute('aria-current', 'location');
		await page.evaluate(() => scrollTo(0, 0));
		await expect(links.last()).not.toHaveAttribute('aria-current');
	}
});

test('article outline lights up every section on the way to a far one', async ({ page, request }) => {
	const articles: { url: string }[] = await (await request.get('/search.json')).json();
	for (const { url } of articles) {
		await page.goto(url);
		if ((await page.locator('.outline a').count()) < 3) continue;
		const brightest = await page.evaluate(async () => {
			const links = [...document.querySelectorAll<HTMLElement>('.outline a')];
			const most = links.map(() => 0);
			scrollTo(0, document.documentElement.scrollHeight);
			const lit = (link: HTMLElement) => Number(link.style.getPropertyValue('--lit'));
			for (const start = performance.now(); performance.now() - start < 5000; ) {
				await new Promise(requestAnimationFrame);
				links.forEach((link, i) => (most[i] = Math.max(most[i], lit(link))));
				if (lit(links.at(-1)!) === 1 && most.every((value) => value > 0.5)) break;
			}
			return most;
		});
		expect(Math.min(...brightest), url).toBeGreaterThan(0.5);
		return;
	}
});

test('column divider is in the same place on every page', async ({ page, request }) => {
	for (const width of [1200, 1440, 1920]) {
		await page.setViewportSize({ width, height: 900 });
		const places: Record<string, number> = {};
		for (const path of ['/', '/blog/', (await newestArticle(request)).url]) {
			await page.goto(path);
			places[path] = (await page.locator('main > .divider').boundingBox())!.x;
		}
		expect(new Set(Object.values(places)).size, `${width}px: ${JSON.stringify(places)}`).toBe(1);
	}
});

test('footer reaches the bottom of the window on short pages', async ({ page }) => {
	for (const [width, height] of [
		[1440, 1400],
		[1024, 1800],
		[390, 2000],
	]) {
		await page.setViewportSize({ width, height });
		for (const slug of CATEGORY_SLUGS) {
			await page.goto(`/categories/${slug}/`);
			// Empty the list, so the page is short however many articles the category has
			await page.locator('.articles').evaluate((list) => list.replaceChildren());
			const { bottom, scroll } = await page.evaluate(() => ({
				bottom: document.querySelector('footer')!.getBoundingClientRect().bottom,
				scroll: document.documentElement.scrollHeight,
			}));
			expect(Math.abs(bottom - height), `${slug} at ${width}px`).toBeLessThanOrEqual(1);
			expect(scroll, `${slug} at ${width}px`).toBe(height);
		}
	}
});

test('left column stays in place down to the footer', async ({ page }) => {
	await page.goto('/blog/');
	const top = () =>
		page.locator('main > .rail').evaluate((rail) => Math.round(rail.getBoundingClientRect().top));
	const start = await top();
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
	expect(await top()).toBe(start);
});

test.describe('motion', () => {
	// The first eight articles enter on load and only later ones fade in on scroll, so repeat the
	// last article to get a long enough list however few the blog has.
	async function openLongList(page: Page) {
		await page.route('/blog/', async (route) => {
			const response = await route.fetch();
			const html = await response.text();
			const end = html.lastIndexOf('</article>') + '</article>'.length;
			const card = html.slice(html.lastIndexOf('<article', end), end);
			await route.fulfill({ response, body: html.slice(0, end) + card.repeat(10) + html.slice(end) });
		});
		await page.goto('/blog/');
		await expect.poll(() => page.locator('.articles > .reveal').count()).toBeGreaterThan(10);
	}

	const style = (element: Locator, property: string) =>
		element.evaluate((node, name) => getComputedStyle(node).getPropertyValue(name), property);

	test('parts further down fade in once they enter the window', async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 500 });
		await openLongList(page);
		const card = page.locator('.reveal:visible').last();
		expect(await style(card, 'opacity')).toBe('0');
		await card.scrollIntoViewIfNeeded();
		await expect.poll(() => style(card, 'opacity')).toBe('1');
		await page.evaluate(() => scrollTo(0, 0));
		expect(await style(card, 'opacity')).toBe('1');
	});

	test('everything is visible from the start with reduced motion', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.setViewportSize({ width: 1440, height: 500 });
		await openLongList(page);
		expect(await style(page.locator('.reveal:visible').last(), 'opacity')).toBe('1');
		const animations = await page.evaluate(() => document.getAnimations().length);
		expect(animations).toBe(0);
	});

	test('everything is visible without JavaScript', async ({ browser, baseURL }) => {
		const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
		await openLongList(page);
		await expect(page.locator('.reveal:visible').last()).toHaveCSS('opacity', '1');
		await page.close();
	});

	test('every part of every page ends up visible', async ({ page, request }) => {
		for (const path of await pagePaths(request)) {
			await page.goto(path);
			await page.evaluate(() => {
				for (const animation of document.getAnimations())
					if (animation.timeline === document.timeline) animation.finish();
			});
			const hidden = await page
				.locator(':is(.enter, .divider, .entering .articles > *):visible')
				.evaluateAll((parts) =>
					parts.filter((part) => {
						const { opacity, translate, scale } = getComputedStyle(part);
						return Number(opacity) < 0.2 || translate !== 'none' || scale !== 'none';
					}).length,
				);
			expect(hidden, path).toBe(0);
		}
	});

	test('changing page runs the page transition and keeps the header still', async ({ page }) => {
		await page.goto('/');
		await page.addInitScript(() => {
			addEventListener('pagereveal', async (event) => {
				const { viewTransition } = event as Event & { viewTransition: ViewTransition | null };
				if (!viewTransition) return void ((window as any).moving = ['no transition']);
				await viewTransition.ready;
				(window as any).moving = document
					.getAnimations()
					.map((animation) => {
						const { pseudoElement } = animation.effect as KeyframeEffect;
						return `${pseudoElement} ${(animation as CSSAnimation).animationName}`;
					})
					.filter((name) => name.startsWith('::view-transition'));
			});
		});
		// On a busy machine Chrome sometimes drops the transition and just opens the page, so try again.
		await expect(async () => {
			await page.goto('/blog/');
			await page.locator('header .home').click();
			await expect(page).toHaveURL('/');
			await expect
				.poll(() => page.evaluate(() => (window as any).moving), { timeout: 1500 })
				.toEqual(
					expect.arrayContaining([
						'::view-transition-old(root) page-out',
						'::view-transition-new(root) page-in',
					]),
				);
		}).toPass();
		const moving: string[] = await page.evaluate(() => (window as any).moving);
		expect(moving.filter((name) => name.includes('site-header'))).toEqual([]);
	});

	test('going back plays the entry again', async ({ playwright, baseURL }) => {
		// Playwright turns off the browser's saved copies of pages, which are what this is about
		const browser = await playwright.chromium.launch({
			channel: 'chrome',
			ignoreDefaultArgs: ['--disable-back-forward-cache'],
		});
		const page = await browser.newPage({ baseURL });
		await page.goto('/');
		await page.evaluate(() => {
			addEventListener('pageshow', ({ persisted }) => {
				requestAnimationFrame(() => {
					const parts = [...document.querySelectorAll('.enter, .entering .articles > *')];
					const hidden = parts.filter((part) => Number(getComputedStyle(part).opacity) < 0.2);
					(window as any).back = { persisted, replayed: hidden.length === parts.length };
				});
			});
		});
		await page.locator('.articles h3 a').first().click();
		await expect(page).toHaveURL(/blog/);
		await page.waitForTimeout(1000); // let the page transition finish
		await page.evaluate(() => history.back()).catch(() => {});
		await expect
			.poll(() => page.evaluate(() => (window as any).back).catch(() => undefined))
			.toEqual({ persisted: true, replayed: true });
		await expect(page.locator('.headline')).toHaveCSS('opacity', '1');
		await browser.close();
	});

	test('pointing at a date badge shows the year, and it still opens the article', async ({ page }) => {
		await page.goto('/blog/');
		const card = page.locator('.card').first();
		const url = await card.locator('h3 a').getAttribute('href');
		await card.locator('time').hover();
		await expect(card.locator('.year')).toHaveCSS('opacity', '1');
		await expect(card.locator('.day')).toHaveCSS('opacity', '0');
		await card.locator('time').click();
		await expect(page).toHaveURL(url!);
	});
});

test('long-form text keeps to its maximum width', async ({ page, request }) => {
	const article = (await newestArticle(request)).url;
	for (const path of [article, '/legal/privacy-policy/']) {
		for (const width of [700, 1199, 1440]) {
			await page.setViewportSize({ width, height: 800 });
			await page.goto(path);
			const text = await page.locator('.prose').boundingBox();
			// In one column, an article fills the page between its margins
			const max = path !== article ? 575 : width >= 1200 ? 650 : width - (width < 810 ? 32 : 96);
			expect(text?.width, `${path} at ${width}px`).toBeLessThanOrEqual(max);
		}
	}
});

test('long card titles are cut off after two lines', async ({ page }) => {
	await page.goto('/blog/');
	const title = page.locator('.card h3').first();
	await title.getByRole('link').evaluate((link) => {
		link.textContent = 'A very long article title '.repeat(12);
	});
	const lines = await title.evaluate(
		(heading) => heading.clientHeight / Number.parseFloat(getComputedStyle(heading).lineHeight),
	);
	expect(Math.round(lines)).toBe(2);
});
