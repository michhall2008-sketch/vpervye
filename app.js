(function () {
  "use strict";

  var CFG = window.SITE_CONFIG;
  var TXT = window.SITE_TEXTS;
  var LANGS = ["ru", "sk"];
  var STORE_KEY = "church-landing-lang";

  var ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shirt: '<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c0 1.7-1.8 3-4 3S8 4.7 8 3Z"/>',
    kids: '<circle cx="8" cy="6" r="2.5"/><circle cx="16.5" cy="8" r="2"/><path d="M4.5 21v-5a3.5 3.5 0 0 1 7 0v5M13.5 21v-4a3 3 0 0 1 6 0v4"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M12 7v6M9 10h6"/>',
    hand: '<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z"/>',
    cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6.8-.6 1.7 0 2.5M12 2.5c-.6.8-.6 1.7 0 2.5"/>'
  };

  var lang = pickLang();

  function pickLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (LANGS.indexOf(saved) > -1) return saved;
    } catch (e) { /* storage blocked */ }
    return LANGS.indexOf(CFG.defaultLanguage) > -1 ? CFG.defaultLanguage : "ru";
  }

  // value from config: plain string or { ru, sk }
  function val(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[lang] != null ? v[lang] : (v.ru || "");
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  function isPlaceholder(s) { return /\[[^\]]+\]/.test(s || ""); }
  function strip(s) { return String(s || "").replace(/[\[\]]/g, ""); }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // escape and highlight [placeholders]
  function html(s) {
    return esc(s).replace(/\[([^\]]+)\]/g, '<span class="ph">$1</span>');
  }

  // fill {tokens} in a text with config values (raw, still with brackets)
  function fill(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ""; });
  }

  function vars() {
    return {
      church: val(CFG.church.name),
      duration: val(CFG.service.duration),
      kidsAge: val(CFG.service.kidsAge),
      name: val(CFG.contact.name)
    };
  }

  function render() {
    var T = TXT[lang];
    var V = vars();
    var placeholders = 0;
    function count(s) { if (isPlaceholder(s)) placeholders++; return s; }

    document.documentElement.lang = lang;
    document.title = strip(fill(T.metaTitle, V));
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", T.metaDescription);

    document.querySelectorAll("[data-t]").forEach(function (el) {
      var s = get(T, el.getAttribute("data-t"));
      if (typeof s === "string") el.innerHTML = html(count(fill(s, V)));
    });

    document.querySelectorAll("[data-bind]").forEach(function (el) {
      el.innerHTML = html(count(val(get(CFG, el.getAttribute("data-bind")))));
    });

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });

    // Hero photo
    var hero = document.getElementById("heroPhoto");
    if (CFG.heroPhoto) {
      hero.classList.add("has-photo");
      hero.style.backgroundImage = "url('" + CFG.heroPhoto + "')";
    }

    // What to expect
    document.getElementById("expectCards").innerHTML = T.expect.items.map(function (it) {
      return '<article class="card"><div class="card__icon"><svg viewBox="0 0 24 24" aria-hidden="true">' +
        (ICONS[it.icon] || "") + '</svg></div><h3>' + html(it.title) + '</h3><p>' +
        html(count(fill(it.text, V))) + '</p></article>';
    }).join("");

    // Schedule
    document.getElementById("times").innerHTML = CFG.schedule.map(function (m) {
      var time = count(val(m.time));
      return '<li class="time' + (m.day === 0 ? " time--main" : "") + '">' +
        '<div class="time__clock">' + html(time) + '</div>' +
        '<div><div class="time__day">' + esc(T.schedule.days[m.day] || "") + '</div>' +
        '<div class="time__title">' + html(val(m.title)) + '</div>' +
        (m.note ? '<div class="time__note">' + html(val(m.note)) + '</div>' : "") +
        '</div></li>';
    }).join("");

    var info = [
      [T.schedule.addressLabel, val(CFG.church.address)],
      [T.schedule.entranceLabel, val(CFG.church.entranceHint)],
      [T.schedule.parkingLabel, val(CFG.church.parking)]
    ].filter(function (r) { return r[1]; });
    document.getElementById("placeInfo").innerHTML = info.map(function (r) {
      return "<div><dt>" + esc(r[0]) + "</dt><dd>" + html(count(r[1])) + "</dd></div>";
    }).join("");

    var q = encodeURIComponent(CFG.church.mapQuery || strip(val(CFG.church.address)));
    var map = document.getElementById("map");
    var mapSrc = "https://www.google.com/maps?q=" + q + "&hl=" + lang + "&output=embed";
    if (map.getAttribute("src") !== mapSrc) map.setAttribute("src", mapSrc);
    map.setAttribute("title", T.schedule.mapTitle);
    document.getElementById("mapLink").href = "https://www.google.com/maps/search/?api=1&query=" + q;

    // Contact
    document.getElementById("contactLead").innerHTML = html(fill(T.contact.lead, V));
    var tg = strip(val(CFG.contact.telegram)).replace(/^@/, "");
    var wa = strip(val(CFG.contact.whatsapp)).replace(/\D/g, "");
    count(val(CFG.contact.telegram));
    count(val(CFG.contact.whatsapp));
    document.getElementById("tgLink").href = "https://t.me/" + encodeURIComponent(tg);
    document.getElementById("waLink").href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(T.contact.waMessage);

    var photo = document.getElementById("pastorPhoto");
    if (CFG.contact.photo) {
      photo.style.backgroundImage = "url('" + CFG.contact.photo + "')";
      photo.setAttribute("role", "img");
      photo.setAttribute("aria-label", T.contact.photoAlt);
      photo.removeAttribute("aria-hidden");
    }

    // FAQ
    document.getElementById("faqList").innerHTML = T.faq.items.map(function (it) {
      return "<details><summary>" + html(it.q) + "</summary><p>" + html(count(it.a)) + "</p></details>";
    }).join("");

    document.getElementById("phNote").hidden = placeholders === 0;
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
      render();
    });
  });

  render();
})();
