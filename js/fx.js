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
