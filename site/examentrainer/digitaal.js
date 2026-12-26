/* Digitaal examen oefenen – een oud centraal examen maken in een omgeving zoals bij digitale examens.
   Gebruikt kern.js en de data van de Examentrainer. Antwoorden alleen in localStorage (prefix examendigitaal_),
   altijd in try/catch. Er gaat niets naar een server.
   URL: digitaal.html?vak=nask1-kb&ex=NA1-KB-2023-1 (beide optioneel). */
(function () {
  "use strict";
  var K = window.ETKern, esc = K.esc, DGVorm = window.DGVorm, DGFacet = window.DGFacet;
  var $ = function (id) { return document.getElementById(id); };
  var PX_PER_CM = 96 / 2.54;

  var S = { index: null, vak: null, bank: null, ex: null, vragen: [], i: -1, pagina: "info", st: null, timer: null, zoom: 1, ans: null };

  /* ---------- opslag ---------- */
  function lees(k, d) { try { var v = JSON.parse(localStorage.getItem("examendigitaal_" + k) || "null"); return v == null ? d : v; } catch (e) { return d; } }
  function schrijf(k, v) { try { localStorage.setItem("examendigitaal_" + k, JSON.stringify(v)); } catch (e) {} }
  function wis(k) { try { localStorage.removeItem("examendigitaal_" + k); } catch (e) {} }
  function sleutel(ex) { return S.vak.id + "_" + ex; }
  function leegStaat() { return { antw: {}, mark: {}, eind: 0, ingeleverd: false, score: {} }; }
  function bewaar() { schrijf(sleutel(S.ex), S.st); }

  /* ---------- vraagsoorten ----------
     De oude examens zijn op papier gemaakt. Uit de tekst en het correctievoorschrift wordt afgeleid hoe
     de leerling antwoordt: meerkeuze, keuzelijst in een zin, rekenvak, tekstvak of (nog) tekenen op papier. */
  var MK_REGEL = /^\*\*([A-H])\*\*\s+(.*)$/;
  var GAT = /\[([^\[\]\n]+?\s\/\s[^\[\]\n]+?)\]/g;
  function norm(s) { return String(s || "").toLowerCase().replace(/[*•|.;:!?]/g, " ").replace(/\s+/g, " ").trim(); }

  /* Meerkeuze met de antwoorden in een plaatje: standaard A–D. Afwijkend aantal, met de hand nagelopen
     in de plaatjes (fase 3, 03-12-2026). */
  var AANTAL_LETTERS = {
    "NA1-KB-2021-1-16": 3, "NA1-KB-2021-1-24": 3, "NA1-KB-2019-1-04": 3, "NA1-KB-2019-1-32": 3, "NA1-KB-2018-1-26": 6,
    "NA1-KB-2017-2-17": 3, "NA1-KB-2016-2-36": 3, "NA1-KB-2015-2-12": 3, "NA1-KB-2014-2-18": 3, "NA1-KB-2013-1-11": 3,
    "NA1-BB-2004-2-13": 3, "NA1-BB-2006-1-06": 3, "NA1-BB-2006-2-38": 3, "NA1-BB-2016-1-21": 3, "NA1-BB-2018-1-31": 3, "BI-BB-2015-1-04": 3,
    "BI-BB-2018-1-14": 6, "EN-BB-2017-1-20": 3, "EN-BB-2017-1-30": 3, "EN-BB-2021-1-15": 3, "EN-BB-2022-1-28": 3
  };
  function soortVan(q) {
    if (q._soort) return q._soort;
    if (q.f) return (q._soort = { type: "facet" });   // vraag uit een digitaal examen (digitaal-facet.js)
    /* de uitwerkbijlage als echte invulvelden (digitaal-vormen.js); wie al in het plaatje begonnen was, gaat daar verder */
    var eigenVorm = S.vormen && S.vormen[q.id], plaat = eigenVorm && eigenVorm.plaat;   // plaat: teken in dit plaatje uit de vraag of de bron
    if (eigenVorm && !plaat && !oudAntwoord(q)) return (q._soort = { type: "vorm", vorm: S.vormen[q.id], bijlagen: bijlagen(q) });
    var regels = String(q.tekst || "").split("\n"), opties = [], stam = [];
    regels.forEach(function (r) {
      var m = r.indexOf("|") < 0 && r.trim().match(MK_REGEL);   // tabelregels (**A** | **B**) zijn geen opties
      if (m) opties.push({ l: m[1], t: m[2] }); else stam.push(r);
    });
    var cvLetter = K.goedeLetters(q.cv);   // één letter, of meer als er meer goed zijn
    var letters = opties.map(function (o) { return o.l; }).join("");
    if (opties.length >= 2 && "ABCDEFGH".indexOf(letters) === 0 && cvLetter && cvLetter.split("").every(function (l) { return letters.indexOf(l) >= 0; })) {
      return (q._soort = { type: "mk", stam: stam.join("\n"), opties: opties, goed: cvLetter });
    }
    /* een uitwerkbijlage om in te schrijven of te tekenen (niet als die alleen "gegeven uit vraag N" is) */
    var bijl = bijlagen(q), eigen = bijl.filter(function (n) { var m = n.match(/_v0*(\d+)[a-z]?u\.\w+$/); return m && +m[1] === parseInt(q.nr, 10); });
    if (eigen.length && !plaat) bijl = eigen;   // een uitwerkbijlage "gegeven uit vraag N" is alleen ter informatie
    var eigenBijlage = !!plaat || eigen.length > 0 || (bijl.length > 0 && !/\*Gegeven uit vraag/i.test(q.tekst));
    if (q.vorm === "meerkeuze" && eigenBijlage) return (q._soort = { type: "invul", bijlagen: bijl, schakel: /schakel/i.test(q.tekst), start: "tekst" });
    /* meerkeuze waarbij de antwoorden in plaatjes of een tabel staan: alleen letters kiezen */
    if (q.vorm === "meerkeuze" && cvLetter) {
      var n = Math.max(AANTAL_LETTERS[q.id] || 4, Math.max.apply(null, cvLetter.split("").map(function (l) { return "ABCDEFGH".indexOf(l) + 1; })));
      return (q._soort = { type: "mk", stam: q.tekst, alleenLetters: true, goed: cvLetter,
        opties: "ABCDEFGH".slice(0, n).split("").map(function (l) { return { l: l, t: "" }; }) });
    }
    var gaten = [], m;
    GAT.lastIndex = 0;
    while ((m = GAT.exec(q.tekst))) gaten.push({ opties: m[1].split(" / ").map(function (s) { return s.replace(/\*/g, "").trim(); }) });
    /* moet je ook tekenen of zelf een zin afmaken ("want: ……"), dan is een keuzelijst niet genoeg */
    if (gaten.length && q.vorm !== "tekenen" && !/…{2,}|\.{5,}/.test(String(q.tekst).split("*Uitwerkbijlage:*").pop())) {
      var goed = goedeKeuzes(gaten, q.cv);
      return (q._soort = { type: "kl", gaten: gaten, goed: goed });
    }
    if (q.vorm === "tekenen" || (q.vorm === "invullen" && /\{img:/.test(q.tekst)) || eigenBijlage) {
      return (q._soort = { type: q.vorm === "tekenen" ? "teken" : "invul", bijlagen: bijl, schakel: /schakel/i.test(q.tekst), reken: q.vorm === "berekenen",
        start: /schakel/i.test(q.tekst) ? "symbool" : q.vorm !== "tekenen" ? "tekst" : /meetpunt|grafiek|diagram/i.test(q.tekst) ? "punt" : /kracht|vector|pijl/i.test(q.tekst) ? "pijl" : "lijn" });
    }
    if (q.vorm === "berekenen") return (q._soort = { type: "reken" });
    return (q._soort = { type: "open" });
  }
  function oudAntwoord(q) {
    var a = S.st && S.st.antw[q.id];
    return !!a && !a.f && (typeof a === "string" ? !!a.trim() : Array.isArray(a) ? a.some(function (x) { return x != null; }) : !!(a.t && a.t.trim()) || Object.keys(a.b || {}).some(function (k) { return a.b[k] && a.b[k].length; }));
  }
  /* Goede keuze per gat uit het correctievoorschrift. Eerst per opsommingsregel (één regel per gat),
     anders de enige optie van dat gat die in het cv staat. Lukt het niet voor elk gat: null (zelf nakijken). */
  function goedeKeuzes(gaten, cv) {
    if (/goed (te )?reken/i.test(String(cv || ""))) return null;   // een ander antwoord mag ook: zelf nakijken
    var tekst = String(cv || "").split(/\n\s*\*?Opmerking/i)[0];
    /* staan de goede keuzes vet in het cv, in dezelfde volgorde als de gaten? */
    var vet = (tekst.match(/\*\*[^*\n]+\*\*/g) || []).map(norm);
    if (vet.length === gaten.length) {
      var opVet = gaten.map(function (g, i) { return g.opties.map(norm).indexOf(vet[i]); });
      if (opVet.every(function (x) { return x >= 0; })) return opVet;
    }
    var delen = tekst.split(/\n|•|,(?![^()]*\))/).map(norm).filter(function (s) {
      return !/^(per|indien) /.test(s) && gaten.some(function (g) { return g.opties.some(function (o) { return s.indexOf(norm(o)) >= 0; }); }); });
    function zoek(gat, hooi) {
      var hits = [];
      gat.opties.forEach(function (o, i) { if (hooi.indexOf(norm(o)) >= 0) hits.push(i); });
      if (hits.length > 1) {   // kies de langste (bijv. "omhoog gericht" boven "0 N"? alleen als één de ander bevat)
        hits.sort(function (a, b) { return gat.opties[b].length - gat.opties[a].length; });
        var langste = norm(gat.opties[hits[0]]);
        if (hits.slice(1).every(function (i) { return langste.indexOf(norm(gat.opties[i])) >= 0; })) return hits[0];
        return -1;
      }
      return hits.length ? hits[0] : -1;
    }
    var uit = [];
    if (delen.length === gaten.length) {
      uit = gaten.map(function (g, i) { return zoek(g, delen[i]); });
      if (uit.every(function (x) { return x >= 0; })) return uit;
    }
    /* hebben twee gaten dezelfde keuzes, dan zegt de hele tekst niet welke keuze bij welk gat hoort */
    var sets = gaten.map(function (g) { return g.opties.join("/"); });
    if (sets.some(function (x, i) { return sets.indexOf(x) !== i; })) return null;
    var heel = norm(tekst);
    uit = gaten.map(function (g) { return zoek(g, heel); });
    return uit.every(function (x) { return x >= 0; }) ? uit : null;
  }
  /* afbeeldingen van de uitwerkbijlage: na "*Uitwerkbijlage:*", anders namen die op u eindigen (…_v03u.webp) */
  function bijlagen(q) {
    if (S.vormen && S.vormen[q.id] && S.vormen[q.id].plaat) return S.vormen[q.id].plaat;
    var t = String(q.tekst || ""), i = t.indexOf("*Uitwerkbijlage:*");
    var na = i >= 0 ? K.imgNames(t.slice(i)) : [];
    return na.length ? na : K.imgNames(t).filter(function (n) { return /u\.\w+$/.test(n); });
  }
  /* een teken-/invulantwoord: { b: {afbeelding: [vormen]}, t: "toelichting" } (oude antwoorden: tekst) */
  function tekenAntw(a) {
    if (a && typeof a === "object" && !Array.isArray(a)) return { b: a.b || {}, t: a.t || "" };
    return { b: {}, t: typeof a === "string" ? a : "" };
  }
  function beantwoord(q) {
    var a = S.st.antw[q.id];
    if (a == null) return false;
    if (q.f) return DGFacet.is(a) && DGFacet.beantwoord(q, a);
    if (a.f) return DGVorm.beantwoord(a);
    if (Array.isArray(a)) return a.some(function (x) { return x != null && x !== ""; });
    if (typeof a === "object") {
      var ta = tekenAntw(a);
      return !!ta.t.trim() || Object.keys(ta.b).some(function (k) { return ta.b[k] && ta.b[k].length; });
    }
    return String(a).trim() !== "";
  }
  /* voorstel voor de score bij meerkeuze en keuzelijst; null = zelf nakijken */
  /* "indien twee antwoorden juist | 1" -> { 2: 1 }; null als dat niet in het cv staat */
  function puntenBijAantal(cv) {
    var TEL = { een: 1, "één": 1, twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6 }, uit = null;
    String(cv || "").split("\n").forEach(function (r) {
      var m = r.match(/^\W*indien (een|één|twee|drie|vier|vijf|zes) [^|:]*(?:juist|goed)[^|:]*[|:]\s*(\d+)/i);
      if (m) { uit = uit || {}; uit[TEL[m[1].toLowerCase()]] = +m[2]; }
    });
    return uit;
  }
  function mkGoed(s, a) { return !!a && s.goed.indexOf(a) >= 0; }
  function autoScore(q) {
    var s = soortVan(q), a = S.st.antw[q.id];
    if (q.f) return DGFacet.score(q, a);
    if (K.altijdPunten(q)) return q.p;
    if (s.type === "mk") return mkGoed(s, a) ? q.p : 0;
    if (s.type === "vorm") return DGVorm.score(s.vorm, a, q.p);
    if (s.type === "kl" && s.goed) {
      var goed = s.goed.filter(function (g, i) { return a && String(a[i]) === String(g); }).length;
      if (goed === s.gaten.length) return q.p;
      if (!goed && !/consequent/i.test(q.cv)) return 0;
      var per = puntenBijAantal(q.cv);
      if (per) return per[goed] || 0;
      if (/consequent/i.test(q.cv)) return null;   // een fout telt niet dubbel: zelf nakijken met het cv
      return q.p === s.gaten.length ? goed : q.p === 1 ? 0 : null;
    }
    return null;
  }

  /* ---------- laden ---------- */
  var laadKatexBelofte = null;
  function laadKatex() {
    if (window.katex) return Promise.resolve();
    if (!laadKatexBelofte) laadKatexBelofte = new Promise(function (ok) {
      var sc = document.createElement("script");
      sc.src = "lib/katex/katex.min.js?v=e8d8855059";
      sc.onload = function () { ok(); };
      sc.onerror = function () { laadKatexBelofte = null; ok(); };
      document.head.appendChild(sc);
    });
    return laadKatexBelofte;
  }
  var params = new URLSearchParams(location.search);
  function laad() {
    fetch("data/index.json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("geen index"); return r.json();
    }).then(function (idx) {
      S.index = idx;
      var gewenst = params.get("vak") || lees("vak", "nask1-kb");
      var v = idx.vakken.filter(function (x) { return x.id === gewenst; })[0] ||
              idx.vakken.filter(function (x) { return x.niveau === "KB"; })[0] || idx.vakken[0];
      return kiesVak(v.id).then(function () {
        var ex = params.get("ex");
        if (K.heleExamens(S.bank, v.id).indexOf(ex) >= 0) openExamen(ex);
      });
    }).catch(function () { $("laden").textContent = "De examens konden niet worden geladen. Probeer het later opnieuw."; });
  }
  /* vakken met de uitwerkbijlage als invulvelden (de versie zet bronnen/examentrainer/versie.py erachter) */
  var VORMEN = {
    "biologie-bb": "vormen/biologie-bb.json?v=005fedc0b2",
    "engels-bb": "vormen/engels-bb.json?v=20c0623510",
    "nask1-bb": "vormen/nask1-bb.json?v=c95adaeebd",
    "nederlands-bb": "vormen/nederlands-bb.json?v=f71bb0a553",
    "wiskunde-bb": "vormen/wiskunde-bb.json?v=53d06d2d89",
    "biologie-gt": "vormen/biologie-gt.json?v=3c3b01b663",
    "biologie-havo": "vormen/biologie-havo.json?v=8b61e147e4",
    "biologie-kb": "vormen/biologie-kb.json?v=5283849923",
    "biologie-vwo": "vormen/biologie-vwo.json?v=8f9e3d48c7",
    "economie-gt": "vormen/economie-gt.json?v=3e92de3527",
    "nask1-gt": "vormen/nask1-gt.json?v=cef16b1ab9",
    "nask1-kb": "vormen/nask1-kb.json?v=cdef23b7d3",
    "nask2-gt": "vormen/nask2-gt.json?v=bf2ac2a960",
    "natuurkunde-havo": "vormen/natuurkunde-havo.json?v=1a5d0eec25",
    "natuurkunde-vwo": "vormen/natuurkunde-vwo.json?v=f72851a56c",
    "scheikunde-havo": "vormen/scheikunde-havo.json?v=4034ea487c",
    "scheikunde-vwo": "vormen/scheikunde-vwo.json?v=c127dfaaa3",
    "wiskunde-gt": "vormen/wiskunde-gt.json?v=19ddf7f40b"
  };
  function laadVormen(id) {   // lukt het niet, dan blijft de bijlage een plaatje
    return fetch(VORMEN[id]).then(function (r) { return r.ok ? r.json() : null; }).then(function (x) { S.vormen = x; }).catch(function () {});
  }
  /* vakken met digitale examens (vragen uit Facet); los van data/, dus de gewone Examentrainer merkt hier niets van */
  var FACETEX = { "nask1-kb": "facet/nask1-kb.json?v=f20e35c6bb" };
  function laadFacet(id, bank) {   // lukt het niet, dan blijven de papieren examens gewoon werken
    if (!FACETEX[id]) return Promise.resolve(bank);
    return fetch(FACETEX[id]).then(function (r) { return r.ok ? r.json() : null; }).then(function (x) {
      if (x) { Object.keys(x.examens).forEach(function (e) { bank.examens[e] = x.examens[e]; }); bank.vragen = bank.vragen.concat(x.vragen); }
      return window.DGSlot.zet(x && x.slot, function () { if (S.pagina === "vraag") tekenVraag(); else if (S.pagina === "info") tekenInfo(); }).then(function () { return bank; });
    }).catch(function () { return bank; });
  }
  function kiesVak(id) {
    var v = S.index.vakken.filter(function (x) { return x.id === id; })[0];
    $("laden").hidden = false; $("laden").textContent = "De examens van " + v.naam + " worden geladen…";
    return fetch("data/" + encodeURIComponent(v.bestand) + "?v=" + encodeURIComponent(S.index.versie || ""))
      .then(function (r) { if (!r.ok) throw new Error("bestand"); return r.json(); })
      .then(function (bank) { return laadFacet(v.id, bank); })
      .then(function (bank) {
        S.vak = v; S.bank = K.prepare(bank); S.vormen = null; schrijf("vak", v.id);
        return Promise.all([S.bank.formules ? laadKatex() : null, VORMEN[v.id] ? laadVormen(v.id) : null]);
      }).then(function () { $("laden").hidden = true; $("kies").hidden = false; tekenStart(); });
  }

  /* ---------- startscherm ---------- */
  var FACET = { "biologie-kb": "biologie" };   // vaknaam in de openbare oefenomgeving; NaSk1 KB staat hier zelf (FACETEX)
  var NIV = ["BB", "KB", "GL/TL", "havo", "vwo"];
  function tekenStart() {
    var vakken = S.index.vakken.slice().sort(function (a, b) { return NIV.indexOf(a.niveau) - NIV.indexOf(b.niveau) || a.naam.localeCompare(b.naam); });
    $("vakken").innerHTML = vakken.map(function (v) {
      return '<button type="button" data-v="' + esc(v.id) + '" aria-pressed="' + (v.id === S.vak.id) + '">' + esc(v.naam) + " " + esc(v.niveau) + "</button>";
    }).join("");
    $("vakken").querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { if (b.getAttribute("data-v") !== S.vak.id) kiesVak(b.getAttribute("data-v")); };
    });
    var facet = FACET[S.vak.id];
    $("facet-link").hidden = !facet;
    if (facet) $("facet-a").href = "https://vo-oefenomgeving.facet.onl/facet-openbaar-portaal/oefenen/VMBO-KB%20-%20Algemene%20vakken/" + facet;
    $("met-tijd").checked = !!lees("mettijd", false);
    $("met-tijd").onchange = function () { schrijf("mettijd", $("met-tijd").checked); };
    var ids = K.heleExamens(S.bank, S.vak.id).sort(function (a, b) {
      var x = S.bank.examens[a], y = S.bank.examens[b]; return y.jaar - x.jaar || (y.digitaal ? 1 : 0) - (x.digitaal ? 1 : 0) || x.tijdvak - y.tijdvak;
    });
    $("ex-lijst").innerHTML = ids.map(function (id) {
      var e = S.bank.examens[id], vr = K.examenVragen(S.bank, id), p = vr.reduce(function (a, q) { return a + q.p; }, 0);
      var st = lees(sleutel(id), null), status = "";
      if (st && st.ingeleverd) {
        var sc = vr.reduce(function (a, q) { return a + (st.score[q.id] || 0); }, 0);
        status = '<span class="dg-exstatus">nagekeken: ' + sc + " van " + p + " punten</span>";
      } else if (st && Object.keys(st.antw || {}).length) status = '<span class="dg-exstatus">bezig</span>';
      return '<li><button type="button" class="ol-btn-ghost" data-ex="' + esc(id) + '"><span>' + e.jaar + (e.digitaal ? " digitaal, variant " : ", tijdvak ") + e.tijdvak + "</span>" +
        '<span class="et-aantal">' + vr.length + " vragen · " + p + " punten" + (e.duur ? " · " + e.duur + " min" : "") + "</span>" + status + "</button></li>";
    }).join("") || '<li class="ol-muted">Dit vak heeft geen hele examens.</li>';
    $("ex-lijst").querySelectorAll("button").forEach(function (b) { b.onclick = function () { openExamen(b.getAttribute("data-ex")); }; });
  }

  /* ---------- examen openen ---------- */
  var vorigeFocus = null;
  function openExamen(ex) {
    S.ex = ex; S.vragen = K.examenVragen(S.bank, ex);
    S.st = lees(sleutel(ex), null) || leegStaat();
    S.vragen.forEach(function (q) { delete q._soort; });   // de vraagsoort kan van een bewaard antwoord afhangen
    ["antw", "mark", "score"].forEach(function (k) { if (!S.st[k] || typeof S.st[k] !== "object") S.st[k] = {}; });
    if (!S.st.eind && $("met-tijd").checked && !S.st.ingeleverd && S.bank.examens[ex].duur) {
      S.st.eind = Date.now() + S.bank.examens[ex].duur * 60000;
    }
    bewaar();
    var e = S.bank.examens[ex];
    $("dg-extitel").textContent = (e.titel || e.bron) + (S.st.ingeleverd ? " · nakijken" : "");
    history.replaceState(null, "", "?vak=" + encodeURIComponent(S.vak.id) + "&ex=" + encodeURIComponent(ex));
    $("start").hidden = true; $("examen").hidden = false; document.body.classList.add("dg-bezig");
    var tools = HULPMIDDELEN[S.vak.id] || (FORMULEKAART[S.vak.id] ? "reken formule meetlat letter stift" : "reken meetlat letter stift");
    ["reken", "formule", "meetlat", "letter", "stift"].forEach(function (n) { $("t-" + n).hidden = tools.split(" ").indexOf(n) < 0; });
    startKlok();
    tekenNummers();
    toonPagina("info");
  }
  function sluitExamen() {
    stopKlok(); stopLezen();
    document.querySelectorAll(".dg-paneel").forEach(function (p) { p.hidden = true; });
    $("meetlat").hidden = true;
    $("examen").hidden = true; $("start").hidden = false; document.body.classList.remove("dg-bezig");
    history.replaceState(null, "", "?vak=" + encodeURIComponent(S.vak.id));
    tekenStart();
  }

  /* ---------- klok ---------- */
  function startKlok() {
    stopKlok();
    $("dg-tijdom").hidden = true;
    if (!S.st.eind || S.st.ingeleverd) { $("dg-klok").hidden = true; return; }
    $("dg-klok").hidden = false; tik(); S.timer = setInterval(tik, 1000);
  }
  function tik() {
    var rest = Math.max(0, Math.round((S.st.eind - Date.now()) / 1000)), u = Math.floor(rest / 3600), m = Math.floor(rest / 60) % 60, s = rest % 60;
    $("dg-klok").textContent = (u ? u + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (s < 10 ? "0" : "") + s;
    $("dg-klok").setAttribute("aria-label", "Nog " + Math.floor(rest / 60) + " minuten");
    if (!rest) { stopKlok(); $("dg-klok").classList.add("is-om"); $("dg-tijdom").hidden = false; }
  }
  function stopKlok() { if (S.timer) clearInterval(S.timer); S.timer = null; $("dg-klok").classList.remove("is-om"); }

  /* ---------- navigatie ---------- */
  function tekenNummers() {
    $("dg-numlijst").innerHTML = S.vragen.map(function (q, i) {
      return '<button type="button" class="dg-num" data-i="' + i + '">' + esc(q.nr) + "</button>";
    }).join("");
    $("dg-numlijst").querySelectorAll("button").forEach(function (b) { b.onclick = function () { gaNaar(+b.getAttribute("data-i")); }; });
    werkNummersBij();
  }
  function werkNummersBij() {
    $("dg-numlijst").querySelectorAll("button").forEach(function (b) {
      var i = +b.getAttribute("data-i"), q = S.vragen[i], antw = beantwoord(q), mark = !!S.st.mark[q.id];
      b.classList.toggle("is-antw", antw); b.classList.toggle("is-mark", mark);
      if (S.pagina === "vraag" && i === S.i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      b.setAttribute("aria-label", "Vraag " + q.nr + (antw ? ", beantwoord" : ", onbeantwoord") + (mark ? ", gemarkeerd" : ""));
    });
    if (S.pagina === "info") $("n-info").setAttribute("aria-current", "step"); else $("n-info").removeAttribute("aria-current");
    $("n-vorige").disabled = S.pagina === "info";
    $("n-volgende").disabled = S.pagina === "overzicht";
    /* breed scherm: vijf nummers rond de huidige vraag, met … ervoor en erna (zoals bij het digitale examen) */
    var knoppen = $("dg-numlijst").querySelectorAll("button[data-i]"), nu = S.pagina === "vraag" ? S.i : S.pagina === "info" ? 0 : knoppen.length - 1;
    var van = Math.max(0, Math.min(nu - 2, knoppen.length - 5)), tot = van + 4;
    knoppen.forEach(function (b, i) { b.classList.toggle("is-buiten", i < van || i > tot); });
    $("n-eerder").classList.toggle("is-buiten", van === 0); $("n-eerder").onclick = function () { gaNaar(Math.max(0, van - 1)); };
    $("n-later").classList.toggle("is-buiten", tot >= knoppen.length - 1); $("n-later").onclick = function () { gaNaar(Math.min(knoppen.length - 1, tot + 1)); };
    var huidig = S.pagina === "vraag" ? $("dg-numlijst").querySelector('[data-i="' + S.i + '"]') : null;
    if (huidig) {
      var lijst = $("dg-nummers"), l = huidig.offsetLeft, r = l + huidig.offsetWidth;
      if (l < lijst.scrollLeft || r > lijst.scrollLeft + lijst.clientWidth) lijst.scrollLeft = l - lijst.clientWidth / 2 + huidig.offsetWidth / 2;
    }
  }
  function gaNaar(i) { S.i = i; toonPagina("vraag"); }
  $("n-info").onclick = function () { toonPagina("info"); };
  $("n-overzicht").onclick = function () { toonPagina("overzicht"); };
  $("dg-begin").onclick = function () { gaNaar(0); };
  $("n-vorige").onclick = function () {
    if (S.pagina === "overzicht") gaNaar(S.vragen.length - 1);
    else if (S.pagina === "vraag" && S.i > 0) gaNaar(S.i - 1);
    else toonPagina("info");
  };
  $("n-volgende").onclick = function () {
    if (S.pagina === "info") gaNaar(0);
    else if (S.pagina === "vraag" && S.i < S.vragen.length - 1) gaNaar(S.i + 1);
    else toonPagina("overzicht");
  };

  function toonPagina(p) {
    stopLezen();
    S.pagina = p;
    $("dg-vraagscherm").hidden = p !== "vraag"; $("dg-info").hidden = p !== "info"; $("dg-overzicht").hidden = p !== "overzicht";
    var heeftVraag = p === "vraag";
    ["t-markeer", "t-lees"].forEach(function (id) { $(id).disabled = !heeftVraag; });
    if (p === "vraag") tekenVraag();
    else {
      $("dg-vrnr").textContent = p === "info" ? "Informatie" : "Overzicht"; $("dg-p").textContent = "";
      $("t-markeer").setAttribute("aria-pressed", "false");
      if (p === "info") tekenInfo(); else tekenOverzicht();
    }
    werkNummersBij();
    $("dg-inhoud").scrollTop = 0;
    var h = p === "vraag" ? $("h-vraag") : p === "info" ? $("h-info") : $("h-overzicht");
    h.focus({ preventScroll: true });
  }

  /* ---------- info ---------- */
  function tekenInfo() {
    var e = S.bank.examens[S.ex], p = S.vragen.reduce(function (a, q) { return a + q.p; }, 0);
    $("dg-infotekst").innerHTML =
      "<p><b>" + esc(e.titel || e.bron) + "</b></p>" +
      '<ul class="dg-uitleglijst"><li>Dit examen bestaat uit ' + S.vragen.length + " vragen. Je kunt maximaal " + p + " punten halen.</li>" +
      (e.duur ? "<li>Het examen duurt " + e.duur + " minuten." + (S.st.eind ? " De klok rechtsboven loopt." : " Je oefent zonder klok.") + "</li>" : "") +
      (e.hulpmiddelen ? "<li>Toegestane hulpmiddelen bij het echte examen: " + esc(e.hulpmiddelen) + ".</li>" : "") +
      "<li>Met de nummers onderin ga je naar een vraag. In het <b>Overzicht</b> zie je welke vragen je nog moet maken. Daar lever je ook in.</li>" +
      (e.digitaal ? "<li>Dit is een echt digitaal examen. Kiezen, slepen, invullen en tekenen doe je bij de vraag zelf.</li></ul>" +
        '<p class="et-klein">Examen: © Staat der Nederlanden (CvTE). Oefenlab heeft dit examen aangepast voor deze site. Het CvTE heeft deze versie niet gemaakt en niet gecontroleerd.</p>' +
        (e.beeldbronnen ? '<details class="et-klein dg-beeldbron"><summary>Bronnen van de beelden, per vraag</summary>' + e.beeldbronnen + "</details>" : "") :
      "<li>Dit examen is op papier gemaakt. Staat er iets over de uitwerkbijlage? Invullen doe je hier in de vakken bij de vraag. Tekenen doe je in het plaatje, met de tekenknoppen erboven.</li></ul>") +
      (S.st.ingeleverd ? '<p class="dg-melding">Je hebt dit examen ingeleverd. Je ziet nu bij elke vraag het correctievoorschrift.</p>' : "");
    if (e.digitaal && window.DGSlot.dicht()) window.DGSlot.formulier($("dg-infotekst"), "Bij een deel van de vragen hoort beeld van een andere maker. Dat staat voorlopig achter een wachtwoord. Je krijgt het van je docent. De vragen zelf kun je altijd openen.");
    $("dg-begin").textContent = S.st.ingeleverd ? "Naar vraag 1 (nakijken)" : "Naar vraag 1";
  }

  /* ---------- vraag ---------- */
  function tekenVraag() {
    var q = S.vragen[S.i], s = soortVan(q), c = K.ctxOf(S.bank, q), f = S.bank.formules, dicht = S.st.ingeleverd;
    $("dg-vrnr").textContent = "Vraag " + (S.i + 1) + " van " + S.vragen.length;
    $("dg-p").textContent = q.p + "p";
    $("h-vraag").textContent = "Vraag " + q.nr;
    $("t-markeer").setAttribute("aria-pressed", String(!!S.st.mark[q.id]));
    var scherm = $("dg-vraagscherm"), bron = $("dg-bron"), leesPositie = bron.scrollTop;
    var leesBron = q.f ? (q.f.leestekst && q.f.bron) :
      (/^(engels|nederlands|frans|duits)-/.test(S.vak.id) && c && K.ctxKey(q));
    latSchaal(q.f && q.f.lat);
    scherm.classList.toggle("zonder-bron", !c && !q.f); scherm.classList.toggle("is-facet", !!q.f);
    if (q.f) {
      DGFacet.teken(q, S.st.antw[q.id], dicht, function (v) { S.st.antw[q.id] = v; bewaar(); werkNummersBij(); }, maakRekenbalk);
      stelLeesvak(bron, leesBron, leesPositie);
      $("dg-bronregel").textContent = "Bron: " + S.bank.examens[q.ex].bron + ", vraag " + q.nr + " – © Staat der Nederlanden (CvTE), aangepast";
      tekenNakijk(q); tekenStift(); return;
    }
    $("dg-bron").innerHTML = c ? "<h3>" + esc(c.titel || "Bron") + '</h3><div class="et-tekst">' + K.blocksHtml(q.ex, c.tekst, f) + "</div>" : "";
    stelLeesvak(bron, leesBron, leesPositie);
    var a = S.st.antw[q.id], h = '<p class="dg-vraagnr">' + q.p + "p · vraag " + esc(q.nr) + "</p>";
    if (s.type === "mk") {
      h += '<div class="et-tekst">' + K.blocksHtml(q.ex, s.stam, f) + "</div>" +
        '<div class="dg-mk' + (s.alleenLetters ? " dg-mk-letters" : dicht ? "" : " zonder-letters") + '" role="radiogroup" aria-label="Antwoordmogelijkheden">' + s.opties.map(function (o) {
          return '<label class="dg-optie"><input type="radio" name="mk" value="' + o.l + '"' + (a === o.l ? " checked" : "") + (dicht ? " disabled" : "") +
            "><b>" + o.l + '</b><span>' + (o.t ? K.runsHtml(q.ex, K.parseInline(o.t, f)) : '<span class="ol-sr">antwoord ' + o.l + "</span>") + "</span></label>";
        }).join("") + "</div>";
    } else if (s.type === "kl") {
      h += '<div class="et-tekst">' + kleurGaten(q, s, a, dicht) + "</div>";
    } else if (s.type === "vorm") {
      var kop = q.tekst, bij = kop.lastIndexOf("*Uitwerkbijlage:*");
      if (bij >= 0) kop = kop.slice(0, bij);
      else if (s.vorm.knip) kop = kop.replace(s.vorm.knip, function () { return ""; });   // de antwoordregels uit de vraag worden zelf de velden
      h += '<div class="et-tekst">' + K.blocksHtml(q.ex, kop, f) + '</div><div class="et-tekst dg-vorm" id="dg-vorm"></div>';
    } else if (s.type === "teken" || s.type === "invul") {
      var ta = tekenAntw(a), tekst = q.tekst, plekken = s.bijlagen.slice();
      plekken.forEach(function (n, k) { tekst = tekst.split("{img:" + n + "}").join("\u0002" + k + "\u0002"); });
      var html = K.blocksHtml(q.ex, tekst, f).replace(/\u0002(\d+)\u0002/g, function (_, k) { return '<span class="dg-bijlage" data-k="' + k + '"></span>'; });
      plekken.forEach(function (n, k) { if (html.indexOf('data-k="' + k + '"') < 0) html += '<span class="dg-bijlage" data-k="' + k + '"></span>'; });   // plaatje uit de bron
      if (!plekken.length) { plekken = [null]; html += '<span class="dg-bijlage" data-k="0"></span>'; }
      h += '<div class="et-tekst">' + html + "</div>";
      h += (s.reken ? '<p class="dg-label" id="lbl-veld">Jouw berekening</p>' : '<p class="dg-label" id="lbl-veld">Toelichting <span class="ol-muted et-klein">(alleen als de vraag erom vraagt)</span></p>') +
        '<textarea class="dg-veld' + (s.reken ? "" : " dg-veld-kort") + '" id="veld" aria-labelledby="lbl-veld" spellcheck="false"' + (dicht ? " disabled" : "") + ">" + esc(ta.t) + "</textarea>";
      S.plekken = plekken;
    } else {
      h += '<div class="et-tekst">' + K.blocksHtml(q.ex, q.tekst, f) + "</div>";
      if (s.type === "reken") {
        h += '<p class="dg-label" id="lbl-veld">Jouw berekening</p>';
      } else h += '<p class="dg-label" id="lbl-veld">Jouw antwoord</p>';
      h += '<textarea class="dg-veld" id="veld" aria-labelledby="lbl-veld" spellcheck="false"' + (dicht ? " disabled" : "") + ">" + esc(a || "") + "</textarea>";
    }
    $("dg-vraaginhoud").innerHTML = h;
    if (s.type === "teken" || s.type === "invul") maakTekenvlakken(q, s, dicht);
    if (s.type === "vorm") DGVorm.teken($("dg-vorm"), s.vorm, { antw: a, dicht: dicht, plaatje: s.bijlagen.length ? K.imgPath(q.ex, s.bijlagen[0]) : "",
      html: function (t) { return K.blocksHtml(q.ex, t, f); },
      zet: function (v) { S.st.antw[q.id] = v; bewaar(); werkNummersBij(); } });
    opdrachtVet($("dg-vraaginhoud"));
    schaalAfbeeldingen(scherm);
    toonGrafiekVraag31(q);
    koppelInvoer(q, s);
    $("dg-bronregel").textContent = K.bronregel(S.bank, q);
    tekenNakijk(q);
    tekenStift();
  }
  // Vraag 32 gebruikt het werk van vraag 31 op dezelfde papieren uitwerkbijlage (#2074).
  function toonGrafiekVraag31(q) {
    if (q.id !== "NA1-KB-2007-2-32") return;
    var veld = $("dg-vraaginhoud").querySelector(".dg-in");
    if (veld) veld.setAttribute("aria-label", "De grootte van de maximale last in ton");
    var naam = "NA1-KB-2007-2_v31u.webp", src = K.imgPath(q.ex, naam);
    var img = $("dg-vraaginhoud").querySelector('img[src="' + src + '"]');
    if (!img) return;
    img.alt = "Rooster voor maximale last in ton tegen horizontale uitwijking in meter, van 0 tot 40 meter";
    var vormen = tekenAntw(S.st.antw["NA1-KB-2007-2-31"]).b[naam];
    if (!vormen || !vormen.length) return;
    function toon() {
      if (!img.isConnected || !img.naturalWidth) return;
      var houder = document.createElement("div");
      houder.className = "dg-bijlagehouder";
      houder.setAttribute("role", "img");
      houder.setAttribute("aria-label", "Jouw grafiek uit vraag 31: " + img.alt);
      img.replaceWith(houder);
      window.DGTeken.maak(houder, { src: src, breed: img.naturalWidth, hoog: img.naturalHeight,
        vormen: vormen, alleenLezen: true });
    }
    if (img.complete) toon(); else img.addEventListener("load", toon, { once: true });
  }
  function stelLeesvak(bron, sleutel, positie) {
    bron.classList.toggle("dg-leesvak", !!sleutel);
    if (sleutel) {
      bron.tabIndex = 0;
      bron.setAttribute("role", "region");
      bron.setAttribute("aria-label", "Leestekst");
    } else {
      ["tabindex", "role", "aria-label"].forEach(function (naam) { bron.removeAttribute(naam); });
    }
    bron.scrollTop = S.leesBron === sleutel ? positie : 0;
    S.leesBron = sleutel;
  }

  /* zoals bij het digitale examen: de opdracht ("→ Bereken …" of de laatste vraagzin) staat vet, zonder pijltje */
  function opdrachtVet(root) {
    var ps = Array.prototype.filter.call(root.querySelectorAll(".et-tekst:not(.dg-vorm) > p"), function (p) { return p.textContent.trim(); }), n = 0;
    ps.forEach(function (p) {
      var eerste = p.firstChild;
      if (eerste && eerste.nodeType === 3 && /^\s*→\s*/.test(eerste.data)) { eerste.data = eerste.data.replace(/^\s*→\s*/, ""); p.classList.add("dg-opdracht"); n++; }
    });
    var laatste = ps[ps.length - 1];
    if (!n && laatste && /\?$/.test(laatste.textContent.trim())) laatste.classList.add("dg-opdracht");
  }
  /* zet op elke plek van een uitwerkbijlage een tekenvlak (of een leeg raster als er geen bijlage is) */
  function maakTekenvlakken(q, s, dicht) {
    var plekken = S.plekken || [], ta = tekenAntw(S.st.antw[q.id]);
    $("dg-vraaginhoud").querySelectorAll(".dg-bijlage").forEach(function (span) {
      var naam = plekken[+span.getAttribute("data-k")], sleutel = naam || "_leeg";
      var opties = { vormen: ta.b[sleutel] || [], schakel: s.schakel, start: s.start, alleenLezen: dicht,
        wijzig: function (v) {
          var nu = tekenAntw(S.st.antw[q.id]); nu.b[sleutel] = v; S.st.antw[q.id] = nu; bewaar(); werkNummersBij();
        } };
      var houder = document.createElement("div"); houder.className = "dg-bijlagehouder";
      span.replaceWith(houder);
      if (!naam) {   // leeg vlak; bij een schakeling hokjes van 1 cm, zoals bij het digitale examen
        if (s.schakel) { opties.cel = 75; opties.breed = 12 * 75; opties.hoog = 8 * 75; opties.raster = true; } else { opties.breed = 1050; opties.hoog = 620; }
        window.DGTeken.maak(houder, opties); return;
      }
      var img = new Image();
      img.onload = function () { opties.src = img.src; opties.breed = img.naturalWidth; opties.hoog = img.naturalHeight; window.DGTeken.maak(houder, opties); };
      img.onerror = function () { houder.innerHTML = '<p class="dg-later">De uitwerkbijlage kon niet worden geladen.</p>'; };
      img.src = K.imgPath(q.ex, naam);
    });
  }
  function kleurGaten(q, s, a, dicht) {
    var n = 0, html = K.blocksHtml(q.ex, q.tekst.replace(GAT, function () { return "\u0001" + (n++) + "\u0001"; }), S.bank.formules);
    return html.replace(/\u0001(\d+)\u0001/g, function (_, i) {
      i = +i; var g = s.gaten[i], gekozen = a ? a[i] : null, klasse = "", merk = "";
      if (dicht && s.goed) {
        var ok = String(gekozen) === String(s.goed[i]);
        klasse = ok ? " is-goed" : " is-fout";
        merk = '<span class="dg-merk' + klasse + '" aria-hidden="true">' + (ok ? "✓" : "✗") + "</span>";
      }
      return '<select class="dg-gat' + klasse + '" data-gat="' + i + '" aria-label="Keuze ' + (i + 1) + '"' + (dicht ? " disabled" : "") + '><option value="">&nbsp;</option>' +
        g.opties.map(function (o, j) { return '<option value="' + j + '"' + (String(gekozen) === String(j) ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>" + merk;
    });
  }
  function koppelInvoer(q, s) {
    if (S.st.ingeleverd || s.type === "vorm") return;
    var zet = function (v) { S.st.antw[q.id] = v; bewaar(); werkNummersBij(); };
    if (s.type === "mk") {
      $("dg-vraaginhoud").querySelectorAll('input[name="mk"]').forEach(function (r) { r.onchange = function () { zet(r.value); }; });
    } else if (s.type === "kl") {
      var sel = $("dg-vraaginhoud").querySelectorAll("select.dg-gat");
      sel.forEach(function (x) {
        x.onchange = function () {
          var lijst = Array.prototype.map.call(sel, function (y) { return y.value === "" ? null : +y.value; });
          zet(lijst);
        };
      });
    } else {
      var v = $("veld"), wacht = null, teken = s.type === "teken" || s.type === "invul";
      var zetTekst = function () {
        if (!teken) return zet(v.value);
        var nu = tekenAntw(S.st.antw[q.id]); nu.t = v.value; zet(nu);
      };
      v.oninput = function () { clearTimeout(wacht); wacht = setTimeout(zetTekst, 250); };
      v.onblur = function () { clearTimeout(wacht); zetTekst(); };
      if (s.type === "reken" || s.reken) maakRekenbalk(v, "neem-over");
    }
  }
  /* afbeeldingen zijn op ca. 150 dpi gemaakt: tonen op 0,64 × = examengrootte (96 px per inch) */
  function schaalAfbeeldingen(root) {
    root.querySelectorAll("img.et-img").forEach(function (img) {
      var zet = function () { if (img.naturalWidth) img.style.width = Math.round(img.naturalWidth * 0.64) + "px"; };
      if (img.complete) zet(); else img.addEventListener("load", zet, { once: true });
    });
  }

  /* ---------- overzicht en inleveren ---------- */
  function tekenOverzicht() {
    var max = S.vragen.reduce(function (a, q) { return a + q.p; }, 0), open = S.vragen.filter(function (q) { return !beantwoord(q); }).length;
    var dicht = S.st.ingeleverd;
    $("dg-ovtekst").innerHTML = dicht ? "Klik op een vraagnummer om je antwoord en het correctievoorschrift te zien."
      : "Controleer of alle vragen beantwoord zijn. Klik op het vraagnummer om meteen naar de vraag te gaan.<br>Maximaal aantal punten voor dit examen: " + max;
    $("dg-raster").innerHTML = S.vragen.map(function (q, i) {
      var antw = beantwoord(q), mark = !!S.st.mark[q.id], sc = S.st.score[q.id], rechts;
      if (dicht) rechts = sc == null ? '<span>? / ' + q.p + "p</span>" : '<span class="' + (sc === q.p ? "is-goed" : "") + '">' + sc + " / " + q.p + "p</span>";
      else rechts = "<span>" + q.p + "p</span>";
      return '<div class="dg-vak"><button type="button" data-i="' + i + '" class="' + (antw ? "is-antw " : "") + (mark ? "is-mark" : "") + '" aria-label="Vraag ' + esc(q.nr) +
        (antw ? ", beantwoord" : ", onbeantwoord") + (mark ? ", gemarkeerd" : "") + '">' + esc(q.nr) + "</button>" + rechts + "</div>";
    }).join("");
    var n = S.vragen.length, kol = Math.max(1, Math.floor(($("dg-raster").clientWidth + 22) / 146));
    $("dg-raster").style.gridTemplateRows = "repeat(" + Math.max(Math.min(8, n), Math.ceil(n / kol)) + ",auto)";
    $("dg-raster").querySelectorAll("button").forEach(function (b) { b.onclick = function () { gaNaar(+b.getAttribute("data-i")); }; });
    var h;
    if (!dicht) {
      h = "<p>" + (open ? "Je hebt nog <b>" + open + (open === 1 ? " vraag" : " vragen") + "</b> niet beantwoord." : "Je hebt alle vragen beantwoord.") +
        " Lever je in, dan kun je je antwoorden niet meer veranderen. Daarna kijk je zelf na met het correctievoorschrift.</p>" +
        '<div class="dg-knoprij"><button type="button" class="dg-knop" id="lever-in">Inleveren</button>' +
        '<button type="button" class="dg-knop is-licht" id="stop">Stoppen (later verder)</button></div>' +
        '<div id="zeker" class="dg-knoprij" hidden><p>Weet je het zeker?</p><button type="button" class="dg-knop" id="lever-ja">Ja, inleveren</button>' +
        '<button type="button" class="dg-knop is-licht" id="lever-nee">Nee, terug</button></div>';
    } else {
      var behaald = 0, nagekeken = 0;
      S.vragen.forEach(function (q) { if (S.st.score[q.id] != null) { behaald += S.st.score[q.id]; nagekeken++; } });
      h = "<p><b>Score: " + behaald + " van " + max + " punten.</b> " + (nagekeken < S.vragen.length ? "Nog " + (S.vragen.length - nagekeken) +
        " vragen zelf nakijken: open de vraag en kies je punten." : "Alle vragen zijn nagekeken.") + "</p>" + onderwerpen() +
        '<div class="dg-knoprij"><button type="button" class="dg-knop" id="opnieuw">Opnieuw maken</button>' +
        '<button type="button" class="dg-knop is-licht" id="stop">Ander examen</button></div>' +
        '<div id="zeker" class="dg-knoprij" hidden><p>Al je antwoorden en punten van dit examen worden gewist.</p><button type="button" class="dg-knop" id="wis-ja">Ja, wis en begin opnieuw</button>' +
        '<button type="button" class="dg-knop is-licht" id="lever-nee">Nee</button></div>';
    }
    $("dg-inlever").innerHTML = h;
    $("stop").onclick = sluitExamen;
    if ($("lever-in")) $("lever-in").onclick = function () { $("zeker").hidden = false; $("lever-ja").focus(); };
    if ($("opnieuw")) $("opnieuw").onclick = function () { $("zeker").hidden = false; $("wis-ja").focus(); };
    if ($("lever-nee")) $("lever-nee").onclick = function () { $("zeker").hidden = true; };
    if ($("lever-ja")) $("lever-ja").onclick = inleveren;
    if ($("wis-ja")) $("wis-ja").onclick = function () {
      wis(sleutel(S.ex)); var ex = S.ex; S.st = null; openExamen(ex);
    };
  }
  function onderwerpen() {
    var per = {};
    S.vragen.forEach(function (q) {
      if (q.f) return;   // digitale examens zijn nog niet aan leerdoelen gekoppeld
      var g = q._groepen[0] || "overig", sc = S.st.score[q.id];
      if (sc == null) return;
      per[g] = per[g] || [0, 0]; per[g][0] += sc; per[g][1] += q.p;
    });
    var ids = Object.keys(per).sort();
    if (!ids.length) return "";
    var naam = {}; S.bank.groepen.forEach(function (g) { naam[g.id] = g.code + " " + g.naam; });
    return '<ul class="et-staven dg-staven">' + ids.map(function (g) {
      var p = per[g], pc = Math.round(100 * p[0] / p[1]);
      return '<li class="et-staaf"><span>' + esc(naam[g] || g) + "</span><span>" + p[0] + " / " + p[1] + '</span><i><b style="width:' + pc + '%"></b></i></li>';
    }).join("") + "</ul>";
  }
  function inleveren() {
    S.st.ingeleverd = true; S.st.ingeleverdOp = Date.now();
    S.vragen.forEach(function (q) { var a = autoScore(q); if (a != null) S.st.score[q.id] = a; });
    bewaar(); stopKlok(); $("dg-klok").hidden = true; $("dg-tijdom").hidden = true;
    S.vragen.forEach(function (q) { if (S.st.score[q.id] != null) naarTrainer(q, S.st.score[q.id]); });
    $("dg-extitel").textContent += " · nakijken";
    toonPagina("overzicht");
  }
  /* De punten tellen ook mee in Mijn voortgang van de Examentrainer (zelfde vorm: {Bank-ID: [punten, max, tijd]}). */
  function naarTrainer(q, p) {
    if (q.f) return;   // de vragen uit digitale examens staan niet in de trainer
    try {
      var k = "examentrainer_voortgang_" + S.vak.id, v = JSON.parse(localStorage.getItem(k) || "{}") || {};
      v[q.id] = [p, q.p, Date.now()]; localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }

  /* ---------- nakijken per vraag ----------
     Rubric: de regels "• … | punten" uit het correctievoorschrift worden vinkjes. Beginnen alle regels met
     "indien", dan is het één keuze (bijv. indien drie juist | 2, indien twee juist | 1). */
  function rubric(q) {
    var regels = [], rest = [];
    String(q.cv || "").split("\n").forEach(function (r) {
      var m = r.match(/^\s*[•\-–]\s*(.+?)\s*\|\s*(\d+)\s*$/);
      if (m) regels.push({ tekst: m[1], p: +m[2] }); else rest.push(r);
    });
    if (!regels.length) return null;
    return { regels: regels, rest: rest.join("\n"), enkel: regels.every(function (r) { return /^indien\b/i.test(r.tekst); }) };
  }
  function tekenNakijk(q) {
    var vak = $("dg-nakijk");
    if (!S.st.ingeleverd) { vak.hidden = true; vak.innerHTML = ""; return; }
    var s = soortVan(q), auto = autoScore(q), h = "<h3>Correctievoorschrift</h3>";
    if (q.f) h += DGFacet.oordeel(q, S.st.antw[q.id]);
    else if (K.altijdPunten(q)) h += '<p class="dg-auto">Bij deze vraag krijgt iedereen ' + (q.p === 1 ? "het punt" : "alle " + q.p + " punten") + ", ook zonder antwoord. Dat staat in het correctievoorschrift.</p>";
    else if (s.type === "mk") h += '<p class="dg-auto">' + (mkGoed(s, S.st.antw[q.id]) ? "✓ Goed: " : s.goed.length > 1 ? "✗ Goed zijn " : "✗ Het goede antwoord is ") + s.goed.split("").join(" en ") +
      (S.st.antw[q.id] && (s.goed.length > 1 || !mkGoed(s, S.st.antw[q.id])) ? ". Jij koos " + esc(S.st.antw[q.id]) + "." : S.st.antw[q.id] ? "." : ". Je hebt niets gekozen.") + "</p>";
    var rb = auto != null ? null : q.f ? DGFacet.rubric(q) : rubric(q);
    h += '<div class="et-tekst">' + (q.f ? (q.f.rub || {}).rest || "" : K.blocksHtml(q.ex, rb ? rb.rest : q.cv, S.bank.formules)) + "</div>";
    if (rb) {
      var gekozen = S.st.rub && S.st.rub[q.id] || [];
      h += '<fieldset class="dg-rubric"><legend>' + (rb.enkel ? "Kies wat bij jouw antwoord past" : rb.manieren ? "Vink aan wat goed is, bij één manier van rekenen" : "Vink aan wat goed is in jouw antwoord") + "</legend>" +
        rb.regels.map(function (r, i) {
          return '<label class="ol-check"><input type="' + (rb.enkel ? "radio" : "checkbox") + '" name="rub" value="' + i + '"' + (gekozen.indexOf(i) >= 0 ? " checked" : "") + "> <span>" +
            (rb.html ? r.tekst : K.runsHtml(q.ex, K.parseInline(r.tekst, S.bank.formules))) + ' <b class="dg-rubp">' + r.p + "p</b></span></label>";
        }).join("") + "</fieldset>";
    }
    h += '<p class="dg-label" id="lbl-score">' + (auto != null ? "Punten (automatisch nagekeken; pas aan als het niet klopt)" : rb ? "Punten (telt op uit de vinkjes; pas aan als het nodig is)" : "Hoeveel punten geef je jezelf?") + "</p>" +
      '<div class="ol-seg" id="score" role="group" aria-labelledby="lbl-score"></div>';
    vak.innerHTML = h; vak.hidden = false;
    var seg = $("score");
    schaalAfbeeldingen(vak); if (q.f) DGFacet.media(vak);
    if (rb) vak.querySelectorAll('input[name="rub"]').forEach(function (inp) {
      inp.onchange = function () {
        var aan = Array.prototype.filter.call(vak.querySelectorAll('input[name="rub"]'), function (x) { return x.checked; }).map(function (x) { return +x.value; });
        S.st.rub = S.st.rub || {}; S.st.rub[q.id] = aan;
        var p = Math.min(q.p, aan.reduce(function (t, i) { return t + rb.regels[i].p; }, 0));
        S.st.score[q.id] = p; bewaar(); naarTrainer(q, p);
        seg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.getAttribute("data-p") === p)); });
      };
    });
    var items = [];
    for (var p = 0; p <= q.p; p++) items.push(p);
    seg.innerHTML = items.map(function (p) { return '<button type="button" data-p="' + p + '" aria-pressed="' + (S.st.score[q.id] === p) + '">' + p + "</button>"; }).join("");
    seg.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () {
        var p = +b.getAttribute("data-p"); S.st.score[q.id] = p; bewaar(); naarTrainer(q, p);
        seg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      };
    });
  }

  /* ---------- hulpmiddel: vergroten ---------- */
  var ZOOMS = [1, 1.25, 1.5];
  $("t-loep").onclick = function () {
    S.zoom = ZOOMS[(ZOOMS.indexOf(S.zoom) + 1) % ZOOMS.length];
    $("dg-inhoud").style.zoom = S.zoom === 1 ? "" : String(S.zoom);
    $("t-loep").setAttribute("aria-pressed", String(S.zoom !== 1));
    if (!$("meetlat").hidden) zetLat();
    $("t-loep").title = "Vergroten (nu " + Math.round(S.zoom * 100) + "%)";
    $("t-loep").setAttribute("aria-label", "Vergroten, nu " + Math.round(S.zoom * 100) + " procent");
  };

  /* ---------- hulpmiddel: markeren ---------- */
  $("t-markeer").onclick = function () {
    var q = S.vragen[S.i]; if (!q) return;
    if (S.st.mark[q.id]) delete S.st.mark[q.id]; else S.st.mark[q.id] = 1;
    bewaar(); $("t-markeer").setAttribute("aria-pressed", String(!!S.st.mark[q.id])); werkNummersBij();
  };

  /* ---------- hulpmiddel: markeerstift ----------
     Selecteer tekst terwijl de stift aan staat: die wordt geel. Klik op gele tekst om het geel weg te halen.
     Bewaard als [deel, begin, eind] in tekens; getekend met de Custom Highlight API, dus de tekst zelf verandert niet. */
  var STIFT_KAN = !!(window.CSS && CSS.highlights && window.Highlight), stiftAan = false;
  if (!STIFT_KAN) { $("t-stift").disabled = true; $("t-stift").title = "De markeerstift werkt niet in deze browser"; }
  function stiftDelen() { return [$("dg-bron"), $("dg-vraaginhoud")]; }
  function tekstPlek(deel, n) {   // teken n in een deel -> [tekstknoop, plek]
    var w = document.createTreeWalker(deel, NodeFilter.SHOW_TEXT), k, vorige = null;
    while ((k = w.nextNode())) { if (n <= k.data.length) return [k, n]; n -= k.data.length; vorige = k; }
    return vorige ? [vorige, vorige.data.length] : null;
  }
  function plekNummer(deel, knoop, n) { var r = document.createRange(); r.selectNodeContents(deel); r.setEnd(knoop, n); return r.toString().length; }
  function stiftLijst() { var q = S.vragen[S.i]; return (q && S.st.stift && S.st.stift[q.id]) || []; }
  function tekenStift() {
    if (!STIFT_KAN) return;
    var h = new Highlight();
    stiftLijst().forEach(function (m) {
      var d = stiftDelen()[m[0]], a = tekstPlek(d, m[1]), b = tekstPlek(d, m[2]);
      if (a && b) { var r = document.createRange(); r.setStart(a[0], a[1]); r.setEnd(b[0], b[1]); h.add(r); }
    });
    CSS.highlights.set("dg-stift", h);
  }
  function zetStift(l) { S.st.stift = S.st.stift || {}; S.st.stift[S.vragen[S.i].id] = l; bewaar(); tekenStift(); }
  $("t-stift").onclick = function () {
    stiftAan = !stiftAan; $("t-stift").setAttribute("aria-pressed", String(stiftAan));
    $("dg-vraagscherm").classList.toggle("met-stift", stiftAan);
    if (stiftAan && S.pagina === "vraag") { if (!String(window.getSelection())) melding("Selecteer tekst om die geel te maken. Klik op gele tekst om het geel weg te halen."); else stiftSelectie(); }
  };
  $("t-stift").onmousedown = function (e) { e.preventDefault(); };   // selectie blijft staan
  function stiftSelectie() {
    var sel = window.getSelection(); if (!sel.rangeCount) return;
    var r = sel.getRangeAt(0), deel = -1;
    stiftDelen().forEach(function (d, i) { if (d.contains(r.startContainer) && d.contains(r.endContainer)) deel = i; });
    if (deel < 0) return;
    var d = stiftDelen()[deel], a = plekNummer(d, r.startContainer, r.startOffset), b = plekNummer(d, r.endContainer, r.endOffset), l = stiftLijst().slice();
    if (b > a) {
      l = l.filter(function (m) { if (m[0] !== deel || m[2] < a || m[1] > b) return true; a = Math.min(a, m[1]); b = Math.max(b, m[2]); return false; });
      l.push([deel, a, b]); sel.removeAllRanges(); zetStift(l);
    } else {
      var rest = l.filter(function (m) { return !(m[0] === deel && a >= m[1] && a <= m[2]); });
      if (rest.length !== l.length) zetStift(rest);
    }
  }
  $("dg-vraagscherm").addEventListener("pointerup", function (e) {
    if (stiftAan && !e.target.closest("input,select,textarea,button,label,.dg-teken,.dg-sleepvak")) setTimeout(stiftSelectie, 0);
  });

  /* ---------- hulpmiddel: voorlezen (spraak van de browser zelf) ---------- */
  var spraak = window.speechSynthesis;
  if (!spraak) ["t-lees", "t-leesselectie"].forEach(function (id) { $(id).disabled = true; $(id).title = "Voorlezen werkt niet in deze browser"; });
  function stopLezen() {
    if (spraak) spraak.cancel();
    ["t-lees", "t-leesselectie"].forEach(function (id) { $(id).setAttribute("aria-pressed", "false"); });
  }
  function lees_voor(tekst, knop) {
    if (!spraak) return;
    var bezig = knop.getAttribute("aria-pressed") === "true";
    stopLezen();
    if (bezig || !tekst.trim()) return;
    var u = new SpeechSynthesisUtterance(tekst.replace(/\s+/g, " "));
    /* Engelse tekst in een Engels examen krijgt een Engelse stem: tel een paar veelvoorkomende woorden */
    var en = /^engels/.test(S.vak.id) && (tekst.match(/\b(?:the|and|to|of|you|was|for|that|with|are)\b/gi) || []).length > (tekst.match(/\b(?:de|het|een|en|van|dat|wat|welke|je|zijn)\b/gi) || []).length;
    u.lang = en ? "en-GB" : "nl-NL";
    var stem = spraak.getVoices().filter(function (v) { return (en ? /^en/i : /^nl/i).test(v.lang); })[0];
    if (stem) u.voice = stem;
    u.rate = 0.95;
    u.onend = u.onerror = function () { knop.setAttribute("aria-pressed", "false"); };
    knop.setAttribute("aria-pressed", "true");
    spraak.speak(u);
  }
  $("t-lees").onclick = function () {
    var kloon = $("dg-vraaginhoud").cloneNode(true);
    kloon.querySelectorAll("select").forEach(function (s) { s.replaceWith(" … "); });
    kloon.querySelectorAll("textarea,.dg-rekenbalk,.dg-sleepuitleg,.dg-merk").forEach(function (x) { x.remove(); });
    lees_voor(kloon.textContent, $("t-lees"));
  };
  var laatsteSelectie = "";
  document.addEventListener("selectionchange", function () { var s = String(window.getSelection() || ""); if (s.trim()) laatsteSelectie = s; });
  $("t-leesselectie").onmousedown = function (e) { e.preventDefault(); };
  $("t-leesselectie").onclick = function () {
    var s = String(window.getSelection() || "") || laatsteSelectie;
    if (!s.trim() && $("t-leesselectie").getAttribute("aria-pressed") !== "true") {
      melding("Selecteer eerst een stukje tekst. Tik daarna op deze knop."); return;
    }
    lees_voor(s, $("t-leesselectie"));
  };
  function melding(t) {
    var el = $("dg-tijdom").cloneNode(false); el.removeAttribute("id"); el.hidden = false; el.setAttribute("role", "status"); el.textContent = t;
    $("dg-inhoud").insertBefore(el, $("dg-inhoud").firstChild);
    setTimeout(function () { el.remove(); }, 4000);
  }

  /* ---------- vensters (verschuifbaar) ---------- */
  var KNOP_VAN = { "p-reken": "t-reken", "p-formule": "t-formule", "p-letter": "t-letter", "p-help": "t-help" };
  function wissel(paneelId) {
    var p = $(paneelId), knop = $(KNOP_VAN[paneelId]), open = p.hidden;
    p.hidden = !open; knop.setAttribute("aria-expanded", String(open));
    if (open) {
      if (paneelId === "p-help") tekenHelp();
      if (paneelId === "p-formule") tekenFormulekaart(null);
      var eerste = p.querySelector(paneelId === "p-reken" ? "#rk-invoer" : ".dg-paneelinhoud button, .dg-sluit");
      if (eerste) eerste.focus();
    } else knop.focus();
  }
  Object.keys(KNOP_VAN).forEach(function (pid) {
    $(KNOP_VAN[pid]).onclick = function () { wissel(pid); };
    $(pid).querySelector(".dg-sluit").onclick = function () { wissel(pid); };
    $(pid).addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); wissel(pid); } });
    sleepbaar($(pid), $(pid).querySelector(".dg-paneelkop"));
  });
  function sleepbaar(el, greep) {
    greep.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      if (window.matchMedia("(max-width:820px)").matches) return;
      var r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      greep.setPointerCapture(e.pointerId);
      function zet(ev) {
        el.style.left = Math.max(0, Math.min(window.innerWidth - 60, ev.clientX - dx)) + "px";
        el.style.top = Math.max(0, Math.min(window.innerHeight - 40, ev.clientY - dy)) + "px";
      }
      function los() { greep.removeEventListener("pointermove", zet); greep.removeEventListener("pointerup", los); }
      greep.addEventListener("pointermove", zet); greep.addEventListener("pointerup", los);
    });
  }

  /* ---------- letterplankje ---------- */
  var LETTERS = ["€", "è", "é", "ë", "ê", "ï", "ö", "à", "á", "§", "±", "+", "°", "²", "³", "Ω", "η", "ρ", "½", "¼", "¾", "μ", "·", "×", "÷", "≈", "Δ", "→", "≙"];
  var laatsteVeld = null;
  document.addEventListener("focusin", function (e) { if (e.target.matches && e.target.matches("textarea.dg-veld, .dg-in, #rk-invoer")) laatsteVeld = e.target; });
  $("lp-toetsen").innerHTML = LETTERS.map(function (l) { return '<button type="button" aria-label="Teken ' + l + '">' + l + "</button>"; }).join("");
  $("lp-toetsen").querySelectorAll("button").forEach(function (b) {
    b.onmousedown = function (e) { e.preventDefault(); };
    b.onclick = function () {
      var v = laatsteVeld && document.body.contains(laatsteVeld) && !laatsteVeld.disabled ? laatsteVeld : $("veld");
      if (!v || v.disabled) { melding("Klik eerst in een antwoordvak."); return; }
      voegIn(v, b.textContent);
    };
  });
  function voegIn(v, t) {
    var a = v.selectionStart == null ? v.value.length : v.selectionStart, b = v.selectionEnd == null ? a : v.selectionEnd;
    v.value = v.value.slice(0, a) + t + v.value.slice(b);
    v.focus(); v.selectionStart = v.selectionEnd = a + t.length;
    v.dispatchEvent(new Event("input"));
  }

  // Bewaar een berekening als leesbare tekst bij het antwoord, inclusief de tussenstappen.
  function maakRekenbalk(veld, uitkomstId) {
    var balk = document.createElement("div");
    balk.className = "dg-rekenbalk";
    balk.setAttribute("role", "group");
    balk.setAttribute("aria-label", "Rekennotatie");
    var vormen = [
      { naam: "Breuk", voor: "(", na: ")/()", volgende: true },
      { naam: "Macht", voor: "(", na: ")^()", volgende: true },
      { naam: "Wortel", voor: "√(", na: ")" }
    ];
    vormen.forEach(function (optie) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "dg-klein";
      knop.textContent = optie.naam;
      knop.onclick = function () {
        var begin = veld.selectionStart, selectie = veld.value.slice(begin, veld.selectionEnd);
        var tekst = optie.voor + selectie + optie.na;
        voegIn(veld, tekst);
        var cursor = selectie ? begin + tekst.length - (optie.volgende ? 1 : 0) : begin + optie.voor.length;
        veld.setSelectionRange(cursor, cursor);
      };
      balk.appendChild(knop);
    });
    var uitkomst = document.createElement("button");
    uitkomst.type = "button";
    uitkomst.className = "dg-klein";
    if (uitkomstId) uitkomst.id = uitkomstId;
    uitkomst.textContent = "Uitkomst rekenmachine invoegen";
    uitkomst.onclick = function () { if (RK.uitkomst) voegIn(veld, RK.uitkomst); };
    balk.appendChild(uitkomst);
    veld.before(balk);
  }

  /* ---------- rekenmachine (eigen parser, geen eval) ---------- */
  var RK = { uitkomst: "" };
  var TOETSEN = [["7"], ["8"], ["9"], ["÷", "op"], ["C", "op"], ["4"], ["5"], ["6"], ["×", "op"], ["⌫", "op"], ["1"], ["2"], ["3"], ["−", "op"], ["(", "op"],
    ["0"], [","], ["^", "op"], ["+", "op"], [")", "op"], ["√", "op"], ["x²", "op"], ["π", "op"], ["E", "op"], ["=", "is"]];
  $("rk-toetsen").innerHTML = TOETSEN.map(function (t) {
    var label = { "÷": "delen", "×": "keer", "−": "min", "⌫": "wis laatste teken", "C": "wis alles", "^": "macht", "√": "wortel", "x²": "kwadraat", "E": "maal tien tot de macht" }[t[0]];
    return '<button type="button" class="' + (t[1] ? "is-" + t[1] : "") + '"' + (label ? ' aria-label="' + label + '"' : "") + ">" + t[0] + "</button>";
  }).join("");
  $("rk-toetsen").querySelectorAll("button").forEach(function (b) {
    b.onclick = function () {
      var t = b.textContent, inv = $("rk-invoer");
      if (t === "C") { inv.value = ""; $("rk-uit").textContent = "0"; }
      else if (t === "⌫") inv.value = inv.value.slice(0, -1);
      else if (t === "=") reken();
      else if (t === "x²") inv.value += "^2";
      else if (t === "√") inv.value += "√(";
      else inv.value += t;
      if (t !== "=") inv.focus();
    };
  });
  $("rk-invoer").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); reken(); } });
  function reken() {
    var w = bereken($("rk-invoer").value);
    if (w === null || !isFinite(w)) { $("rk-uit").textContent = "Fout"; return; }
    var t = toonGetal(w);
    $("rk-uit").textContent = t; RK.uitkomst = t;
  }
  function toonGetal(w) {
    var t = Math.abs(w) >= 1e10 || (Math.abs(w) < 1e-6 && w !== 0) ? w.toExponential(6).replace(/\.?0+e/, "e") : String(parseFloat(w.toPrecision(10)));
    return t.replace(".", ",").replace("e+", "E").replace("e-", "E-");
  }
  function bereken(s) {
    s = String(s).replace(/\s+/g, "").replace(/,/g, ".").replace(/[×*·]/g, "*").replace(/[÷:\/]/g, "/").replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/³/g, "^3");
    var i = 0;
    function kijk() { return s[i]; }
    function getal() {
      var m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/i);
      if (!m) return null;
      i += m[0].length; return parseFloat(m[1] + (m[2] ? "e" + m[2].slice(1) : ""));
    }
    function primair() {
      var c = kijk();
      if (c === "(") { i++; var w = som(); if (kijk() !== ")") { if (i < s.length) throw 0; } else i++; return w; }
      if (c === "π") { i++; return Math.PI; }
      var g = getal(); if (g === null) throw 0; return g;
    }
    function eenterm() {
      var c = kijk();
      if (c === "-") { i++; return -eenterm(); }
      if (c === "+") { i++; return eenterm(); }
      if (c === "√") { i++; return Math.sqrt(eenterm()); }
      var b = primair();
      if (kijk() === "^") { i++; return Math.pow(b, eenterm()); }
      return b;
    }
    function term() {
      var w = eenterm();
      while (kijk() === "*" || kijk() === "/" || kijk() === "(" || kijk() === "π" || kijk() === "√") {
        var op = kijk();
        if (op === "*" || op === "/") { i++; var r = eenterm(); w = op === "*" ? w * r : w / r; }
        else w *= eenterm();   // 2(3) of 2π
      }
      return w;
    }
    function som() {
      var w = term();
      while (kijk() === "+" || kijk() === "-") { var op = s[i++], r = term(); w = op === "+" ? w + r : w - r; }
      return w;
    }
    try { if (!s) return null; var w = som(); return i === s.length ? w : null; } catch (e) { return null; }
  }
  window.DGTest = { reken: bereken, soort: function (q) { return soortVan(q); }, staat: function () { return S; } };   // voor de test

  /* ---------- formulekaart ---------- */
  function br(t, n) { return '<span class="dg-br"><span>' + t + "</span><span>" + n + "</span></span>"; }
  var NASK1 = [
    ["Beweging en kracht", [
      ["beweging met constante snelheid", ["s<sub>e</sub> − s<sub>b</sub> = v · t", "s = v · t"]],
      ["gemiddelde snelheid", ["v<sub>gem</sub> = " + br("s<sub>e</sub> − s<sub>b</sub>", "t"), "v<sub>gem</sub> = " + br("s", "t")]],
      ["zwaartekracht", ["F<sub>z</sub> = m · g"]],
      ["druk", ["p = " + br("F", "A")]],
      ["kinetische energie (bewegingsenergie)", ["E<sub>k</sub> = <span class=n>0,5</span> · m · v<sup>2</sup>"]],
      ["potentiële energie (zwaarte-energie)", ["E<sub>z</sub> = m · g · h"]],
      ["moment", ["M = F · l"]]]],
    ["Geluid", [
      ["geluidssnelheid", ["v<sub>geluid</sub> = " + br("s", "t")]],
      ["frequentie", ["f = " + br("<span class=n>1</span>", "T")]],
      ["trillingstijd", ["T = " + br("<span class=n>1</span>", "f")]]]],
    ["Vaste stoffen, vloeistoffen en gassen", [
      ["dichtheid", ["ρ = " + br("m", "V")]]]],
    ["Energie", [
      ["capaciteit", ["C = I · t"]],
      ["vermogen", ["P = " + br("E", "t")]],
      ["rendement", ["η = " + br("P<sub>af</sub>", "P<sub>op</sub>") + " <span class=n>× 100%</span>", "η = " + br("E<sub>af</sub>", "E<sub>op</sub>") + " <span class=n>× 100%</span>"]]]],
    ["Elektriciteit", [
      ["weerstand", ["R = " + br("U", "I")]],
      ["vermogen", ["P = U · I"]],
      ["energie", ["E = P · t"]],
      ["serieschakeling", ["R<sub>v</sub> = R<sub>1</sub> + R<sub>2</sub> + …"]],
      ["stroomvertakkingen", ["I = I<sub>1</sub> + I<sub>2</sub>"]],
      ["parallelschakeling", [br("<span class=n>1</span>", "R<sub>v</sub>") + " = " + br("<span class=n>1</span>", "R<sub>1</sub>") + " + " + br("<span class=n>1</span>", "R<sub>2</sub>"),
        "R<sub>v</sub> = " + br("R<sub>1</sub> · R<sub>2</sub>", "R<sub>1</sub> + R<sub>2</sub>")]],
      ["transformator", [br("n<sub>p</sub>", "n<sub>s</sub>") + " = " + br("U<sub>p</sub>", "U<sub>s</sub>")]],
      ["vermogen bij een ideale trafo", ["P<sub>p</sub> = P<sub>s</sub>"]]]]
  ];
  var FORMULEKAART = { "nask1-kb": NASK1 };
  /* knoppen per vak zoals in de openbare digitale examens van 2026 (gezien 23-12-2026); staat een vak hier niet, dan alles */
  var HULPMIDDELEN = { "nask1-kb": "reken formule meetlat letter stift", "biologie-kb": "reken letter stift",
    "nask1-bb": "reken meetlat letter stift", "wiskunde-bb": "reken meetlat letter stift", "biologie-bb": "reken letter stift", "nederlands-bb": "stift", "engels-bb": "stift" };
  function tekenFormulekaart(deel) {
    var kaart = FORMULEKAART[S.vak.id], inh = $("fk-inhoud");
    if (!kaart) { inh.innerHTML = "<p>Voor dit vak is er geen formulekaart.</p>"; return; }
    $("ph-formule").textContent = deel == null ? "Formulekaart" : "Formulekaart › " + kaart[deel][0];
    if (deel == null) {
      inh.innerHTML = kaart.map(function (d, i) { return '<button type="button" class="dg-fkknop" data-d="' + i + '">' + d[0] + "</button>"; }).join("") +
        '<p class="ol-muted et-klein">Formules zoals op de formulekaart bij de digitale examens. Bij de oude papieren examens gebruikte je de Binas.</p>';
      inh.querySelectorAll("button").forEach(function (b) { b.onclick = function () { tekenFormulekaart(+b.getAttribute("data-d")); }; });
    } else {
      inh.innerHTML = '<button type="button" class="dg-fkknop is-terug" id="fk-terug">‹ Formulekaart</button>' + kaart[deel][1].map(function (r) {
        return '<div class="dg-fkrij"><span>' + r[0] + ":</span><span>" + r[1].map(function (f) { return '<span class="dg-fk">' + f + "</span>"; }).join("<br>") + "</span></div>";
      }).join("");
      $("fk-terug").onclick = function () { tekenFormulekaart(null); $("fk-inhoud").querySelector("button").focus(); };
      $("fk-terug").focus();
    }
  }

  /* ---------- uitleg ---------- */
  var HULP = {
    facet: DGFacet.HULP,
    vorm: "<b>Invullen, kiezen of slepen.</b> Typ in de vakken, kies in de keuzelijsten of klik een hokje aan. Slepen kan ook met klikken: eerst op het antwoord, dan op het vak.",
    mk: "<b>Meerkeuzevraag.</b> Klik op het goede antwoord. Je kunt je keuze veranderen tot je inlevert.",
    kl: "<b>Maak de zin compleet.</b> Klik op een keuzelijst in de zin en kies het goede woord. Doe dat bij elke keuzelijst.",
    reken: "<b>Rekenvraag.</b> Schrijf je berekening op: de formule, de ingevulde getallen en de uitkomst met de eenheid. " +
      "Met <i>Breuk</i>, <i>Macht</i> en <i>Wortel</i> voeg je rekennotatie in. Selecteer tekst om die erin te zetten. " +
      "Met <i>Uitkomst rekenmachine invoegen</i> zet je de laatste uitkomst van de rekenmachine in je antwoord.",
    open: "<b>Open vraag.</b> Typ je antwoord in het vak. Schrijf in hele zinnen als dat gevraagd wordt.",
    teken: "<b>Tekenvraag.</b> Teken in de uitwerkbijlage. Kies boven het plaatje: selecteren, punt, rechte lijn, pijl, vrije lijn, tekst" +
      " of een symbool (bij schakelingen). Een geplaatst symbool draai je met ↶ ↷. Een draad klikt vast aan een symbool. Met de gum haal je iets weg." +
      " Meet lengtes met de meetlat. Met het toetsenbord: pijltjes verplaatsen het kruis, Enter tekent; R draait een gekozen symbool.",
    invul: "<b>Invullen op de uitwerkbijlage.</b> Kies <i>Tekst of kruisje</i>, klik op de plek in het plaatje, typ je antwoord en druk op Enter."
  };
  function tekenHelp() {
    var q = S.pagina === "vraag" ? S.vragen[S.i] : null;
    $("help-inhoud").innerHTML = (q ? "<p>" + HULP[soortVan(q).type] + "</p>" : "") +
      '<ul class="dg-uitleglijst"><li>Met <b>Vorige</b>, <b>Volgende</b> en de nummers onderin ga je naar een andere vraag.</li>' +
      "<li><b>Overzicht</b> laat zien welke vragen je hebt beantwoord of gemarkeerd. Daar lever je ook in.</li>" +
      "<li>Met de <b>markeerstift</b> maak je tekst geel: zet hem aan en selecteer de tekst. Klik op gele tekst om het geel weg te halen.</li>" +
      "<li>De <b>meetlat</b> verschuif je door hem te slepen. Met de rode stip draai je hem. Met het toetsenbord: pijltjes om te schuiven, R om te draaien.</li>" +
      "<li>De meetlat meet op examengrootte en wordt mee groter als je vergroot. Uitwerkbijlagen staan altijd op examengrootte; op een smal scherm schuif je ze opzij.</li>" +
      "<li>Vensters verschuif je aan de titelbalk. Sluiten kan met × of met Esc.</li></ul>";
  }

  /* ---------- meetlat ---------- */
  /* gewoon: 10 vakjes van 1 cm op examengrootte. Bij digitale examens heeft een vraag soms een eigen schaal (q.f.lat = [eind, px per vakje, cm per vakje]). */
  var ML = { x: 120, y: 160, hoek: 0, n: 10, px: PX_PER_CM, stap: 1 };
  function tekenLat() {
    var w = ML.n * ML.px, s = '<svg width="' + (w + 24) + '" height="42" aria-hidden="true">';
    for (var mm = 0; mm <= ML.n * 10; mm++) {
      var x = 12 + mm * ML.px / 10, l = mm % 10 === 0 ? 16 : mm % 5 === 0 ? 11 : 7;
      s += '<line x1="' + x.toFixed(2) + '" y1="0" x2="' + x.toFixed(2) + '" y2="' + l + '" stroke="#222" stroke-width="' + (mm % 10 ? 0.7 : 1.1) + '"/>';
      if (mm % 10 === 0) s += '<text x="' + x.toFixed(2) + '" y="31" font-size="11" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">' + (mm / 10 * ML.stap) + (mm === 0 ? " cm" : "") + "</text>";
    }
    $("lat").innerHTML = s + "</svg>"; $("meetlat").style.width = w + 48 + "px";
  }
  function latSchaal(lat) {
    var n = lat ? lat[0] / lat[2] : 10, px = lat ? lat[1] : PX_PER_CM, stap = lat ? lat[2] : 1;
    if (n === ML.n && px === ML.px && stap === ML.stap) return;
    ML.n = n; ML.px = px; ML.stap = stap; tekenLat();
  }
  tekenLat();
  function zetLat() {
    var el = $("meetlat");
    el.style.transform = "translate(" + ML.x + "px," + ML.y + "px) rotate(" + ML.hoek + "deg)" + (S.zoom !== 1 ? " scale(" + S.zoom + ")" : "");
    el.setAttribute("aria-valuenow", String(Math.round(ML.hoek)));
    el.setAttribute("aria-valuetext", Math.round(((ML.hoek % 360) + 360) % 360) + " graden");
  }
  $("t-meetlat").onclick = function () {
    var el = $("meetlat"), aan = el.hidden;
    el.hidden = !aan; $("t-meetlat").setAttribute("aria-pressed", String(aan));
    if (aan) { ML.x = Math.max(8, Math.min(ML.x, window.innerWidth - 80)); ML.y = Math.max(60, Math.min(ML.y, window.innerHeight - 120)); zetLat(); el.focus(); }
  };
  (function () {
    var el = $("meetlat");
    el.addEventListener("pointerdown", function (e) {
      var draai = e.target.classList.contains("dg-draai");
      el.setPointerCapture(e.pointerId); e.preventDefault();
      var sx = e.clientX, sy = e.clientY, x0 = ML.x, y0 = ML.y;
      var draaiL = e.target.id === "draai-l", L = ML.n * ML.px * S.zoom, rad = ML.hoek * Math.PI / 180;
      // draaipunt: het nulpunt (rechter stip) of het 10-cm-punt (linker stip)
      var nx = ML.x + 24, ny = ML.y + 6, ex = nx + L * Math.cos(rad), ey = ny + L * Math.sin(rad);
      function zet(ev) {
        if (!draai) { ML.x = x0 + ev.clientX - sx; ML.y = y0 + ev.clientY - sy; }
        else if (!draaiL) { ML.hoek = Math.atan2(ev.clientY - ny, ev.clientX - nx) * 180 / Math.PI; }
        else {
          var h = Math.atan2(ey - ev.clientY, ex - ev.clientX);
          ML.hoek = h * 180 / Math.PI;
          ML.x = ex - L * Math.cos(h) - 24; ML.y = ey - L * Math.sin(h) - 6;
        }
        zetLat();
      }
      function los() { el.removeEventListener("pointermove", zet); el.removeEventListener("pointerup", los); el.style.cursor = ""; }
      el.addEventListener("pointermove", zet); el.addEventListener("pointerup", los);
      el.style.cursor = "grabbing";
    });
    el.addEventListener("keydown", function (e) {
      var st = e.shiftKey ? 10 : 1;
      if (e.key === "ArrowLeft") ML.x -= st; else if (e.key === "ArrowRight") ML.x += st;
      else if (e.key === "ArrowUp") ML.y -= st; else if (e.key === "ArrowDown") ML.y += st;
      else if (e.key === "r" || e.key === "R") ML.hoek += e.shiftKey ? -15 : 1;
      else if (e.key === "Escape") { $("t-meetlat").click(); $("t-meetlat").focus(); return; }
      else return;
      e.preventDefault(); zetLat();
    });
  })();

  window.addEventListener("pagehide", function () { if (S.st && S.ex) bewaar(); });
  laad();
})();
