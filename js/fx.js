/* Terac Studio: motion layer. Film zoom, Black Series reel, card tilt, hotspots, pause-motion.
   Everything here is decoration: the shop works without it, and it all stops under reduced motion. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var wide = window.matchMedia("(min-width: 961px)");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var STILL_KEY = "terac-still";

  var still = reduce.matches;
  try { if (localStorage.getItem(STILL_KEY) === "1") still = true; } catch (e) {}

  /* ---------- film hero ---------- */
  var film = $("#film"), head = $(".film__head"), video = $("#filmVideo"), filmSeen = false;
  function measureFilm() {
    if (!film || !head || film.offsetParent === null) return;
    film.style.setProperty("--ft", Math.round(head.offsetTop + head.offsetHeight + 22) + "px");
  }
  function playVideo() {
    if (!video) return;
    if (!still && filmSeen && !document.hidden) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    else video.pause();
  }
  if (film && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { filmSeen = es[0].isIntersecting; playVideo(); }, { threshold: .05 }).observe(film);
  }
  document.addEventListener("visibilitychange", playVideo);

  /* ---------- Black Series reel ---------- */
  var series = $("#series"), track = $(".series__track"), bar = $(".series__bar i");
  var reelOn = false;
  function sizeReel() {
    if (!series || !track || series.offsetParent === null) return;
    reelOn = wide.matches && !still;
    series.classList.toggle("is-reel", reelOn);
    if (reelOn) {
      var travel = Math.max(0, track.scrollWidth - window.innerWidth);
      series.style.height = (travel + window.innerHeight) + "px";
      series.dataset.travel = travel;
    } else {
      series.style.height = ""; track.style.transform = "";
    }
  }

  /* ---------- scroll loop ---------- */
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    if (film && film.offsetParent !== null) {
      var fr = film.getBoundingClientRect(), total = film.offsetHeight - vh;
      var p = still || total <= 0 ? 0 : clamp(-fr.top / total, 0, 1);
      film.style.setProperty("--p", p.toFixed(4));
    }
    if (reelOn && series.offsetParent !== null) {
      var sr = series.getBoundingClientRect(), st = series.offsetHeight - vh;
      var sp = st <= 0 ? 0 : clamp(-sr.top / st, 0, 1);
      track.style.transform = "translate3d(" + (-sp * Number(series.dataset.travel || 0)).toFixed(1) + "px,0,0)";
      if (bar) bar.style.transform = "scaleX(" + sp.toFixed(4) + ")";
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measureFilm(); sizeReel(); onScroll(); });
  /* app.js's router runs first and shows the home view, so sizes are right before it scrolls to a section */
  window.addEventListener("hashchange", function () { measureFilm(); sizeReel(); update(); });
  window.addEventListener("load", function () { measureFilm(); sizeReel(); onScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measureFilm(); onScroll(); });

  /* ---------- card tilt (mouse only) ---------- */
  var tilted = null;
  function resetTilt() { if (tilted) { tilted.style.removeProperty("--rx"); tilted.style.removeProperty("--ry"); tilted = null; } }
  document.addEventListener("pointermove", function (e) {
    if (still || !fine.matches) return;
    var m = e.target.closest && e.target.closest(".card__media");
    if (m !== tilted) resetTilt();
    if (!m) return;
    var r = m.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    m.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
    m.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
    m.style.setProperty("--zx", ((x + .5) * 100).toFixed(1) + "%");
    m.style.setProperty("--zy", ((y + .5) * 100).toFixed(1) + "%");
    tilted = m;
  });
  document.addEventListener("pointerleave", resetTilt);

  /* ---------- hover zoom on single-photo product pages: zooms toward the cursor ---------- */
  document.addEventListener("pointermove", function (e) {
    if (!fine.matches) return;
    var g = e.target.closest && e.target.closest(".gallery__main--zoom");
    if (!g) return;
    var r = g.getBoundingClientRect();
    g.style.setProperty("--zx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
    g.style.setProperty("--zy", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
  });

  /* ---------- hotspots ---------- */
  var SPOTS = [
    { src: "img/studio-emb.webp", w: 354, h: 335, t: "Embroidered mark", d: "The shell mark, stitched in Terac Blue thread with a raised satin finish." },
    { src: "img/studio-label.webp", w: 354, h: 307, t: "Neck label", d: "A woven cream label with the Terac Studios lockup and the size." },
    { src: "img/studio-cuff.webp", w: 354, h: 307, t: "Cuff tag", d: "A small Terac Blue woven tag with the shell mark, stitched into the ribbed cuff." },
    { src: "img/studio-capback.webp", w: 354, h: 340, t: "Cap tag", d: "On the back strap of the cap: a blue woven Terac tag above the metal slider." },
    { src: "img/ess-tote.webp", w: 292, h: 238, t: "Tote", d: "Heavy natural canvas, cross-stitched handles and one blue arc running across the front." }
  ];
  var spotImg = $("#spotImg");
  function pickSpot(i) {
    var s = SPOTS[i]; if (!s || !spotImg) return;
    $$(".hot").forEach(function (b) { b.setAttribute("aria-pressed", String(Number(b.dataset.hot) === i)); });
    spotImg.classList.remove("swap"); void spotImg.offsetWidth;
    spotImg.src = s.src; spotImg.width = s.w; spotImg.height = s.h;
    spotImg.alt = s.t + ", close-up";
    if (!still) spotImg.classList.add("swap");
    $("#spotN").textContent = ("0" + (i + 1)).slice(-2);
    $("#spotTitle").textContent = s.t;
    $("#spotText").textContent = s.d;
  }
  $$(".hot").forEach(function (b) { b.addEventListener("click", function () { pickSpot(Number(b.dataset.hot)); }); });
  if (spotImg) spotImg.alt = SPOTS[0].t + ", close-up";

  /* ---------- lookbook: tiles cycle through photos; the Shop link follows the photo ---------- */
  var LOOKS = {
    a: [["blue-scene", "blue-hoodie", "Blue wordmark hoodie", "Desk scene in the Terac Blue wordmark hoodie"],
        ["studio-model", "studio-hoodie", "Studio Hoodie", "Model in the cream Studio Hoodie with a canvas tote", "50% 30%"],
        ["bs-portrait-1", "series-hoodie", "Series Hoodie", "Model in the black Series Hoodie and cap", "50% 30%"]],
    b: [["ess-scene", "wordmark-tee", "Wordmark Tee", "Model at a desk in the Wordmark Tee"],
        ["arc-hoodie", "arc-hoodie", "Arc Hoodie", "Cream Arc Hoodie with blue arcs across the pocket"],
        ["bs-hoodie", "series-hoodie", "Series Hoodie", "Black Series Hoodie with the line-drawn frame print"]],
    c: [["dress-back", "", "Shirt dress / concept", "Back of a cream shirt dress with a small shell mark"],
        ["bs-tee-full", "series-tee", "Series Tee", "White Series Tee with white cargo trousers", "50% 25%"]],
    d: [["cap-man", "", "Shell cap / concept", "Cream cap with the embroidered shell mark"],
        ["bs-cap", "series-cap", "Series Cap", "Black Series Cap with the blue mark", "50% 20%"],
        ["cap-five", "five-panel-cap", "Five-Panel Cap", "Cream five-panel cap with the Terac Studios lockup"]],
    e: [["dress-belt", "", "Line print / concept", "Tie belt and fine blue line print on a shirt dress"],
        ["tote", "canvas-tote", "Canvas Tote", "Natural canvas tote with a large blue orbit print"],
        ["studio-cuff", "studio-hoodie", "Studio Hoodie cuff", "Blue woven tag on the Studio Hoodie cuff"]],
    f: [["blue-print", "blue-hoodie", "Embroidery", "White embroidered TERAC wordmark on Terac Blue fleece"],
        ["studio-emb", "studio-hoodie", "Embroidered mark", "Blue embroidered shell mark on cream fleece"]],
    g: [["dress-back-2", "", "Tee dress / concept", "Back of a cream tee dress with a blue quarter circle at the hem"],
        ["bs-crew-full", "series-crew", "Series Crew", "Black Series Crew sweatshirt with cargo trousers", "50% 25%"]],
    h: [["black-tag", "", "Woven tag", "Blue woven shell tag on a black cuff"],
        ["bottle", "water-bottle", "Water Bottle", "Cream bottle with a steel lid and blue orbit line"],
        ["bs-cargo", "cargo-pants", "Cargo Pants", "Black cargo trousers with a blue pocket mark", "50% 30%"]]
  };
  var NAMES = {};
  (window.PRODUCTS || []).forEach(function (p) { NAMES[p.id] = p.name; });
  var tiles = [], lookSeen = false;
  Object.keys(LOOKS).forEach(function (k) {
    var fig = $(".mosaic .m--" + k); if (!fig) return;
    var link = $(".m__link", fig);
    if (!link) {
      link = document.createElement("a"); link.className = "m__link";
      link.innerHTML = '<span>Shop <span aria-hidden="true">→</span></span>';
      fig.appendChild(link);
    }
    var t = { fig: fig, pool: LOOKS[k], i: 0, link: link };
    setSlide(t, 0, false);
    tiles.push(t);
  });
  function setSlide(t, i, animate) {
    var s = t.pool[i], fig = t.fig, old = $("img:last-of-type", fig);
    if (animate) {
      var im = new Image();
      im.alt = s[3]; im.width = 800; im.height = 800; im.className = "m__next";
      if (s[4]) im.style.objectPosition = s[4];
      im.onload = function () {
        fig.insertBefore(im, $("figcaption", fig));
        requestAnimationFrame(function () { requestAnimationFrame(function () { im.classList.add("on"); }); });
        setTimeout(function () { $$("img", fig).forEach(function (x) { if (x !== im) x.remove(); }); }, 1300);
      };
      im.src = "img/" + s[0] + ".webp";
    } else if (old) { old.alt = s[3]; old.style.objectPosition = s[4] || ""; }
    $("figcaption", fig).innerHTML = s[2].replace(" / ", ' <span class="sep">/</span> ');
    fig.classList.toggle("m--shop", !!s[1]);
    if (s[1]) {
      t.link.href = "#/p/" + s[1]; t.link.dataset.route = "/p/" + s[1];
      t.link.setAttribute("aria-label", "Shop the " + (NAMES[s[1]] || s[2]));
      t.link.removeAttribute("tabindex"); t.link.hidden = false;
    } else { t.link.hidden = true; t.link.removeAttribute("href"); }
    t.i = i;
  }
  var lookbook = $("#lookbook");
  if (lookbook && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { lookSeen = es[0].isIntersecting; }, { threshold: .15 }).observe(lookbook);
  }
  /* one tile changes at a time, in turn, so the page breathes instead of flickering */
  var turn = 0;
  setInterval(function () {
    if (still || !lookSeen || document.hidden || !tiles.length) return;
    for (var n = 0; n < tiles.length; n++) {
      var t = tiles[(turn + n) % tiles.length];
      if (t.fig.matches(":hover") || t.fig.contains(document.activeElement)) continue;
      setSlide(t, (t.i + 1) % t.pool.length, true);
      turn = (turn + n + 1) % tiles.length;
      break;
    }
  }, 2200);

  /* ---------- pause motion ---------- */
  function applyStill() {
    root.classList.toggle("still", still);
    $$("[data-still]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(still));
      b.querySelector("span").textContent = still ? "Play motion" : "Pause motion";
    });
    if (still) $$(".reveal").forEach(function (el) { el.classList.add("in"); });
    sizeReel(); playVideo(); update();
  }
  $$("[data-still]").forEach(function (b) {
    b.addEventListener("click", function () {
      still = !still;
      try { localStorage.setItem(STILL_KEY, still ? "1" : "0"); } catch (e) {}
      applyStill();
    });
  });
  if (reduce.addEventListener) reduce.addEventListener("change", function (e) { if (e.matches) { still = true; applyStill(); } });

  measureFilm(); applyStill();
})();
