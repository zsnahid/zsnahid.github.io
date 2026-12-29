// Marks each .reveal part the first time it enters the window; motion.css fades it in.
// Parts already in the window when the page opens wait for the ones above them to enter.
let opening = scrollY === 0;
const observer = new IntersectionObserver((entries) => {
	for (const { isIntersecting, target } of entries) {
		if (!isIntersecting) continue;
		if (opening) (target as HTMLElement).style.setProperty('--reveal-delay', '0.75s');
		target.classList.add('seen');
		observer.unobserve(target);
	}
	opening = false;
});
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

// Splits [data-lines] text into its rendered lines, so they can enter one after another.
document.querySelectorAll<HTMLElement>('[data-lines]').forEach((element) => {
	const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
	const texts: Text[] = [];
	while (walker.nextNode()) texts.push(walker.currentNode as Text);
	const words: HTMLElement[] = [];
	for (const text of texts) {
		text.replaceWith(
			...text.data.split(/(\s+)/).map((part) => {
				if (!part.trim()) return part;
				const word = document.createElement('span');
				word.className = 'word';
				word.textContent = part;
				words.push(word);
				return word;
			}),
		);
	}
	const tops = words.map((word) => word.offsetTop);
	const lines = [...new Set(tops)];
	words.forEach((word, i) => word.style.setProperty('--line', String(lines.indexOf(tops[i]))));
});
