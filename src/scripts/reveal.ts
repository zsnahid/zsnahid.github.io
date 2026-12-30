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
