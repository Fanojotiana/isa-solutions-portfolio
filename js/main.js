/* =========================================================
   ISA Solutions — Portfolio · scripts partagés
   ========================================================= */
(function () {
  "use strict";

  var IMG = "assets/img/";
  var GALLERY = window.ISA_GALLERY || [];
  var CATS = window.ISA_CATEGORIES || {};
  var page = document.body.getAttribute("data-page") || "home";

  var CONTACT = {
    phone: "+261 34 98 871 71",
    phoneHref: "tel:+261349887171",
    email: "contact@isasolutions.mg",
    address: "Lot VB5A Faliarivo Ambanidia (près de Fiavo Hotel Ambatoroka) 101 Antananarivo, Madagascar"
  };

  var CLIENTS = [
    ["american-school-antananarivo.png", "American School of Antananarivo"],
    ["armonia.jpg", "Armonia"],
    ["boa-madagascar.png", "BOA Madagascar"],
    ["canal+.svg", "CANAL+"],
    ["ephatta.png", "Ephatta"],
    ["manjarano.svg", "Manjarano"],
    ["med.png", "MED"],
    ["reginas-company.jpg", "Regina's Company"],
    ["trait-d-union.png", "Trait d'Union"],
    ["voahary.jpg", "Voahary"],
    ["webhelp.jpg", "Webhelp"]
  ];

  var ICON = {
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h3m13 0h-9m9 10h-3M4 17h9m-9-5h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.4H7.3v3.2h2.8V21h3.3z"/></svg>',
    in: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.9 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM7 8.5H3V21h4V8.5Zm6.3 0h-4V21h4v-6.6c0-3.7 4.8-4 4.8 0V21H22v-7.9c0-6.2-7.1-5.9-8.7-2.9V8.5Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  };

  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); }
  function gimg(id) { return IMG + "gallery/" + id + ".jpg"; }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }

  /* ---------- Thème (appliqué au plus tôt) ---------- */
  if (store("isa-theme") === "light") document.body.classList.add("light-mode");

  /* ---------- En-tête ---------- */
  var links = [
    ["home", "index.html", "Accueil"],
    ["portfolio", "portfolio.html", "Réalisations"],
    ["about", "about.html", "À propos"]
  ];
  var header = document.createElement("header");
  header.className = "header";
  header.innerHTML =
    '<nav aria-label="Navigation principale">' +
      '<a class="brand" href="index.html" aria-label="ISA Solutions — accueil">' +
        '<img class="logo-light" src="' + IMG + 'logo-isa-white.svg" alt="ISA Solutions">' +
        '<img class="logo-dark" src="' + IMG + 'logo-isa-black.svg" alt="ISA Solutions">' +
      "</a>" +
      '<ul class="menu" id="menu">' +
        links.map(function (l) {
          return '<li><a href="' + l[1] + '"' + (l[0] === page ? ' class="active" aria-current="page"' : "") + ">" + l[2] + "</a></li>";
        }).join("") +
        '<li><a class="btn-contact' + (page === "contact" ? " active" : "") + '" href="contact.html"><span>Contact</span></a></li>' +
      "</ul>" +
      '<div style="display:flex;gap:10px">' +
        '<button class="icon-btn theme-toggle" aria-label="Changer de thème">' + ICON.moon + ICON.sun + "</button>" +
        '<button class="icon-btn burger" aria-label="Menu" aria-controls="menu" aria-expanded="false">' + ICON.burger + "</button>" +
      "</div>" +
    "</nav>";
  document.body.prepend(header);

  var loader = document.createElement("div");
  loader.className = "loader";
  loader.innerHTML = '<img src="' + IMG + 'logo-isa-white.svg" alt="">';
  document.body.prepend(loader);
  window.addEventListener("load", function () { document.body.classList.add("loaded"); });
  setTimeout(function () { document.body.classList.add("loaded"); }, 2500);

  $(".theme-toggle").addEventListener("click", function () {
    var light = document.body.classList.toggle("light-mode");
    store("isa-theme", light ? "light" : "dark");
  });

  var burger = $(".burger");
  burger.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
    burger.innerHTML = open ? ICON.close : ICON.burger;
  });
  $$("#menu a").forEach(function (a) {
    a.addEventListener("click", function () {
      document.body.classList.remove("menu-open");
      burger.innerHTML = ICON.burger;
    });
  });

  /* ---------- Pied de page ---------- */
  var footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML =
    '<div class="wrap">' +
      '<div class="footer-top">' +
        "<div>" +
          '<p class="big">Créons<br><span>ensemble.</span></p>' +
          '<p style="max-width:380px;color:#8c8a86">Startup malgache proposant des solutions techniques et technologiques : développement, gestion d\'impression et gravure laser.</p>' +
          '<div class="socials">' +
            '<a href="mailto:' + CONTACT.email + '" aria-label="E-mail">' + ICON.mail + "</a>" +
            '<a href="' + CONTACT.phoneHref + '" aria-label="Téléphone">' + ICON.phone + "</a>" +
          "</div>" +
        "</div>" +
        "<div><h5>Navigation</h5><ul>" +
          '<li><a href="index.html">Accueil</a></li><li><a href="portfolio.html">Réalisations</a></li>' +
          '<li><a href="about.html">À propos</a></li><li><a href="contact.html">Contact</a></li>' +
        "</ul></div>" +
        "<div><h5>Expertises</h5><ul>" +
          '<li><a href="about.html#outsourcing">Outsourcing</a></li><li><a href="about.html#papercut">PaperCut</a></li>' +
          '<li><a href="portfolio.html">Laser Labs</a></li>' +
        "</ul></div>" +
        "<div><h5>Contact</h5><ul>" +
          '<li><a href="' + CONTACT.phoneHref + '">' + CONTACT.phone + "</a></li>" +
          '<li><a href="mailto:' + CONTACT.email + '">' + CONTACT.email + "</a></li>" +
          "<li>" + CONTACT.address + "</li>" +
        "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom"><span>© <span class="year"></span> ISA Solutions. Tous droits réservés.</span><span>Antananarivo · Madagascar</span></div>' +
    "</div>";
  document.body.appendChild(footer);
  $$(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Revenir en haut");
  toTop.innerHTML = ICON.up;
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  document.body.appendChild(toTop);

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Diaporama hero ---------- */
  $$(".hero-slides").forEach(function (wrap) {
    var imgs = (wrap.getAttribute("data-images") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (!imgs.length) return;
    var slides = imgs.map(function (src, i) {
      var s = document.createElement("div");
      s.className = "slide" + (i === 0 ? " on" : "");
      s.style.backgroundImage = "url('" + src + "')";
      wrap.appendChild(s);
      return s;
    });
    if (slides.length < 2) return;
    var dotsWrap = document.createElement("div");
    dotsWrap.className = "hero-dots";
    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.setAttribute("aria-label", "Image " + (i + 1));
      if (i === 0) b.className = "on";
      b.addEventListener("click", function () { go(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });
    wrap.parentNode.appendChild(dotsWrap);
    var cur = 0, timer;
    function go(n) {
      slides[cur].classList.remove("on"); dots[cur].classList.remove("on");
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add("on"); dots[cur].classList.add("on");
    }
    function restart() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 6000); }
    restart();
  });

  /* ---------- Panneaux portfolio (accueil) ---------- */
  $$(".folio-panels").forEach(function (wrap) {
    var panels = $$(".panel", wrap);
    function activate(p) { panels.forEach(function (x) { x.classList.toggle("active", x === p); }); }
    panels.forEach(function (p) {
      p.addEventListener("mouseenter", function () { activate(p); });
      p.addEventListener("focusin", function () { activate(p); });
      p.addEventListener("click", function (e) {
        if (!p.classList.contains("active")) { e.preventDefault(); activate(p); }
      });
    });
  });

  /* ---------- Bande "Un regard" ---------- */
  $$(".strip[data-auto]").forEach(function (strip) {
    var pick = [];
    var seen = {};
    // une sélection variée : on alterne les catégories
    var byCat = {};
    GALLERY.forEach(function (g) { (byCat[g.cat] = byCat[g.cat] || []).push(g); });
    var keys = Object.keys(byCat), i = 0;
    while (pick.length < 14 && i < 40) {
      keys.forEach(function (k) {
        var g = byCat[k][i];
        if (g && pick.length < 14 && !seen[g.id]) { seen[g.id] = 1; pick.push(g); }
      });
      i++;
    }
    var html = pick.map(function (g) {
      return '<a href="portfolio.html#' + g.cat + '"><img loading="lazy" src="' + gimg(g.id) + '" alt="' + (CATS[g.cat] || "") + ' — ISA Laser Labs"></a>';
    }).join("");
    strip.innerHTML = html + html.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');
  });

  /* ---------- Logos clients ---------- */
  $$(".marquee[data-auto]").forEach(function (m) {
    var html = CLIENTS.map(function (c) {
      return '<div class="logo"><img loading="lazy" src="' + IMG + "clients/" + encodeURIComponent(c[0]) + '" alt="' + c[1] + '" title="' + c[1] + '"></div>';
    }).join("");
    m.innerHTML = html + html;
  });

  /* ---------- Lightbox ---------- */
  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Visionneuse d'images");
  lb.innerHTML =
    '<img alt="">' +
    '<div class="lb-caption"></div>' +
    '<button class="lb-close" aria-label="Fermer">' + ICON.close + "</button>" +
    '<button class="lb-prev" aria-label="Précédente">' + ICON.left + "</button>" +
    '<button class="lb-next" aria-label="Suivante">' + ICON.right + "</button>";
  document.body.appendChild(lb);
  var lbList = [], lbIdx = 0, lbImg = $("img", lb), lbCap = $(".lb-caption", lb);
  function lbShow(i) {
    lbIdx = (i + lbList.length) % lbList.length;
    lbImg.src = lbList[lbIdx].src;
    lbImg.alt = lbList[lbIdx].label;
    lbCap.textContent = lbList[lbIdx].label + "  ·  " + (lbIdx + 1) + " / " + lbList.length;
  }
  function lbOpen(list, i) { lbList = list; lbShow(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
  function lbClose() { lb.classList.remove("open"); document.body.style.overflow = ""; }
  $(".lb-close", lb).addEventListener("click", lbClose);
  $(".lb-prev", lb).addEventListener("click", function () { lbShow(lbIdx - 1); });
  $(".lb-next", lb).addEventListener("click", function () { lbShow(lbIdx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
    if (e.key === "ArrowRight") lbShow(lbIdx + 1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
    tx = null;
  });

  // groupes statiques : <figure data-lightbox="groupe"><img ...></figure>
  var groups = {};
  $$("[data-lightbox]").forEach(function (el) {
    var g = el.getAttribute("data-lightbox");
    (groups[g] = groups[g] || []).push(el);
  });
  Object.keys(groups).forEach(function (g) {
    var els = groups[g];
    var list = els.map(function (el) { var im = $("img", el) || el; return { src: im.currentSrc || im.src, label: el.getAttribute("data-label") || im.alt || "" }; });
    els.forEach(function (el, i) {
      el.style.cursor = "zoom-in";
      el.addEventListener("click", function () { lbOpen(list, i); });
    });
  });

  /* ---------- Galerie filtrable (Réalisations) ---------- */
  var masonry = $("#masonry");
  if (masonry) {
    var filters = $("#filters");
    var counts = { all: GALLERY.length };
    GALLERY.forEach(function (g) { counts[g.cat] = (counts[g.cat] || 0) + 1; });
    var order = ["all", "sign", "trophy", "labels", "cake-topper", "decoration", "fim"];
    filters.innerHTML = order.map(function (k) {
      return '<button data-f="' + k + '">' + (k === "all" ? "Tout" : CATS[k]) + "<sup>" + (counts[k] || 0) + "</sup></button>";
    }).join("");

    var current = [];
    function render(f) {
      current = GALLERY.filter(function (g) { return f === "all" || g.cat === f; });
      masonry.innerHTML = current.map(function (g, i) {
        return '<figure class="item" data-i="' + i + '" data-label="' + CATS[g.cat] + '" style="animation-delay:' + Math.min(i * 40, 600) + 'ms">' +
          '<img loading="lazy" src="' + gimg(g.id) + '" alt="' + CATS[g.cat] + ' — réalisation ISA Laser Labs"></figure>';
      }).join("");
      $$("button", filters).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-f") === f); });
    }
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var f = b.getAttribute("data-f");
      render(f);
      try { history.replaceState(null, "", f === "all" ? location.pathname : "#" + f); } catch (err) { /* file:// */ }
    });
    masonry.addEventListener("click", function (e) {
      var it = e.target.closest(".item");
      if (!it) return;
      lbOpen(current.map(function (g) { return { src: gimg(g.id), label: CATS[g.cat] }; }), +it.getAttribute("data-i"));
    });
    var h = location.hash.replace("#", "");
    render(CATS[h] ? h : "all");
    window.addEventListener("hashchange", function () {
      var k = location.hash.replace("#", "");
      if (CATS[k]) render(k);
    });
  }

  /* ---------- Formulaire de contact (mailto) ---------- */
  var form = $("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var status = $(".form-status", form);
      if (!d.get("name") || !d.get("email") || !d.get("message")) {
        status.textContent = "Merci de renseigner votre nom, votre e-mail et votre message.";
        return;
      }
      var subject = "[" + (d.get("subject") || "Contact") + "] " + d.get("name");
      var body = d.get("message") + "\n\n—\n" + d.get("name") + "\n" + d.get("email") + (d.get("phone") ? "\n" + d.get("phone") : "");
      window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.textContent = "Votre logiciel de messagerie va s'ouvrir avec votre message pré-rempli.";
    });
  }

  /* ---------- Révélations au défilement ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Compteurs ---------- */
  $$("[data-count]").forEach(function (el) {
    var target = +el.getAttribute("data-count"), done = false;
    function run() {
      if (done) return; done = true;
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min((t - t0) / 1600, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (el.getAttribute("data-suffix") || "");
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, obs) { if (en[0].isIntersecting) { run(); obs.disconnect(); } }, { threshold: .5 }).observe(el);
    } else run();
  });
})();
