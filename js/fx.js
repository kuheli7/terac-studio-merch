/* Terac Studio: motion layer. Film zoom, card tilt, hover zoom, hotspots, pause-motion.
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

  /* scene chips + live timecode follow the film */
  var chaps = $$(".film__chap"), recT = $(".film__rec b");
  function syncChaps() {
    var t = video.currentTime || 0;
    chaps.forEach(function (c) {
      var a = Number(c.dataset.from), b = Number(c.dataset.to), on = t >= a && t < b;
      c.classList.toggle("is-on", on);
      c.style.setProperty("--cp", on ? ((t - a) / (b - a)).toFixed(3) : "0");
    });
    if (recT) recT.textContent = "00:0" + Math.min(9, Math.floor(t));
  }
  if (video) { video.addEventListener("timeupdate", syncChaps); video.addEventListener("seeked", syncChaps); }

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
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measureFilm(); onScroll(); });
  /* app.js's router runs first and shows the home view, so sizes are right before it scrolls to a section */
  window.addEventListener("hashchange", function () { measureFilm(); update(); });
  window.addEventListener("load", function () { measureFilm(); onScroll(); });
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
    playVideo(); update();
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
