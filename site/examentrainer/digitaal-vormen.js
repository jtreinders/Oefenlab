/* Digitaal examen oefenen – de uitwerkbijlage als echte invulvelden, zoals bij het digitale examen.
   De velden per vraag staan in vormen/<vak>.json: { "<Bank-ID>": { "v": tekst, "s": puntenregel } }.
   De vraagtekst zelf blijft ongewijzigd; alleen de bijlage wordt vervangen. Er gaat niets naar een server.

   v, per regel (| = tabelcel, ** en * zoals in de vragenbank, ~x~ = index):
     [a / *b / c]        keuzelijst, * = goed          [___ 12]  invulvak (12 tekens breed), [___ 3=2] met antwoord
     ( ) (x) (?)         één keuze per rij             [ ] [x] [?]  kruisjes; ? telt niet mee als fout
     <<a / *b>>          lijst met één keuze           <<+a / *b>>  lijst met kruisjes
     [### 3]             tekstvak van 3 regels         [@tekst] sleepvak en {chips:a / b} de antwoorden
     {snij:x,y,b,h}      stuk van de bijlage           {vul:x,y,b,h;x,y,b,h;…} stuk met invulvakken erop
   s, de punten volgens het correctievoorschrift (leeg = zelf nakijken):
     0,1|2      1 punt per groep velden die samen goed zijn; 1~0 = veld 1 past bij het antwoord op veld 0
     n3:2,2:1   aantal goede rijen -> punten           r4:2,3:1   aantal goede hokjes, ook de lege
     k  k-      1 punt per goed kruisje; met - gaat er per fout kruisje 1 af;  k3:2,2:1 volgens een tabel
     f          alle punten, min 1 per veld dat fout of leeg is
     m1,0=2;1,*=1   vaste combinaties van keuzes (nummers vanaf 0, * = alles) */
(function (root) {
  "use strict";
  var SCHAAL = 0.64;
  var RE = /\{(snij|vul|chips):([^}]*)\}|<<(\+?)(.*?)>>|\[___(?: (\d+))?(?:=([^\]]*))?\]|\[###(?: (\d+))?\]|\[@([^\]]+)\]|\[([ x?])\]|\(([ x?])\)|\[([^\[\]\n]+? \/ [^\[\]\n]+?)\]/g;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function keuzes(t) {
    var goed = [], op = t.split(" / ").map(function (o, i) { o = o.trim(); if (o[0] === "*") { goed.push(i); o = o.slice(1); } return o; });
    return { op: op, goed: goed };
  }
  function ontleed(vorm) {
    if (vorm._o) return vorm._o;
    var velden = [], stuk = [], rijen = {};
    var tekst = vorm.v.split("\n").map(function (regel, r) {
      return regel.replace(RE, function (m, soort, arg, plus, lijst, br, antw, hoog, sleep, vink, rond, kl) {
        var t, k;
        if (soort) t = { t: soort, arg: arg };
        else if (lijst != null) { k = keuzes(lijst); t = { t: "lijst", meer: !!plus, op: k.op, goed: plus ? k.goed : k.goed[0] }; }
        else if (sleep) t = { t: "sleep", goed: sleep.trim() };
        else if (vink || rond) { t = { t: "hok", rond: !!rond, wat: vink || rond, r: r }; (rijen[r] = rijen[r] || []).push(t); }
        else if (kl) { k = keuzes(kl); t = { t: "kl", op: k.op, goed: k.goed.length ? k.goed[0] : null }; }
        else if (/^\[___/.test(m)) t = { t: "in", br: +(br || 12), goed: antw || null };
        else t = { t: "txt", hoog: +(hoog || 3) };
        stuk.push(t);
        return "\u0003" + (stuk.length - 1) + "\u0003";
      });
    }).join("\n");
    /* hokjes: één per regel = samen één veld; meer per regel = een veld per rij */
    var rr = Object.keys(rijen), kolom = rr.length > 1 && rr.every(function (r) { return rijen[r].length === 1 && !rijen[r][0].rond; }), kolomVeld = null;
    stuk.forEach(function (t) {
      if (t.t === "snij" || t.t === "chips") return;
      if (t.t === "vul") {
        t.vak = t.arg.split(";").map(function (p) { return p.split(",").map(Number); }); t.nr = velden.length;
        t.vak.slice(1).forEach(function () { velden.push({ t: "in" }); });
        return;
      }
      if (t.t !== "hok") { t.nr = velden.length; velden.push(t); return; }
      var v = kolom ? kolomVeld : rijen[t.r]._v;
      if (!v) {
        v = { t: "hokjes", rond: t.rond, meer: !t.rond, goed: [], mag: [], n: 0, nr: velden.length }; velden.push(v);
        if (kolom) kolomVeld = v; else rijen[t.r]._v = v;
      }
      if (t.wat === "x") v.goed.push(v.n);
      if (t.wat === "?") v.mag.push(v.n);
      t.veld = v; t.i = v.n++; t.nr = v.nr;
    });
    return (vorm._o = { tekst: tekst, velden: velden, stuk: stuk });
  }

  /* ---------- nakijken ---------- */
  function leeg(a) { return a == null || a === "" || (Array.isArray(a) && !a.length); }
  function norm(s) {   // spaties en de punt in 35.000 tellen niet mee
    s = String(s).toLowerCase().replace(/\s+/g, "");
    return /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) ? s.replace(/\./g, "") : s;
  }
  /* true/false, of null als het goede antwoord niet vastligt */
  function veldGoed(v, a) {
    if (v.t === "kl" || (v.t === "lijst" && !v.meer)) return v.goed == null ? null : a === v.goed;
    if (v.t === "sleep") return a === v.goed;
    if (v.t === "in") return v.goed == null ? null : !leeg(a) && norm(a) === norm(v.goed);
    if (v.t === "hokjes" && v.rond) return v.goed.concat(v.mag).indexOf(a) >= 0;
    if (v.t === "hokjes" || v.t === "lijst") {
      a = a || [];
      return v.goed.every(function (g) { return a.indexOf(g) >= 0; }) && a.every(function (x) { return v.goed.indexOf(x) >= 0 || (v.mag || []).indexOf(x) >= 0; });
    }
    return null;
  }
  function uitTabel(tab, n) {
    var best = 0;
    tab.split(",").forEach(function (x) { x = x.split(":"); if (n >= +x[0]) best = Math.max(best, +x[1]); });
    return best;
  }
  function score(vorm, antw, max) {
    var s = vorm.s, o = ontleed(vorm), a = (antw && antw.f) || [], p = 0;
    if (!s) return null;
    if (!beantwoord(antw)) return 0;
    var goed = o.velden.map(function (v, i) { return veldGoed(v, a[i]); });
    if (s === "f") p = max - goed.filter(function (x) { return !x; }).length;
    else if (s[0] === "n") p = uitTabel(s.slice(1), goed.filter(function (x) { return x; }).length);
    else if (s[0] === "m") {
      s.slice(1).split(";").some(function (r) {
        r = r.split("=");
        if (r[0].split(",").every(function (x, i) { return x === "*" || a[i] === +x; })) { p = +r[1]; return true; }
        return false;
      });
    } else if (s[0] === "k" || s[0] === "r") {
      var r = 0, w = 0, hok = 0;
      o.velden.forEach(function (v, i) {
        if (!v.meer) return;
        var x = a[i] || [], n = v.t === "lijst" ? v.op.length : v.n;
        for (var j = 0; j < n; j++) {
          var aan = x.indexOf(j) >= 0, moet = v.goed.indexOf(j) >= 0;
          if (aan === moet) hok++;
          if (aan && moet) r++;
          if (aan && !moet && (v.mag || []).indexOf(j) < 0) w++;
        }
      });
      if (s[0] === "r") p = uitTabel(s.slice(1), hok);
      else {
        var min = s[1] === "-", tab = s.slice(min ? 2 : 1);
        if (w && !min) return null;   // extra kruisje, en het correctievoorschrift zegt niet wat dat kost
        p = (tab ? uitTabel(tab, r) : r) - (min ? w : 0);
      }
    } else {
      s.split("|").forEach(function (groep) {
        if (groep.split(",").every(function (x) {
          var d = x.split("~").map(Number);
          return d.length === 1 ? goed[d[0]] : !leeg(a[d[0]]) && !leeg(a[d[1]]) && goed[d[0]] === goed[d[1]];
        })) p++;
      });
    }
    return Math.max(0, Math.min(max, p));
  }
  function beantwoord(antw) { return !!(antw && antw.f && antw.f.some(function (x) { return !leeg(x) && String(x).trim() !== ""; })); }

  /* ---------- op het scherm ----------
     o: { ex, antw, dicht, plaatje (pad van de bijlage), html(tekst) (opmaak van de vragenbank), zet(antwoord) } */
  function teken(houder, vorm, o) {
    var on = ontleed(vorm), a = ((o.antw && o.antw.f) || []).slice(), uit = o.dicht ? " disabled" : "", oordeel = o.dicht;
    function klasse(nr) { if (!oordeel) return ""; var g = veldGoed(on.velden[nr], a[nr]); return g == null ? "" : g ? " is-goed" : " is-fout"; }
    function merk(nr) { var k = klasse(nr); return k ? '<span class="dg-merk' + k + '"><span aria-hidden="true">' + (k === " is-goed" ? "✓" : "✗") + '</span><span class="ol-sr">' + (k === " is-goed" ? "goed" : "fout") + "</span></span>" : ""; }
    function snij(p, f, extra) {
      return '<span class="dg-snijrol"><span class="dg-snij" style="width:' + Math.round(p[2] * f) + "px;height:" + Math.round(p[3] * f) + 'px"><img src="' + esc(o.plaatje) +
        '" alt="Afbeelding uit de uitwerkbijlage" style="transform:scale(' + f + ") translate(" + -p[0] + "px," + -p[1] + 'px)">' + (extra || "") + "</span></span>";
    }
    var chips = on.stuk.filter(function (t) { return t.t === "chips"; })[0], chipTekst = chips ? chips.arg.split(" / ") : [];
    houder.innerHTML = o.html(on.tekst).replace(/~([^~<]+)~/g, "<sub>$1</sub>").replace(/\u0003(\d+)\u0003/g, function (_, i) {
      var t = on.stuk[+i], nr = t.nr, v = a[nr];
      if (t.t === "snij") return snij(t.arg.split(",").map(Number), SCHAAL);
      if (t.t === "vul") {
        var h = t.vak[0], f = Math.min(0.8, 460 / h[2]);   // breed schema: iets kleiner, zodat het naast de bron past
        return snij(h, f, t.vak.slice(1).map(function (p, j) {
          return '<textarea class="dg-in dg-opbeeld" data-v="' + (nr + j) + '" aria-label="Invulvak ' + (j + 1) + ' in het schema, van links naar rechts" spellcheck="false" style="left:' + Math.round((p[0] - h[0]) * f) + "px;top:" +
            Math.round((p[1] - h[1]) * f) + "px;width:" + Math.round(p[2] * f) + "px;height:" + Math.round(p[3] * f) + 'px"' + uit + ">" + esc(a[nr + j]) + "</textarea>";
        }).join(""));
      }
      if (t.t === "chips") return '<span class="dg-chips" role="group" aria-label="Antwoorden om te slepen">' + chipTekst.map(function (c, j) { return '<button type="button" class="dg-chip" data-c="' + j + '" aria-pressed="false"' + uit + ">" + esc(c) + "</button>"; }).join("") + "</span>" +
        (o.dicht ? "" : '<span class="ol-muted et-klein dg-sleepuitleg">Sleep een antwoord naar een vak. Of klik op het antwoord en daarna op het vak. Klik op een gevuld vak om het leeg te maken.</span>');
      if (t.t === "sleep") return '<span class="dg-sleepvak' + klasse(nr) + '" data-v="' + nr + '"></span>' + merk(nr);
      if (t.t === "kl") return '<select class="dg-gat' + klasse(nr) + '" data-v="' + nr + '" aria-label="Keuze ' + (nr + 1) + '"' + uit + '><option value="">&nbsp;</option>' +
        t.op.map(function (c, j) { return '<option value="' + j + '"' + (v === j ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") + "</select>" + merk(nr);
      if (t.t === "in") return '<input class="dg-in' + klasse(nr) + '" data-v="' + nr + '" size="' + t.br + '" autocomplete="off" spellcheck="false" aria-label="Invulvak ' + (nr + 1) + '" value="' + esc(v) + '"' + uit + ">" + merk(nr);
      if (t.t === "txt") return '<textarea class="dg-veld dg-veld-vorm" data-v="' + nr + '" rows="' + t.hoog + '" aria-label="Tekstvak ' + (nr + 1) + '" spellcheck="false"' + uit + ">" + esc(v) + "</textarea>";
      if (t.t === "lijst") return '<span class="dg-lijst" role="' + (t.meer ? "group" : "radiogroup") + '" aria-label="Keuze ' + (nr + 1) + '">' + t.op.map(function (c, j) {
        var aan = t.meer ? (v || []).indexOf(j) >= 0 : v === j;
        return '<label class="dg-hokregel' + hokKlasse(t, j, aan) + '"><input type="' + (t.meer ? "checkbox" : "radio") + '" name="dgv' + nr + '" data-v="' + nr + '" value="' + j + '"' + (aan ? " checked" : "") + uit + "> <span>" + esc(c) + "</span></label>";
      }).join("") + "</span>";
      var aan = t.veld.meer ? (v || []).indexOf(t.i) >= 0 : v === t.i;
      return '<label class="dg-hok' + hokKlasse(t.veld, t.i, aan) + '"><input type="' + (t.veld.meer ? "checkbox" : "radio") + '" name="dgv' + nr + '" data-v="' + nr + '" value="' + t.i + '"' + (aan ? " checked" : "") + uit + "></label>";
    });
    function hokKlasse(v, j, aan) {
      if (!oordeel) return "";
      var moet = [].concat(v.goed == null ? [] : v.goed).indexOf(j) >= 0;
      return moet ? " is-goed" : aan && (v.mag || []).indexOf(j) < 0 ? " is-fout" : "";
    }
    /* namen voor de schermlezer: rij en kolom */
    houder.querySelectorAll("table").forEach(function (tb) {
      if (!tb.querySelector(".dg-hok,.dg-in,.dg-gat,.dg-sleepvak")) return;
      tb.classList.add("dg-vormtabel");
      var kop = tb.rows[0];
      Array.prototype.forEach.call(tb.rows, function (rij, r) {
        Array.prototype.forEach.call(rij.cells, function (cel, c) {
          if (r && !cel.querySelector(".dg-hok,.dg-in,.dg-gat,.dg-sleepvak")) return;
          cel.querySelectorAll("input,select,.dg-sleepvak").forEach(function (inp) {
            var naam = [c ? rij.cells[0].textContent.trim() : "", r && kop.cells[c] ? kop.cells[c].textContent.trim() : ""].filter(Boolean).join(", ");
            if (naam) inp.setAttribute(inp.matches(".dg-sleepvak") ? "data-naam" : "aria-label", naam);
          });
          if (cel.querySelector(".dg-hok")) cel.classList.add("dg-hokcel");
        });
      });
    });
    function zet(nr, w) { a[nr] = w; for (var i = 0; i < on.velden.length; i++) if (a[i] === undefined) a[i] = null; o.zet({ f: a.slice() }); }
    houder.querySelectorAll("select[data-v]").forEach(function (x) { x.onchange = function () { zet(+x.getAttribute("data-v"), x.value === "" ? null : +x.value); }; });
    houder.querySelectorAll("input:not([type]),textarea").forEach(function (x) { x.oninput = function () { zet(+x.getAttribute("data-v"), x.value); }; });
    houder.querySelectorAll("input[type=radio],input[type=checkbox]").forEach(function (x) {
      x.onchange = function () {
        var nr = +x.getAttribute("data-v");
        if (x.type === "radio") { zet(nr, +x.value); return; }
        zet(nr, Array.prototype.map.call(houder.querySelectorAll('input[data-v="' + nr + '"]:checked'), function (y) { return +y.value; }));
      };
    });
    if (chips) sleepvraag(houder, chipTekst, a, zet, o.dicht);
  }
  function sleepvraag(houder, tekst, a, zet, dicht) {
    var vakken = Array.prototype.slice.call(houder.querySelectorAll(".dg-sleepvak")), knoppen = Array.prototype.slice.call(houder.querySelectorAll(".dg-chip")), gekozen = null;
    function nr(g) { return +g.getAttribute("data-v"); }
    function toon() {
      vakken.forEach(function (g, i) {
        g.textContent = a[nr(g)] || ""; g.classList.toggle("is-vol", !!a[nr(g)]);
        g.setAttribute("aria-label", (g.getAttribute("data-naam") || "Vak " + (i + 1)) + ": " + (a[nr(g)] || "leeg"));
      });
      knoppen.forEach(function (k, i) { k.setAttribute("aria-pressed", String(gekozen === i)); k.classList.toggle("is-weg", vakken.some(function (g) { return a[nr(g)] === tekst[i]; })); });
    }
    function plaats(i, g) {
      vakken.forEach(function (x) { if (a[nr(x)] === tekst[i]) a[nr(x)] = null; });
      gekozen = null; zet(nr(g), tekst[i]); toon();
    }
    vakken.forEach(function (g) { g.setAttribute("role", dicht ? "note" : "button"); });
    toon();
    if (dicht) return;
    vakken.forEach(function (g) {
      function klik() { if (gekozen != null) plaats(gekozen, g); else if (a[nr(g)]) { zet(nr(g), null); toon(); } }
      g.tabIndex = 0; g.onclick = klik;
      g.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); klik(); } };
    });
    knoppen.forEach(function (k, i) {
      var gesleept = false;
      k.onclick = function () { if (gesleept) { gesleept = false; return; } gekozen = gekozen === i ? null : i; toon(); };
      k.onpointerdown = function (e) {
        if (e.button) return;
        var x = e.clientX, y = e.clientY, z = null; gesleept = false; k.setPointerCapture(e.pointerId);
        k.onpointermove = function (ev) {
          if (!z && Math.hypot(ev.clientX - x, ev.clientY - y) < 6) return;
          if (!z) { gesleept = true; z = k.cloneNode(true); z.className = "dg-chip dg-zweef"; z.setAttribute("aria-hidden", "true"); document.body.appendChild(z); }
          z.style.left = ev.clientX - 30 + "px"; z.style.top = ev.clientY - 20 + "px";
        };
        k.onpointerup = k.onpointercancel = function (ev) {
          k.onpointermove = k.onpointerup = k.onpointercancel = null;
          if (!z) return;
          z.remove();
          var el = document.elementFromPoint(ev.clientX, ev.clientY), g = el && el.closest(".dg-sleepvak");
          if (g && vakken.indexOf(g) >= 0) plaats(i, g);
        };
      };
    });
  }
  var DGVorm = { ontleed: ontleed, score: score, beantwoord: beantwoord, teken: teken };
  if (typeof module !== "undefined" && module.exports) module.exports = DGVorm; else root.DGVorm = DGVorm;
})(typeof window !== "undefined" ? window : this);
