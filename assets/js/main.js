/* ============================================================
   EGS Bedford — site scripts (loaded on every page)
   ============================================================ */
(function () {
    'use strict';

    /* ---------- Footer year ---------- */
    const year = document.getElementById('year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    /* ---------- Carousels ----------
       Slides advance on their own, with a pause / play button underneath
       (WCAG 2.2.2 requires a way to stop content that moves by itself).
       Rotation also holds while the carousel is hovered or has keyboard
       focus, and starts paused for visitors whose device is set to
       reduce motion. Interval comes from the data-autoplay attribute. */
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.carousel[data-autoplay]').forEach(function (el) {
        const carousel = bootstrap.Carousel.getOrCreateInstance(el, { ride: false, interval: false, pause: false });
        const delay = parseInt(el.dataset.autoplay, 10) || 6000;
        const slides = el.querySelector('.carousel-inner');
        let paused = reduceMotion;
        let hovering = false;
        let focused = false;
        let timer = null;

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'btn btn-outline-egs carousel-toggle';
        el.after(toggle);

        function render() {
            toggle.textContent = paused ? 'Play slideshow' : 'Pause slideshow';
            // Screen readers announce slide changes only when the visitor is in control
            slides.setAttribute('aria-live', paused ? 'polite' : 'off');
        }

        function schedule() {
            clearTimeout(timer);
            if (paused) return;
            timer = setTimeout(function () {
                if (!hovering && !focused && !document.hidden) {
                    carousel.next();
                }
                schedule();
            }, delay);
        }

        toggle.addEventListener('click', function () {
            paused = !paused;
            render();
            schedule();
        });
        // Restart the countdown after any slide change, including manual ones
        el.addEventListener('slid.bs.carousel', schedule);
        el.addEventListener('mouseenter', function () { hovering = true; });
        el.addEventListener('mouseleave', function () { hovering = false; });
        el.addEventListener('focusin', function () { focused = true; });
        el.addEventListener('focusout', function (event) {
            if (!el.contains(event.relatedTarget)) focused = false;
        });

        render();
        schedule();
    });

    /* ---------- Enquiry form ----------
       Sends the form to Formspree in the background, then shows the
       thank-you modal. Without JavaScript the form still posts to
       Formspree directly and the visitor sees Formspree's own
       confirmation page. */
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
