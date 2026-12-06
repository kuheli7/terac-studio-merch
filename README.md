# Terac Studio Merchandise: Drop 001

Hackathon build for the Apparel Track. A campaign-style shop with 21 pieces: a Core line, a Black Series and 9 accessories.

**Flow:** product grid, product page (views, size, quantity), cart drawer, order request, confirmation.

- Plain HTML, CSS and JavaScript. No build step, no backend.
- The cart and the last order are kept in `localStorage`.
- Checkout is an **order request only**. No card fields, nothing is charged. Prices are concept prices.
- Colours and typefaces come from the Terac Brand Kit: Terac Blue `#0A06F7`, cream `#F7F6F2`, ink `#111111`; Sofia Sans Extra Condensed, Geist, Geist Mono.
- Product photos are concept renders (AI-generated mockups), converted to WebP. The logo is cut from the brand kit sheet.

## What's on the page

- A film hero: a pixelated Terac Blue duotone loop whose frame grows to full screen as you scroll.
- A shop grid with Core / Black Series / Accessories filters and a 3D tilt on cards.
- "Look closer": hotspots on the Studio Hoodie look swap in close-ups of the embroidery, labels and tags.
- The Black Series as a sticky horizontal reel (native swipe on phones).
- A lookbook mosaic with clip reveals and scroll-linked zoom.
- A pause-motion button. All motion also stops under `prefers-reduced-motion`.

## Run

    python -m http.server 8731

Open http://localhost:8731. Opening `index.html` directly also works.

## Deploy

GitHub Pages, branch `main`, root folder. Paths are relative and routes use `#/`.

## History

- **Submitted at the event (6 Dec 2026):** tag `hackathon-submission` (commit `ce401b6`): grid, product pages, cart, order request, on the Terac brand kit.
- **Added after the event (7 Dec 2026):** the campaign layout above, the Black Series, the film and the new lookbook. Not part of the judged submission.
- The first commit is an earlier "Terrac Studio" version of the store.
