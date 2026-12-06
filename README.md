# Terrac Studio Merchandise: Drop 01

Hackathon concept for the Apparel Track. A small shop for five oversized ivory pieces (2 hoodies, 3 tees).

**Flow:** product grid, product page (front/back view, size, quantity), cart drawer, order request, confirmation.

- Plain HTML, CSS and JavaScript. No build step, no backend.
- The cart and the last order are kept in `localStorage`.
- Checkout is an **order request only**. No card fields, nothing is charged. Prices are concept prices.
- Product photos are the supplied ChatGPT renders, converted to WebP. The logo is cut from the hoodie back print.

## Run

    python -m http.server 8731

Open http://localhost:8731. Opening `index.html` directly also works.

## Deploy (GitHub Pages)

Push this folder to a repo, then Settings > Pages > Deploy from branch `main`, folder `/ (root)`.
All paths are relative and routes use `#/`, so it works under a repo sub-path.

## Brand

Terrac Studio, shell logo. Blue is sampled from the garment prints (`#2b26dc`), ink `#0b1220`, paper `#f5f1ec`.
Fonts: Inter Tight and JetBrains Mono.
