(function () {
  "use strict";
  var A = window.AVENT;
  var KEY = "avent-cesi-" + A.year;
  var MONTHS_DAY = function (n) { return n + (n === 1 ? "er" : "") + " décembre"; };
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);

  /* ---------- Date du jour ---------- */
  var simulated = null; // Date simulée (?date=2026-12-10 ou barre de démo)
  function parseISO(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  if (params.get("date")) simulated = parseISO(params.get("date"));

  // Phase du calendrier : avant le 1er déc., en cours, ou après le 24
  function phase() {
    var now = simulated || new Date();
    var d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (d0 < new Date(A.year, 11, 1)) return "before";
    if (d0 >= new Date(A.year, 11, 25)) return "after";
    return "during";
  }
  // Dernier jour accessible : 0 avant le 1er déc., 24 à partir du 25 déc.
  function unlockedDay() {
    var ph = phase();
    if (ph === "before") return 0;
    if (ph === "after") return 24;
    return (simulated || new Date()).getDate();
  }
  function isTodayDoor(n) { return phase() === "during" && unlockedDay() === n; }

  /* ---------- Progression (localStorage, tolérant aux erreurs) ---------- */
  var state = { opened: [], revealed: [], seen: 0 };
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        state.opened = Array.isArray(s.opened) ? s.opened : [];
        state.revealed = Array.isArray(s.revealed) ? s.revealed : [];
        state.seen = +s.seen || 0;
      }
    } catch (e) { /* stockage indisponible : on continue en mémoire */ }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function add(list, n) { if (list.indexOf(n) === -1) list.push(n); }

  /* ---------- Rendu de la grille ---------- */
  var byDay = {};
  A.days.forEach(function (x) { byDay[x.d] = x; });

  // Ordre d'affichage : mélangé à chaque chargement de la page (Fisher-Yates)
  var order = A.order.slice(), posOf = {};
  for (var q = order.length - 1; q > 0; q--) {
    var r0 = Math.floor(Math.random() * (q + 1)), tmp = order[q];
    order[q] = order[r0]; order[r0] = tmp;
  }
  order.forEach(function (n, i) { posOf[n] = i; });

  var SVGNS = "http://www.w3.org/2000/svg";
  function svgUse(cls, id) {
    var s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("class", cls);
    s.setAttribute("viewBox", "0 0 64 64");
    s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS(SVGNS, "use");
    u.setAttribute("href", "#" + id);
    s.appendChild(u);
    return s;
  }
  function scheme(i) { return "s" + (i % 5); }
  function motifOf(i) { return "m-" + A.motifs[i % A.motifs.length]; }

  /* ---------- Colonnes (responsive) ---------- */
  var mqWide = window.matchMedia("(min-width: 1300px)");
  var mqMid = window.matchMedia("(min-width: 520px)");
  function colCount() { return mqWide.matches ? 6 : (mqMid.matches ? 4 : 3); }

  // Simule le placement de la grille pour que deux tuiles voisines n'aient jamais la même couleur
  var NS = 8; // nombre de palettes de tuiles (s0 à s7)
  var schemeMap = {};
  function computeSchemes(cols, wideList) {
    var occ = {}, cursor = 0;
    schemeMap = {};
    order.forEach(function (n, i) {
      var span = wideList.indexOf(i) !== -1 ? 2 : 1, pos = cursor, r, c;
      for (;; pos++) {
        r = Math.floor(pos / cols); c = pos % cols;
        if (c + span > cols) continue;
        if (!occ[r + "," + c] && (span === 1 || !occ[r + "," + (c + 1)])) break;
      }
      var near = {};
      if (c > 0 && occ[r + "," + (c - 1)] != null) near[occ[r + "," + (c - 1)]] = 1;
      for (var k = 0; k < span; k++) if (r > 0 && occ[(r - 1) + "," + (c + k)] != null) near[occ[(r - 1) + "," + (c + k)]] = 1;
      var s = i % NS;
      for (var t = 0; t < NS && near[s]; t++) s = (s + 1) % NS;
      for (var m = 0; m < span; m++) occ[r + "," + (c + m)] = s;
      schemeMap[n] = s;
      cursor = pos + span;
    });
  }

  function buildDoor(n, i, wideList) {
    var u = unlockedDay();
    var locked = n > u;
    var isOpened = state.opened.indexOf(n) !== -1;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "door s" + schemeMap[n] + " " + (locked ? "locked" : "available") + (wideList.indexOf(i) !== -1 ? " wide" : "");
    b.dataset.day = n;
    b.dataset.i = i;
    if (!locked && isTodayDoor(n)) b.classList.add("today");
    if (!locked && isOpened) b.classList.add("opened");

    var label = locked
      ? "Porte " + n + ", verrouillée, s'ouvre le " + MONTHS_DAY(n)
      : "Porte " + n + (isOpened ? ", déjà ouverte" : "");
    b.setAttribute("aria-label", label);
    if (locked) b.setAttribute("aria-disabled", "true");

    b.appendChild(svgUse("motif", motifOf(i)));
    var num = document.createElement("span");
    num.className = "num";
    num.textContent = n;
    b.appendChild(num);

    if (locked || isOpened) {
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.appendChild(svgUse("", locked ? "u-lock" : "u-check"));
      b.appendChild(badge);
    }
    b.addEventListener("click", function () { onDoor(n, b); });
    return b;
  }

  function render() {
    var grid = $("grid"), cols = colCount(), wideList = A.wide[cols];
    grid.textContent = "";
    grid.dataset.cols = cols;
    computeSchemes(cols, wideList);
    order.forEach(function (n, i) { grid.appendChild(buildDoor(n, i, wideList)); });
    var u = unlockedDay();
    var nb = state.opened.filter(function (n) { return n <= u; }).length;
    renderToday();
    renderMedals(nb);
    renderEvent();
    $("bar").style.width = Math.round(nb / 24 * 100) + "%";
    var p = $("progress");
    p.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = nb + " / 24";
    p.appendChild(strong);
    var txt = " portes ouvertes";
    if (u === 0) txt += " · le calendrier s'ouvre le 1er décembre";
    else if (u < 24) txt += " · prochaine porte le " + MONTHS_DAY(u + 1);
    else txt += " · toutes les portes sont accessibles";
    p.appendChild(document.createTextNode(txt));
  }

  /* ---------- Porte du jour (panneau) ---------- */
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function renderToday() {
    var box = $("today"), ph = phase(), u = unlockedDay();
    box.textContent = "";
    if (ph === "before") {
      box.appendChild(el("p", "t-label", "Bientôt"));
      box.appendChild(el("p", "t-text", "Le calendrier s'ouvre le 1er décembre. Une porte par jour, jusqu'au 24 !"));
    } else if (ph === "after") {
      box.appendChild(el("p", "t-label", "Merci d'être passé·e !"));
      box.appendChild(el("p", "t-text", "Les 24 portes sont ouvertes. Et toi, quelle porte vas-tu ouvrir ?"));
      var a = el("a", "btn primary", "Découvrir les formations");
      a.href = A.siteUrl; a.target = "_blank"; a.rel = "noopener";
      box.appendChild(a);
    } else {
      box.appendChild(el("p", "t-label", "Porte du jour · " + MONTHS_DAY(u)));
      box.appendChild(el("p", "t-text", byDay[u].riddle));
      var seen = state.opened.indexOf(u) !== -1;
      var b = el("button", "btn primary", (seen ? "Revoir la porte n° " : "Ouvrir la porte n° ") + u);
      b.type = "button";
      b.addEventListener("click", function () { onDoor(u, null); });
      box.appendChild(b);
    }
  }

  /* ---------- Journée portes ouvertes (panneau) ---------- */
  function renderEvent() {
    var ev = A.event, box = $("event");
    if (!ev) { box.hidden = true; return; }
    var now = simulated || new Date();
    var d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var day = new Date(ev.year, ev.month - 1, ev.day);
    var diff = Math.round((day - d0) / 86400000);
    if (diff < 0) { box.hidden = true; return; } // passée : on masque
    var weekday = day.toLocaleDateString("fr-FR", { weekday: "long" });
    var month = day.toLocaleDateString("fr-FR", { month: "long" });
    var when = diff === 0 ? "Aujourd'hui !" : (diff === 1 ? "Demain" : "Dans " + diff + " jours");
    box.textContent = "";
    box.href = ev.url;
    var date = el("div", "ev-date");
    date.appendChild(el("strong", null, String(ev.day)));
    date.appendChild(el("span", null, month.slice(0, 3) + "."));
    var body = el("div", "ev-body");
    body.appendChild(el("p", "ev-kicker", ev.title));
    body.appendChild(el("p", "ev-main", weekday.charAt(0).toUpperCase() + weekday.slice(1) + " " + ev.day + " " + month));
    body.appendChild(el("p", "ev-sub", (ev.where ? ev.where + " · " : "") + when));
    box.appendChild(date);
    box.appendChild(body);
    box.appendChild(el("span", "ev-arrow", "→"));
    box.setAttribute("aria-label", ev.title + ", " + weekday + " " + ev.day + " " + month + (ev.where ? ", " + ev.where : ""));
    box.hidden = false;
  }

  /* ---------- Interactions ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  function onDoor(n, el) {
    if (n > unlockedDay()) {
      if (el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
      toast("Patience ! Cette porte s'ouvre le " + MONTHS_DAY(n) + ".");
      return;
    }
    add(state.opened, n); save();
    openModal(n); // la grille est redessinée à la fermeture
  }


  /* ---------- Badges (6, 12, 18, 24 portes ouvertes) ---------- */
  function levelOf(nb) {
    var lv = 0;
    A.badges.forEach(function (b, i) { if (nb >= b.n) lv = i + 1; });
    return lv; // 0 = aucun badge, 1 à 4 sinon
  }
  function openedCount() {
    var u = unlockedDay();
    return state.opened.filter(function (n) { return n <= u; }).length;
  }
  function renderMedals(nb) {
    var box = $("medals"), lv = levelOf(nb), done = lv >= A.badges.length;
    box.textContent = "";
    box.appendChild(el("p", "medals-title", "Mes badges"));
    var row = el("div", "medals-row");
    A.badges.forEach(function (b, i) {
      var got = i < lv;
      var btn = el("button", "medal" + (got ? "" : " locked"));
      btn.type = "button";
      btn.setAttribute("aria-label", got ? "Badge " + b.name + ", obtenu" : "Badge " + b.name + ", à débloquer avec " + b.n + " portes ouvertes");
      if (got) {
        var img = document.createElement("img");
        img.src = b.img; img.alt = ""; img.width = 90; img.height = 90;
        btn.appendChild(img);
      } else {
        btn.appendChild(el("strong", "", b.n));
        btn.appendChild(el("span", "", "portes"));
      }
      btn.addEventListener("click", function () {
        if (got) openBadge(i);
        else toast("Encore " + (b.n - nb) + " porte" + (b.n - nb > 1 ? "s" : "") + " à ouvrir pour ce badge.");
      });
      row.appendChild(btn);
    });
    box.appendChild(row);
    var next = done ? null : A.badges[lv];
    var track = el("div", "medals-bar");
    track.setAttribute("aria-hidden", "true");
    var fill = document.createElement("span");
    fill.style.width = (done ? 100 : Math.round(nb / next.n * 100)) + "%";
    track.appendChild(fill);
    box.appendChild(track);
    var p = el("p", "medals-text");
    if (done) p.textContent = "Bravo, tu as débloqué tous les badges !";
    else {
      var left = next.n - nb;
      p.appendChild(el("strong", "", nb + " / " + next.n));
      p.appendChild(document.createTextNode(" · " + (lv === 0 ? "ouvre " : "encore ") + left + " porte" + (left > 1 ? "s" : "") + " pour le badge « " + next.name + " »."));
    }
    box.appendChild(p);
  }

  var bmodal = $("bmodal"), bcurrent = 0;
  function openBadge(i) {
    var b = A.badges[i];
    bcurrent = i;
    $("b-img").src = b.img;
    $("b-img").alt = "Badge " + b.name;
    $("b-title").textContent = "Badge « " + b.name + " »";
    $("b-text").textContent = "Tu as ouvert " + b.n + " porte" + (b.n > 1 ? "s" : "") + " sur 24. Bravo !";
    $("b-dl").href = b.img;
    $("b-dl").setAttribute("download", "badge-cesi-" + b.n + "-portes.png");
    $("b-linkedin").href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(siteBase() + "badge-" + b.n + "/");
    if (!bmodal.open) bmodal.showModal();
  }
  // Nouveau palier atteint : on l'annonce une fois, quand aucune autre fenêtre n'est ouverte
  function checkBadge() {
    var lv = levelOf(openedCount());
    if (lv > state.seen && !modal.open && !bmodal.open) {
      state.seen = lv; save();
      openBadge(lv - 1);
    }
  }
  $("b-close").addEventListener("click", function () { bmodal.close(); });
  bmodal.addEventListener("click", function (e) { if (e.target === bmodal) bmodal.close(); });
  bmodal.addEventListener("close", function () { checkBadge(); });
  $("b-copy").addEventListener("click", function () {
    var u = siteBase() + "badge-" + A.badges[bcurrent].n + "/";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(u).then(function () { toast("Lien copié !"); }, function () { toast(u); });
    } else { toast(u); }
  });

  /* ---------- Fenêtre ---------- */
  var modal = $("modal"), current = null;

  function siteBase() {
    var b = A.baseUrl && A.baseUrl.indexOf("COMPTE") < 0 ? A.baseUrl : (location.origin + location.pathname.replace(/[^\/]*$/, ""));
    return b.replace(/\/?$/, "/");
  }
  function shareUrl(n) {
    // Page de partage statique (balises Open Graph pour LinkedIn), générée par tools/build.py
    return siteBase() + "jour-" + n + "/";
  }

  function showAnswer(n) {
    var data = byDay[n], sector = A.sectors[data.s];
    $("m-chip").textContent = sector.label;
    $("m-job").textContent = data.job;
    $("m-blurb").textContent = data.blurb;
    $("m-link").href = data.url || A.siteUrl;
    $("m-link").textContent = (data.final ? "Découvrir les formations CESI" : "Découvrir les formations") + " →";
    $("m-answer").hidden = false;
    $("m-actions").hidden = true;
    $("m-hint").hidden = true;
    $("m-share").hidden = false;
    var u = shareUrl(n);
    $("m-linkedin").href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(u);
  }

  function openModal(n) {
    var data = byDay[n], sector = A.sectors[data.s];
    current = n;
    var i = posOf[n] || 0;
    var tile = $("m-tile");
    tile.className = "m-tile s" + (schemeMap[n] != null ? schemeMap[n] : i % NS);
    tile.textContent = "";
    tile.appendChild(svgUse("motif", motifOf(i)));
    $("m-day").textContent = "Porte n° " + n + " · " + MONTHS_DAY(n);
    $("m-title").textContent = data.riddle;
    $("m-hint").textContent = data.hint;
    $("m-hint").hidden = true;
    $("m-hint-btn").hidden = false;
    $("m-actions").hidden = false;
    $("m-answer").hidden = true;
    $("m-share").hidden = true;
    $("m-reveal-btn").textContent = data.final ? "Voir la suite" : "Révéler la réponse";
    if (state.revealed.indexOf(n) !== -1) showAnswer(n);
    if (!modal.open) modal.showModal();
    try { history.replaceState(null, "", "#jour-" + n); } catch (e) {}
  }

  function closeModal() {
    if (modal.open) modal.close();
  }
  modal.addEventListener("close", function () {
    current = null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    render(); // met à jour l'état des portes
    checkBadge();
  });
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  $("m-close").addEventListener("click", closeModal);
  $("m-hint-btn").addEventListener("click", function () {
    $("m-hint").hidden = false;
    $("m-hint-btn").hidden = true;
  });
  $("m-reveal-btn").addEventListener("click", function () {
    if (current == null) return;
    add(state.revealed, current); save();
    showAnswer(current);
  });
  $("m-copy").addEventListener("click", function () {
    var u = shareUrl(current);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(u).then(function () { toast("Lien copié !"); }, function () { toast(u); });
    } else { toast(u); }
  });

  /* ---------- Lien direct (#jour-12) ---------- */
  function handleHash() {
    var m = /^#jour-(\d{1,2})$/.exec(location.hash);
    if (!m) return;
    var n = +m[1];
    if (n < 1 || n > 24) return;
    if (n > unlockedDay()) {
      toast("Cette porte s'ouvre le " + MONTHS_DAY(n) + ". Reviens ce jour-là !");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      return;
    }
    add(state.opened, n); save();
    render();
    openModal(n);
  }

  /* ---------- Barre de démo (?demo=1) ---------- */
  function setupDemo() {
    if (!params.has("demo") && !window.AVENT_PROTO) return;
    $("demo").hidden = false;
    var inp = $("demo-date");
    if (simulated) inp.value = simulated.getFullYear() + "-" + String(simulated.getMonth() + 1).padStart(2, "0") + "-" + String(simulated.getDate()).padStart(2, "0");
    inp.addEventListener("change", function () { simulated = parseISO(inp.value); render(); });
    $("demo-reset").addEventListener("click", function () { simulated = null; inp.value = ""; render(); });
    $("demo-clear").addEventListener("click", function () { state = { opened: [], revealed: [], seen: 0 }; save(); render(); });
    document.querySelectorAll("[data-open]").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = +b.dataset.open;
        simulated = new Date(A.year, 11, 25); // toutes les portes accessibles
        inp.value = "";
        state.opened = []; for (var d = 1; d <= n; d++) state.opened.push(d);
        state.seen = levelOf(n - 1); // pour voir l'annonce du palier qui vient d'être franchi
        save(); render(); checkBadge();
      });
    });
  }

  /* ---------- Démarrage ---------- */
  var fond = params.get("fond");
  if (fond && /^[a-f]$/.test(fond)) document.body.classList.add("fond-" + fond); // fond blanc par défaut ; ?fond=a à f pour essayer les autres
  load();
  setupDemo();
  render();
  handleHash();
  if (!/^#jour-/.test(location.hash)) checkBadge();
  window.addEventListener("hashchange", handleHash);
  [mqWide, mqMid].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener("change", render); else mq.addListener(render);
  });
})();
