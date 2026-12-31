// The first time a reader finishes, the bar gathers into a drop that falls to the last line of the
// article and stays there as its end mark, the way magazines close a story. An article that has
// been read keeps its mark.
import { drip } from './ink';
import { lastPart, readBefore } from './reading';

/** How wide the ink pools on the line before it drips, in px */
const POOL = 30;

const mark = document.createElement('span');
mark.className = 'end-mark';
const last = lastPart();
// After a list, table or code block the mark gets a line of its own
if (last?.matches('p')) last.append('\u2060', mark);
else {
	const line = document.createElement('p');
	line.className = 'end-line';
	line.append(mark);
	last?.after(line);
}
mark.classList.toggle('shown', readBefore);

export async function finish(bar: HTMLElement) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return mark.classList.add('shown');
	const { width: size, x, y } = mark.getBoundingClientRect();
	const line = bar.getBoundingClientRect();
	const height = y - line.y;
	// Someone who has jumped far down the page can't see the last line, so there is nothing to aim at
	if (height < 0 || y > innerHeight) return mark.classList.add('shown');

	// The line runs together above the end of the text
	const middle = x + size / 2;
	bar.style.transformOrigin = `${middle}px 50%`;
	const whole = getComputedStyle(bar).scale;
	const gather = bar.animate(
		{ scale: [whole, `${POOL / line.width} 1`] },
		{ duration: 620, easing: 'cubic-bezier(0.7, 0, 0.3, 1)', fill: 'forwards' },
	);
	await gather.finished;

	// Placed on the page rather than the window, so it lands on the mark even while scrolling
	const target = mark.getBoundingClientRect();
	const center = target.y + size / 2;
	bar.style.visibility = 'hidden';
	const top = bar.getBoundingClientRect().y;
	gather.cancel();
	bar.style.transformOrigin = '';
	await new Promise<void>((landed) =>
		drip(middle + scrollX, center + scrollY, center - top, POOL, landed),
	);
	mark.classList.add('shown');
	// The bar draws itself again from the left
	bar.style.visibility = '';
	bar.animate({ scale: ['0 1', getComputedStyle(bar).scale] }, { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
}
