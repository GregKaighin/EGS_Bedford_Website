# EGS Bedford website — notes for Claude

Static website for EGS Bedford, an electrical and gas services business in Bedfordshire run by Stuart Millington.
It is currently a **test site**: placeholder content is expected and nothing here is urgent until it goes live.
Setup steps for people (form, photos, running locally) are in README.md.

## How it's built and deployed

- Plain HTML, CSS and JavaScript. No build step, no package.json.
- Two pages: `index.html` and `gallery.html`. Styles in `assets/css/style.css`, scripts in `assets/js/main.js`
  (enquiry form, carousel pause/play, footer year; loaded on both pages).
- Bootstrap 5.3.9 from jsDelivr with SRI `integrity` hashes. The JS file is `bootstrap.min.js` (no Popper).
- Hosted on GitHub Pages from the `main` branch. **Pushing to `main` publishes to the live site** within a minute or two.
  The owner commits directly to `main`.

## Rules to follow when editing

- **Both pages share the navbar, footer, `<head>` and Content Security Policy.** There is no templating, so change
  them in both HTML files.
- **Content Security Policy** is a `<meta http-equiv>` tag in each page's `<head>` (GitHub Pages can't send headers).
  Any new external source (font, map, analytics, image host) must be added to the policy in both files, or the
  browser blocks it. Don't add inline `<script>`, inline `style=""` or `onclick=` attributes; the policy blocks them.
- **Upgrading Bootstrap:** change the version and the `integrity` hashes together. Take hashes from Bootstrap's
  official `config.yml` for that release tag (or getbootstrap.com) and check they match the CDN file.
- **Icons** are Font Awesome Free SVGs pasted inline (`<svg class="icon" ... aria-hidden="true">`). There is no Font
  Awesome script; add new icons the same way.
- **Colours** are custom properties in `:root` at the top of `style.css` (`--egs-orange`, `--egs-bg` and so on).
  Use them rather than hex values. Buttons (`.btn-egs`, `.btn-outline-egs`) and the navbar are themed through
  Bootstrap's own CSS variables; keep it that way so focus, hover and disabled states stay correct.
- **Carousels** use `data-autoplay="<ms>"`, not `data-bs-ride`. `main.js` handles rotation and adds the pause button.
- **Accessibility** is a priority: keep the visible focus rings, skip link, `<main>` landmark, form labels and
  heading order intact. Test at phone width (390px) as well as desktop.
- **Images:** the hero uses `pexels-onics-energy-wide.webp` (desktop) and `-tall.webp` (phones). The original `.jpg`
  is kept only as a source file. New images should be WebP, sized for display, with `width`/`height` attributes.

## Status (1 December 2026)

Done: enquiry form posts to Formspree via `main.js`; best-practice review applied (CSP, inline icons, focus styles,
skip link, carousel pause, Bootstrap 5.3.9, layout-shift fixes).

Waiting on information from Stuart before going live:

1. **Formspree form ID.** `index.html` still has `REPLACE_WITH_FORM_ID`. Create the form with the email that should
   receive enquiries, then restrict it to the site's domain in Formspree's settings.
2. **Real photos.** The owner portrait and all six gallery images are random picsum.photos placeholders. When
   replaced, remove picsum from the CSP in both files.
3. **Contact details.** There is no phone number, email or service area anywhere on the site.
4. **Registration numbers** for Gas Safe and NICEIC, to show alongside their logos.
5. **Testimonials.** Check with Stuart whether the four reviews are real. If not, replace them with real ones he has
   permission to publish, or remove the section (fake reviews are illegal in the UK since April 2025).
6. **Privacy notice** for the enquiry form (it collects personal details).
7. When going live: Open Graph tags for link previews and LocalBusiness structured data, using the real details.
