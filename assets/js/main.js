/* ============================================================
   ENQUIRY FORM
   Sends the form to Formspree in the background, then shows the
   thank-you modal. Without JavaScript the form still posts to
   Formspree directly and the visitor sees Formspree's own
   confirmation page.
   ============================================================ */
(function () {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    const status = document.getElementById('form-status');
    const button = form.querySelector('button[type="submit"]');
    const buttonText = button.textContent;
    const modalEl = document.getElementById('thank-you-modal');

    function showError(message) {
        status.textContent = message;
        status.hidden = false;
    }

    form.addEventListener('submit', async function (event) {
        event.preventDefault();
        status.hidden = true;

        if (form.action.includes('REPLACE_WITH_FORM_ID')) {
            console.error('Enquiry form is not connected: set the Formspree form ID in index.html.');
            showError('Sorry, the enquiry form isn\'t working at the moment. Please try again later.');
            return;
        }

        button.disabled = true;
        button.textContent = 'Sending…';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (response.ok) {
                form.reset();
                bootstrap.Modal.getOrCreateInstance(modalEl).show();
            } else {
                const data = await response.json().catch(function () { return {}; });
                const detail = data.errors ? data.errors.map(function (e) { return e.message; }).join(' ') : '';
                showError('Sorry, your enquiry couldn\'t be sent. ' + (detail || 'Please try again in a few minutes.'));
            }
        } catch (err) {
            showError('Sorry, your enquiry couldn\'t be sent. Please check your internet connection and try again.');
        } finally {
            button.disabled = false;
            button.textContent = buttonText;
        }
    });
})();
