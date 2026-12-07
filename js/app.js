/* Terac Studio store: hash router, cart (localStorage), order request. No payment, no backend. */
(function () {
  "use strict";
  var PRODUCTS = window.PRODUCTS;
  var CART_KEY = "terac-cart-v1", ORDER_KEY = "terac-last-order-v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };

  /* ---------- cart ---------- */
  var cart = (function () {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return raw.filter(function (l) { var p = byId(l.id); return p && p.sizes.indexOf(l.size) > -1 && l.qty > 0; });
    } catch (e) { return []; }
  })();
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} renderCartCount(); }
  function cartCount() { return cart.reduce(function (n, l) { return n + l.qty; }, 0); }
  function cartTotal() { return cart.reduce(function (n, l) { return n + byId(l.id).price * l.qty; }, 0); }
  function addToCart(id, size, qty) {
    var line = cart.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (line) line.qty = Math.min(10, line.qty + qty); else cart.push({ id: id, size: size, qty: qty });
    saveCart();
  }
  function setQty(i, q) { if (q < 1) cart.splice(i, 1); else cart[i].qty = Math.min(10, q); saveCart(); }
  function renderCartCount() { $("#cartCount").textContent = cartCount(); }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }

  /* ---------- concentric arcs (echo of the garment print) ---------- */
  function drawContours(svg) {
    var W = 1600, H = 900, out = "";
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    for (var i = 0; i < 30; i++) {
      var r = 120 + i * 26, heavy = i % 5 === 0;
      out += '<circle cx="' + (W - 120) + '" cy="' + (H + 260) + '" r="' + r + '" pathLength="1" style="--i:' + i + '" stroke-width="' + (heavy ? 2 : 1) + '" opacity="' + (heavy ? .95 : .34) + '"/>';
    }
    svg.innerHTML = out;
  }
  $$("[data-contours]").forEach(drawContours);

  /* ---------- cards ---------- */
  function imgTag(im, alt, extra) {
    return '<img src="' + im.src + '" alt="' + esc(alt) + '"' + (im.pos ? ' style="object-position:' + im.pos + '"' : "") + (extra || "") + '>';
  }
  function cardHTML(p) {
    var second = p.images[1] ? imgTag(p.images[1], "", ' loading="lazy"') : "";
    return '<a class="card reveal' + (p.images.length === 1 ? ' card--single' : '') + (p.cat === 'stickers' ? ' card--sticker' : '') + '" href="#/p/' + p.id + '" data-route="/p/' + p.id + '">' +
      '<div class="card__media"><span class="card__tag">' + esc(p.tag) + '</span>' +
      imgTag(p.images[0], p.name + ", " + p.images[0].label.toLowerCase() + " view", ' loading="lazy" width="1100" height="1100"') + second + '</div>' +
      '<div class="card__info"><span class="card__name">' + esc(p.name) + '</span><span class="card__price">' + fmt(p.price) + '</span></div></a>';
  }

  /* ---------- sections (categories) ---------- */
  var CATS = window.CATS;
  var catById = function (id) { return CATS.filter(function (c) { return c.id === id; })[0]; };
  /* products in a section, in the section's own order when it has one (so first rows mix colour and type) */
  var inCat = function (id) {
    var list = PRODUCTS.filter(function (p) { return p.cat === id; }), c = catById(id), o = (c && c.order) || [];
    var rank = function (p) { var i = o.indexOf(p.id); return i < 0 ? 999 : i; };
    return list.slice().sort(function (x, y) { return rank(x) - rank(y); });
  };
  function renderCats() {
    $("#cats").innerHTML = CATS.map(function (c, i) {
      var n = inCat(c.id).length;
      return '<a class="cat reveal" href="#/c/' + c.id + '" style="--d:' + i + '">' +
        '<div class="cat__media"><img src="' + c.img + '" alt="" loading="lazy" style="object-position:' + c.pos + '"></div>' +
        '<div class="cat__info"><span class="cat__num">0' + (i + 1) + '</span><span class="cat__name">' + esc(c.name) + '</span>' +
        '<span class="cat__count">' + n + (n === 1 ? ' piece' : ' pieces') + '</span><span class="cat__arrow" aria-hidden="true">→</span></div></a>';
    }).join("");
  }

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
  function observeReveals(root) {
    $$(".reveal", root || document).forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }

  /* ---------- views ---------- */
  var home = $("#view-home"), dyn = $("#view-dyn");
  function show(name) { home.hidden = name !== "home"; dyn.hidden = name === "home"; }

  var TYPE_LABEL = { tee: "T-shirt", hoodie: "Hoodie", crew: "Sweatshirt", jacket: "Jacket", dress: "Dress", accessory: "Accessory" };

  function categoryView(c) {
    var list = inCat(c.id);
    var chips = CATS.map(function (x) {
      return '<a class="chip-link' + (x.id === c.id ? ' is-on' : '') + '" href="#/c/' + x.id + '"' + (x.id === c.id ? ' aria-current="page"' : '') + '>' + esc(x.name) + '</a>';
    }).join("");
    return '<div class="page"><a class="back" href="#/" data-route="/" data-scroll="shop">← All sections</a>' +
      '<header class="cat-head"><p class="label"><i class="dot"></i>Drop 001 <span class="sep">/</span> ' + esc(c.name) + '</p>' +
      '<h1>' + esc(c.name) + '</h1><p class="cat-head__line">' + esc(c.line) + ' <span class="cat-head__n">' + list.length + (list.length === 1 ? ' piece' : ' pieces') + '</span></p>' +
      '<nav class="chips" aria-label="Sections">' + chips + '</nav></header>' +
      '<div class="grid">' + list.map(cardHTML).join("") + '</div></div>';
  }
  function productView(p) {
    var imgs = p.images.map(function (im, i) {
      return imgTag(im, p.name + ", " + im.label.toLowerCase() + " view", ' class="' + (i === 0 ? "is-on" : "") + '" width="1100" height="1100" ' + (i === 0 ? 'fetchpriority="high"' : ""));
    }).join("");
    var tabs = p.images.length > 1 ? '<div class="gallery__tabs" role="tablist" aria-label="Views">' + p.images.map(function (im, i) {
      return '<button class="tab" role="tab" aria-selected="' + (i === 0) + '" data-view-i="' + i + '">' + esc(im.label) + '</button>';
    }).join("") + '</div>' : '<div class="gallery__tabs"><span class="label">Shown: ' + esc(p.images[0].label.toLowerCase()) + '</span></div>';
    var one = p.sizes.length === 1;
    var sizes = p.sizes.map(function (s) { return '<button class="size" role="radio" aria-checked="' + one + '" data-size="' + esc(s) + '">' + esc(s) + '</button>'; }).join("");
    var same = PRODUCTS.filter(function (x) { return x.id !== p.id && x.cat === p.cat; });
    var rest = PRODUCTS.filter(function (x) { return x.id !== p.id && x.cat !== p.cat; });
    var others = same.concat(rest).slice(0, 3).map(cardHTML).join("");
    var cat = catById(p.cat);
    return '<div class="page"><a class="back" href="#/c/' + p.cat + '">← ' + esc(cat.name) + '</a>' +
      '<div class="pdp" id="pdp"><div class="gallery"><div class="gallery__main' + (p.images.length === 1 ? ' gallery__main--zoom' : '') + (p.cat === 'stickers' ? ' gallery__main--sticker' : '') + '">' + imgs + '</div>' + tabs + '</div>' +
      '<div class="pdp__info"><p class="label">' + TYPE_LABEL[p.type] + (p.group === "Black Series" || p.group === "Tote Series" ? ' <span class="sep">/</span> ' + p.group + (p.group === "Tote Series" ? ' <span class="sep">/</span> Loud line' : '') : '') + ' <span class="sep">/</span> Drop 001</p>' +
      '<h1 class="pdp__title">' + esc(p.name) + '</h1><p class="pdp__price">' + fmt(p.price) + '</p>' +
      '<p class="pdp__blurb">' + esc(p.blurb) + '</p>' +
      (p.who ? '<p class="pdp__who"><span>Made for</span> ' + esc(p.who) + '</p>' : '') +
      '<p class="pdp__colour"><span class="swatch" style="--sw:' + p.swatch + '" aria-hidden="true"></span>Colour: ' + esc(p.colour) + '</p>' +
      '<div class="field-label"><span id="sizeLbl">Size</span><span class="err" role="alert">Pick a size first</span></div>' +
      '<div class="sizes" role="radiogroup" aria-labelledby="sizeLbl">' + sizes + '</div>' +
      '<div class="buy"><div class="qty" aria-label="Quantity"><button aria-label="Decrease quantity" data-q="-1">−</button><output id="qtyOut">1</output><button aria-label="Increase quantity" data-q="1">+</button></div>' +
      '<button class="btn btn--blue" id="addBtn">Add to cart <span class="arrow" aria-hidden="true">→</span></button></div>' +
      '<ul class="facts">' + p.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + '</ul>' +
      (window.TeracSpecIds && window.TeracSpecIds.indexOf(p.id) > -1 ? '<a class="pdp__spec" href="#/notes" data-spec="spec-' + p.id + '">See the spec sheet: flats, placements, fabric →</a>' : '') +
      '<p class="pdp__note">Concept store: you place an order request, nothing is charged.</p></div></div>' +
      '<section class="more"><p class="label">More from Drop 001</p><h2>Keep looking.</h2><div class="grid">' + others + '</div></section></div>';
  }

  function bindProduct(p) {
    var root = $("#pdp"), size = p.sizes.length === 1 ? p.sizes[0] : null, qty = 1;
    $$(".size", root).forEach(function (b) {
      b.addEventListener("click", function () {
        size = b.dataset.size; root.classList.remove("has-error");
        $$(".size", root).forEach(function (x) { x.setAttribute("aria-checked", x === b); });
      });
    });
    $$("[data-q]", root).forEach(function (b) {
      b.addEventListener("click", function () { qty = Math.max(1, Math.min(10, qty + Number(b.dataset.q))); $("#qtyOut").textContent = qty; });
    });
    $$(".tab", root).forEach(function (t) {
      t.addEventListener("click", function () {
        var i = Number(t.dataset.viewI);
        $$(".gallery__main img", root).forEach(function (im, j) { im.classList.toggle("is-on", i === j); });
        $$(".tab", root).forEach(function (x) { x.setAttribute("aria-selected", x === t); });
      });
    });
    $("#addBtn").addEventListener("click", function () {
      if (!size) { root.classList.remove("has-error"); void root.offsetWidth; root.classList.add("has-error"); return; }
      addToCart(p.id, size, qty); openDrawer();
    });
  }

  function checkoutView() {
    if (!cart.length) {
      return '<div class="page"><div class="empty"><h1>Your cart is empty.</h1><p>Add a piece from Drop 01 to send an order request.</p><a class="btn btn--ink" href="#/" data-route="/" data-scroll="shop">Shop Drop 01 <span class="arrow">→</span></a></div></div>';
    }
    var items = cart.map(function (l) {
      var p = byId(l.id);
      return '<div class="line-item"><img src="' + p.images[0].src + '" alt=""><div><div class="line-item__name">' + esc(p.name) + '</div><div class="line-item__meta">' + esc(p.colour) + ' / ' + esc(l.size) + ' / Qty ' + l.qty + '</div></div><div class="line-item__price">' + fmt(p.price * l.qty) + '</div></div>';
    }).join("");
    function f(id, label, type, extra) {
      return '<div class="f ' + (extra && extra.full ? "full" : "") + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + type + '" ' + (extra && extra.attrs || "") + '><div class="err" id="' + id + 'E"></div></div>';
    }
    return '<div class="page"><a class="back" href="#/" data-route="/">← Keep shopping</a><div class="narrow"><div class="co">' +
      '<div><p class="label">Checkout <span class="sep">/</span> Order request</p><h1>Send your order request.</h1>' +
      '<p class="co__lead">This is a concept store. We take your details to show a confirmation. No payment is collected.</p>' +
      '<form class="form" id="coForm" novalidate>' +
      f("name", "Full name", "text", { full: true, attrs: 'autocomplete="name" required' }) +
      f("email", "Email", "email", { attrs: 'autocomplete="email" required' }) +
      f("phone", "Phone (optional)", "tel", { attrs: 'autocomplete="tel" inputmode="tel"' }) +
      f("address", "Address", "text", { full: true, attrs: 'autocomplete="street-address" required' }) +
      f("city", "City", "text", { attrs: 'autocomplete="address-level2" required' }) +
      f("pin", "PIN code", "text", { attrs: 'autocomplete="postal-code" inputmode="numeric" maxlength="6" required' }) +
      '<div class="full"><button class="btn btn--blue btn--full" type="submit">Send order request <span class="arrow" aria-hidden="true">→</span></button></div></form></div>' +
      '<aside class="summary" aria-label="Order summary"><h2>Your order</h2>' + items +
      '<div class="total"><span>Total</span><span>' + fmt(cartTotal()) + '</span></div><p class="safe">Nothing is charged. Prices are concept prices.</p></aside></div></div></div>';
  }

  function bindCheckout() {
    var form = $("#coForm"); if (!form) return;
    var rules = {
      name: function (v) { return v.trim().length >= 2 || "Enter your full name"; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email"; },
      phone: function (v) { return !v.trim() || /^[+\d][\d\s-]{6,14}$/.test(v.trim()) || "Enter a valid phone number"; },
      address: function (v) { return v.trim().length >= 5 || "Enter your address"; },
      city: function (v) { return v.trim().length >= 2 || "Enter your city"; },
      pin: function (v) { return /^\d{6}$/.test(v.trim()) || "PIN code is 6 digits"; }
    };
    function check(k) {
      var el = form.elements[k], r = rules[k](el.value), wrap = el.closest(".f");
      wrap.classList.toggle("bad", r !== true); $("#" + k + "E").textContent = r === true ? "" : r;
      el.setAttribute("aria-invalid", r !== true); return r === true;
    }
    Object.keys(rules).forEach(function (k) { form.elements[k].addEventListener("blur", function () { check(k); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = Object.keys(rules).filter(function (k) { return !check(k); });
      if (bad.length) { form.elements[bad[0]].focus(); return; }
      var ref = "TS-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      var order = { ref: ref, name: form.elements.name.value.trim(), total: cartTotal(), items: cart.map(function (l) { return { id: l.id, size: l.size, qty: l.qty }; }) };
      try { localStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch (er) {}
      cart = []; saveCart(); location.hash = "#/confirmed";
    });
  }

  function confirmedView() {
    var o = null; try { o = JSON.parse(localStorage.getItem(ORDER_KEY)); } catch (e) {}
    if (!o) return '<div class="page"><div class="empty"><h1>No recent order.</h1><a class="btn btn--ink" href="#/" data-route="/" data-scroll="shop">Shop Drop 01 <span class="arrow">→</span></a></div></div>';
    var lines = o.items.filter(function (l) { return byId(l.id); }).map(function (l) {
      var p = byId(l.id);
      return '<div class="line-item"><img src="' + p.images[0].src + '" alt=""><div><div class="line-item__name">' + esc(p.name) + '</div><div class="line-item__meta">' + esc(p.colour) + ' / ' + esc(l.size) + ' / Qty ' + Number(l.qty) + '</div></div><div class="line-item__price">' + fmt(p.price * l.qty) + '</div></div>';
    }).join("");
    return '<div class="page"><div class="done"><img class="done__mark" src="img/mark.png" alt=""><p class="label">Order request received</p>' +
      '<h1>Thanks, ' + esc(o.name.split(" ")[0]) + '.</h1><span class="ref">' + esc(o.ref) + '</span>' +
      '<p class="co__lead">Your request is saved on this device only. In a live store this is where payment and shipping would start. Nothing was charged.</p>' +
      '<div class="summary" style="position:static">' + lines + '<div class="total"><span>Total</span><span>' + fmt(o.total) + '</span></div></div>' +
      '<p style="margin-top:28px"><a class="btn btn--ink" href="#/" data-route="/" data-scroll="shop">Back to the shop <span class="arrow">→</span></a></p></div></div>';
  }

  /* ---------- router ---------- */
  var pendingScroll = null, pendingSpec = null;
  function route() {
    var h = location.hash.replace(/^#/, "") || "/", m;
    closeDrawer(true);
    if ((m = h.match(/^\/c\/([\w-]+)$/)) && catById(m[1])) {
      var c = catById(m[1]); dyn.innerHTML = categoryView(c); show("dyn"); observeReveals(dyn);
      document.title = c.name + " | Terac Studio";
    } else if ((m = h.match(/^\/p\/([\w-]+)$/)) && byId(m[1])) {
      var p = byId(m[1]); dyn.innerHTML = productView(p); show("dyn"); bindProduct(p); observeReveals(dyn);
      document.title = p.name + " | Terac Studio";
    } else if (h === "/notes" && window.TeracNotes) {
      dyn.innerHTML = window.TeracNotes(); show("dyn"); observeReveals(dyn); document.title = "Design notes | Terac Studio";
      if (pendingSpec) { var sp = document.getElementById(pendingSpec); pendingSpec = null; if (sp) { setTimeout(function () { sp.scrollIntoView({ behavior: "smooth" }); }, 60); return; } }
    } else if (h === "/checkout") {
      dyn.innerHTML = checkoutView(); show("dyn"); bindCheckout(); document.title = "Order request | Terac Studio";
    } else if (h === "/confirmed") {
      dyn.innerHTML = confirmedView(); show("dyn"); document.title = "Order received | Terac Studio";
    } else {
      show("home"); document.title = "Terac Studio Merchandise";
    }
    if (pendingScroll && !home.hidden) {
      var t = document.getElementById(pendingScroll); pendingScroll = null;
      if (t) { setTimeout(function () { t.scrollIntoView({ behavior: "smooth" }); }, 30); return; }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("hashchange", route);
  document.addEventListener("click", function (e) {
    var sl = e.target.closest("a[data-spec]");
    if (sl) { pendingSpec = sl.dataset.spec; return; }
    var j = e.target.closest("a[data-jump]");
    if (j) { e.preventDefault(); var el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth" }); return; }
    var a = e.target.closest("a[data-route]"); if (!a) return;
    var target = a.dataset.scroll;
    if (target) {
      e.preventDefault();
      if (!home.hidden) { document.getElementById(target).scrollIntoView({ behavior: "smooth" }); closeDrawer(true); }
      else { pendingScroll = target; if (location.hash === "#/" || !location.hash) route(); else location.hash = "#/"; }
    }
  });

  /* ---------- drawer ---------- */
  var drawer = $("#drawer"), scrim = $("#scrim"), lastFocus = null;
  function drawerHTML() {
    if (!cart.length) {
      $("#drawerBody").innerHTML = '<div class="empty"><p>Your cart is empty.</p></div>'; $("#drawerFoot").innerHTML = ""; return;
    }
    $("#drawerBody").innerHTML = cart.map(function (l, i) {
      var p = byId(l.id);
      return '<div class="cart-line"><img src="' + p.images[0].src + '" alt=""><div><div class="cart-line__top"><span>' + esc(p.name) + '</span><span>' + fmt(p.price * l.qty) + '</span></div>' +
        '<div class="cart-line__meta">' + esc(p.colour) + ' / ' + esc(l.size) + '</div><div class="cart-line__row"><div class="qty qty--sm"><button aria-label="Decrease quantity of ' + esc(p.name) + '" data-ci="' + i + '" data-d="-1">−</button><output>' + l.qty + '</output><button aria-label="Increase quantity of ' + esc(p.name) + '" data-ci="' + i + '" data-d="1">+</button></div>' +
        '<button class="link-btn" data-rm="' + i + '">Remove</button></div></div></div>';
    }).join("");
    $("#drawerFoot").innerHTML = '<div class="sub"><span>Subtotal</span><span>' + fmt(cartTotal()) + '</span></div><p>Nothing is charged. You send an order request next.</p>' +
      '<a class="btn btn--blue btn--full" href="#/checkout" data-route="/checkout">Request order <span class="arrow" aria-hidden="true">→</span></a>';
  }
  $("#drawerBody").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.rm) setQty(Number(b.dataset.rm), 0);
    else if (b.dataset.ci) setQty(Number(b.dataset.ci), cart[b.dataset.ci].qty + Number(b.dataset.d));
    else return;
    drawerHTML();
  });
  function openDrawer() {
    drawerHTML(); lastFocus = document.activeElement;
    drawer.hidden = false; scrim.hidden = false;
    requestAnimationFrame(function () { drawer.classList.add("is-open"); scrim.classList.add("is-open"); $("#drawerClose").focus(); });
    document.body.style.overflow = "hidden";
  }
  function closeDrawer(instant) {
    if (drawer.hidden) return;
    drawer.classList.remove("is-open"); scrim.classList.remove("is-open"); document.body.style.overflow = "";
    var done = function () { drawer.hidden = true; scrim.hidden = true; };
    if (instant) done(); else setTimeout(done, 330);
    if (lastFocus && !instant) lastFocus.focus();
  }
  $("#cartBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", function () { closeDrawer(); });
  scrim.addEventListener("click", function () { closeDrawer(); });
  document.addEventListener("keydown", function (e) {
    if (drawer.hidden) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "Tab") {
      var f = $$("button, a[href]", drawer).filter(function (x) { return !x.disabled; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.TeracReveal = observeReveals;
  /* ---------- init ---------- */
  renderCartCount(); renderCats(); observeReveals(); route();

  /* phone menu */
  (function () {
    var btn = document.getElementById("menuBtn"), bar = document.querySelector(".pill-nav"), nav = document.getElementById("mainNav");
    if (!btn) return;
    function set(open) { bar.classList.toggle("nav-open", open); btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Close" : "Menu"; }
    btn.addEventListener("click", function () { set(!bar.classList.contains("nav-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && bar.classList.contains("nav-open")) { set(false); btn.focus(); } });
    document.addEventListener("click", function (e) { if (!bar.contains(e.target)) set(false); });
    window.addEventListener("hashchange", function () { set(false); });
  })();
})();
