/* Athena 2.0 Fitness Bar — logica del sito.
   Legge i dati da js/menu-data.js (window.ATHENA). Qui non serve cambiare nulla
   per aggiornare menu, prezzi o orari. */
(function () {
  "use strict";
  var D = window.ATHENA;
  if (!D) return;

  var FILTRI = [
    { id: "tutti",   label: "Tutto" },
    { id: "post",    label: "Post-workout" },
    { id: "merenda", label: "Merenda / Energia" },
    { id: "pranzo",  label: "Pranzo / Asporto" },
  ];

  /* Dock mobile: dove c'è il hero, compare solo quando i suoil bottone giallo è uscito dallo schermo */
  var heroCta = document.querySelector(".hero-cta .btn-yellow"), dock = document.querySelector(".dock");
  if (heroCta && dock && "IntersectionObserver" in window) {
    dock.classList.add("dock-hidden");
    new IntersectionObserver(function (e) {
      var r = e[0];
      dock.classList.toggle("dock-hidden", r.isIntersecting || r.boundingClientRect.top > 60);
    }, { rootMargin: "-60px 0px 0px 0px" }).observe(heroCta); /* 60px = altezza header sticky */
  }

  /* Header: sparisce scorrendo giù oltre l'hero, riappare appena si scorre su */
  var topbar = document.querySelector(".topbar"), heroEl = document.querySelector(".hero"), lastY = window.scrollY, tick = false;
  if (topbar) window.addEventListener("scroll", function () {
    if (tick) return;
    tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var y = window.scrollY, limit = heroEl ? heroEl.offsetHeight : topbar.offsetHeight;
      var navOpen = document.getElementById("menuBtn") && document.getElementById("menuBtn").getAttribute("aria-expanded") === "true";
      if (Math.abs(y - lastY) < 4) return;
      document.body.classList.toggle("head-away", y > limit && y > lastY && !navOpen);
      lastY = y;
    });
  }, { passive: true });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function $(s, r) { return (r || document).querySelector(s); }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 4200);
  }

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg");
  function openLightbox(src, alt) {
    if (!lb.showModal) { window.open(src, "_blank"); return; }
    lbImg.src = src; lbImg.alt = alt || "";
    lb.showModal();
  }
  $("#lbClose").addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbImg) lb.close(); });

  /* ---------- Ordina in DM: copia un messaggio pronto e apre Instagram ---------- */
  function dmText(nome) {
    return nome ? "Ciao! Vorrei ordinare: " + nome + ". Passo verso le ore ___" : "";
  }
  function bindDm(a, nome) {
    a.addEventListener("click", function () {
      var txt = dmText(nome);
      if (!txt) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            toast("Messaggio copiato: incollalo nel DM e indica l'orario.");
          }, function () {});
        }
      } catch (e) {}
    });
  }
  document.querySelectorAll(".js-dm").forEach(function (a) { bindDm(a, ""); });

  /* ---------- Menu ---------- */
  var byId = {};
  D.menu.forEach(function (m) { byId[m.id] = m; });

  function cardMedia(m) {
    var wrap = el("div", "card-media");
    if (m.foto) {
      var b = el("button");
      b.type = "button";
      b.setAttribute("aria-label", "Ingrandisci la foto di " + m.nome);
      var img = el("img");
      img.src = m.foto; img.alt = m.nome; img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () { openLightbox(m.foto, m.nome); });
      wrap.appendChild(b);
    } else {
      var ph = el("div", "ph");
      var logo = el("img"); logo.src = "img/logo.png"; logo.alt = "";
      ph.appendChild(logo);
      ph.appendChild(el("span", null, "Foto in arrivo"));
      wrap.appendChild(ph);
    }
    if (m.novita) wrap.appendChild(el("span", "badge", "Novità"));
    else if (m.asporto) wrap.appendChild(el("span", "badge", "Anche d'asporto"));
    return wrap;
  }

  /* Riquadro nutrizionale: identico su ogni scheda, "—" dove il dato manca */
  function nutrition(m) {
    var box = el("div", "nutri");
    if (m.etichetta) {
      box.className = "nutri label";
      box.appendChild(el("small", null, "Valori nutrizionali sull'etichetta del prodotto"));
      return box;
    }
    var dl = el("dl");
    [["Kcal", m.kcal], ["Proteine", m.proteine], ["Carbo", m.carboidrati], ["Grassi", m.grassi]].forEach(function (r) {
      var d = el("div");
      d.appendChild(el("dt", null, r[0]));
      d.appendChild(el("dd", null, r[1] || "—"));
      dl.appendChild(d);
    });
    box.appendChild(dl);
    var has = m.kcal || m.proteine || m.carboidrati || m.grassi;
    box.appendChild(el("small", null, has
      ? (m.porzione ? "Kcal " + m.porzione + " · " : "") + "valori indicativi dichiarati dal locale"
      : "Valori non ancora disponibili"));
    return box;
  }

  function card(m) {
    var c = el("article", "card");
    c.dataset.tags = (m.tags || []).join(" ");
    c.appendChild(cardMedia(m));
    c.appendChild(el("h4", null, m.nome));
    c.appendChild(el("p", "desc", m.descrizione || ""));
    c.appendChild(nutrition(m));
    c.appendChild(m.prezzo ? el("p", "price", m.prezzo) : el("p", "price ask", "Prezzo: chiedi al banco"));

    var act = el("div", "card-actions");
    var a = el("a", "btn btn-dark btn-sm", "Ordina in DM");
    a.href = D.contatti.instagramBar; a.target = "_blank"; a.rel = "noopener";
    bindDm(a, m.nome);
    act.appendChild(a);
    c.appendChild(act);
    return c;
  }
  var menuRoot = $("#menuRoot");
  if (menuRoot) {
  var sections = [];
  D.categorie.forEach(function (cat) {
    var items = D.menu.filter(function (m) { return m.categoria === cat.id && !m.nascosto; });
    if (!items.length) return;
    var s = el("section", "cat");
    s.id = "cat-" + cat.id;
    s.appendChild(el("h3", null, cat.titolo));
    if (cat.sotto) s.appendChild(el("p", "cat-sub", cat.sotto));
    var grid = el("div", "cards");
    items.forEach(function (m) { grid.appendChild(card(m)); });
    s.appendChild(grid);
    menuRoot.appendChild(s);
    sections.push(s);
  });
  var empty = el("p", "empty", "Nessun piatto per questo filtro.");
  menuRoot.appendChild(empty);

  /* ---------- Filtri ---------- */
  var chips = $("#chips");
  function applyFilter(id) {
    var visibleSections = 0;
    sections.forEach(function (s) {
      var shown = 0;
      s.querySelectorAll(".card").forEach(function (c) {
        var ok = id === "tutti" || (c.dataset.tags || "").split(" ").indexOf(id) !== -1;
        c.hidden = !ok;
        if (ok) shown++;
      });
      s.hidden = shown === 0;
      if (shown) visibleSections++;
    });
    empty.style.display = visibleSections ? "none" : "block";
    chips.querySelectorAll(".chip").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.f === id ? "true" : "false");
    });
  }
  FILTRI.forEach(function (f) {
    var b = el("button", "chip", f.label);
    b.type = "button"; b.dataset.f = f.id;
    b.addEventListener("click", function () { applyFilter(f.id); });
    chips.appendChild(b);
  });
  applyFilter("tutti");

  /* ---------- Vista schede / lista ---------- */
  var viewBtns = document.querySelectorAll("#viewToggle button");
  function setView(v) {
    menuRoot.dataset.view = v;
    viewBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); });
    try { localStorage.setItem("athenaView", v); } catch (e) {}
  }
  viewBtns.forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.v); }); });
  var saved = "cards";
  try { saved = localStorage.getItem("athenaView") === "list" ? "list" : "cards"; } catch (e) {}
  setView(saved);

  /* ---------- Combinazioni consigliate ---------- */
  var combos = $("#combos");
  (D.consigliati || []).forEach(function (c) {
    var box = el("article", "combo");
    box.appendChild(el("h3", null, c.titolo));
    box.appendChild(el("p", null, c.testo));
    var ul = el("ul");
    c.voci.forEach(function (id) {
      var m = byId[id];
      if (!m || m.nascosto) return;
      var li = el("li"), a = el("a", null, m.nome);
      a.href = "#cat-" + m.categoria;
      a.addEventListener("click", function () { applyFilter("tutti"); });
      li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(ul);
    combos.appendChild(box);
  });

  }

  /* ---------- Galleria (pagina Il locale) ---------- */
  var gal = $("#gallery");
  if (gal) (D.galleria || []).forEach(function (g) {
    var f = el("figure");
    var b = el("button"); b.type = "button";
    b.setAttribute("aria-label", "Ingrandisci: " + g.alt);
    var i = el("img"); i.src = g.src; i.alt = g.alt; i.loading = "lazy";
    b.appendChild(i);
    b.addEventListener("click", function () { openLightbox(g.src, g.alt); });
    f.appendChild(b); gal.appendChild(f);
  });

  /* ---------- Menu di navigazione su smartphone ---------- */
  var menuBtn = $("#menuBtn"), nav = $("#nav");
  function setNav(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  menuBtn.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

  /* ---------- Orari e "Aperto ora" (fuso Europe/Rome) ---------- */
  var hoursTable = $("#hoursTable");
  if (!hoursTable) return;
  D.orariTesto.forEach(function (r) {
    var tr = el("tr");
    tr.appendChild(el("td", null, r[0]));
    tr.appendChild(el("td", null, r[1]));
    hoursTable.appendChild(tr);
  });

  function romeNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: map[o.weekday], min: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
  }
  function toMin(s) { var p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
  var DAYS = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];

  function updateOpen() {
    var box = $("#openNow"), txt = $("#openNowText");
    var n = romeNow();
    var today = D.orari[n.day];
    box.classList.remove("is-open", "is-closed");
    if (today && n.min >= toMin(today[0]) && n.min < toMin(today[1])) {
      box.classList.add("is-open");
      txt.textContent = "Aperto ora · chiude alle " + today[1].replace(/^0/, "");
      return;
    }
    box.classList.add("is-closed");
    if (today && n.min < toMin(today[0])) {
      txt.textContent = "Chiuso ora · apre oggi alle " + today[0].replace(/^0/, "");
      return;
    }
    for (var i = 1; i <= 7; i++) {
      var d = (n.day + i) % 7;
      if (D.orari[d]) {
        txt.textContent = "Chiuso ora · riapre " + (i === 1 ? "domani" : DAYS[d]) + " alle " + D.orari[d][0].replace(/^0/, "");
        return;
      }
    }
    txt.textContent = "Chiuso ora";
  }
  updateOpen();
  setInterval(updateOpen, 60000);

  /* evidenzia la riga di oggi */
  (function () {
    var d = romeNow().day, rows = hoursTable.rows;
    var idx = d === 0 ? 2 : d === 6 ? 1 : 0;
    if (rows[idx]) rows[idx].className = "today";
  })();
})();
