// Shared behaviour for every <form data-form>: keeps aria-invalid in step with the
// :user-invalid styles, and says so when a form has no service behind it yet.

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function sync(field: Field) {
	const invalid = field.matches(':user-invalid');
	field.setAttribute('aria-invalid', String(invalid));
	// Describe the field by its error only while the error is shown.
	if (invalid && field.dataset.error) field.setAttribute('aria-describedby', field.dataset.error);
	else field.removeAttribute('aria-describedby');
}

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
	const status = form.querySelector('.form-status')!;
	form.querySelectorAll<Field>('.field').forEach((field) => {
		sync(field);
		for (const type of ['blur', 'input', 'change', 'invalid']) {
			field.addEventListener(type, () => sync(field));
		}
	});
	form.addEventListener('submit', (event) => {
		if (form.hasAttribute('action')) return;
		event.preventDefault();
		status.textContent = "This form isn't connected yet, so nothing was sent.";
	});
});
