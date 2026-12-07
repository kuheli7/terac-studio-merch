# Terac Studio Merchandise: Drop 001

Hackathon build for the Apparel Track. A campaign-style shop with 63 pieces in five sections, including a Black Series line.

**Live:** [terac-studio-merch.vercel.app](https://terac-studio-merch.vercel.app)

![Home: "Wear your expertise." with the campaign film below](docs/screenshots/hero.webp)

| | |
|---|---|
| ![Hoodies & Jackets section: a large heading, section filters and the first product cards](docs/screenshots/section.webp)<br>**A section page** | ![Studio Hoodie product page: photo with close-up tabs, price, sizes and Add to cart](docs/screenshots/product.webp)<br>**A product page** |
| ![Design notes: spec sheets for the Studio Hoodie and Curious Chore Jacket with render, front and back flats](docs/screenshots/notes.webp)<br>**Design notes: spec sheets** | |

**Flow:** product grid, product page (views, size, quantity), cart drawer, order request, confirmation.

- Plain HTML, CSS and JavaScript. No build step, no backend.
- The cart and the last order are kept in `localStorage`.
- Checkout is an **order request only**. No card fields, nothing is charged. Prices are concept prices.
- Colours and typefaces come from the Terac Brand Kit: Terac Blue `#0A06F7`, cream `#F7F6F2`, ink `#111111`; Sofia Sans Extra Condensed, Geist, Geist Mono.
- Product photos are concept renders (AI-generated mockups), converted to WebP. The logo is cut from the brand kit sheet.

## What's on the page

- A film hero: a 9-second campaign film whose frame grows to full screen as you scroll. Chips over it light up for each scene (T-shirts, Hoodies, Dresses, Accessories) and open that section.
- Five shop sections (T-shirts, Hoodies, Dresses, Stickers, Accessories). Click one to see everything in it.
- "Look closer": hotspots on the Studio Hoodie look swap in close-ups of the embroidery, labels and tags.
- Cards tilt under the mouse. Single-photo products zoom toward the cursor.
- A Design notes page: the four design rules, colour and type, spec sheets with front and back flats for five hero pieces, and the process.
- A pause-motion button. All motion also stops under `prefers-reduced-motion`.

## Run

    python -m http.server 8731

Open http://localhost:8731. Opening `index.html` directly also works.

## Deploy

Vercel (the live link above) and GitHub Pages, both from branch `main`, root folder. Paths are relative and routes use `#/`.

## History

- **Submitted at the event (6 Dec 2026):** tag `hackathon-submission` (commit `ce401b6`): grid, product pages, cart, order request, on the Terac brand kit.
- **Added on 7 Dec 2026:** the campaign layout above, the film, the five sections, the Black Series pieces and the dresses. On the Black Series and black dress photos, wrong or misspelled logos were replaced with the real Terac Studios mark and lockup.
- The first commit is an earlier "Terrac Studio" version of the store.
