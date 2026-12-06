/* Terac Studio, Drop 001. Prices are concept prices in INR. */
window.SIZES = ["S", "M", "L", "XL", "XXL"];
window.ONE = ["One size"];

window.PRODUCTS = [
  /* ---------- Core ---------- */
  {
    id: "studio-hoodie", cat: "hoodies", name: "Studio Hoodie", type: "hoodie", group: "Core", price: 3499,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Campaign piece",
    images: [
      { label: "On body", src: "img/studio-model.webp", pos: "50% 28%" },
      { label: "Embroidery", src: "img/studio-emb.webp" },
      { label: "Neck label", src: "img/studio-label.webp" },
      { label: "Cuff", src: "img/studio-cuff.webp" }
    ],
    blurb: "The campaign hoodie. Shell mark and Terac Studios lockup embroidered on the chest, fine blue arcs sweeping down to the pocket, a woven neck label and a blue tag at the cuff.",
    facts: ["Oversized fit", "Embroidered chest mark", "Woven neck label", "Blue cuff tag"]
  },
  {
    id: "arc-hoodie", cat: "hoodies", name: "Arc Hoodie", type: "hoodie", group: "Core", price: 3299,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Sleeve print",
    images: [
      { label: "Front", src: "img/arc-hoodie.webp" },
      { label: "Detail", src: "img/hoodie-detail.webp", pos: "72% 50%" }
    ],
    blurb: "Oversized cream hoodie. Concentric blue arcs sweep across the pocket, Design / Product / Experience runs down the sleeve, and a woven blue tag sits at the hem.",
    facts: ["Oversized fit", "Kangaroo pocket", "Blue woven hem tag", "Embroidered chest mark"]
  },
  {
    id: "wave-hoodie", cat: "hoodies", name: "Wave Hoodie", type: "hoodie", group: "Core", price: 2999,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [{ label: "Front", src: "img/wave-hoodie.webp" }],
    blurb: "The lighter-touch hoodie. A small chest mark and a single blue arc that bends through the pocket, with a blue hem tag.",
    facts: ["Oversized fit", "Kangaroo pocket", "Blue woven hem tag", "Black-tipped drawcords"]
  },
  {
    id: "arc-tee", cat: "tees", name: "Arc Tee", type: "tee", group: "Core", price: 1599,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [
      { label: "Front", src: "img/arc-tee.webp" },
      { label: "Detail", src: "img/tee-detail.webp", pos: "55% 50%" }
    ],
    blurb: "Oversized cream tee with the mark and Design / Product / Experience across the chest, fine blue arcs and a solid quarter-circle at the hem.",
    facts: ["Oversized fit", "Premium cotton", "Woven neck label", "Blue sleeve tag"]
  },
  {
    id: "orbit-tee", cat: "tees", name: "Orbit Tee", type: "tee", group: "Core", price: 1499,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Front print",
    images: [{ label: "Front", src: "img/orbit-tee.webp" }],
    blurb: "Black tee with a dense field of blue contour lines rising from the hem. White chest mark, blue lining at the neck, blue sleeve tag.",
    facts: ["Oversized fit", "Premium cotton", "Blue neck lining", "Blue sleeve tag"]
  },
  {
    id: "blue-hoodie", cat: "hoodies", name: "Blue Wordmark Hoodie", type: "hoodie", group: "Core", price: 3299,
    colour: "Terac Blue", swatch: "#0a06f7", sizes: SIZES, tag: "Embroidered",
    images: [
      { label: "On body", src: "img/blue-scene.webp", pos: "57% 45%" },
      { label: "Wordmark", src: "img/blue-print.webp" },
      { label: "Drawcord", src: "img/blue-aglet.webp" },
      { label: "Hem tag", src: "img/blue-label.webp" }
    ],
    blurb: "A full Terac Blue hoodie. The wordmark is embroidered in white across the chest, with matching blue drawcords, metal aglets and a woven shell tag at the hem.",
    facts: ["Embroidered wordmark", "Blue drawcords, metal aglets", "Woven hem tag", "Oversized fit"]
  },
  {
    id: "wordmark-tee", cat: "tees", name: "Wordmark Tee", type: "tee", group: "Core", price: 1399,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [{ label: "On body", src: "img/ess-scene.webp", pos: "50% 35%" }],
    blurb: "Oversized cream tee with TERAC printed small on the chest, a blue dash beside it and a blue shell tag on the sleeve.",
    facts: ["Oversized fit", "Chest print", "Blue sleeve tag"]
  },

  /* ---------- Black Series ---------- */
  {
    id: "series-hoodie", cat: "hoodies", name: "Series Hoodie", type: "hoodie", group: "Black Series", price: 3499,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Black Series",
    images: [
      { label: "On body", src: "img/bs-hoodie.webp" },
      { label: "Full look", src: "img/bs-hoodie-full.webp", pos: "50% 30%" },
      { label: "Sleeve", src: "img/bs-portrait-2.webp", pos: "30% 60%" }
    ],
    blurb: "Black oversized hoodie. The blue shell mark and Terac Studio in white at the chest, a line-drawn frame and one block of Terac Blue across the front, Research / Build / Experiment down the sleeve.",
    facts: ["Oversized fit", "Kangaroo pocket", "Sleeve print", "Metal-tipped drawcords"]
  },
  {
    id: "series-tee", cat: "tees", name: "Series Tee", type: "tee", group: "Black Series", price: 1699,
    colour: "White", swatch: "#ffffff", sizes: SIZES, tag: "Black Series",
    images: [
      { label: "On body", src: "img/bs-tee.webp" },
      { label: "Full look", src: "img/bs-tee-full.webp", pos: "50% 30%" }
    ],
    blurb: "The same frame print on a white heavyweight tee: black lines, one blue block at the hem and the three words on the sleeve.",
    facts: ["Boxy fit", "Heavyweight cotton", "Sleeve print"]
  },
  {
    id: "series-crew", cat: "hoodies", name: "Series Crew", type: "crew", group: "Black Series", price: 2799,
    colour: "Washed black", swatch: "#2a2a2c", sizes: SIZES, tag: "Black Series",
    images: [
      { label: "On body", src: "img/bs-crew.webp" },
      { label: "Full look", src: "img/bs-crew-full.webp", pos: "50% 30%" }
    ],
    blurb: "A washed black crewneck sweatshirt with the frame print, a blue mark at the chest and ribbed cuffs and hem.",
    facts: ["Relaxed fit", "Ribbed cuffs and hem", "Sleeve print"]
  },
  {
    id: "series-cap", cat: "accessories", name: "Series Cap", type: "accessory", group: "Black Series", price: 999,
    colour: "Black", swatch: "#111111", sizes: ONE, tag: "Embroidered",
    images: [
      { label: "On head", src: "img/bs-cap.webp", pos: "50% 20%" },
      { label: "With hoodie", src: "img/bs-portrait-1.webp", pos: "50% 20%" }
    ],
    blurb: "Black six-panel cap with the shell mark embroidered in Terac Blue on the front.",
    facts: ["One size, adjustable", "Embroidered mark"]
  },

  /* ---------- Accessories ---------- */
  {
    id: "five-panel-cap", cat: "accessories", name: "Five-Panel Cap", type: "accessory", group: "Accessories", price: 899,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Embroidered",
    images: [
      { label: "Side", src: "img/cap-five.webp", pos: "60% 50%" },
      { label: "Detail", src: "img/cap-five-detail.webp", pos: "60% 50%" }
    ],
    blurb: "Cream five-panel cap with the embroidered Terac Studios lockup, perforated side panel and a blue woven label.",
    facts: ["One size, adjustable strap", "Embroidered mark", "Metal strap clip", "Blue woven label"]
  },
  {
    id: "blue-brim-cap", cat: "accessories", name: "Blue-Brim Cap", type: "accessory", group: "Accessories", price: 899,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Embroidered",
    images: [{ label: "Side", src: "img/cap-blue.webp", pos: "45% 50%" }],
    blurb: "Six-panel cream cap with a blue under-brim and a small blue tag at the side. Embroidered mark and wordmark on the front.",
    facts: ["One size, adjustable", "Embroidered mark", "Blue under-brim", "Blue side tag"]
  },
  {
    id: "canvas-tote", cat: "accessories", name: "Canvas Tote", type: "accessory", group: "Accessories", price: 599,
    colour: "Natural", swatch: "#e8dfcf", sizes: ONE, tag: "Printed",
    images: [
      { label: "Front", src: "img/tote.webp" },
      { label: "Alt print", src: "img/tote-orbital.webp" }
    ],
    blurb: "Heavy natural canvas tote. Design. Build. Experience. above a large blue orbit print.",
    facts: ["Natural canvas", "Stitched handles", "Printed front"]
  },
  {
    id: "hardcover-notebook", cat: "stickers", name: "Hardcover Notebook", type: "accessory", group: "Accessories", price: 699,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Elastic closure",
    images: [
      { label: "Arc cover", src: "img/notebook-arc.webp" },
      { label: "Tagline cover", src: "img/notebook-tagline.webp" }
    ],
    blurb: "Cream hardcover notebook with a blue elastic band and ribbon marker. Two covers: the arc print, or the tagline, Get paid for your expertise.",
    facts: ["Hardcover", "Blue elastic closure", "Ribbon marker", "Printed cover"]
  },
  {
    id: "laptop-sleeve", cat: "accessories", name: "Laptop Sleeve", type: "accessory", group: "Accessories", price: 1299,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Zip sleeve",
    images: [{ label: "Front", src: "img/sleeve.webp" }],
    blurb: "Soft cream zip sleeve with the Terac Studios lockup, a dot grid and the blue orbit print in the corner.",
    facts: ["Zip closure", "Black zip pull", "Printed front"]
  },
  {
    id: "laptop-bag", cat: "accessories", name: "Laptop Bag", type: "accessory", group: "Accessories", price: 2199,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Shoulder strap",
    images: [{ label: "Front", src: "img/bag.webp" }],
    blurb: "Cream canvas laptop bag with a blue-wrapped carry handle, a removable shoulder strap and the orbit print.",
    facts: ["Blue carry handle", "Shoulder strap", "Double zip", "Printed front"]
  },
  {
    id: "water-bottle", cat: "accessories", name: "Water Bottle", type: "accessory", group: "Accessories", price: 999,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Steel lid",
    images: [
      { label: "Front", src: "img/bottle.webp" },
      { label: "Alt", src: "img/bottle-2.webp" }
    ],
    blurb: "Cream bottle with a steel lid and carry loop. Mark, wordmark and a blue orbit line wrapped around the body.",
    facts: ["Steel lid with loop", "Printed body"]
  },
  {
    id: "lanyard-badge", cat: "accessories", name: "Lanyard + Badge", type: "accessory", group: "Accessories", price: 399,
    colour: "Blue", swatch: "#0a06f7", sizes: ONE, tag: "Studios 01",
    images: [{ label: "Front", src: "img/lanyard.webp" }],
    blurb: "Terac Blue woven lanyard with the lockup repeated down both straps, a metal clip and a printed badge card.",
    facts: ["Woven lanyard", "Metal swivel clip", "Printed badge card"]
  },
  {
    id: "sticker-sheet", cat: "stickers", name: "Sticker Sheet", type: "accessory", group: "Accessories", price: 249,
    colour: "Multi", swatch: "linear-gradient(135deg,#0a06f7 50%,#f7f6f2 50%)", sizes: ONE, tag: "Die-cut",
    images: [{ label: "Sheet", src: "img/stickers.webp" }],
    blurb: "A sheet of die-cut stickers: the mark, the lockup, the tagline and a dot grid.",
    facts: ["Die-cut stickers", "One sheet"]
  },

  /* ---------- Dresses ---------- */
  {
    id: "wave-mini-dress", cat: "dresses", name: "Wave Mini Dress", type: "dress", group: "Black Series", price: 2699,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-short-front.webp", pos: "50% 40%" },
      { label: "Back", src: "img/dress-short-back.webp", pos: "50% 40%" }
    ],
    blurb: "A black skater dress with short sleeves. The Terac Studios lockup at the chest, the shell mark under a keyhole button at the back, and fine blue wave lines across the skirt.",
    facts: ["Fitted waist, flared skirt", "Back keyhole button", "Embroidered chest lockup", "Wave line print"]
  },
  {
    id: "arc-maxi-dress", cat: "dresses", name: "Arc Maxi Dress", type: "dress", group: "Black Series", price: 3299,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-long-front.webp", pos: "50% 62%" },
      { label: "Back", src: "img/dress-long-back.webp", pos: "50% 62%" }
    ],
    blurb: "A floor-length black dress with a notch neck, three-quarter puff sleeves and a tie belt. Blue arcs run down the skirt, and the shell mark sits between the shoulders.",
    facts: ["Full-length skirt", "Tie belt", "Puff sleeves", "Embroidered back mark"]
  },
  {
    id: "panel-shirt-dress", cat: "dresses", name: "Panel Shirt Dress", type: "dress", group: "Black Series", price: 3199,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-shirt-front.webp", pos: "50% 62%" },
      { label: "Back", src: "img/dress-shirt-back.webp", pos: "50% 62%" }
    ],
    blurb: "A long black shirt dress with a button front and a bow at the back. Two blue lines sweep down to a solid Terac Blue panel at the hem.",
    facts: ["Button front", "Back tie bow", "Chest lockup and back mark", "Solid blue hem panel"]
  },
  {
    id: "shirt-dress", cat: "dresses", name: "Cream Shirt Dress", type: "dress", group: "Core", price: 2899,
    colour: "Cream", swatch: "#efe6da", sizes: ["XS", "S", "M", "L", "XL"], tag: "Concept piece",
    images: [
      { label: "Back", src: "img/dress-back.webp", pos: "50% 30%" },
      { label: "Belt and print", src: "img/dress-belt.webp" }
    ],
    blurb: "A cream shirt dress with a tie belt. A small shell mark sits between the shoulders, and fine blue lines run down to a solid blue panel at the hem.",
    facts: ["Relaxed fit", "Tie belt", "Embroidered back mark", "Line print to the hem"]
  },
  {
    id: "tee-dress", cat: "dresses", name: "Cream Tee Dress", type: "dress", group: "Core", price: 2499,
    colour: "Cream", swatch: "#efe6da", sizes: ["XS", "S", "M", "L", "XL"], tag: "Concept piece",
    images: [{ label: "Back", src: "img/dress-back-2.webp", pos: "50% 30%" }],
    blurb: "A fitted cream tee dress with puff sleeves, the shell mark at the back of the neck and a blue quarter circle at the hem.",
    facts: ["Puff sleeves", "Back neck mark", "Blue hem print"]
  }
];

/* Shop sections, in the order they appear on the home page */
window.CATS = [
  { id: "tees", name: "T-shirts", line: "Oversized cotton tees in cream, black and white.", img: "img/arc-tee.webp", pos: "50% 45%" },
  { id: "hoodies", name: "Hoodies", line: "Heavy fleece hoodies and a crew, embroidered and printed.", img: "img/studio-model.webp", pos: "50% 30%" },
  { id: "dresses", name: "Dresses", line: "Three black dresses printed in Terac Blue, and two cream concept pieces.", img: "img/dress-long-front.webp", pos: "50% 22%" },
  { id: "stickers", name: "Stickers", line: "Die-cut stickers and a notebook to put them on.", img: "img/stickers.webp", pos: "50% 50%" },
  { id: "accessories", name: "Accessories", line: "Caps, bags, a bottle and a lanyard.", img: "img/cap-five.webp", pos: "60% 50%" }
];
