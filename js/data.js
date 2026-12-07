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
    who: "the designer who lives in one good hoodie from the first sketch to the late review.",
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
    who: "anyone who wants the blue on the sleeve, where people see it when you point at a screen.",
    blurb: "Oversized cream hoodie. Concentric blue arcs sweep across the pocket, Design / Product / Experience runs down the sleeve, and a woven blue tag sits at the hem.",
    facts: ["Oversized fit", "Kangaroo pocket", "Blue woven hem tag", "Embroidered chest mark"]
  },
  {
    id: "wave-hoodie", cat: "hoodies", name: "Wave Hoodie", type: "hoodie", group: "Core", price: 2999,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [{ label: "Front", src: "img/wave-hoodie.webp" }],
    who: "weekend wear: a soft front print that works outside the office.",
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
    who: "everyday wear under a blazer or on its own at a crit.",
    blurb: "Oversized cream tee with the mark and Design / Product / Experience across the chest, fine blue arcs and a solid quarter-circle at the hem.",
    facts: ["Oversized fit", "Premium cotton", "Woven neck label", "Blue sleeve tag"]
  },
  {
    id: "orbit-tee", cat: "tees", name: "Orbit Tee", type: "tee", group: "Core", price: 1499,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Front print",
    images: [{ label: "Front", src: "img/orbit-tee.webp" }],
    who: "anyone who wants the black base with a single blue orbit.",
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
    who: "the loudest piece in the drop, for the people running the event.",
    blurb: "A full Terac Blue hoodie. The wordmark is embroidered in white across the chest, with matching blue drawcords, metal aglets and a woven shell tag at the hem.",
    facts: ["Embroidered wordmark", "Blue drawcords, metal aglets", "Woven hem tag", "Oversized fit"]
  },
  {
    id: "wordmark-tee", cat: "tees", name: "Wordmark Tee", type: "tee", group: "Core", price: 1399,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [{ label: "On body", src: "img/ess-scene.webp", pos: "50% 35%" }],
    who: "first-time fans: the simplest way to wear the name.",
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
    who: "builders who want the brand quiet at the chest and loud on the back of the room.",
    blurb: "Black oversized hoodie. The blue shell mark and Terac Studio in white at the chest, a line-drawn frame and one block of Terac Blue across the front, Research / Build / Experiment down the sleeve.",
    facts: ["Oversized fit", "Kangaroo pocket", "Sleeve print", "Metal-tipped drawcords"]
  },
  {
    id: "chore-jacket", cat: "hoodies", name: "Curious Chore Jacket", type: "jacket", group: "Core", price: 3999,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Back print",
    images: [
      { label: "Front", src: "img/jacket-front.webp" },
      { label: "Back", src: "img/jacket-back.webp" },
      { label: "Front and back", src: "img/jacket-pair.webp" }
    ],
    who: "studio days when a hoodie feels too casual and a blazer too much.",
    blurb: "A cream cotton-twill chore jacket. The Terac lockup embroidered at the chest, a Studios 01 concept tab on the pocket, and Professionally curious. with fine blue arcs across the back.",
    facts: ["Cotton twill", "Embroidered chest lockup", "Printed back", "Three patch pockets"]
  },
  {
    id: "zip-hoodie", cat: "hoodies", name: "Arc Zip Hoodie", type: "hoodie", group: "Black Series", price: 3599,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Black Series",
    images: [
      { label: "Front", src: "img/ziphoodie-front.webp" },
      { label: "Back", src: "img/ziphoodie-back.webp" },
      { label: "Front and back", src: "img/ziphoodie-pair.webp" }
    ],
    who: "layering over anything; zip it open and the arcs still show on the back.",
    blurb: "Heavy black fleece zip hoodie. The shell mark in Terac Blue at the chest and a blue tick on the cuff; Terac Studios in white with sweeping blue arcs across the back.",
    facts: ["Heavy fleece", "Metal zip", "Embroidered chest mark", "Printed back"]
  },
  {
    id: "quarter-zip", cat: "hoodies", name: "Orbital Quarter-Zip", type: "crew", group: "Black Series", price: 3299,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Black Series",
    images: [{ label: "Front", src: "img/quarterzip.webp" }],
    who: "cold offices and early flights: a collar you can zip up.",
    blurb: "A black fleece quarter-zip with a stand collar. The Terac Studios lockup at the chest, a blue line inside the collar, and two blue orbits crossing the front.",
    facts: ["Heavy fleece", "Metal quarter zip", "Embroidered chest lockup", "Ribbed cuffs and hem"]
  },
  {
    id: "series-tee", cat: "tees", name: "Series Tee", type: "tee", group: "Black Series", price: 1699,
    colour: "White", swatch: "#ffffff", sizes: SIZES, tag: "Black Series",
    images: [
      { label: "On body", src: "img/bs-tee.webp" },
      { label: "Full look", src: "img/bs-tee-full.webp", pos: "50% 30%" }
    ],
    who: "summer events: the frame print reads from across a hall.",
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
    who: "layering over a shirt when a hoodie feels too casual.",
    blurb: "A washed black crewneck sweatshirt with the frame print, a blue mark at the chest and ribbed cuffs and hem.",
    facts: ["Relaxed fit", "Ribbed cuffs and hem", "Sleeve print"]
  },
  {
    id: "contour-hoodie", cat: "hoodies", name: "Contour Hoodie", type: "hoodie", group: "Core", price: 3299,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Front print",
    images: [{ label: "On body", src: "img/hoodie-contour.webp" }],
    who: "cold studio mornings; the contour lines nod to maps and sketches.",
    blurb: "A black oversized hoodie with the lockup at the chest and fine blue contour lines flowing across the pocket, finished with a blue woven hem tag.",
    facts: ["Oversized fit", "Kangaroo pocket", "Contour line print", "Blue woven hem tag"]
  },
  {
    id: "arc-crew", cat: "hoodies", name: "Arc Crew", type: "crew", group: "Core", price: 2599,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Front print",
    images: [{ label: "On body", src: "img/crew-arc.webp" }],
    who: "cream days: a crew neck that pairs with the Arc Tee and the tote.",
    blurb: "A relaxed cream crewneck with the lockup at the chest, one fine blue arc and a solid Terac Blue quarter circle at the hem.",
    facts: ["Relaxed fit", "Ribbed cuffs and hem", "Embroidered chest lockup"]
  },
  {
    id: "series-cap", cat: "accessories", name: "Series Cap", type: "accessory", group: "Black Series", price: 999,
    colour: "Black", swatch: "#1b1f33", sizes: ONE, tag: "Black Series",
    images: [{ label: "Front", src: "img/acc-cap-black.webp" }],
    who: "the whole team: one size, one mark, works with every piece.",
    blurb: "Black six-panel cap with the shell mark embroidered in Terac Blue on the front, and a matching blue under-seam.",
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
    who: "sunny walks to the venue; low profile, cream, one small mark.",
    blurb: "Cream five-panel cap with the embroidered Terac Studios lockup, perforated side panel and a blue woven label.",
    facts: ["One size, adjustable strap", "Embroidered mark", "Metal strap clip", "Blue woven label"]
  },
  {
    id: "blue-brim-cap", cat: "accessories", name: "Blue-Brim Cap", type: "accessory", group: "Accessories", price: 899,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Embroidered",
    images: [{ label: "Side", src: "img/cap-blue.webp", pos: "45% 50%" }],
    who: "anyone who wants one flash of Terac Blue at the edge of an outfit.",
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
    who: "carrying a laptop, a notebook and lunch in one bag.",
    blurb: "Heavy natural canvas tote. Design. Build. Experience. above a large blue orbit print.",
    facts: ["Natural canvas", "Stitched handles", "Printed front"]
  },
  {
    id: "tote-iterate", cat: "accessories", name: "Create Build Iterate Tote", type: "accessory", group: "Tote Series", price: 899,
    colour: "Natural and Terac Blue", swatch: "linear-gradient(135deg,#0a06f7 50%,#efe6da 50%)", sizes: ONE, tag: "Loud line",
    images: [{ label: "Front", src: "img/tote-iterate.webp" }],
    who: "designers who want their process on their shoulder.",
    blurb: "Create, build, iterate in tall condensed type, with Terac Blue arcs, a blue handle and the lockup at the top corner.",
    facts: ["Natural canvas, 12 oz", "One blue handle", "Two-colour screen print"]
  },
  {
    id: "tote-cobalt", cat: "accessories", name: "Cobalt Type Tote", type: "accessory", group: "Tote Series", price: 899,
    colour: "Natural and Terac Blue", swatch: "linear-gradient(135deg,#0a06f7 50%,#efe6da 50%)", sizes: ONE, tag: "Loud line",
    images: [{ label: "Front", src: "img/tote-cobalt.webp" }],
    who: "the boldest bag in the room: the name, huge, running up the side.",
    blurb: "TERAC set on a slant in giant cobalt letters, with Design, Build, Launch stacked beside it and a black quarter circle at the corner.",
    facts: ["Natural canvas, 12 oz", "Gusseted base", "Two-colour screen print"]
  },
  {
    id: "tote-wave", cat: "accessories", name: "Wave Tote", type: "accessory", group: "Tote Series", price: 799,
    colour: "Natural and Terac Blue", swatch: "linear-gradient(135deg,#0a06f7 50%,#efe6da 50%)", sizes: ONE, tag: "Loud line",
    images: [{ label: "Front", src: "img/tote-wave.webp" }],
    who: "everyday carry; the blue wave hides scuffs at the base.",
    blurb: "TERAC STUDIO in black over a sweeping Terac Blue wave with fine white contour lines and Design, Build, Create at the hem.",
    facts: ["Natural canvas, 12 oz", "Flat base", "Two-colour screen print"]
  },
  {
    id: "tote-orbit", cat: "accessories", name: "Orbit Tote", type: "accessory", group: "Tote Series", price: 799,
    colour: "Natural and Terac Blue", swatch: "linear-gradient(135deg,#0a06f7 50%,#efe6da 50%)", sizes: ONE, tag: "Loud line",
    images: [{ label: "Front", src: "img/tote-orbit.webp" }],
    who: "the walk to the venue, with a notebook and a laptop inside.",
    blurb: "TERAC with a blue underline, an orbit line with a single dot, and stacked blue arcs meeting a black corner.",
    facts: ["Natural canvas, 12 oz", "Flat base", "Two-colour screen print"]
  },
  {
    id: "tote-block", cat: "accessories", name: "Studio Block Tote", type: "accessory", group: "Tote Series", price: 799,
    colour: "Natural and Terac Blue", swatch: "linear-gradient(135deg,#0a06f7 50%,#efe6da 50%)", sizes: ONE, tag: "Loud line",
    images: [{ label: "Front", src: "img/tote-block.webp" }],
    who: "people who like the shapes more than the words.",
    blurb: "TERAC STUDIO beside a solid blue quarter circle, two stacked half moons and a big arc running off the edge.",
    facts: ["Natural canvas, 12 oz", "Flat base", "Two-colour screen print"]
  },
  {
    id: "tote-arc-stack", cat: "accessories", name: "Arc Stack Tote", type: "accessory", group: "Tote Series", price: 799,
    colour: "Natural and Terac Blue", swatch: "linear-gradient(135deg,#0a06f7 50%,#efe6da 50%)", sizes: ONE, tag: "Loud line",
    images: [{ label: "Front", src: "img/tote-arc-stack.webp" }],
    who: "a tote that matches the sticker sheet piece for piece.",
    blurb: "TERAC STUDIO with half-moon stack, a blue quarter dome and nested arcs, plus a small woven mark tag on the side seam.",
    facts: ["Natural canvas, 12 oz", "Woven side tag", "Two-colour screen print"]
  },
  {
    id: "hardcover-notebook", cat: "accessories", name: "Hardcover Notebook", type: "accessory", group: "Accessories", price: 699,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Elastic closure",
    images: [
      { label: "Arc cover", src: "img/notebook-arc.webp" },
      { label: "Tagline cover", src: "img/notebook-tagline.webp" }
    ],
    who: "sketching ideas in a crit or a workshop.",
    blurb: "Cream hardcover notebook with a blue elastic band and ribbon marker. Two covers: the arc print, or the tagline, Get paid for your expertise.",
    facts: ["Hardcover", "Blue elastic closure", "Ribbon marker", "Printed cover"]
  },
  {
    id: "laptop-sleeve", cat: "accessories", name: "Laptop Sleeve", type: "accessory", group: "Accessories", price: 1299,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Zip sleeve",
    images: [{ label: "Front", src: "img/sleeve.webp" }],
    who: "slipping a laptop into any bag without scratches.",
    blurb: "Soft cream zip sleeve with the Terac Studios lockup, a dot grid and the blue orbit print in the corner.",
    facts: ["Zip closure", "Black zip pull", "Printed front"]
  },
  {
    id: "laptop-bag", cat: "accessories", name: "Laptop Bag", type: "accessory", group: "Accessories", price: 2199,
    colour: "Cream", swatch: "#efe6da", sizes: ONE, tag: "Shoulder strap",
    images: [{ label: "Front", src: "img/bag.webp" }],
    who: "carrying a laptop to meetings without looking like a backpack.",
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
    who: "long build days; steel keeps water cold for hours.",
    blurb: "Cream bottle with a steel lid and carry loop. Mark, wordmark and a blue orbit line wrapped around the body.",
    facts: ["Steel lid with loop", "Printed body"]
  },
  {
    id: "lanyard-badge", cat: "accessories", name: "Lanyard + Badge", type: "accessory", group: "Accessories", price: 399,
    colour: "Blue", swatch: "#0a06f7", sizes: ONE, tag: "Studios 01",
    images: [{ label: "Front", src: "img/lanyard.webp" }],
    who: "event days: your name and the mark at chest height.",
    blurb: "Terac Blue woven lanyard with the lockup repeated down both straps, a metal clip and a printed badge card.",
    facts: ["Woven lanyard", "Metal swivel clip", "Printed badge card"]
  },
  {
    id: "official-sticker-sheet", cat: "stickers", name: "Official Sticker Sheet", type: "accessory", group: "Accessories", price: 349,
    colour: "Multi", swatch: "linear-gradient(135deg,#0a06f7 50%,#f7f6f2 50%)", sizes: ONE, tag: "Sheet 01",
    images: [{ label: "Sheet", src: "img/stk-official.webp" }, { label: "Close-up", src: "img/stk-official-close.webp" }],
    who: "people whose laptop already says too much: Too many tabs, In review, Ship it.",
    blurb: "Sheet 01: work-life jokes in Terac Blue line art. Too many tabs, This meeting could've been a form, Powered by chai, Orbital chaos, Paid studies only, Get paid for your expertise, and the shell mark in sunglasses.",
    facts: ["18 die-cut stickers", "Matte vinyl, white border", "Sheet 01 of 02"]
  },
  {
    id: "illustration-sticker-sheet", cat: "stickers", name: "Illustration Sticker Sheet", type: "accessory", group: "Accessories", price: 349,
    colour: "Multi", swatch: "linear-gradient(135deg,#0a06f7 50%,#f7f6f2 50%)", sizes: ONE, tag: "Sheet 02",
    images: [{ label: "Sheet", src: "img/stk-illustration.webp" }, { label: "Close-up", src: "img/stk-illustration-close.webp" }],
    who: "researchers and designers: Research goblin, Ask better questions, Verified expert.",
    blurb: "Sheet 02, the illustration edition: the shell mark as a little character. Research goblin, Cafe mode, Deep work club, Trust the process, Bug? feature., Form first and No more generic swag.",
    facts: ["18 die-cut stickers", "Matte vinyl, white border", "Sheet 02 of 02"]
  },
  {
    id: "geometric-sticker-sheet", cat: "stickers", name: "Geometric Sticker Sheet", type: "accessory", group: "Accessories", price: 349,
    colour: "Multi", swatch: "linear-gradient(135deg,#0a06f7 50%,#f7f6f2 50%)", sizes: ONE, tag: "20 stickers",
    images: [{ label: "Sheet", src: "img/stk-geometric.webp" }],
    who: "anyone with a Tote Series bag: the same shapes, small enough for a laptop.",
    blurb: "Twenty die-cut stickers from the tote graphics: half moons, arcs, a clover, a globe, pills and wordmarks in Terac Blue, black and cream.",
    facts: ["20 die-cut stickers", "Matte vinyl", "Matches the Tote Series"]
  },
  {
    id: "mark-sticker", cat: "stickers", name: "Shell Mark Sticker", type: "accessory", group: "Accessories", price: 99,
    colour: "Blue", swatch: "#0a06f7", sizes: ONE, tag: "Die-cut",
    images: [{ label: "Sticker", src: "img/stk-mark.webp" }],
    who: "anywhere one small mark fits: a phone case, a bottle, a notebook.",
    blurb: "A round Terac Blue sticker with the shell mark in white. Laptop-lid size.",
    facts: ["Round die-cut", "Matte vinyl", "7 cm"]
  },
  {
    id: "paid-sticker", cat: "stickers", name: "Get Paid Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "White", swatch: "#ffffff", sizes: ONE, tag: "Die-cut",
    images: [{ label: "Sticker", src: "img/stk-paid.webp" }],
    who: "people who get paid for their expertise, and want to say it.",
    blurb: "The tagline as a sticker: Get paid for your expertise, cut to the letter shapes with a white border.",
    facts: ["Contour cut", "Matte vinyl", "10 cm wide"]
  },
  {
    id: "logo-sticker", cat: "stickers", name: "Lockup Sticker", type: "accessory", group: "Accessories", price: 99,
    colour: "White", swatch: "#ffffff", sizes: ONE, tag: "Die-cut",
    images: [{ label: "Sticker", src: "img/stk-logo.webp" }],
    who: "the full lockup on a laptop lid.",
    blurb: "The Terac Studios lockup, blue mark and black type, cut out with a white border.",
    facts: ["Contour cut", "Matte vinyl", "9 cm wide"]
  },
  {
    id: "creative-sticker-pack", cat: "stickers", name: "Creative Sticker Pack", type: "accessory", group: "Accessories", price: 399,
    colour: "Multi", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "20 stickers",
    images: [{ label: "Pack", src: "img/stk-creative.webp" }, { label: "Close-up", src: "img/stk-creative-close.webp" }],
    who: "builders who want the brand everywhere: laptop, bottle, notebook, phone.",
    blurb: "Twenty loose die-cut stickers: the lockup, Build Create Ship, an astronaut on a laptop, Dream Build Repeat, Ideas into Impact, a rocket, a smiling planet, Keep Building! and Innovate Together.",
    facts: ["20 die-cut stickers", "Matte vinyl, white border", "Loose pack, no sheet"]
  },
  {
    id: "astronaut-sticker", cat: "stickers", name: "Astronaut Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From the Creative Pack",
    images: [{ label: "Sticker", src: "img/stk-astronaut.webp" }],
    who: "anyone working somewhere far from the office.",
    blurb: "An astronaut sitting cross-legged with a laptop that carries the shell mark, with two blue sparkles.",
    facts: ["Die-cut, 7 cm tall", "Matte vinyl, white border", "Also in the Creative Sticker Pack"]
  },
  {
    id: "keepbuilding-sticker", cat: "stickers", name: "Keep Building Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From the Creative Pack",
    images: [{ label: "Sticker", src: "img/stk-keepbuilding.webp" }],
    who: "the last hour of a hackathon.",
    blurb: "Keep Building! in a speech bubble with a blue underline and three burst lines.",
    facts: ["Die-cut, 8 cm wide", "Matte vinyl, white border", "Also in the Creative Sticker Pack"]
  },
  {
    id: "tabs-sticker", cat: "stickers", name: "Too Many Tabs Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From Sheet 01",
    images: [{ label: "Sticker", src: "img/stk-tabs.webp" }],
    who: "anyone with forty tabs open right now.",
    blurb: "A stack of browser windows, the front one in Terac Blue, with a cursor clicking on Too many tabs.",
    facts: ["Die-cut, 8 cm wide", "Matte vinyl, white border", "Also on Sticker Sheet 01"]
  },
  {
    id: "chaos-sticker", cat: "stickers", name: "Orbital Chaos Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From Sheet 01",
    images: [{ label: "Sticker", src: "img/stk-chaos.webp" }],
    who: "the middle of a project, when everything is in motion.",
    blurb: "Orbital chaos in heavy italics, circled by two blue orbits, a planet dot and two sparkles.",
    facts: ["Die-cut, 9 cm wide", "Matte vinyl, white border", "Also on Sticker Sheet 01"]
  },
  {
    id: "chai-sticker", cat: "stickers", name: "Powered by Chai Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From Sheet 01",
    images: [{ label: "Sticker", src: "img/stk-chai.webp" }],
    who: "the chai break that fixes the design.",
    blurb: "A steaming mug with the shell mark on it and Powered by chai underneath.",
    facts: ["Die-cut, 7 cm tall", "Matte vinyl, white border", "Also on Sticker Sheet 01"]
  },
  {
    id: "goblin-sticker", cat: "stickers", name: "Research Goblin Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From Sheet 02",
    images: [{ label: "Sticker", src: "img/stk-goblin.webp" }],
    who: "researchers who go three papers deep before lunch.",
    blurb: "The shell mark as a little character, frowning at a laptop behind a stack of books.",
    facts: ["Die-cut, 8 cm wide", "Matte vinyl, white border", "Also on Sticker Sheet 02"]
  },
  {
    id: "cafe-sticker", cat: "stickers", name: "Cafe Mode Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From Sheet 02",
    images: [{ label: "Sticker", src: "img/stk-cafe.webp" }],
    who: "working from a cafe, sunglasses on.",
    blurb: "The mark character in sunglasses, lounging on a blue beanbag with a Terac mug.",
    facts: ["Die-cut, 8 cm wide", "Matte vinyl, white border", "Also on Sticker Sheet 02"]
  },
  {
    id: "swag-sticker", cat: "stickers", name: "No More Generic Swag Sticker", type: "accessory", group: "Accessories", price: 129,
    colour: "Blue and white", swatch: "linear-gradient(135deg,#0a06f7 50%,#ffffff 50%)", sizes: ONE, tag: "From Sheet 02",
    images: [{ label: "Sticker", src: "img/stk-swag.webp" }],
    who: "merch that people actually keep.",
    blurb: "No more generic swag, in a hand-drawn cloud with sparkles and a blue underline.",
    facts: ["Die-cut, 9 cm wide", "Matte vinyl, white border", "Also on Sticker Sheet 02"]
  },
  {
    id: "travel-cup", cat: "accessories", name: "Travel Cup", type: "accessory", group: "Accessories", price: 699,
    colour: "White", swatch: "#ffffff", sizes: ONE, tag: "Lidded",
    images: [{ label: "Front", src: "img/acc-cup.webp" }],
    who: "the coffee run between sessions.",
    blurb: "A white double-wall travel cup with a black push lid, the Terac Studios lockup and fine blue arcs around the base.",
    facts: ["Double wall", "Push lid", "350 ml"]
  },
  {
    id: "tech-organizer", cat: "accessories", name: "Tech Organizer", type: "accessory", group: "Black Series", price: 1199,
    colour: "Black", swatch: "#111111", sizes: ONE, tag: "Black Series",
    images: [{ label: "Front", src: "img/acc-organizer.webp", pos: "50% 50%" }],
    who: "chargers, cables and a mouse in one zip, for working from anywhere.",
    blurb: "A black zip pouch for cables, chargers and a mouse. Blue zip, blue arcs in the corner and the lockup on the front.",
    facts: ["Blue zip", "Side carry loop", "Padded"]
  },
  {
    id: "black-sleeve", cat: "accessories", name: "Black Laptop Sleeve", type: "accessory", group: "Black Series", price: 1399,
    colour: "Black", swatch: "#111111", sizes: ONE, tag: "Black Series",
    images: [
      { label: "Front", src: "img/acc-sleeve-black.webp" },
      { label: "With laptop", src: "img/acc-sleeve-black-2.webp" }
    ],
    who: "Black Series fans who want the sleeve to match the bag.",
    blurb: "A padded black sleeve with a blue pull strap, a dot grid and blue arcs. Fits a 14-inch laptop.",
    facts: ["Padded", "Blue zip pull", "Fits 14 inch"]
  },
  {
    id: "sling-bag", cat: "accessories", name: "Sling Bag", type: "accessory", group: "Black Series", price: 1899,
    colour: "Black", swatch: "#111111", sizes: ONE, tag: "Black Series",
    images: [{ label: "Front", src: "img/acc-sling.webp", pos: "50% 45%" }],
    who: "phone, keys and cards on the move, hands free.",
    blurb: "A black sling with a Terac Blue strap and zip, a front buckle pocket and the lockup at the top.",
    facts: ["Blue adjustable strap", "Buckle front pocket", "Water-resistant"]
  },
  {
    id: "silk-scarf", cat: "accessories", name: "Silk Scarf", type: "accessory", group: "Accessories", price: 1299,
    colour: "Black and cream", swatch: "linear-gradient(135deg,#111 50%,#efe6da 50%)", sizes: ONE, tag: "Printed silk",
    images: [
      { label: "Folded", src: "img/acc-scarf.webp" },
      { label: "Knotted", src: "img/acc-scarf-2.webp" }
    ],
    who: "a dressier way to wear the arcs, at the neck or on a bag strap.",
    blurb: "A square silk scarf in black and cream with fine blue contour lines, a Terac Blue edge and the shell mark in one corner.",
    facts: ["Silk twill", "Blue rolled edge", "70 x 70 cm"]
  },
  {
    id: "keychain", cat: "accessories", name: "Orbit Keychain", type: "accessory", group: "Accessories", price: 349,
    colour: "Black and blue", swatch: "#0a06f7", sizes: ONE, tag: "Metal",
    images: [{ label: "Front", src: "img/acc-keychain.webp" }],
    who: "keys and a small daily reminder of the brand.",
    blurb: "A black metal keyring with a round charm, a blue enamel tag, a star and a tag engraved with the shell mark.",
    facts: ["Metal and enamel", "Four charms"]
  },

  /* ---------- Dresses ---------- */
  {
    id: "wave-mini-dress", cat: "dresses", name: "Wave Mini Dress", type: "dress", group: "Black Series", price: 2699,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-short-front.webp" },
      { label: "Back", src: "img/dress-short-back.webp" }
    ],
    who: "demo days and talks, smart enough for a stage and easy to move in.",
    blurb: "A black skater dress with short sleeves. The Terac Studios lockup at the chest, the shell mark under a keyhole button at the back, and fine blue wave lines across the skirt.",
    facts: ["Fitted waist, flared skirt", "Back keyhole button", "Embroidered chest lockup", "Wave line print"]
  },
  {
    id: "arc-maxi-dress", cat: "dresses", name: "Arc Maxi Dress", type: "dress", group: "Black Series", price: 3299,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-long-front.webp" },
      { label: "Back", src: "img/dress-long-back.webp" }
    ],
    who: "evening events where the merch should feel like an outfit, not a uniform.",
    blurb: "A floor-length black dress with a notch neck, three-quarter puff sleeves and a tie belt. Blue arcs run down the skirt, and the shell mark sits between the shoulders.",
    facts: ["Full-length skirt", "Tie belt", "Puff sleeves", "Embroidered back mark"]
  },
  {
    id: "panel-shirt-dress", cat: "dresses", name: "Panel Shirt Dress", type: "dress", group: "Black Series", price: 3199,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-shirt-front.webp" },
      { label: "Back", src: "img/dress-shirt-back.webp" }
    ],
    who: "office days: a shirt dress with one bold block of Terac Blue at the hem.",
    blurb: "A long black shirt dress with a button front and a bow at the back. Two blue lines sweep down to a solid Terac Blue panel at the hem.",
    facts: ["Button front", "Back tie bow", "Chest lockup and back mark", "Solid blue hem panel"]
  },
  {
    id: "shirt-dress", cat: "dresses", name: "Cream Shirt Dress", type: "dress", group: "Core", price: 2899,
    colour: "Cream", swatch: "#efe6da", sizes: ["XS", "S", "M", "L", "XL"], tag: "Concept piece",
    images: [
      { label: "Front", src: "img/dress-cream-shirt-front.webp" },
      { label: "Back", src: "img/dress-back.webp" },
      { label: "Belt and print", src: "img/dress-belt.webp" }
    ],
    who: "warm days in the studio; the same blue panel as the black dress, on cream.",
    blurb: "A cream shirt dress with a tie belt. A small shell mark sits between the shoulders, and fine blue lines run down to a solid blue panel at the hem.",
    facts: ["Relaxed fit", "Tie belt", "Embroidered back mark", "Line print to the hem"]
  },
  {
    id: "tee-dress", cat: "dresses", name: "Cream Tee Dress", type: "dress", group: "Core", price: 2499,
    colour: "Cream", swatch: "#efe6da", sizes: ["XS", "S", "M", "L", "XL"], tag: "Concept piece",
    images: [
      { label: "Front", src: "img/dress-cream-tee-front.webp" },
      { label: "Back", src: "img/dress-back-2.webp" }
    ],
    who: "easy summer days: a tee-shaped dress with a matching tote.",
    blurb: "A fitted cream tee dress with puff sleeves, the shell mark at the back of the neck and a blue quarter circle at the hem.",
    facts: ["Puff sleeves", "Back neck mark", "Blue hem print"]
  },
  {
    id: "navy-shirt-dress", cat: "dresses", name: "Navy Wave Shirt Dress", type: "dress", group: "Core", price: 2899,
    colour: "Navy", swatch: "#1c2236", sizes: ["XS", "S", "M", "L", "XL"], tag: "Navy",
    images: [{ label: "Front", src: "img/dress-navy.webp" }],
    who: "client days: a shirt dress that looks sharp and still moves.",
    blurb: "A navy shirt dress with an open collar, short sleeves and a tie waist. The Terac lockup at the chest, and fine blue lines sweeping across the sleeve and the skirt.",
    facts: ["Mid-weight twill", "Tie waist", "Embroidered chest lockup", "Woven neck label"]
  },
  {
    id: "curious-tee", cat: "tees", name: "Curious Tee", type: "tee", group: "Black Series", price: 1699,
    colour: "Black", swatch: "#111111", sizes: SIZES, tag: "Back print",
    images: [
      { label: "Front and back", src: "img/tee-curious.webp" }
    ],
    who: "people who ask one more question in every review.",
    blurb: "A black oversized tee. The Terac lockup small at the chest; on the back, Professionally curious. at the shoulders and two thin blue arcs across the lower back.",
    facts: ["Heavyweight cotton", "Oversized fit", "Printed back", "Matches the Curious Chore Jacket"]
  },
  {
    id: "pocket-tee", cat: "tees", name: "Orbit Pocket Tee", type: "tee", group: "Core", price: 1499,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Embroidered",
    images: [
      { label: "Front", src: "img/tee-pocket.webp" }
    ],
    who: "everyday wear: the quietest tee in the drop.",
    blurb: "A cream heavyweight pocket tee with a dropped shoulder. The shell mark embroidered on the pocket, a thin blue line at each sleeve hem and a blue woven tag on the side seam.",
    facts: ["Heavyweight cotton", "Chest pocket", "Embroidered mark", "Blue side-seam tag"]
  },
  {
    id: "knit-polo-dress", cat: "dresses", name: "Knit Polo Dress", type: "dress", group: "Black Series", price: 2799,
    colour: "Black", swatch: "#111111", sizes: ["XS", "S", "M", "L", "XL"], tag: "Black Series",
    images: [
      { label: "Front", src: "img/dress-knit-polo.webp" }
    ],
    who: "long event days: a dress that feels like a polo shirt.",
    blurb: "A black ribbed-knit polo dress, knee length with short sleeves and a three-button placket. The shell mark in Terac Blue at the chest and one blue line around the hem.",
    facts: ["Ribbed knit", "Polo collar", "Embroidered mark", "Blue hem line"]
  },
  {
    id: "arc-midi-dress", cat: "dresses", name: "Arc Midi Dress", type: "dress", group: "Core", price: 3199,
    colour: "Cream", swatch: "#efe6da", sizes: ["XS", "S", "M", "L", "XL"], tag: "Concept piece",
    images: [
      { label: "Front", src: "img/dress-arc-midi.webp" }
    ],
    who: "talks and evening events, in cream instead of black.",
    blurb: "A cream sleeveless midi dress with a fitted waist. The Terac lockup at the chest, and two fine blue arcs sweeping across the skirt from the hip to the hem.",
    facts: ["Mid-weight cotton", "Fitted waist", "Printed arcs", "Concealed back zip"]
  },
  {
    id: "bomber-jacket", cat: "hoodies", name: "Shell Bomber Jacket", type: "jacket", group: "Core", price: 4299,
    colour: "Cream", swatch: "#efe6da", sizes: SIZES, tag: "Back print",
    images: [
      { label: "Front and back", src: "img/jacket-bomber.webp" }
    ],
    who: "the walk to the venue on a cold morning.",
    blurb: "A cream cotton bomber with black ribbed collar, cuffs and hem. The Terac lockup on the chest; on the back, the shell mark drawn large in blue line art over Terac Studios.",
    facts: ["Cotton shell", "Ribbed trims", "Metal zip", "Printed back"]
  },
  {
    id: "cream-long-dress", cat: "dresses", name: "Cream Long Shirt Dress", type: "dress", group: "Core", price: 3099,
    colour: "Cream", swatch: "#efe6da", sizes: ["XS", "S", "M", "L", "XL"], tag: "Concept piece",
    images: [
      { label: "Front", src: "img/dress-cream-long-front.webp" },
      { label: "Back", src: "img/dress-cream-long-back.webp" }
    ],
    who: "talks and dinners where a long cream shirt dress feels just right.",
    blurb: "A long cream shirt dress with rolled sleeves and a tie belt. The lockup at the chest, blue arcs down the skirt and a solid blue panel at the hem.",
    facts: ["Rolled sleeves", "Tie belt", "Embroidered chest lockup", "Blue hem panel"]
  }
];

/* Shop sections, in the order they appear on the home page */
window.CATS = [
  { id: "tees", name: "T-shirts", order: ["arc-tee", "orbit-tee", "wordmark-tee", "series-tee", "curious-tee", "pocket-tee"], line: "Wear quiet. Oversized cotton tees in cream, black and white.", img: "img/arc-tee.webp", pos: "50% 45%" },
  { id: "hoodies", name: "Hoodies & Jackets", line: "Wear quiet. Heavy fleece hoodies, a zip hoodie, a quarter-zip, two crews, a chore jacket and a bomber.", img: "img/studio-model.webp", pos: "50% 30%",
    order: ["studio-hoodie", "zip-hoodie", "chore-jacket", "series-hoodie", "blue-hoodie", "arc-hoodie", "contour-hoodie", "arc-crew", "series-crew", "wave-hoodie", "quarter-zip", "bomber-jacket"] },
  { id: "dresses", name: "Dresses", line: "Wear quiet. Black dresses and cream concept pieces, each with one line of Terac Blue.", img: "img/dress-long-front.webp", pos: "50% 22%",
    order: ["wave-mini-dress", "shirt-dress", "arc-maxi-dress", "tee-dress", "panel-shirt-dress", "cream-long-dress", "navy-shirt-dress", "arc-midi-dress", "knit-polo-dress"] },
  { id: "stickers", name: "Stickers", line: "Playful. Die-cut stickers one at a time, or a whole sheet.", img: "img/stk-illustration.webp", pos: "50% 50%",
    order: ["official-sticker-sheet", "logo-sticker", "geometric-sticker-sheet", "mark-sticker", "illustration-sticker-sheet", "paid-sticker", "tabs-sticker", "creative-sticker-pack", "goblin-sticker", "chaos-sticker", "astronaut-sticker", "cafe-sticker", "chai-sticker", "keepbuilding-sticker", "swag-sticker"] },
  { id: "accessories", name: "Accessories", line: "Carry loud. Six graphic totes, caps, bags, a scarf, a cup and things for your keys.", img: "img/cap-five.webp", pos: "60% 50%",
    order: ["series-cap", "tote-iterate", "silk-scarf", "travel-cup", "tote-cobalt", "tech-organizer", "five-panel-cap", "tote-wave", "laptop-bag", "water-bottle", "tote-orbit", "sling-bag", "black-sleeve", "tote-block", "blue-brim-cap", "laptop-sleeve", "canvas-tote", "keychain", "tote-arc-stack", "hardcover-notebook", "lanyard-badge"] }
];
