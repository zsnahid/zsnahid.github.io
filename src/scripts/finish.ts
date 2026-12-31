// The first time a reader finishes, the bar gathers into a drop that falls to the last line of the
// article and stays there as its end mark, the way magazines close a story. An article that has
// been read keeps its mark.
import { lastPart, readBefore } from './reading';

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
		{ scale: [whole, `${size / line.width} 1`] },
		{ duration: 620, easing: 'cubic-bezier(0.7, 0, 0.3, 1)', fill: 'forwards' },
	);
	await gather.finished;

	const drop = document.createElement('span');
	drop.className = 'drop';
	// Placed on the page rather than the window, so it lands on the mark even while scrolling
	drop.style.left = `${x + scrollX}px`;
	drop.style.top = `${mark.getBoundingClientRect().y + scrollY}px`;
	document.body.append(drop);
	const from = bar.getBoundingClientRect().y - mark.getBoundingClientRect().y;
	bar.style.visibility = 'hidden';
	gather.cancel();
	bar.style.transformOrigin = '';

	// It swells and hangs for a moment, then falls faster and faster
	await drop.animate(
		[
			{ translate: `0 ${from - size / 2}px`, scale: '1 0.25', easing: 'ease-out' },
			{ translate: `0 ${from + 3}px`, scale: '1 1', offset: 0.3, easing: 'cubic-bezier(0.55, 0, 0.9, 0.5)' },
			{ translate: '0 0', scale: '0.8 1.35' },
		],
		{ duration: 850, fill: 'forwards' },
	).finished;
	mark.classList.add('shown');
	drop.remove();
	mark.animate(
		{ scale: ['1.5 0.6', '0.92 1.1', '1 1'], offset: [0, 0.45, 1] },
		{ duration: 360, easing: 'ease-out' },
	);
	// The bar draws itself again from the left
	bar.style.visibility = '';
	bar.animate({ scale: ['0 1', getComputedStyle(bar).scale] }, { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
}
