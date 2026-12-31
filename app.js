/* =====================================================================
   VAL BENIE WIFI ZONE — rendu commun et comportements
   Contenu commercial : config.js uniquement.
   (JavaScript ES5 pour compatibilité anciens téléphones)
   ===================================================================== */
(function () {
  var C = window.CONFIG || {};
  // Early flag for progressive reveal animations
  try { document.documentElement.className += ' js-ready'; } catch (e) {}

  function byId(id) { return document.getElementById(id); }
  function qsa(sel) { return document.querySelectorAll ? document.querySelectorAll(sel) : []; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function hide(el) {
    if (!el) return;
    if (typeof el === "string") el = byId(el);
    if (el) el.className += " hidden";
  }
  function show(el) {
    if (!el) return;
    if (typeof el === "string") el = byId(el);
    if (el) el.className = (" " + el.className + " ").replace(" hidden ", " ").replace(/^\s+|\s+$/g, "");
  }
  function hasClass(el, c) { return el && (" " + el.className + " ").indexOf(" " + c + " ") > -1; }
  function addClass(el, c) { if (el && !hasClass(el, c)) el.className = (el.className + " " + c).replace(/^\s+/, ""); }
  function delClass(el, c) { if (el) el.className = (" " + el.className + " ").replace(" " + c + " ", " ").replace(/^\s+|\s+$/g, ""); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  var ICON = {
    pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
    phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>',
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/><path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>'
  };

  function brandNameHTML(name) {
    // Keep "WIFI" accented in orange when the standard name is used
    var safe = esc(name);
    if (name === "VAL BENIE WIFI ZONE") {
      return 'VAL BENIE <span class="accent">WIFI</span> ZONE';
    }
    return safe;
  }

  function brand(suffix) {
    var name = C.nom || "VAL BENIE WIFI ZONE";
    var sig = C.signature || "Accès Internet Haut Débit";
    var slogan = C.slogan || "Internet simple, rapide et accessible.";
    var nameHTML = brandNameHTML(name);

    var nameEls = qsa(".js-brand-name");
    for (var i = 0; i < nameEls.length; i++) nameEls[i].innerHTML = nameHTML;

    var sigEls = qsa(".js-brand-signature");
    for (var j = 0; j < sigEls.length; j++) sigEls[j].innerHTML = esc(sig);

    var sloganEls = qsa(".js-brand-slogan");
    for (var k = 0; k < sloganEls.length; k++) sloganEls[k].innerHTML = esc(slogan);

    // legacy ids
    if (byId("brand-name")) byId("brand-name").innerHTML = nameHTML;
    if (byId("brand-tag")) byId("brand-tag").innerHTML = esc(sig);
    if (byId("foot-year")) byId("foot-year").innerHTML = new Date().getFullYear();
    var years = qsa(".js-year");
    for (var y = 0; y < years.length; y++) years[y].innerHTML = new Date().getFullYear();

    document.title = name + (suffix ? " · " + suffix : "");
  }

  function notices() {
    var list = byId("notices-list");
    var box = byId("notices") || byId("notice-box");
    var l = C.annonces || [];
    if (!list || !box) return;
    if (!l.length) { hide(box); return; }
    var h = "";
    for (var i = 0; i < l.length; i++) h += "<p>" + esc(l[i]) + "</p>";
    list.innerHTML = h;
    show(box);
  }

  function plans() {
    var body = byId("plans") || byId("tarifs-body");
    var card = byId("plans-card") || byId("tarifs-card") || byId("tarifs");
    var l = C.tarifs || [];
    if (!body) return;
    if (!l.length) {
      if (card) hide(card);
      // also hide any "voir les forfaits" links that point to #tarifs
      var links = qsa('a[href="#tarifs"]');
      for (var i = 0; i < links.length; i++) hide(links[i]);
      return;
    }
    var cur = esc(C.devise || "FCFA");
    var h = "";
    for (var j = 0; j < l.length; j++) {
      var t = l[j] || {};
      var isPop = !!t.populaire;
      h += '<tr class="' + (isPop ? "is-pop" : "") + '">' +
        '<td class="t-name">' + esc(t.forfait || "") +
        (isPop ? '<span class="badge-pop">Populaire</span>' : "") +
        '</td>' +
        '<td class="t-dur">' + esc(t.validite || "") + '</td>' +
        '<td class="t-price">' + esc(t.prix || "") + " " + cur + '</td>' +
        '</tr>';
    }
    body.innerHTML = h;
    if (card) show(card);
  }

  function info() {
    var list = byId("info-list");
    var card = byId("info-card") || byId("infos-card");
    if (!list) return;
    var r = [];
    function row(ic, lbl, val) {
      r.push('<li><span class="il-icon">' + ic + '</span><div><span class="il-label">' + lbl + "</span><div class=\"il-value\">" + val + "</div></div></li>");
    }
    if (C.pointVente) row(ICON.pin, "Point de vente", esc(C.pointVente));
    var tels = C.telephones || (C.telephone ? [C.telephone] : []);
    if (tels.length) {
      var t = [];
      for (var k = 0; k < tels.length; k++) {
        var num = String(tels[k]);
        t.push('<a href="tel:' + num.replace(/[^\d+]/g, "") + '">' + esc(num) + "</a>");
      }
      row(ICON.phone, tels.length > 1 ? "Téléphones" : "Téléphone", t.join("<br>"));
    }
    if (C.whatsapp) {
      var wa = String(C.whatsapp);
      var waHref = "https://wa.me/" + wa.replace(/[^\d]/g, "");
      row(ICON.wa, "WhatsApp", '<a href="' + esc(waHref) + '" target="_blank" rel="noopener">' + esc(wa) + "</a>");
    }
    if (C.horaires) row(ICON.clock, "Horaires", esc(C.horaires));
    if (!r.length) { if (card) hide(card); return; }
    list.innerHTML = r.join("");
    if (card) show(card);
  }

  /* ---------- Durées MikroTik ---------- */
  function parseDur(str) {
    var re = /(\d+)\s*([wdhms])/g, m, t = 0, u = { w: 604800, d: 86400, h: 3600, m: 60, s: 1 }, found = false;
    str = String(str || "");
    while ((m = re.exec(str))) { t += parseInt(m[1], 10) * u[m[2]]; found = true; }
    return found ? t : -1;
  }
  function humanDur(s) {
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    if (d) return d + " j " + h + " h " + pad(m) + " min";
    if (h) return h + " h " + pad(m) + " min " + pad(sec) + " s";
    if (m) return m + " min " + pad(sec) + " s";
    return sec + " s";
  }
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(function () { f(+new Date()); }, 16); };
  function frBytes(el) {
    var raw = el.getAttribute("data-bytes") || el.innerHTML;
    var m = String(raw).match(/^\s*([\d.]+)\s*([KMGT]?i?B)\s*$/);
    if (!m) return;
    var units = { B: "o", KiB: "Ko", MiB: "Mo", GiB: "Go", TiB: "To" };
    var val = parseFloat(m[1]), unit = units[m[2]] || m[2], dec = m[1].indexOf(".") > -1 ? 1 : 0;
    var t0 = null, dur = 900;
    function frame(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.innerHTML = (val * e).toFixed(dec).replace(".", ",") + " " + unit;
      if (k < 1) raf(frame);
    }
    raf(frame);
  }
  function countdown(boxId) {
    var box = byId(boxId);
    if (!box) return;
    var left = parseDur(box.getAttribute("data-left"));
    if (left < 0) return; // format inconnu : laisser texte routeur
    var target = byId(boxId + "-value") || byId("timer-value") || box;
    var raw = byId(boxId + "-raw");
    if (raw) hide(raw);
    // if target is the box itself, create/use a value span
    var valueEl = byId(boxId + "-value");
    if (!valueEl) {
      // look for .timer-value inside
      var spans = box.getElementsByTagName("div");
      for (var si = 0; si < spans.length; si++) {
        if (hasClass(spans[si], "timer-value")) { valueEl = spans[si]; break; }
      }
    }
    if (!valueEl) valueEl = target;
    var end = +new Date() + left * 1000;
    function step() {
      var s = Math.max(0, Math.round((end - new Date()) / 1000));
      valueEl.innerHTML = humanDur(s);
      if (s <= 0) {
        addClass(box, "is-done");
        clearInterval(iv);
        setTimeout(function () { location.reload(); }, 3000);
      }
    }
    var iv = setInterval(step, 1000);
    step();
  }
  function uptime(id) {
    var el = byId(id);
    if (!el) return;
    var s = parseDur(el.innerHTML);
    if (s < 0) return;
    var start = +new Date() - s * 1000;
    function step() { el.innerHTML = humanDur(Math.floor((new Date() - start) / 1000)); }
    step();
    if (el.getAttribute("data-live") === "1") setInterval(step, 1000);
  }
  function prettyDur(el) {
    var s = parseDur(el.innerHTML);
    if (s >= 0) el.innerHTML = humanDur(s);
  }
  function prettyAll() {
    var b = qsa("[data-bytes]");
    for (var i = 0; i < b.length; i++) frBytes(b[i]);
    var d = qsa("[data-dur]");
    for (var j = 0; j < d.length; j++) prettyDur(d[j]);
  }

  function initReveal() {
    // mark JS ready so CSS reveal styles apply
    var body = document.body || document.getElementsByTagName('body')[0];
    if (body) addClass(body, 'js-ready');

    var els = qsa('.reveal');
    if (!els.length) return;

    // Respect reduced motion
    var reduce = false;
    try {
      reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {}
    if (reduce) {
      for (var i = 0; i < els.length; i++) addClass(els[i], 'is-visible');
      return;
    }

    // Fallback if no IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      for (var j = 0; j < els.length; j++) addClass(els[j], 'is-visible');
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) {
          addClass(entries[k].target, 'is-visible');
          io.unobserve(entries[k].target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    for (var m = 0; m < els.length; m++) io.observe(els[m]);
  }

  function initPage() {
    // Smooth scroll for in-page anchors (fallback safe)
    var anchors = qsa('a[href^="#"]');
    for (var i = 0; i < anchors.length; i++) {
      (function (a) {
        a.addEventListener('click', function (e) {
          var id = a.getAttribute('href');
          if (!id || id === '#') return;
          var target = byId(id.slice(1));
          if (!target) return;
          e.preventDefault();
          try {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (err) {
            target.scrollIntoView();
          }
        });
      })(anchors[i]);
    }
  }

  window.VB = {
    page: function (suffix) {
      brand(suffix);
      notices();
      plans();
      info();
      prettyAll();
      initReveal();
      initPage();
    },
    countdown: countdown,
    uptime: uptime,
    addClass: addClass,
    delClass: delClass,
    hasClass: hasClass,
    show: show,
    hide: hide
  };
})();
