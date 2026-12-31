// Shared behaviour for every <form data-form>: keeps aria-invalid in step with the
// :user-invalid styles, marks the form with data-submitted until it is edited again, and says so
// when a form has no service behind it yet.

function sync(field: HTMLInputElement) {
	const invalid = field.matches(':user-invalid');
	field.setAttribute('aria-invalid', String(invalid));
	// Describe the field by its error only while the error is shown.
	if (invalid && field.dataset.error) field.setAttribute('aria-describedby', field.dataset.error);
	else field.removeAttribute('aria-describedby');
}

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
	const status = form.querySelector('.form-status')!;
	form.querySelectorAll<HTMLInputElement>('.field').forEach((field) => {
		sync(field);
		for (const type of ['blur', 'input', 'change', 'invalid']) {
			field.addEventListener(type, () => sync(field));
		}
	});
	form.addEventListener('input', () => {
		delete form.dataset.submitted;
		status.textContent = '';
	});
	// Only fires once the browser accepts every field
	form.addEventListener('submit', (event) => {
		form.dataset.submitted = '';
		if (form.hasAttribute('action')) return;
		event.preventDefault();
		status.textContent = "This form isn't connected yet, so nothing was sent.";
	});
});
