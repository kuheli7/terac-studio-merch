# Terac Studio Merchandise: Drop 001

Hackathon build for the Apparel Track. A small shop with 4 apparel pieces (2 hoodies, 2 tees) and 9 accessories.

**Flow:** product grid, product page (views, size, quantity), cart drawer, order request, confirmation.

- Plain HTML, CSS and JavaScript. No build step, no backend.
- The cart and the last order are kept in `localStorage`.
- Checkout is an **order request only**. No card fields, nothing is charged. Prices are concept prices.
- Colours and typefaces come from the Terac Brand Kit: Terac Blue `#0A06F7`, cream `#F7F6F2`, ink `#111111`; Sofia Sans Extra Condensed, Geist, Geist Mono.
- Product photos are concept renders (AI-generated mockups), converted to WebP. The logo is cut from the brand kit sheet.

## Run

    python -m http.server 8731

Open http://localhost:8731. Opening `index.html` directly also works.

## Deploy

GitHub Pages, branch `main`, root folder. Paths are relative and routes use `#/`.

## History

The first commit is an earlier "Terrac Studio" version of the store. The current version follows the Terac brand kit.
