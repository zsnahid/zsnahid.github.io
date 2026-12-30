// Notices when the address in a form is complete, and marks the form with data-complete. Browsers
// accept "ada@e", so this also waits for an ending such as ".com", and for a pause in the typing.
// It only decides when the form shows its small flourish: any address the browser accepts can be sent.

const isComplete = (input: HTMLInputElement) => input.validity.valid && /@.+\.[^.\s]{2,}$/.test(input.value);

export function watchAddress(form: HTMLFormElement, onComplete?: (input: HTMLInputElement) => void) {
	const input = form.querySelector<HTMLInputElement>('input[type=email]')!;
	let pause: ReturnType<typeof setTimeout>;
	function complete() {
		if ('complete' in form.dataset) return;
		form.dataset.complete = '';
		onComplete?.(input);
	}
	function follow() {
		clearTimeout(pause);
		if (isComplete(input)) pause = setTimeout(complete, 300);
		else delete form.dataset.complete;
	}
	input.addEventListener('input', follow);
	// The browser fills the address in again after going back
	addEventListener('pageshow', follow);
}
