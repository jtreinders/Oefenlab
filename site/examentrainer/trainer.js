/* Examentrainer – schermen, keuzes, oefenronde en voortgang.
   Voortgang alleen in localStorage (prefix examentrainer_), altijd in try/catch. Er gaat niets naar een server. */
(function () {
  "use strict";
  var K = window.ETKern, esc = K.esc;
  var $ = function (id) { return document.getElementById(id); };

  var VORMEN = [["berekenen", "Berekenen"], ["meerkeuze", "Meerkeuze"], ["uitleggen", "Uitleggen"], ["tekenen", "Tekenen"],
    ["invullen", "Invullen"], ["open", "Open antwoord"], ["overig", "Overig"]];
  var MEDIA = [["tekst", "Alleen tekst"], ["afbeelding", "Plaatje"], ["tabel", "Tabel"], ["grafiek", "Grafiek"],
    ["combinatie", "Meer bronnen samen (bijv. tekst en tabel)"], ["geen", "Geen bron"]];
  var NIVS = [[1, "Makkelijk"], [2, "Gemiddeld"], [3, "Moeilijk"]];
  var PUNTEN = [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4 of meer"]];
  var SOORTEN = [["open", "Open"], ["gesloten", "Gesloten"]];
  var TIJDEN = [0, 30, 45, 60, 90, 120];

  var S = { index: null, vak: null, bank: null, n: 10, tijd: 0, keuze: leegKeuze(), ronde: null, timer: null, niveaus: [], vervallen: null };

  /* Niveaus in vaste volgorde; alleen niveaus met een vak worden getoond. */
  var NIVEAUS = ["BB", "KB", "GL/TL", "havo", "vwo"];
  /* Vakken die niet meer bestaan: een leerling die ze zoekt, krijgt een melding in plaats van vragen. */
  var VERVALLEN = [
    { naam: "NaSk2", niveau: "KB", melding: "NaSk2 bestaat niet meer in de kaderberoepsgerichte leerweg (KB). Op KB heb je NaSk1. Kies NaSk1, of kies niveau GL/TL als je NaSk2 hebt." }
  ];

  function leegKeuze() {
    return { leerdoelen: new Set(), groepen: new Set(), soort: new Set(), vorm: new Set(), medium: new Set(),
      niv: new Set(), punten: new Set(), jaarVan: 0, jaarTot: 0, tijdvak: new Set() };
  }

  /* ---------- opslag ---------- */
  function lees(k, d) { try { var v = JSON.parse(localStorage.getItem("examentrainer_" + k) || "null"); return v == null ? d : v; } catch (e) { return d; } }
  function schrijf(k, v) { try { localStorage.setItem("examentrainer_" + k, JSON.stringify(v)); } catch (e) {} }
  function wis(k) { try { localStorage.removeItem("examentrainer_" + k); } catch (e) {} }
  function voortgang() { return lees("voortgang_" + S.vak.id, {}); }          // {Bank-ID: [punten, max, tijd]}
  function later() { return lees("later_" + S.vak.id, []); }                  // [Bank-ID]

  /* ---------- schermen ---------- */
  var huidig = null;
  function toon(naam) {
    document.querySelectorAll(".et-scherm").forEach(function (s) { s.hidden = s.id !== "s-" + naam; });
    huidig = naam;
    var h = document.querySelector("#s-" + naam + " [tabindex='-1']");
    if (h) h.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-terug]").forEach(function (b) {
    b.addEventListener("click", function () { toon(b.getAttribute("data-terug")); tekenKiezen(); });
  });

  function seg(el, items, actief, klik) {
    el.innerHTML = items.map(function (it) {
      return '<button type="button" data-w="' + esc(it[0]) + '" aria-pressed="' + (actief(it[0]) ? "true" : "false") + '">' + it[1] + "</button>";
    }).join("");
    el.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { klik(b.getAttribute("data-w")); });
    });
  }
  function toggle(set, w) { if (set.has(w)) set.delete(w); else set.add(w); }

  /* ---------- laden ---------- */
  function laad() {
    fetch("data/index.json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("geen index");
      return r.json();
    }).then(function (idx) {
      S.index = idx;
      if (!idx.vakken || !idx.vakken.length) throw new Error("geen vakken");
      var vorig = lees("vak", null);
      var bestaat = idx.vakken.filter(function (v) { return v.id === vorig; })[0];
      var start = bestaat || idx.vakken.filter(function (v) { return v.niveau === "GL/TL"; })[0] || idx.vakken[0];
      var bewaard = lees("niveaus", null);
      S.niveaus = Array.isArray(bewaard) ? bewaard.filter(function (n) { return idx.vakken.some(function (v) { return v.niveau === n; }); }) : [];
      if (!S.niveaus.length) S.niveaus = [start.niveau];
      if (S.niveaus.indexOf(start.niveau) < 0) start = idx.vakken.filter(function (v) { return S.niveaus.indexOf(v.niveau) >= 0; })[0] || start;
      return kiesVak(start.id);
    }).catch(function () {
      $("laden").textContent = "De examenvragen zijn nog niet geplaatst. Kom later terug.";
    });
  }
  function kiesVak(id) {
    var v = S.index.vakken.filter(function (x) { return x.id === id; })[0];
    $("laden").hidden = false; $("laden").textContent = "De vragen van " + v.naam + " worden geladen…";
    return fetch("data/" + encodeURIComponent(v.bestand) + "?v=" + encodeURIComponent(S.index.versie || ""))
      .then(function (r) { if (!r.ok) throw new Error("bestand"); return r.json(); })
      .then(function (bank) {
        bank = K.prepare(bank);
        return bank.formules ? laadKatex().then(function () { return bank; }) : bank;
      })
      .then(function (bank) {
        S.vak = v; S.bank = bank; S.vervallen = null; S.keuze = leegKeuze(); open = {}; schrijf("vak", v.id);
        if (bank.algemeneBron) $("algemene-bron").textContent = bank.algemeneBron + ". De vragen en correctievoorschriften zijn ongewijzigd overgenomen.";
        $("laden").hidden = true;
        tekenKiezen(); toon("kiezen");
      });
  }

  var laadKatexBelofte = null;
  function laadKatex() {
    if (window.katex) return Promise.resolve();
    if (!laadKatexBelofte) laadKatexBelofte = new Promise(function (ok) {
      var sc = document.createElement("script");
      sc.src = "lib/katex/katex.min.js?v=e8d8855059";
      sc.onload = function () { ok(); };
      sc.onerror = function () { laadKatexBelofte = null; ok(); };   // zonder KaTeX staat de formule als tekst
      document.head.appendChild(sc);
    });
    return laadKatexBelofte;
  }

  /* ---------- Kiezen ---------- */
  function niveausMetVak() {
    return NIVEAUS.filter(function (n) { return S.index.vakken.some(function (v) { return v.niveau === n; }); })
      .concat(S.index.vakken.map(function (v) { return v.niveau; }).filter(function (n, i, a) { return NIVEAUS.indexOf(n) < 0 && a.indexOf(n) === i; }));
  }
  function zetNiveaus(lijst) {
    S.niveaus = lijst; schrijf("niveaus", lijst);
    var zichtbaar = S.index.vakken.filter(function (v) { return !lijst.length || lijst.indexOf(v.niveau) >= 0; });
    if (S.vak && zichtbaar.some(function (v) { return v.id === S.vak.id; })) { tekenKiezen(); return; }
    S.vervallen = null;
    if (zichtbaar.length) kiesVak(zichtbaar[0].id); else tekenKiezen();
  }
  function tekenKiezen() {
    if (!S.bank) return;
    /* niveaus als vinkjes: meer niveaus tegelijk mag; niets aangevinkt = alle niveaus */
    var nv = $("niveaus");
    nv.innerHTML = niveausMetVak().map(function (n) {
      return '<label class="ol-check"><input type="checkbox" value="' + esc(n) + '"' + (S.niveaus.indexOf(n) >= 0 ? " checked" : "") + "><span>" + esc(n) + "</span></label>";
    }).join("");
    nv.querySelectorAll("input").forEach(function (cb) {
      cb.onchange = function () {
        var lijst = Array.prototype.filter.call(nv.querySelectorAll("input"), function (x) { return x.checked; }).map(function (x) { return x.value; });
        zetNiveaus(lijst);
        var terug = nv.querySelector('input[value="' + cb.value + '"]'); if (terug) terug.focus();
      };
    });
    var alle = !S.niveaus.length, meer = alle || S.niveaus.length > 1;
    var opNiveau = function (n) { return alle || S.niveaus.indexOf(n) >= 0; };
    var vk = $("vakken");
    var plek = function (n) { var i = NIVEAUS.indexOf(n); return i < 0 ? 99 : i; };
    var hier = S.index.vakken.filter(function (v) { return opNiveau(v.niveau); })
      .map(function (v, i) { return [v, i]; })
      .sort(function (a, b) { return plek(a[0].niveau) - plek(b[0].niveau) || a[1] - b[1]; })
      .map(function (x) { return x[0]; });
    var weg = VERVALLEN.filter(function (x) { return opNiveau(x.niveau); });
    vk.innerHTML = hier.map(function (v) {
      return '<button type="button" class="ol-btn-ghost" data-vak="' + esc(v.id) + '" aria-pressed="' + (!S.vervallen && v.id === S.vak.id) + '">' + esc(v.naam) + (meer ? ' <span class="et-aantal">' + esc(v.niveau) + "</span>" : "") + "</button>";
    }).join("") + weg.map(function (x, i) {
      return '<button type="button" class="ol-btn-ghost is-vervallen" data-vervallen="' + i + '" aria-pressed="' + (S.vervallen === x) + '">' + esc(x.naam) + (meer ? ' <span class="et-aantal">' + esc(x.niveau) + "</span>" : "") + "</button>";
    }).join("");
    vk.querySelectorAll("button[data-vak]").forEach(function (b) {
      b.onclick = function () {
        if (b.getAttribute("data-vak") !== S.vak.id) kiesVak(b.getAttribute("data-vak"));
        else if (S.vervallen) { S.vervallen = null; tekenKiezen(); }
      };
    });
    vk.querySelectorAll("button[data-vervallen]").forEach(function (b) {
      b.onclick = function () { S.vervallen = weg[+b.getAttribute("data-vervallen")]; tekenKiezen(); $("vervallen").focus(); };
    });
    $("vervallen").hidden = !S.vervallen;
    $("vervallen").tabIndex = -1;
    $("vervallen").innerHTML = S.vervallen ? '<span class="ol-fb-icon">!</span><span><b>Dit vak bestaat niet meer.</b> ' + esc(S.vervallen.melding) + "</span>" : "";
    $("keuze-rest").hidden = !!S.vervallen;
    if (S.vervallen) return;
    var k = S.keuze;
    var groepItems = S.bank.groepen.map(function (g) { return [g.id, "<b>" + esc(g.code) + "</b> " + esc(g.naam)]; });
    seg($("onderwerpen"), groepItems, function (g) { return groepGekozen(g) === "ja"; }, function (g) {
      var grp = groepById(g), aan = groepGekozen(g) === "ja";
      grp.leerdoelen.forEach(function (l) { if (aan) k.leerdoelen.delete(l); else k.leerdoelen.add(l); });
      if (aan) k.groepen.delete(g); else k.groepen.add(g);
      tekenKiezen();
    });
    var nLd = k.leerdoelen.size;
    $("info-leerdoelen").textContent = nLd || k.groepen.size ? nLd + " gekozen" : "alle";
    $("info-kenmerken").textContent = kenmerkSamenvatting();
    document.querySelectorAll("#aantal button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(+b.getAttribute("data-n") === S.n));
    });
    var n = K.kandidaten(S.bank, k).length;
    $("teller").textContent = n + (n === 1 ? " vraag past" : " vragen passen") + " bij je keuze";
    $("melding-kiezen").textContent = n && n < S.n ? "Er passen minder vragen dan je wilt. Je krijgt er " + n + "." : "";
    $("knop-oefenen").disabled = $("knop-word").disabled = !n;
    $("knop-examen").disabled = !K.heleExamens(S.bank, S.vak.id).length;
  }
  function groepById(id) { return S.bank.groepen.filter(function (g) { return g.id === id; })[0]; }
  function groepGekozen(id) {
    var g = groepById(id), k = S.keuze;
    if (!g.leerdoelen.length) return k.groepen.has(id) ? "ja" : "nee";
    var n = g.leerdoelen.filter(function (l) { return k.leerdoelen.has(l); }).length;
    return n === 0 ? "nee" : n === g.leerdoelen.length ? "ja" : "deels";
  }
  function kenmerkSamenvatting() {
    var k = S.keuze, d = [];
    if (k.soort.size) d.push("soort");
    if (k.vorm.size) d.push("vraagvorm");
    if (k.niv.size) d.push("moeilijkheid");
    if (k.punten.size) d.push("punten");
    if (k.jaarVan || k.jaarTot) d.push("jaar");
    if (k.tijdvak.size) d.push("tijdvak");
    if (k.medium.size) d.push("bron");
    var t = d.length ? d.join(", ") : "alle";
    if (S.tijd) t += " · " + S.tijd + " min";
    return t;
  }
  document.querySelectorAll("#aantal button").forEach(function (b) {
    b.addEventListener("click", function () { S.n = +b.getAttribute("data-n"); tekenKiezen(); });
  });
  $("knop-leerdoelen").onclick = function () { tekenLeerdoelen(); toon("leerdoelen"); };
  $("knop-kenmerken").onclick = function () { tekenKenmerken(); toon("kenmerken"); };
  $("knop-oefenen").onclick = function () {
    var lijst = K.kies(K.kandidaten(S.bank, S.keuze), S.n);
    start("oefenen", lijst, 0);
  };
  $("knop-word").onclick = function () {
    var lijst = K.kies(K.kandidaten(S.bank, S.keuze), S.n);
    maakWord(lijst, $("melding-kiezen"));
  };
  $("knop-examen").onclick = function () { tekenExamens(); toon("examen"); };
  $("knop-voortgang").onclick = function () { if (S.bank) { tekenVoortgang(); toon("voortgang"); } };

  /* ---------- Leerdoelen ---------- */
  var open = {};
  function tekenLeerdoelen() {
    var k = S.keuze, telLd = {}, telGr = {};
    S.bank.vragen.forEach(function (q) {
      q.ld.forEach(function (l) { telLd[l] = (telLd[l] || 0) + 1; });
      q._groepen.forEach(function (g) { telGr[g] = (telGr[g] || 0) + 1; });
    });
    $("ld-boom").innerHTML = S.bank.groepen.map(function (g) {
      var st = groepGekozen(g.id), lijstId = "ld-" + g.id;
      return '<div class="et-groep"><div class="et-groepkop">' +
        '<label class="ol-check"><input type="checkbox" data-groep="' + esc(g.id) + '"' + (st === "ja" ? " checked" : "") + ">" +
        "<span>" + esc(g.code) + " " + esc(g.naam) + ' <span class="et-aantal">' + (telGr[g.id] || 0) + " vragen</span></span></label>" +
        (g.leerdoelen.length ? '<button type="button" class="et-open" aria-expanded="' + !!open[g.id] + '" aria-controls="' + esc(lijstId) +
          '"><span class="ol-sr">Leerdoelen van ' + esc(g.code) + " </span><span class=\"et-pijl\" aria-hidden=\"true\">›</span></button>" : "") +
        '</div><div class="et-ldlijst" id="' + esc(lijstId) + '"' + (open[g.id] ? "" : " hidden") + ">" +
        g.leerdoelen.map(function (l) {
          var ld = S.bank.leerdoelen[l] || {};
          return '<label class="ol-check"><input type="checkbox" data-ld="' + esc(l) + '"' + (k.leerdoelen.has(l) ? " checked" : "") + ">" +
            "<span>" + esc(ld.label || ld.tekst || l) + ' <span class="et-aantal">' + (telLd[l] || 0) + "</span></span></label>";
        }).join("") + "</div></div>";
    }).join("");
    document.querySelectorAll("#ld-boom input[data-groep]").forEach(function (cb) {
      cb.indeterminate = groepGekozen(cb.getAttribute("data-groep")) === "deels";
      cb.onchange = function () {
        var g = groepById(cb.getAttribute("data-groep"));
        g.leerdoelen.forEach(function (l) { if (cb.checked) k.leerdoelen.add(l); else k.leerdoelen.delete(l); });
        if (cb.checked) k.groepen.add(g.id); else k.groepen.delete(g.id);
        tekenLeerdoelen(); focusTerug('input[data-groep="' + g.id + '"]');
      };
    });
    document.querySelectorAll("#ld-boom input[data-ld]").forEach(function (cb) {
      cb.onchange = function () {
        var l = cb.getAttribute("data-ld"), g = S.bank.groepVan[l];
        if (cb.checked) k.leerdoelen.add(l); else k.leerdoelen.delete(l);
        // de groep telt alleen als geheel mee als alles gekozen is (vragen die alleen aan de groep hangen)
        if (groepGekozen(g) === "ja") k.groepen.add(g); else k.groepen.delete(g);
        tekenLeerdoelen(); focusTerug('input[data-ld="' + l + '"]');
      };
    });
    document.querySelectorAll("#ld-boom .et-open").forEach(function (b) {
      b.onclick = function () {
        var g = b.getAttribute("aria-controls").slice(3);
        open[g] = !open[g]; tekenLeerdoelen(); focusTerug('.et-open[aria-controls="ld-' + g + '"]');
      };
    });
    var n = K.kandidaten(S.bank, k).length;
    $("ld-gekozen").textContent = (k.leerdoelen.size ? k.leerdoelen.size + " gekozen" : "alles");
    $("ld-klaar").textContent = "Klaar · " + n + " vragen";
  }
  function focusTerug(sel) { var el = document.querySelector("#ld-boom " + sel); if (el) el.focus(); }
  $("ld-wis").onclick = function () { S.keuze.leerdoelen.clear(); S.keuze.groepen.clear(); tekenLeerdoelen(); };
  $("ld-klaar").onclick = function () { tekenKiezen(); toon("kiezen"); };

  /* ---------- Meer kenmerken ---------- */
  var kmOpen = {};
  function tekenKenmerken() {
    var k = S.keuze, jaren = [];
    Object.keys(S.bank.examens).forEach(function (e) { var j = S.bank.examens[e].jaar; if (j && jaren.indexOf(j) < 0) jaren.push(j); });
    jaren.sort();
    var tvs = [];
    Object.keys(S.bank.examens).forEach(function (e) { var t = S.bank.examens[e].tijdvak; if (t && tvs.indexOf(t) < 0) tvs.push(t); });
    tvs.sort();
    var rijen = [
      ["soort", "Soort vraag", SOORTEN],
      ["vorm", "Vraagvorm", VORMEN],
      ["niv", "Moeilijkheid", NIVS],
      ["punten", "Punten", PUNTEN],
      ["jaar", "Examenjaar", null],
      ["tijdvak", "Tijdvak", tvs.map(function (t) { return [t, "Tijdvak " + t]; })],
      ["medium", "Bron bij de vraag", MEDIA]
    ];
    $("km-lijst").innerHTML = rijen.map(function (r) {
      return '<details data-km="' + r[0] + '"' + (kmOpen[r[0]] ? " open" : "") + "><summary><span>" + r[1] +
        '</span><span class="et-rechts" id="km-sam-' + r[0] + '"></span></summary><div id="km-' + r[0] + '"></div></details>';
    }).join("");
    rijen.forEach(function (r) {
      var el = $("km-" + r[0]);
      if (r[0] === "jaar") {
        var opt = function (sel) { return '<option value="0">' + (sel ? "–" : "–") + "</option>" + jaren.map(function (j) { return "<option>" + j + "</option>"; }).join(""); };
        el.className = "et-jaren";
        el.innerHTML = '<label>van <select id="jaar-van">' + opt() + '</select></label><label>tot en met <select id="jaar-tot">' + opt() + "</select></label>";
        $("jaar-van").value = String(k.jaarVan || 0); $("jaar-tot").value = String(k.jaarTot || 0);
        $("jaar-van").onchange = function () { k.jaarVan = +this.value; werkKenmerkenBij(); };
        $("jaar-tot").onchange = function () { k.jaarTot = +this.value; werkKenmerkenBij(); };
        return;
      }
      el.className = "ol-seg"; el.setAttribute("role", "group"); el.setAttribute("aria-label", r[1]);
      var set = k[r[0]], num = r[0] === "niv" || r[0] === "tijdvak";
      var teken = function () {
        seg(el, r[2], function (w) { return set.has(num ? +w : w); }, function (w) { toggle(set, num ? +w : w); teken(); werkKenmerkenBij(); el.querySelector('[data-w="' + w + '"]').focus(); });
      };
      teken();
    });
    document.querySelectorAll("#km-lijst details").forEach(function (d) {
      d.addEventListener("toggle", function () { kmOpen[d.getAttribute("data-km")] = d.open; });
    });
    var teken2 = function () {
      seg($("tijd"), TIJDEN.map(function (t) { return [t, t ? t + " min" : "Uit"]; }), function (w) { return +w === S.tijd; },
        function (w) { S.tijd = +w; teken2(); werkKenmerkenBij(); $("tijd").querySelector('[data-w="' + w + '"]').focus(); });
    };
    teken2();
    werkKenmerkenBij();
  }
  function werkKenmerkenBij() {
    var k = S.keuze, sam = function (set, items) {
      if (!set.size) return "alle";
      return items.filter(function (i) { return set.has(i[0]); }).map(function (i) { return i[1].replace(/ \(.*\)/, "").toLowerCase(); }).join(", ");
    };
    var put = function (id, t) { var e = $("km-sam-" + id); if (e) e.textContent = t; };
    put("soort", sam(k.soort, SOORTEN)); put("vorm", sam(k.vorm, VORMEN)); put("niv", sam(k.niv, NIVS));
    put("punten", sam(k.punten, PUNTEN)); put("medium", sam(k.medium, MEDIA));
    put("tijdvak", k.tijdvak.size ? Array.from(k.tijdvak).sort().join(", ") : "alle");
    put("jaar", k.jaarVan || k.jaarTot ? (k.jaarVan || "…") + " – " + (k.jaarTot || "…") : "alle");
    var n = K.kandidaten(S.bank, k).length;
    $("km-teller").textContent = "Met deze keuzes blijven er " + n + " vragen over.";
    $("km-toepassen").textContent = "Toepassen · " + n + " vragen";
  }
  $("km-herstel").onclick = function () {
    var k = S.keuze;
    ["soort", "vorm", "medium", "niv", "punten", "tijdvak"].forEach(function (x) { k[x].clear(); });
    k.jaarVan = k.jaarTot = 0; S.tijd = 0; tekenKenmerken();
  };
  $("km-toepassen").onclick = function () { tekenKiezen(); toon("kiezen"); };

  /* ---------- Heel examen ---------- */
  function tekenExamens() {
    $("ex-tijd").textContent = S.tijd ? S.tijd + " minuten" : "uit";
    $("link-digitaal").href = "digitaal.html?vak=" + encodeURIComponent(S.vak.id);
    var ids = K.heleExamens(S.bank, S.vak.id).sort(function (a, b) {
      var x = S.bank.examens[a], y = S.bank.examens[b];
      return y.jaar - x.jaar || x.tijdvak - y.tijdvak;
    });
    $("ex-lijst").innerHTML = ids.map(function (id) {
      var e = S.bank.examens[id], vr = K.examenVragen(S.bank, id), p = vr.reduce(function (a, q) { return a + q.p; }, 0);
      return '<li><button type="button" class="ol-btn-ghost" data-ex="' + esc(id) + '"><span>' + e.jaar + ", tijdvak " + e.tijdvak +
        '</span><span class="et-aantal">' + vr.length + " vragen · " + p + " punten" + (e.duur ? " · " + e.duur + " min" : "") + "</span></button></li>";
    }).join("");
    document.querySelectorAll("#ex-lijst button").forEach(function (b) {
      b.onclick = function () { start("examen", K.examenVragen(S.bank, b.getAttribute("data-ex")), S.tijd); };
    });
  }

  /* ---------- Oefenen ---------- */
  function start(modus, vragen, minuten) {
    if (!vragen.length) return;
    stopKlok();
    S.ronde = { modus: modus, vragen: vragen, i: 0, scores: {}, later: {}, eind: minuten ? Date.now() + minuten * 60000 : 0 };
    $("tijd-om").hidden = true;
    if (S.ronde.eind) { $("klok").hidden = false; tik(); S.timer = setInterval(tik, 1000); } else $("klok").hidden = true;
    toon("oefenen"); toonVraag();
  }
  function tik() {
    var rest = Math.max(0, Math.round((S.ronde.eind - Date.now()) / 1000)), m = Math.floor(rest / 60), s = rest % 60;
    $("klok").textContent = m + ":" + (s < 10 ? "0" : "") + s;
    $("klok").setAttribute("aria-label", "Nog " + m + " minuten en " + s + " seconden");
    if (!rest) { stopKlok(); $("klok").classList.add("is-om"); $("tijd-om").hidden = false; }
  }
  function stopKlok() { if (S.timer) clearInterval(S.timer); S.timer = null; $("klok").classList.remove("is-om"); }

  function toonVraag() {
    var R = S.ronde, q = R.vragen[R.i], vorige = R.vragen[R.i - 1], c = K.ctxOf(S.bank, q);
    $("vr-teller").textContent = "Vraag " + (R.i + 1) + " van " + R.vragen.length + " · " + q.p + (q.p === 1 ? " punt" : " punten");
    $("balk").style.width = (100 * R.i / R.vragen.length) + "%";
    var ctx = $("ctx");
    if (c) {
      var zelfde = vorige && K.ctxKey(vorige) === K.ctxKey(q);
      ctx.hidden = false; ctx.open = !zelfde;
      $("ctx-titel").textContent = c.titel || "Bron";
      $("ctx-zelfde").hidden = !zelfde;
      $("ctx-tekst").innerHTML = K.blocksHtml(q.ex, c.tekst, S.bank.formules);
    } else { ctx.hidden = true; }
    $("vr-tekst").innerHTML = '<p class="ol-muted et-klein">Vraag ' + esc(q.nr) + "</p>" + K.blocksHtml(q.ex, q.tekst, S.bank.formules);
    schaalAfbeeldingen(document.getElementById("s-oefenen"));
    $("antwoord").value = "";
    $("cv").hidden = true; $("knop-cv").setAttribute("aria-expanded", "false"); $("knop-cv").textContent = "Toon correctievoorschrift";
    $("cv-tekst").innerHTML = K.blocksHtml(q.ex, q.cv, S.bank.formules);
    tekenScore();
    $("knop-later").setAttribute("aria-pressed", String(!!R.later[q.id]));
    $("knop-volgende").textContent = R.i === R.vragen.length - 1 ? "Klaar" : "Volgende";
    $("vr-bron").textContent = K.bronregel(S.bank, q);
    $("h-vraag").textContent = "Vraag " + (R.i + 1);
    $("h-vraag").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  /* afbeeldingen zijn op ca. 150 dpi gemaakt: toon ze op ongeveer de examengrootte */
  function schaalAfbeeldingen(root) {
    root.querySelectorAll("img.et-img").forEach(function (img) {
      var zet = function () { if (img.naturalWidth) img.style.width = Math.round(img.naturalWidth * 0.64) + "px"; };
      if (img.complete) zet(); else img.addEventListener("load", zet, { once: true });
    });
  }
  function tekenScore() {
    var R = S.ronde, q = R.vragen[R.i], items = [];
    for (var p = 0; p <= q.p; p++) items.push([p, String(p)]);
    seg($("score"), items, function (w) { return R.scores[q.id] === +w; }, function (w) {
      R.scores[q.id] = +w; bewaarScore(q, +w); tekenScore(); $("score").querySelector('[data-w="' + w + '"]').focus();
    });
  }
  function bewaarScore(q, p) {
    var v = voortgang(); v[q.id] = [p, q.p, Date.now()]; schrijf("voortgang_" + S.vak.id, v);
    var l = later(), i = l.indexOf(q.id);
    if (p === q.p && i >= 0 && !S.ronde.later[q.id]) { l.splice(i, 1); schrijf("later_" + S.vak.id, l); }
  }
  $("knop-cv").onclick = function () {
    var zie = $("cv").hidden;
    $("cv").hidden = !zie;
    this.setAttribute("aria-expanded", String(zie));
    this.textContent = zie ? "Verberg correctievoorschrift" : "Toon correctievoorschrift";
    if (zie) schaalAfbeeldingen($("cv"));
  };
  $("knop-later").onclick = function () {
    var R = S.ronde, q = R.vragen[R.i], l = later(), i = l.indexOf(q.id);
    R.later[q.id] = !R.later[q.id];
    if (R.later[q.id] && i < 0) l.push(q.id);
    if (!R.later[q.id] && i >= 0) l.splice(i, 1);
    schrijf("later_" + S.vak.id, l);
    this.setAttribute("aria-pressed", String(R.later[q.id]));
  };
  $("knop-volgende").onclick = function () {
    var R = S.ronde;
    if (R.i < R.vragen.length - 1) { R.i++; toonVraag(); } else einde();
  };
  $("knop-stop").onclick = function () { einde(); };

  /* ---------- Einde ronde ---------- */
  function einde() {
    var R = S.ronde; stopKlok();
    var gemaakt = R.vragen.slice(0, R.i + 1), max = 0, punten = 0, perGroep = {};
    gemaakt.forEach(function (q) {
      var p = R.scores[q.id] || 0; max += q.p; punten += p;
      q._groepen.forEach(function (g) { perGroep[g] = perGroep[g] || [0, 0]; perGroep[g][0] += p; perGroep[g][1] += q.p; });
    });
    var nLater = gemaakt.filter(function (q) { return R.later[q.id]; }).length;
    var nGescoord = gemaakt.filter(function (q) { return q.id in R.scores; }).length;
    $("eind-score").innerHTML = '<div class="ol-score"><div><b>' + punten + " van " + max + "</b><span>punten</span></div><div><b>" + gemaakt.length +
      "</b><span>vragen</span></div><div><b>" + nLater + "</b><span>om later te herhalen</span></div></div>" +
      (nGescoord < gemaakt.length ? '<p class="ol-muted et-klein">Bij ' + (gemaakt.length - nGescoord) + " vragen heb je geen punten gekozen. Die tellen als 0.</p>" : "");
    $("eind-onderwerp").innerHTML = staven("Per onderwerp", perGroep);
    R.fouten = gemaakt.filter(function (q) { return (R.scores[q.id] || 0) < q.p || R.later[q.id]; });
    $("knop-fouten").textContent = "Herhaal mijn fouten (" + R.fouten.length + ")";
    $("knop-fouten").disabled = !R.fouten.length;
    $("melding-einde").textContent = "";
    toon("einde");
  }
  function staven(titel, per) {
    var ids = S.bank.groepen.map(function (g) { return g.id; }).filter(function (g) { return per[g] && per[g][1]; });
    if (!ids.length) return "";
    return '<h3 class="ol-h2">' + titel + '</h3><ul class="et-staven">' + ids.map(function (g) {
      var gr = groepById(g), pct = Math.round(100 * per[g][0] / per[g][1]);
      return '<li class="et-staaf"><span>' + esc(gr.code) + " " + esc(gr.naam) + "</span><span>" + pct + '%</span><i aria-hidden="true"><b style="width:' + pct + '%"></b></i></li>';
    }).join("") + "</ul>";
  }
  $("knop-fouten").onclick = function () { start("oefenen", K.orden(S.ronde.fouten), 0); };
  $("knop-nogeen").onclick = function () { tekenKiezen(); toon("kiezen"); };
  $("knop-eindword").onclick = function () { maakWord(S.ronde.vragen, $("melding-einde")); };

  /* ---------- Mijn voortgang ---------- */
  function foutenUitVoortgang() {
    var v = voortgang(), l = later(), ids = {};
    Object.keys(v).forEach(function (id) { if (v[id][0] < v[id][1]) ids[id] = 1; });
    l.forEach(function (id) { ids[id] = 1; });
    // een vraag die na een update niet meer bestaat, wordt overgeslagen
    return K.orden(Object.keys(ids).map(function (id) { return S.bank.byId[id]; }).filter(Boolean));
  }
  function tekenVoortgang() {
    var v = voortgang(), per = {}, perLd = {}, n = 0;
    Object.keys(v).forEach(function (id) {
      var q = S.bank.byId[id]; if (!q) return; n++;
      q._groepen.forEach(function (g) { per[g] = per[g] || [0, 0]; per[g][0] += v[id][0]; per[g][1] += v[id][1]; });
      q.ld.forEach(function (l) { if (!S.bank.leerdoelen[l]) return; perLd[l] = perLd[l] || [0, 0]; perLd[l][0] += v[id][0]; perLd[l][1] += v[id][1]; });
    });
    var f = foutenUitVoortgang();
    $("vg-inhoud").innerHTML = n ? "<p>Je hebt " + n + (n === 1 ? " vraag" : " vragen") + " van " + esc(S.vak.naam) + " nagekeken.</p>" + staven("Per onderwerp", per) +
      '<details class="et-ctx"><summary>Per leerdoel</summary><ul class="et-staven">' + Object.keys(perLd).sort().map(function (l) {
        var pct = Math.round(100 * perLd[l][0] / perLd[l][1]), ld = S.bank.leerdoelen[l];
        return '<li class="et-staaf"><span>' + esc(ld.label || ld.tekst) + "</span><span>" + pct + '%</span><i aria-hidden="true"><b style="width:' + pct + '%"></b></i></li>';
      }).join("") + "</ul></details>"
      : "<p>Je hebt nog geen vragen nagekeken. Kies bij een vraag hoeveel punten je hebt; dan zie je hier hoe het gaat.</p>";
    $("vg-fouten").textContent = "Herhaal mijn fouten (" + f.length + ")";
    $("vg-fouten").disabled = !f.length;
    $("vg-wis").hidden = false; $("vg-wis-ja").hidden = true;
  }
  $("vg-fouten").onclick = function () { start("oefenen", foutenUitVoortgang(), 0); };
  $("vg-wis").onclick = function () { this.hidden = true; $("vg-wis-ja").hidden = false; $("vg-wis-ja").focus(); };
  $("vg-wis-ja").onclick = function () { wis("voortgang_" + S.vak.id); wis("later_" + S.vak.id); tekenVoortgang(); $("vg-wis").focus(); };

  /* ---------- Word ---------- */
  function maakWord(vragen, melding) {
    melding.textContent = "Het Word-bestand wordt gemaakt…";
    window.ETWord.maak(S.bank, S.vak, vragen, S.tijd).then(function (naam) {
      melding.textContent = "Klaar: " + naam + " staat bij je downloads.";
    }).catch(function () {
      melding.textContent = "Het Word-bestand kon niet worden gemaakt. Probeer het nog een keer.";
    });
  }

  laad();
})();
