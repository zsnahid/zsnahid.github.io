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

// Going back or forward can show the browser's saved copy of a page, whose entry has already
// played. Restart it, so the page comes in the same way as after clicking a link.
addEventListener('pageshow', ({ persisted }) => {
	if (!persisted) return;
	const parts = document.querySelectorAll<HTMLElement>('.enter, .entering .articles > :nth-child(-n + 8)');
	for (const part of parts) part.style.animation = 'none';
	document.body.offsetWidth; // applies the change before it is undone
	for (const part of parts) part.style.animation = '';
});
