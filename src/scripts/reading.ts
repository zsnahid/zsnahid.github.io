// Fills the reading progress bar by the end of the article's text, not of the page, and tells
// the page the first time a reader gets there. Later visits to the same article don't count.

/** How far past the bottom of the text the window has to scroll, so the last line is well in view. */
const MARGIN = 96;
/** The bar trails the scroll by this long, in ms. */
const TRAIL = 350;

const key = `read:${location.pathname}`;
// Without storage, the page itself still remembers.
let read = false;
try {
	read = localStorage.getItem(key) !== null;
} catch {}

/** The last part of the article's text. Footnotes come after the end. */
export const lastPart = () =>
	[...document.querySelectorAll('main .prose > :not(.footnotes)')].at(-1);

/** Whether this reader had finished the article before opening the page. */
export const readBefore = read;

export function watchReading(bar: HTMLElement, finish: () => void) {
	const track = bar.parentElement!;
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const scripted = !CSS.supports('animation-timeline', 'scroll()');
	let end = Infinity;

	const update = () => {
		if (scripted && !calm.matches) bar.style.setProperty('--progress', String(Math.min(1, scrollY / end)));
		if (read || scrollY < end - 1) return;
		read = true;
		try {
			localStorage.setItem(key, '');
		} catch {}
		setTimeout(finish, TRAIL);
	};
	const measure = () => {
		const max = document.documentElement.scrollHeight - innerHeight;
		if (max <= 0) return;
		const text = (lastPart()?.getBoundingClientRect().bottom ?? 0) + scrollY + MARGIN - innerHeight;
		// An article that fits in the window ends with the page instead
		end = text > 0 ? Math.min(max, text) : max;
		track.style.setProperty('--read-end', `${end}px`);
		update();
	};
	addEventListener('scroll', update, { passive: true });
	addEventListener('resize', measure);
	new ResizeObserver(measure).observe(document.body);
}
