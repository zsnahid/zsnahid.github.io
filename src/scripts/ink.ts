// The drop of ink that falls from the reading progress bar: it swells on the line, hangs by a neck
// until that snaps, stretches as it falls, and splashes where it lands.

const NS = 'http://www.w3.org/2000/svg';
/** The radius of the end mark, and of the drop while it still hangs, in px */
const [MARK, DROP] = [4.5, 5.5];
const BLUE = 'var(--primary)';

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const out = (t: number) => 1 - (1 - clamp(t)) ** 3;
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));

function run(duration: number, draw: (t: number, ms: number) => void) {
	return new Promise<void>((done) => {
		const start = performance.now();
		const step = (now: number) => {
			const ms = Math.min(duration, Math.max(0, now - start));
			draw(ms / duration, ms);
			if (ms < duration) requestAnimationFrame(step);
			else done();
		};
		requestAnimationFrame(step);
	});
}

function add(svg: SVGSVGElement, tag: string, attributes: Record<string, string | number>) {
	const shape = document.createElementNS(NS, tag);
	for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, String(value));
	return svg.appendChild(shape);
}

/** `x` and `y` are the middle of the end mark on the page, `height` how far above it the line is. */
export async function drip(x: number, y: number, height: number, pool: number, landed: () => void) {
	const svg = document.createElementNS(NS, 'svg');
	svg.classList.add('ink');
	svg.style.left = `${x}px`;
	svg.style.top = `${y}px`;
	document.body.append(svg);
	const ink = add(svg, 'path', { fill: BLUE });
	const rest = add(svg, 'path', { fill: BLUE });

	// Hanging: the pool on the line drains into a drop, and the neck between them thins
	const hang = 26;
	await run(780, (t) => {
		const depth = 2 + (hang - 2) * smooth(t);
		const r = 1 + (DROP - 1) * out(t * 1.2);
		const base = pool / 2 - (pool / 2 - 5) * t;
		const neck = Math.max(0.5, Math.min(r, base * 0.7) * (1 - t ** 2));
		const [top, middle] = [-height, -height + Math.max(1, depth - r)];
		ink.setAttribute(
			'd',
			`M${-base} ${top}C${-base * 0.4} ${top} ${-neck} ${top + 2} ${-neck} ${(top + middle) / 2}` +
				`S${-r} ${middle - r * 0.7} ${-r} ${middle}A${r} ${r} 0 0 0 ${r} ${middle}` +
				`S${neck} ${(top + middle) / 2 + r * 0.2} ${neck} ${(top + middle) / 2}` +
				`C${neck} ${top + 2} ${base * 0.4} ${top} ${base} ${top}Z`,
		);
	});

	// Falling, while the ink left behind springs back into the line
	const from = -height + hang - DROP;
	await run(300 + Math.sqrt(Math.abs(from)) * 11, (t, ms) => {
		const fallen = from * (1 - t * t);
		const tail = DROP + 12 * (1 - clamp(ms / 160)) + 9 * t;
		const r = DROP - 0.8 * t;
		ink.setAttribute(
			'd',
			`M0 ${fallen - tail}C${r * 0.35} ${fallen - tail * 0.6} ${r} ${fallen - r * 0.7} ${r} ${fallen}` +
				`A${r} ${r} 0 0 1 ${-r} ${fallen}C${-r} ${fallen - r * 0.7} ${-r * 0.35} ${fallen - tail * 0.6} 0 ${fallen - tail}Z`,
		);
		const left = 1 - out(ms / 200);
		rest.setAttribute('d', left ? `M-5 ${-height}Q0 ${-height} 0 ${-height + 12 * left}Q0 ${-height} 5 ${-height}Z` : '');
	});
	rest.remove();
	landed();

	// Landing: an uneven splash that draws back into the mark, a few specks, and a stain that dries
	const stain = add(svg, 'circle', { fill: BLUE });
	stain.style.filter = 'blur(2px)';
	svg.prepend(stain);
	const [a, b, c] = [0, 0, 0].map(() => Math.random() * 2 * Math.PI);
	/** How far the splash reaches in a direction, 0 to 1: three slow waves make it round but uneven */
	const lobe = (angle: number) =>
		0.5 + 0.2 * Math.sin(2 * angle + a) + 0.18 * Math.sin(3 * angle + b) + 0.12 * Math.sin(5 * angle + c);
	const specks = Array.from({ length: 8 }, (_, i) => ({
		angle: ((i + Math.random() * 0.8) / 8) * 2 * Math.PI,
		reach: 13 + Math.random() * 15,
		size: 0.7 + Math.random() * 1.1,
		shape: add(svg, 'circle', { fill: BLUE }),
	}));
	await run(1700, (_, ms) => {
		const splash = 9 * out(ms / 90) * (1 - smooth((ms - 90) / 480));
		const points = Array.from({ length: 30 }, (_, i) => {
			const angle = (i / 30) * 2 * Math.PI;
			const radius = MARK + lobe(angle) * splash;
			return [Math.cos(angle) * radius, Math.sin(angle) * radius];
		});
		// A smooth line through the middles of neighbouring points
		const between = (i: number) => {
			const [a, b] = [points[i % points.length], points[(i + 1) % points.length]];
			return `${((a[0] + b[0]) / 2).toFixed(2)} ${((a[1] + b[1]) / 2).toFixed(2)}`;
		};
		ink.setAttribute(
			'd',
			`M${between(0)}${points.map((_, i) => `Q${points[(i + 1) % points.length].map((n) => n.toFixed(2)).join(' ')} ${between(i + 1)}`).join('')}Z`,
		);
		for (const { angle, reach, size, shape } of specks) {
			const flown = MARK + (reach - MARK) * out(ms / 260);
			shape.setAttribute('cx', String(Math.cos(angle) * flown));
			shape.setAttribute('cy', String(Math.sin(angle) * flown));
			shape.setAttribute('r', String(size));
			shape.setAttribute('opacity', String(1 - smooth((ms - 700) / 900)));
		}
		stain.setAttribute('r', String(MARK + 11 * out(ms / 900)));
		stain.setAttribute('opacity', String(0.2 * (1 - smooth((ms - 300) / 1300))));
	});
	svg.remove();
}
