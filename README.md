# EGS Bedford — Electrical & Gas Services Website

**Live site: [https://gregkaighin.github.io/EGS_Bedford_Website/](https://gregkaighin.github.io/EGS_Bedford_Website/)**

A static front-end website for EGS Bedford, a family-run electrical and gas services company based in Bedfordshire. The site presents the company's services, accreditations, and contact details to prospective customers.

## Pages

- **index.html** — Main landing page including hero, services, about, owner bio, testimonials carousel, and enquiry form
- **gallery.html** — Photo gallery of completed work

## Features

- Responsive layout using Bootstrap 5.3.9
- Fixed navigation bar with mobile hamburger menu
- Full-viewport hero section with background image
- Trust bar displaying NICEIC and Gas Safe accreditation logos
- Services grid with six service cards
- Expandable About Us section (Bootstrap collapse)
- Owner biography with portrait
- Testimonials and gallery carousels that advance automatically (every 6 and 5 seconds), with a pause / play button; they start paused for visitors who have "reduce motion" turned on
- Enquiry / quote request form, delivered by email via [Formspree](https://formspree.io), with thank-you modal
- Photo gallery page
- Accessibility: skip-to-content link, visible keyboard focus on every control, labelled form fields and landmarks

## Technologies

- HTML5
- CSS3 (colours are defined once as custom properties at the top of `style.css`)
- JavaScript (enquiry form, carousel controls and footer year)
- [Bootstrap 5.3.9](https://getbootstrap.com/) from the jsDelivr CDN, with integrity (SRI) hashes
- [Font Awesome Free](https://fontawesome.com/) icons, inlined as SVG (CC BY 4.0), so no Font Awesome script is loaded
- [Formspree](https://formspree.io) (form-to-email service)

## Project Structure

```
egs-bedford-website/
├── index.html
├── gallery.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js                          # enquiry form, carousel pause button, footer year
│   └── images/
│       ├── favicon.svg
│       ├── hero/
│       │   ├── pexels-onics-energy.jpg      # original full-size photo (not loaded by the site)
│       │   ├── pexels-onics-energy-wide.webp # hero image for tablets and desktops
│       │   └── pexels-onics-energy-tall.webp # portrait crop for phones
│       └── logo/
│           ├── niceic-logo.svg
│           └── gas-safe-logo.svg
└── README.md
```

## Enquiry Form Setup

The quote form sends submissions to Formspree, which emails them on.

1. Sign in at [formspree.io](https://formspree.io) with the email address that should receive enquiries.
2. Create a new form and copy its ID (the part after `/f/` in the endpoint, e.g. `xyzabcde`).
3. In `index.html`, replace `REPLACE_WITH_FORM_ID` in the form's `action` with that ID.
4. In the form's settings on Formspree, restrict submissions to the site's domain so other websites can't use the form.

Until this is done, the form shows visitors a "not working at the moment" message instead of sending.

## Security Notes

Each page sets a Content Security Policy in a `<meta>` tag (GitHub Pages can't send it as a header). It only allows
scripts and styles from this site and the jsDelivr CDN, images from this site and the placeholder service
(picsum.photos), and form submissions to Formspree. If you add anything from another website (a font, a map, an
analytics script), add its address to the policy in **both** HTML files or the browser will block it.

When upgrading Bootstrap, update the version **and** the `integrity` hashes together (Bootstrap publishes them on its
download page), otherwise the browser will refuse to load it.

## Replacing the Placeholder Photos

The owner portrait and gallery images currently come from picsum.photos. When adding real photos:

- Save them in `assets/images/`, ideally as WebP, at roughly the size they're displayed (about 1200px wide for the gallery)
- Keep the `width` and `height` attributes so the page doesn't jump while they load
- Remove `https://picsum.photos https://fastly.picsum.photos` from the Content Security Policy in both HTML files

## Running Locally

Open `index.html` directly in a browser, or serve the directory with any static file server:

```bash
python3 -m http.server
```

## Deployment

The site is hosted via GitHub Pages from the `main` branch of [GregKaighin/EGS_Bedford_Website](https://github.com/GregKaighin/EGS_Bedford_Website).
