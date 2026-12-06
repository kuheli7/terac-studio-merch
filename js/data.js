/* Terac Studio, Drop 001. Prices are concept prices in INR. */
window.SIZES = ["S", "M", "L", "XL", "XXL"];
window.ONE = ["One size"];

window.PRODUCTS = [
  /* ---------- Apparel ---------- */
  {
    id: "arc-hoodie", name: "Arc Hoodie", type: "hoodie", group: "Apparel", price: 3299,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Sleeve print",
    images: [
      { label: "Front", src: "img/arc-hoodie.webp" },
      { label: "Detail", src: "img/hoodie-detail.webp", pos: "72% 50%" }
    ],
    blurb: "Oversized cream hoodie. Concentric blue arcs sweep across the pocket, Design / Product / Experience runs down the sleeve, and a woven blue tag sits at the hem.",
    facts: ["Oversized fit", "Kangaroo pocket", "Blue woven hem tag", "Embroidered chest mark"]
  },
  {
    id: "wave-hoodie", name: "Wave Hoodie", type: "hoodie", group: "Apparel", price: 2999,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [{ label: "Front", src: "img/wave-hoodie.webp" }],
    blurb: "The lighter-touch hoodie. A small chest mark and a single blue arc that bends through the pocket, with a blue hem tag.",
    facts: ["Oversized fit", "Kangaroo pocket", "Blue woven hem tag", "Black-tipped drawcords"]
  },
  {
    id: "arc-tee", name: "Arc Tee", type: "tee", group: "Apparel", price: 1599,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [
      { label: "Front", src: "img/arc-tee.webp" },
      { label: "Detail", src: "img/tee-detail.webp", pos: "55% 50%" }
    ],
    blurb: "Oversized cream tee with the mark and Design / Product / Experience across the chest, fine blue arcs and a solid quarter-circle at the hem.",
    facts: ["Oversized fit", "Premium cotton", "Woven neck label", "Blue sleeve tag"]
  },
  {
    id: "orbit-tee", name: "Orbit Tee", type: "tee", group: "Apparel", price: 1499,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Front print",
    images: [{ label: "Front", src: "img/orbit-tee.webp" }],
    blurb: "Black tee with a dense field of blue contour lines rising from the hem. White chest mark, blue lining at the neck, blue sleeve tag.",
    facts: ["Oversized fit", "Premium cotton", "Blue neck lining", "Blue sleeve tag"]
  },

  /* ---------- Accessories ---------- */
  {
    id: "five-panel-cap", name: "Five-Panel Cap", type: "accessory", group: "Accessories", price: 899,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Embroidered",
    images: [
      { label: "Side", src: "img/cap-five.webp", pos: "60% 50%" },
      { label: "Detail", src: "img/cap-five-detail.webp", pos: "60% 50%" }
    ],
    blurb: "Cream five-panel cap with the embroidered Terac Studios lockup, perforated side panel and a blue woven label.",
    facts: ["One size, adjustable strap", "Embroidered mark", "Metal strap clip", "Blue woven label"]
  },
  {
    id: "blue-brim-cap", name: "Blue-Brim Cap", type: "accessory", group: "Accessories", price: 899,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Embroidered",
    images: [{ label: "Side", src: "img/cap-blue.webp", pos: "45% 50%" }],
    blurb: "Six-panel cream cap with a blue under-brim and a small blue tag at the side. Embroidered mark and wordmark on the front.",
    facts: ["One size, adjustable", "Embroidered mark", "Blue under-brim", "Blue side tag"]
  },
  {
    id: "canvas-tote", name: "Canvas Tote", type: "accessory", group: "Accessories", price: 599,
    colour: "Natural", swatch: "#e8dfcf", sizes: ONE, tag: "Printed",
    images: [
      { label: "Front", src: "img/tote.webp" },
      { label: "Alt print", src: "img/tote-orbital.webp" }
    ],
    blurb: "Heavy natural canvas tote. Design. Build. Experience. above a large blue orbit print.",
    facts: ["Natural canvas", "Stitched handles", "Printed front"]
  },
  {
    id: "hardcover-notebook", name: "Hardcover Notebook", type: "accessory", group: "Accessories", price: 699,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Elastic closure",
    images: [
      { label: "Arc cover", src: "img/notebook-arc.webp" },
      { label: "Tagline cover", src: "img/notebook-tagline.webp" }
    ],
    blurb: "Cream hardcover notebook with a blue elastic band and ribbon marker. Two covers: the arc print, or the tagline, Get paid for your expertise.",
    facts: ["Hardcover", "Blue elastic closure", "Ribbon marker", "Printed cover"]
  },
  {
    id: "laptop-sleeve", name: "Laptop Sleeve", type: "accessory", group: "Accessories", price: 1299,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Zip sleeve",
    images: [{ label: "Front", src: "img/sleeve.webp" }],
    blurb: "Soft cream zip sleeve with the Terac Studios lockup, a dot grid and the blue orbit print in the corner.",
    facts: ["Zip closure", "Black zip pull", "Printed front"]
  },
  {
    id: "laptop-bag", name: "Laptop Bag", type: "accessory", group: "Accessories", price: 2199,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Shoulder strap",
    images: [{ label: "Front", src: "img/bag.webp" }],
    blurb: "Cream canvas laptop bag with a blue-wrapped carry handle, a removable shoulder strap and the orbit print.",
    facts: ["Blue carry handle", "Shoulder strap", "Double zip", "Printed front"]
  },
  {
    id: "water-bottle", name: "Water Bottle", type: "accessory", group: "Accessories", price: 999,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Steel lid",
    images: [
      { label: "Front", src: "img/bottle.webp" },
      { label: "Alt", src: "img/bottle-2.webp" }
    ],
    blurb: "Cream bottle with a steel lid and carry loop. Mark, wordmark and a blue orbit line wrapped around the body.",
    facts: ["Steel lid with loop", "Printed body"]
  },
  {
    id: "lanyard-badge", name: "Lanyard + Badge", type: "accessory", group: "Accessories", price: 399,
    colour: "Blue", swatch: "#0a06f7", sizes: ONE, tag: "Studios 01",
    images: [{ label: "Front", src: "img/lanyard.webp" }],
    blurb: "Terac Blue woven lanyard with the lockup repeated down both straps, a metal clip and a printed badge card.",
    facts: ["Woven lanyard", "Metal swivel clip", "Printed badge card"]
  },
  {
    id: "sticker-sheet", name: "Sticker Sheet", type: "accessory", group: "Accessories", price: 249,
    colour: "Multi", swatch: "linear-gradient(135deg,#0a06f7 50%,#f7f6f2 50%)", sizes: ONE, tag: "Die-cut",
    images: [{ label: "Sheet", src: "img/stickers.webp" }],
    blurb: "A sheet of die-cut stickers: the mark, the lockup, the tagline and a dot grid.",
    facts: ["Die-cut stickers", "One sheet"]
  }
];
