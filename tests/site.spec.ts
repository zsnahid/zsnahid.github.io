import { type APIRequestContext, expect, type Locator, test } from '@playwright/test';
import { CONTACT_FORM_ACTION } from '../src/consts';

// Read real stories from the site so these tests don't depend on particular posts.
async function newestStory(request: APIRequestContext) {
	const stories: { title: string; url: string }[] = await (await request.get('/search.json')).json();
	expect(stories.length).toBeGreaterThan(0);
	return stories[0];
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
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
		await page.getByRole('button', { name: 'Search', exact: true }).click();
	});

	test('finds a story and opens it with Enter', async ({ page, request }) => {
		const story = await newestStory(request);
		const dialog = page.getByRole('dialog');
		await dialog.getByRole('textbox').fill(story.title);
		await expect(dialog.getByRole('link').first()).toContainText(story.title);
		await page.keyboard.press('Enter');
		await expect(page).toHaveURL(story.url);
	});

	test('says when nothing matches', async ({ page }) => {
		await page.getByRole('dialog').getByRole('textbox').fill('zzqxzzqx');
		await expect(page.getByRole('dialog').getByRole('status')).toContainText('No stories match');
	});

	test('closes with one Esc and returns focus', async ({ page }) => {
		await page.getByRole('dialog').getByRole('textbox').fill('anything');
		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toBeHidden();
		await expect(page.getByRole('button', { name: 'Search', exact: true })).toBeFocused();
	});

	test('closes on a click outside', async ({ page }) => {
		await page.mouse.click(10, 890);
		await expect(page.getByRole('dialog')).toBeHidden();
	});
});

test('mobile menu opens, closes and navigates', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');
	const button = page.getByRole('button', { name: 'Menu' });
	const link = page.getByRole('navigation').getByRole('link', { name: 'About' });
	await expect(link).toBeHidden();
	await button.click();
	await expect(link).toBeVisible();
	await button.click();
	await expect(link).toBeHidden();
	await button.click();
	await link.click();
	await expect(page).toHaveURL('/about/');
});

test('contact form explains missing fields, then clears the errors', async ({ page }) => {
	await page.goto('/contact/');
	const form = page.locator('form', { has: page.getByLabel('Message') });
	const errors = form.locator('.field-error:visible');
	await expect(errors).toHaveCount(0);
	await form.getByRole('button').click();
	await expect(errors).toHaveCount(3);
	await expect(form.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');

	await form.getByLabel('Full name').fill('Test');
	await form.getByLabel('Email').fill('test@example.com');
	await form.getByLabel('Message').fill('Hello');
	await expect(errors).toHaveCount(0);
});

test('unconnected contact form says nothing was sent', async ({ page }) => {
	test.skip(CONTACT_FORM_ACTION !== '', 'The form is connected to a service');
	await page.goto('/contact/');
	const form = page.locator('form', { has: page.getByLabel('Message') });
	await form.getByLabel('Full name').fill('Test');
	await form.getByLabel('Email').fill('test@example.com');
	await form.getByLabel('Message').fill('Hello');
	await form.getByRole('button').click();
	await expect(form.getByRole('status')).toContainText('nothing was sent');
});

test('reading progress bar follows the scroll', async ({ page, request }) => {
	await page.setViewportSize({ width: 1440, height: 500 });
	await page.goto((await newestStory(request)).url);
	const width = () =>
		page.locator('[data-progress]').evaluate((bar) => bar.getBoundingClientRect().width);
	expect(await width()).toBeLessThan(1);
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await expect.poll(width).toBeGreaterThan(1400);
});

test('left column stays in place down to the footer', async ({ page }) => {
	await page.goto('/');
	const top = () =>
		page.locator('main > .rail').evaluate((rail) => Math.round(rail.getBoundingClientRect().top));
	const start = await top();
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
	expect(await top()).toBe(start);
});

test.describe('scroll fade-in', () => {
	const opacity = (card: Locator) => card.evaluate((element) => Number(getComputedStyle(element).opacity));

	test('cards fade in as they enter the window', async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 500 });
		await page.goto('/');
		const card = page.locator('.reveal:visible').last();
		expect(await opacity(card)).toBe(0);
		await card.scrollIntoViewIfNeeded();
		await expect.poll(() => opacity(card)).toBe(1);
	});

	test('cards are visible from the start with reduced motion', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.setViewportSize({ width: 1440, height: 500 });
		await page.goto('/');
		expect(await opacity(page.locator('.reveal:visible').last())).toBe(1);
	});
});

test('long-form text is never wider than 575px', async ({ page, request }) => {
	for (const path of [(await newestStory(request)).url, '/legal/privacy-policy/']) {
		for (const width of [700, 1199, 1440]) {
			await page.setViewportSize({ width, height: 800 });
			await page.goto(path);
			const text = await page.locator('.prose').boundingBox();
			expect(text?.width, `${path} at ${width}px`).toBeLessThanOrEqual(575);
		}
	}
});

test('long card titles are cut off after two lines', async ({ page }) => {
	await page.goto('/blog/');
	const title = page.locator('.card h3').first();
	await title.getByRole('link').evaluate((link) => {
		link.textContent = 'A very long story title '.repeat(12);
	});
	const lines = await title.evaluate(
		(heading) => heading.clientHeight / Number.parseFloat(getComputedStyle(heading).lineHeight),
	);
	expect(Math.round(lines)).toBe(2);
});
