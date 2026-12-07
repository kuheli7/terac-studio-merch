/* Terac Studio: Design notes page. The design system, spec sheets for five hero pieces, and the process.
   Flats are simple line drawings; dashed blue boxes are print or embroidery placements. */
(function () {
  "use strict";
  var INK = "#111111", BLUE = "#0a06f7", CREAM = "#f7f6f2";

  function svg(body, label) {
    return '<svg viewBox="0 0 200 220" role="img" aria-label="' + label + '" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' + body + "</svg>";
  }
  /* a placement box with its size written under it */
  function box(x, y, w, h, text, below) {
    var ty = below ? y + h + 9 : y - 4;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + BLUE + '" stroke-width="1.2" stroke-dasharray="3 2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + ty + '" fill="' + BLUE + '" stroke="none" font-size="7.5" text-anchor="middle" font-family="Geist Mono, monospace">' + text + "</text>";
  }
  function mark(cx, cy, r, col, sw) {
    return '<g fill="none" stroke="' + (col || BLUE) + '" stroke-width="' + (sw || 1.1) + '"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + r * .78 + '"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * .55 + '" ry="' + r * .78 + '"/><path d="M' + (cx - r) + " " + cy + "H" + (cx + r) + '"/></g>';
  }

  var TEE = 'M58 22 L80 14 Q100 30 120 14 L142 22 L180 46 L166 74 L148 64 L148 202 L52 202 L52 64 L34 74 L20 46 Z';
  var HOODIE = 'M64 34 L82 24 Q100 34 118 24 L136 34 L168 62 L184 172 L166 176 L148 98 L148 198 L52 198 L52 98 L34 176 L16 172 L32 62 Z';
  var HOOD = 'M82 24 Q78 4 100 2 Q122 4 118 24 Q100 40 82 24 Z';
  var JACKET = 'M62 30 L84 22 L100 30 L116 22 L138 30 L170 56 L182 186 L164 190 L150 100 L150 200 L50 200 L50 100 L36 190 L18 186 L30 56 Z';
  var DRESS = 'M76 18 L90 12 L100 24 L110 12 L124 18 L152 36 L144 64 L132 58 L130 98 L162 210 L38 210 L70 98 L68 58 L56 64 L48 36 Z';
  var CAP = 'M28 132 Q28 50 100 44 Q172 50 172 132 Z';

  var PIECES = [
    {
      id: "studio-hoodie", name: "Studio Hoodie", sub: "Cream, oversized",
      front: svg('<path d="' + HOODIE + '"/><path d="' + HOOD + '"/><path d="M68 150 H132 L140 186 H60 Z"/><path d="M94 30 V58 M106 30 V58"/>' + mark(118, 70, 6) + box(110, 62, 24, 14, "9 × 4 cm") + '<path d="M60 186 Q96 120 148 110" fill="none" stroke="' + BLUE + '" stroke-width="1.1"/>' + box(60, 108, 88, 78, "arc print 30 cm", true), "Studio Hoodie, front flat"),
      back: svg('<path d="' + HOODIE + '"/><path d="M82 24 Q100 38 118 24" fill="none"/>' + box(92, 30, 16, 8, "label") + '<rect x="40" y="166" width="8" height="6" fill="' + BLUE + '" stroke="none"/>' + box(34, 160, 20, 18, "cuff tag", true), "Studio Hoodie, back flat"),
      rows: [["Fabric", "Brushed cotton fleece, 400 gsm"], ["Chest", "Shell mark + lockup, satin-stitch embroidery, 9 × 4 cm, 8 cm below the neck seam"], ["Front", "Fine arc lines, screen print in Terac Blue, 30 cm wide, ending at the pocket"], ["Trims", "Woven cream neck label; Terac Blue woven tag on the left cuff"], ["Sizes", "S to XXL, oversized block"]]
    },
    {
      id: "chore-jacket", name: "Curious Chore Jacket", sub: "Cream twill, boxy",
      front: svg('<path d="' + JACKET + '"/><path d="M84 22 L78 40 L97 45 L100 30 L103 45 L122 40 L116 22" />' +
        '<path d="M100 45 V200" />' + [60, 84, 108, 132, 156, 180].map(function (y) { return '<circle cx="104" cy="' + y + '" r="1.8" fill="' + INK + '" stroke="none"/>'; }).join("") +
        '<rect x="58" y="72" width="28" height="24"/><path d="M58 80 H86"/><rect x="62" y="74.5" width="20" height="3.5" rx="1.7" fill="' + BLUE + '" stroke="none"/>' +
        '<rect x="56" y="132" width="34" height="40"/><rect x="112" y="132" width="34" height="40"/><path d="M22 176 L40 180 M178 176 L160 180"/>' +
        mark(121, 76, 4) + '<text x="127" y="79" fill="' + INK + '" stroke="none" font-size="7" font-family="Geist, sans-serif">Terac</text>' +
        box(114, 68, 34, 15, "9 × 3 cm") + box(58, 72, 28, 9, "tab 5 × 1 cm"), "Curious Chore Jacket, front flat"),
      back: svg('<path d="' + JACKET + '"/><path d="M84 22 Q100 34 116 22" fill="none"/><path d="M50 56 Q100 62 150 56" fill="none"/>' +
        '<text x="64" y="86" fill="' + INK + '" stroke="none" font-size="8.5" font-family="Geist, sans-serif">Professionally</text><text x="64" y="95" fill="' + INK + '" stroke="none" font-size="8.5" font-family="Geist, sans-serif">curious.</text>' +
        [0, 1, 2].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<circle cx="' + (122 + c * 5) + '" cy="' + (80 + r * 5) + '" r=".7" fill="' + INK + '" stroke="none"/>'; }).join(""); }).join("") +
        '<rect x="64" y="100" width="30" height="5" rx="2.5" fill="' + BLUE + '" stroke="none"/>' +
        '<path d="M66 198 Q72 128 146 116 M80 196 Q110 150 150 150" fill="none" stroke="' + BLUE + '" stroke-width="1.2"/>' +
        box(60, 76, 84, 32, "text block 24 cm wide") + box(58, 112, 92, 86, "arcs 40 cm wide", true), "Curious Chore Jacket, back flat"),
      rows: [["Fabric", "Cotton twill, 10 oz, cream"], ["Chest", "Terac lockup, flat embroidery in Terac Blue and ink, 9 × 3 cm, left chest"], ["Pocket", "Studios 01 concept woven tab in Terac Blue, 5 × 1 cm, on the chest pocket"], ["Back", "Professionally curious. screen printed in ink, 24 cm wide, with a dot grid and a blue pill; two fine blue arcs, 40 cm wide, across the lower back"], ["Trims", "Six tonal buttons, three patch pockets, woven Terac neck label"], ["Sizes", "S to XXL, boxy fit"]]
    },
    {
      id: "panel-shirt-dress", name: "Panel Shirt Dress", sub: "Black, full length",
      front: svg('<path d="' + DRESS + '" fill="#2a2a2e"/><path d="M90 12 L100 30 L110 12" fill="none" stroke="' + CREAM + '"/><path d="M100 30 V98" stroke="' + CREAM + '" stroke-dasharray="1 5"/><path d="M70 98 H130" stroke="' + CREAM + '"/>' + mark(114, 44, 4) + box(106, 38, 22, 12, "8 × 3 cm") + '<path d="M118 210 L158 196 L162 210 Z" fill="' + BLUE + '" stroke="none"/><path d="M56 204 Q110 178 150 170" fill="none" stroke="' + BLUE + '" stroke-width="1.1"/>' + box(112, 180, 50, 30, "hem panel 22 cm", true), "Panel Shirt Dress, front flat"),
      back: svg('<path d="' + DRESS + '" fill="#2a2a2e"/><path d="M70 98 H130" stroke="' + CREAM + '"/><path d="M92 98 L84 124 M108 98 L116 124" stroke="' + CREAM + '"/>' + mark(100, 34, 5) + box(90, 26, 20, 16, "5 cm"), "Panel Shirt Dress, back flat"),
      rows: [["Fabric", "Mid-weight crepe, 220 gsm, black"], ["Chest", "Lockup, embroidery, white type and Terac Blue mark, 8 × 3 cm"], ["Back", "Shell mark, 5 cm, centred 6 cm below the collar"], ["Hem", "Two blue lines into a solid Terac Blue panel, 22 cm, right side; print or appliqué"], ["Sizes", "XS to XL, button front, back tie"]]
    },
    {
      id: "series-cap", name: "Series Cap", sub: "Black, six-panel",
      front: svg('<path d="' + CAP + '" fill="#1b1f33"/><path d="M28 132 Q100 112 172 132 Q100 176 28 132 Z" fill="#1b1f33"/><path d="M100 44 V132" stroke="#3a3f58"/>' + mark(100, 92, 16, "#5b63ff", 2) + box(80, 76, 40, 32, "6.5 cm", true), "Series Cap, front flat"),
      back: svg('<path d="' + CAP + '" fill="#1b1f33"/><path d="M78 132 Q100 104 122 132" fill="' + CREAM + '"/><rect x="92" y="114" width="16" height="6" fill="' + BLUE + '" stroke="none"/>' + box(86, 106, 28, 18, "strap tag"), "Series Cap, back flat"),
      rows: [["Fabric", "Cotton twill, structured six-panel"], ["Front", "Shell mark, raised embroidery in Terac Blue, 6.5 cm"], ["Back", "Blue woven tag above the metal slider"], ["Sizes", "One size, adjustable strap"]]
    },
    {
      id: "tote-wave", name: "Wave Tote", sub: "Natural canvas, loud line",
      front: svg('<path d="M74 72 C74 12 126 12 126 72" fill="none" stroke-width="7"/><path d="M74 72 C74 12 126 12 126 72" fill="none" stroke="' + CREAM + '" stroke-width="4"/><rect x="40" y="70" width="120" height="140"/>' +
        '<path d="M41 209 V184 Q86 184 106 150 Q124 118 159 110 V209 Z" fill="' + BLUE + '" stroke="none"/>' +
        '<path d="M120 209 Q128 160 159 140 M132 209 Q138 170 159 156 M144 209 Q148 182 159 172" fill="none" stroke="#fff" stroke-width="1"/>' +
        '<text x="50" y="96" fill="' + INK + '" stroke="none" font-size="15" font-weight="800" font-family="Sofia Sans Extra Condensed, sans-serif">TERAC</text><text x="50" y="111" fill="' + INK + '" stroke="none" font-size="15" font-weight="800" font-family="Sofia Sans Extra Condensed, sans-serif">STUDIO</text>' +
        box(46, 82, 40, 33, "type 11 cm") + box(44, 106, 112, 100, "print area 34 × 30 cm", true), "Wave Tote, front flat"),
      back: svg('<path d="M74 72 C74 12 126 12 126 72" fill="none" stroke-width="7"/><path d="M74 72 C74 12 126 12 126 72" fill="none" stroke="' + CREAM + '" stroke-width="4"/><rect x="40" y="70" width="120" height="140"/><text x="100" y="144" fill="#8a8a8a" stroke="none" font-size="8" text-anchor="middle" font-family="Geist Mono, monospace">PLAIN BACK</text>', "Wave Tote, back flat"),
      rows: [["Fabric", "Natural cotton canvas, 12 oz"], ["Size", "38 × 42 cm body, 66 cm handles"], ["Front", "Two-colour screen print: Terac Blue 072 C and ink. Print area 34 × 30 cm; the wave runs into the bottom seam"], ["Type", "TERAC STUDIO in Sofia Sans Extra Condensed, 11 cm wide; Design / Build / Create knocked out of the blue in Geist Mono"], ["Back", "Plain, so the bag reads from one side only"]]
    }
  ];

  var BOARDS = [
    ["a01", "Terac Drop 01", "Opinions are legal tender."],
    ["a03", "Sticker pack", "Banknotes, seals, stamps."],
    ["a04", "Tote and cap", "Ask me anything. It depends."]
  ];

  var RULES = [
    ["Wear quiet, carry loud", "Clothes stay quiet: the lockup at the left chest, the mark at the back neck, one line of Terac Blue at the hem. Totes and stickers carry the volume: big type and big blocks of blue."],
    ["One mark, everywhere", "The shell mark is on every piece and is never redrawn. At least 1.8 cm, with clear space of half its width. On the illustrated stickers it gets a face but keeps its shape."],
    ["Two grounds", "Cream for the Core line, ink black for the Black Series. The brand kit's 60% cream, 30% blue, 10% ink is the balance across the whole drop, not on each piece."],
    ["Three volumes", "Quiet for what you wear every day. Loud for what you carry, so the brand reads across a room. Playful for stickers, because people choose them to show off."]
  ];

  var COLOURS = [
    ["Terac Blue", "#0A06F7", "Pantone 072 C, same as the A01, A03 and A04 boards; confirm on a strike-off", BLUE],
    ["Ink", "#111111", "Pantone Black 6 C", INK],
    ["Cream", "#F7F6F2", "Natural / ecru base fabric", CREAM]
  ];

  window.TeracSpecIds = PIECES.map(function (p) { return p.id; });

  window.TeracNotes = function () {
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var rules = RULES.map(function (r, i) {
      return '<li class="rule reveal" style="--d:' + i + '"><span class="rule__n">0' + (i + 1) + '</span><h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p></li>';
    }).join("");
    var colours = COLOURS.map(function (c) {
      return '<li class="swatch-row"><i style="background:' + c[3] + '"></i><b>' + esc(c[0]) + '</b><code>' + c[1] + '</code><span>' + esc(c[2]) + '</span></li>';
    }).join("");
    var byId = {}; (window.PRODUCTS || []).forEach(function (x) { byId[x.id] = x; });
    var photo = function (id) { var x = byId[id]; return x && x.images && x.images[0] ? x.images[0].src : ""; };
    var RANGE = ["studio-hoodie", "chore-jacket", "curious-tee", "wave-mini-dress", "tote-iterate", "official-sticker-sheet"];
    var range = RANGE.filter(function (id) { return byId[id]; }).map(function (id) {
      var x = byId[id];
      return '<a class="range__item reveal" href="#/p/' + id + '"><img src="' + photo(id) + '" alt="' + esc(x.name) + '" loading="lazy"><span>' + esc(x.name) + '</span></a>';
    }).join("");
    var specs = PIECES.map(function (p) {
      return '<article class="spec reveal" id="spec-' + p.id + '">' +
        '<header class="spec__head"><div><h3>' + esc(p.name) + '</h3><p class="label">' + esc(p.sub) + '</p></div><a class="spec__shop" href="#/p/' + p.id + '">See the piece →</a></header>' +
        '<div class="spec__flats">' + (photo(p.id) ? '<figure class="spec__photo"><img src="' + photo(p.id) + '" alt="' + esc(p.name) + '" loading="lazy"><figcaption>Render</figcaption></figure>' : '') + '<figure>' + p.front + '<figcaption>Front</figcaption></figure><figure>' + p.back + '<figcaption>Back</figcaption></figure></div>' +
        '<table class="spec__table"><tbody>' + p.rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join("") + '</tbody></table>' +
        '</article>';
    }).join("");
    return '<div class="page notes">' +
      '<a class="back" href="#/" data-route="/">← Home</a>' +
      '<header class="cat-head"><p class="label"><i class="dot"></i>Drop 001 <span class="sep">/</span> Design notes</p><h1>Design notes</h1>' +
      '<p class="cat-head__line">Where the idea came from, the rules every piece follows, spec sheets for five hero pieces, and how the drop came together.</p>' +
      '<button class="btn btn--ink notes__print" type="button" onclick="window.print()">Print spec sheets <span class="arrow" aria-hidden="true">→</span></button>' +
      '<nav class="chips" aria-label="On this page"><a class="chip-link" href="#/notes" data-jump="notes-concept">The concept</a><a class="chip-link" href="#/notes" data-jump="notes-system">The system</a><a class="chip-link" href="#/notes" data-jump="notes-specs">Spec sheets</a><a class="chip-link" href="#/notes" data-jump="notes-process">Process</a></nav></header>' +

      '<section class="notes__block" id="notes-concept"><h2>The concept</h2>' +
      '<p class="notes__lead notes__lead--wide">Terac pays people for what they know, so the event boards treat opinions as currency: <b>Opinions are legal tender.</b> The tote, cap and stickers are printed like banknotes, with guilloche lace, a serial number and a $150/HR note. From across a room it is plain merch; up close it is money. This shop takes that idea to a full drop, <b>Wear your expertise</b>: what you know is worth wearing.</p>' +
      '<div class="boards">' + BOARDS.map(function (b) { return '<figure class="board reveal"><img src="img/board-' + b[0] + '.webp" alt="' + b[0].toUpperCase() + ' board: ' + b[2] + '" width="1440" height="810" loading="lazy"><figcaption><b>' + b[0].toUpperCase() + ' ' + b[1] + '</b> ' + b[2] + '</figcaption></figure>'; }).join("") + '</div>' +
      '<p class="notes__small">These three boards were made at Terac Studios 01 for the cards A01, A03 and A04. The shop grew out of them after the event.</p>' +
      '<h3 class="notes__sub">The range now</h3><p class="notes__small">One piece from each section of the current drop: 63 pieces in all.</p><div class="range">' + range + '</div></section>' +
      '<section class="notes__block" id="notes-system"><h2>The system</h2><ol class="rules">' + rules + '</ol>' +
      '<h3 class="notes__sub">Colour</h3><ul class="swatch-list">' + colours + '</ul>' +
      '<h3 class="notes__sub">Type</h3><p class="notes__type"><span class="t-display">Sofia Sans Extra Condensed</span> for headlines, <span class="t-text">Geist</span> for text, <span class="t-mono">Geist Mono</span> for labels and tags.</p></section>' +

      '<section class="notes__block" id="notes-specs"><h2>Spec sheets</h2><p class="notes__lead">Dashed blue boxes are print or embroidery placements. Sizes are artwork sizes. Garment measurements are set on the first fit sample.</p><div class="specs">' + specs + '</div></section>' +

      '<section class="notes__block" id="notes-process"><h2>Process</h2><ol class="rules steps">' +
      '<li class="rule reveal" style="--d:0"><span class="rule__n">01</span><h3>Brief to system</h3><p>Started from the Terac brand kit: Terac Blue, cream, ink and the shell mark. Set rules for the clothes first: one mark, one line of blue. When the totes and sticker sheets came in much bolder, I kept them and widened the rules into three volumes instead of cutting the strongest pieces.</p></li>' +
      '<li class="rule reveal" style="--d:1"><span class="rule__n">02</span><h3>Generate, then edit hard</h3><p>Concept renders were made with AI image tools from written briefs. Many came back with the name misspelled as "Terrac" or with the wrong mark, so every product photo here was corrected by hand to the real Terac Studios lockup and shell mark.</p></li>' +
      '<li class="rule reveal" style="--d:2"><span class="rule__n">03</span><h3>Cut what did not fit</h3><p>Left out the mechanical keyboards and the acrylic sculpture: desk objects, not merch people wear or carry. Skipped the navy lanyard because the misspelled text on its strap could not be corrected cleanly. Dropped a pixelated filter on the film and cut repeated sections from the home page.</p></li>' +
      '<li class="rule reveal" style="--d:3"><span class="rule__n">04</span><h3>Sell it, not just show it</h3><p>Built the drop as a working shop: five sections, product pages, cart and an order request, so the range can be judged the way a customer meets it.</p></li>' +
      '</ol><p class="notes__ai">Product photos and the film are AI-generated concept renders. The design system, selection, art direction and corrections are the designer\'s own. The film still shows the old misspelled name in places.</p></section>' +
      '</div>';
  };
})();
