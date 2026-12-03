# Portfolio
**Run:** open `index.html`, or `npx serve .` (needs internet for CDN libs: Tailwind, GSAP, ScrollTrigger, Lenis, Google Fonts).
**Edit info:** `SITE` object at top of `js/main.js` (nav, footer). Then search each page for `[YOUR ...]` and `[PROJECT NAME]`.
**Add a project:** copy an `<article>` in `portfolio.html` (or a card in `index.html`); swap the `<span class="ph pN">` for `<img class="ph" src="assets/images/x.webp" alt="..." loading="lazy">`.
**Colors / fonts:** CSS variables at top of `css/style.css`; fonts via the Google Fonts link in each `<head>`.
**Animations:** `js/animations.js`. Add `data-split`, `data-fade`, `data-clip`, `data-parallax="-10"`, `data-magnetic` to any element. Cursor label: `data-cursor="View"`.
**Contact form:** set `SITE.formEndpoint` (Formspree etc.) in `js/main.js`; until then it only validates.
**Deploy:** drag the folder to Netlify/Vercel/GitHub Pages. For production, replace the Tailwind CDN with the Tailwind CLI.

**Project hover preview (Home):** each `.row` has `data-pv="p1"` (placeholder gradient). For a real image add `data-pv-img="assets/images/project-1.jpg"` to that row.

**Who am I picture:** `assets/images/about-avatar.png` (transparent PNG shown on the green panel). Replace the file, or edit the `<img>` in the "Who am I?" section of `about.html`.

**Portfolio page:** each project is an `<article class="pf-item">` in `portfolio.html` (copy one to add more, and add a matching dot link in `.pf-dots`). Swap the SVG for your own image in `assets/images/`.

**Colour palette:** cream `#F3EEE3`, ink `#111111`, accent `#D9541E`. Dark theme = ink background with cream text; light theme (sun button) = cream background with ink text. Change them in the `:root{}` and `html[data-theme=light]{}` blocks at the top of `css/style.css` (also update `--accent-rgb`).
