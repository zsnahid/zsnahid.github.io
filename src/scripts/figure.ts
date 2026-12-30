import { HL } from './hairline-engine.js';

/** What a file in src/figures/ passes to hairline(). */
interface Figure {
	name: string;
	range: [low: number, middle: number, high: number];
	tour: ([x: number, y: number] | null)[];
	mount(
		parts: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string | null } },
		value: number,
	): unknown;
}

// Figures keep the format of the /hairline-create skill, whose tools check them. They expect two
// globals: the engine, and a function that receives the finished figure.
const files = import.meta.glob('../figures/*.js');

async function draw(stage: HTMLElement) {
	const load = files[`../figures/${stage.dataset.figure}.js`];
	const read = stage.parentElement!.querySelector('[data-read]')!;
	const figure = await new Promise<Figure>((resolve, reject) => {
		Object.assign(globalThis, { HL, hairline: resolve });
		load().catch(reject);
	});
	HL.inject(document);
	stage.dataset.hairline = figure.name;
	const svg = HL.mk('svg', { viewBox: '0 0 400 320' }, stage) as SVGSVGElement;
	// "rest" is the figure's own word for being left alone; readers don't need it.
	const label = {
		get textContent() {
			return read.textContent;
		},
		set textContent(text) {
			read.textContent = text === 'rest' ? '' : text;
		},
	};
	figure.mount({ stage, svg, read: label }, figure.range[1]);

	// Play the tour once after the page's entry. A real pointer ends it for good.
	const tour = HL.tour(stage, figure.tour, (stop: number) => {
		if (stop === figure.tour.length - 1) tour.stop();
	});
	stage.addEventListener('pointermove', tour.stop, { once: true });
	stage.addEventListener('pointerdown', tour.stop, { once: true });
}

const stage = document.querySelector<HTMLElement>('[data-figure]');
if (stage) draw(stage);
