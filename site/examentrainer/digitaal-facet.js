/* Vragen uit de digitale centrale examens (Facet) in de Examentrainer: keuzelijst, invulvak, tekst, meerkeuze,
   kruisjestabel, slepen, tekenen en een paar proeven op het scherm. De vragen staan in facet/<vak>.json en worden
   gemaakt met bronnen/examentrainer/facet/zetom.py. Los van data/ (de export van de Toetsenbank).
   Antwoord: { fq: { <veld>: waarde } }. Nakijken: q.f.rp = de nakijkregels van het examen zelf; anders kijkt de
   leerling na met q.f.rub (vinkjes uit het correctievoorschrift). */
(function () {
  "use strict";
  var MAP = "facet/media/", $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function media(r) { window.DGSlot.media(r); }
  function is(a) { return !!(a && a.fq); }
  function vol(v) { return Array.isArray(v) ? v.length > 0 : typeof v === "object" && v ? true : v != null && String(v).trim() !== ""; }
  function beantwoord(q, a) { return Object.keys(q.f.v).some(function (k) { return vol(a.fq[k]); }); }
  /* ---------- nakijken volgens de regels van het examen ---------- */
  function komma(s) { s = String(s == null ? "" : s).trim(); return /^-?\d*([.,]\d+)?$/.test(s) && /\d/.test(s) ? parseFloat(s.replace(",", ".")) : NaN; }
  function score(q, a) {
    var f = q.f; if (f.altijd) return q.p;
    if (!f.rp) return null;
    var w = is(a) ? a.fq : {}, uit = { SCORE: 0, RAW_SCORE: 0 };
    function lijst(id) { var v = w[id]; return v == null || v === "" ? [] : Array.isArray(v) ? v : [v]; }
    function gelijk(x, y) { x = [].concat(x == null ? [] : x).map(String).sort(); y = [].concat(y == null ? [] : y).map(String).sort(); return x.length > 0 && x.join("\u0001") === y.join("\u0001"); }
    function mapp(id) { return lijst(id).reduce(function (t, k) { return t + (f.decl[id].map[k] || 0); }, 0); }
    if (f.rp.aantal) { var n0 = lijst("RESPONSE").filter(function (x) { return f.decl.RESPONSE.goed.indexOf(x) >= 0; }).length; return f.rp.aantal[n0] || 0; }
    if (f.rp.meter) {   // ampèremeter: bereik en stand van de wijzer (0,27 A); wijzer in delen van de hele schaal
      var mt = w.RESPONSE; if (!mt || mt.w == null) return 0;
      return mt.b === "0,5" && mt.w >= 51.5 && mt.w <= 56.5 ? 2 : mt.b === "5" && mt.w >= 5 && mt.w <= 6 ? 1 : 0;
    }
    if (f.rp === "match_correct.xml") return gelijk(lijst("RESPONSE"), f.decl.RESPONSE.goed) ? q.p : 0;
    if (f.rp === "map_response.xml") return Math.max(0, Math.min(q.p, mapp("RESPONSE")));
    function w1(n) {
      var t = n[0], at = n[1], k = n[2];
      if (t === "qti-variable") return at.identifier in uit ? uit[at.identifier] : f.decl[at.identifier] && f.decl[at.identifier].meer ? lijst(at.identifier) : w[at.identifier];
      if (t === "qti-correct") return f.decl[at.identifier].goed;
      if (t === "qti-base-value") return /float|integer/.test(at["base-type"]) ? parseFloat(n[3]) : n[3];
      if (t === "qti-custom-operator") { if (at.definition !== "dep:ParseCommaDecimal") throw new Error(at.definition); return komma(w1(k[0])); }
      if (t === "qti-sum") return k.reduce(function (s, x) { return s + (+w1(x) || 0); }, 0);
      if (t === "qti-and") return k.every(w1);
      if (t === "qti-or") return k.some(w1);
      if (t === "qti-not") return !w1(k[0]);
      if (t === "qti-match") return gelijk(w1(k[0]), w1(k[1]));
      if (t === "qti-member") return [].concat(w1(k[1]) || []).map(String).indexOf(String(w1(k[0]))) >= 0;
      if (t === "qti-equal") { var e1 = w1(k[0]), e2 = w1(k[1]); return (typeof e1 === "number" ? e1 : komma(e1)) === (typeof e2 === "number" ? e2 : komma(e2)); }
      if (t === "qti-gte") return w1(k[0]) >= w1(k[1]);
      if (t === "qti-lte") return w1(k[0]) <= w1(k[1]);
      if (t === "qti-map-response") return mapp(at.identifier);
      throw new Error("onbekende regel " + t);
    }
    function doe(n) {
      if (n[0] === "qti-response-condition") {
        n[2].some(function (b) { var alt = b[0] === "qti-response-else"; if (alt || w1(b[2][0])) { b[2].slice(alt ? 0 : 1).forEach(doe); return true; } return false; });
      } else if (n[0] === "qti-set-outcome-value") uit[n[1].identifier] = w1(n[2][0]);
      else if (n[0] === "qti-lookup-outcome-value") {
        var x = w1(n[2][0]), r = f.tabel[n[1].identifier].slice().sort(function (p, s) { return s[0] - p[0]; }).filter(function (p) { return x >= p[0]; })[0];
        uit[n[1].identifier] = r ? r[1] : 0;
      } else throw new Error("onbekende regel " + n[0]);
    }
    f.rp.forEach(doe);
    return Math.max(0, Math.min(q.p, Math.round(uit.SCORE)));
  }
  /* het goede antwoord in woorden */
  /* grenzen van een getal uit de nakijkregels: { veld: [van, tot] } */
  function grenzen(f) {
    var g = {};
    (function loop(l) {
      l.forEach(function (n) {
        if (/^qti-(gte|lte|equal)$/.test(n[0]) && n[2].length === 2 && n[2][1][0] === "qti-base-value") {
          var x = n[2][0]; if (x[0] === "qti-custom-operator") x = x[2][0];
          if (x[0] === "qti-variable" && f.v[x[1].identifier]) {
            var y = g[x[1].identifier] = g[x[1].identifier] || [null, null], w = +n[2][1][3];
            if (n[0] !== "qti-lte" && (y[0] == null || w < y[0])) y[0] = w;
            if (n[0] !== "qti-gte" && (y[1] == null || w > y[1])) y[1] = w;
          }
        }
        loop(n[2]);
      });
    })(Array.isArray(f.rp) ? f.rp : []);
    return g;
  }
  function nl(x) { return String(x).replace(".", ","); }
  function goedeTekst(q) {
    var f = q.f, gr = grenzen(f);
    if (f.rp.meter) return "meetbereik 0,5 A en de wijzer op 0,27 A (0,26 tot en met 0,28 A is ook goed)";
    return Object.keys(f.v).map(function (id) {
      var v = f.v[id], g = f.decl[id].goed, naam = function (x) { return (v.op.filter(function (o) { return o[0] === x; })[0] || [x, x])[1].replace(/<\/?(p|div|span)[^>]*>/g, "").trim(); };
      if (!g.length) return "";
      if (v.t === "klik") return v.op.filter(function (o) { return g.indexOf(o[0]) >= 0; })
        .map(function (o) { return esc(o[1]); }).join(" of ");
      if (v.t === "in") { var r = gr[id]; return !r ? g.map(nl).join(" of ") : r[0] === r[1] || r[1] == null || r[0] == null ? nl(r[0] == null ? r[1] : r[0]) : nl(r[0]) + " tot en met " + nl(r[1]); }
      if (v.t === "kruis") return v.rij.map(function (y) { return kaal(y[1]) + ": " + v.kol.filter(function (x) { return g.indexOf(y[0] + " " + x[0]) >= 0; }).map(function (x) { return kaal(x[1]); }).join(" en "); }).join("; ");
      if (v.t === "sleep") return v.gaten.map(function (gat, i) { var l = g.filter(function (p) { return p.split(" ")[1] === gat; }).map(function (p) { return naam(p.split(" ")[0]); }); return l.length ? (v.bakken ? v.bakken[i] : i + 1) + ": " + l.join(" of ") : ""; }).filter(Boolean).join("; ");
      return g.map(naam).join(" en ");
    }).filter(Boolean).join(" · ");
  }
  function kaal(h) { var d = document.createElement("div"); d.innerHTML = h; return d.textContent.trim(); }
  function oordeel(q, a) {
    if (q.f.altijd) return '<div class="dg-auto">Bij deze vraag krijgt iedereen ' + (q.p === 1 ? "het punt" : "alle " + q.p + " punten") + ", ook zonder antwoord. Uit het examen: “" + esc(q.f.altijd) + "”</div>";
    if (!q.f.rp) return "";
    var s = score(q, a);
    return '<div class="dg-auto fq-oordeel">' + (s === q.p ? "✓ Goed." : s ? "! Deels goed: " + s + " van " + q.p + " punten." : is(a) && beantwoord(q, a) ? "✗ Niet goed." : "✗ Je hebt niets ingevuld.") + " Goed antwoord: " + goedeTekst(q) + "</div>";
  }
  function rubric(q) {
    var r = q.f.rub; if (!r || !r.regels.length) return null;
    return { regels: r.regels.map(function (x) { return { tekst: (x.m ? "<b>Manier " + x.m + ":</b> " : "") + x.h, p: x.p }; }), rest: r.rest, enkel: !!r.enkel, html: true, manieren: r.regels.some(function (x) { return x.m > 1; }) };
  }
  /* ---------- vraag op het scherm ---------- */
  function teken(q, a, dicht, bewaar, maakRekenbalk) {
    var f = q.f, w = is(a) ? JSON.parse(JSON.stringify(a.fq)) : {}, vak = $("dg-vraaginhoud"), bron = $("dg-bron");
    bron.innerHTML = '<div class="et-tekst fq-tekst">' + f.bron + "</div>";
    vak.innerHTML = '<p class="dg-vraagnr">' + q.p + "p · vraag " + esc(q.nr) + '</p><div class="et-tekst fq-tekst">' + f.vraag + "</div>";
    function zet(id, v) { if (v == null || v === "") delete w[id]; else w[id] = v; bewaar({ fq: w }); }
    function klasse(id) { return dicht && f.rp && !f.altijd && f.v[id].t !== "in" && f.decl[id].goed.length ? (JSON.stringify([].concat(w[id] == null ? [] : w[id])) === JSON.stringify(f.decl[id].goed) ? " is-goed" : " is-fout") : ""; }
    Object.keys(f.v).forEach(function (id, nr) {
      var v = f.v[id], el = vak.querySelector('[data-v="' + id + '"]') || bron.querySelector('[data-v="' + id + '"]'), uit = dicht ? " disabled" : "";
      if (v.t === "kl") {
        el.innerHTML = '<select class="dg-gat' + klasse(id) + '" aria-label="Keuze ' + (nr + 1) + '"' + uit + '><option value="">&nbsp;</option>' + v.op.map(function (o) { return '<option value="' + o[0] + '"' + (w[id] === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
        el.firstChild.onchange = function () { zet(id, this.value); };
      } else if (v.t === "in") {
        el.innerHTML = '<input class="fq-in' + (dicht && f.rp && !f.altijd ? (inGoed(q, id, w[id]) ? " is-goed" : " is-fout") : "") + '" size="' + v.n + '" maxlength="' + v.n + '" autocomplete="off" spellcheck="false" aria-label="Invulvak ' + (nr + 1) + '" value="' + esc(w[id] || "") + '"' + uit + ">";
        var mask = new RegExp(v.mask || ""), vorig = w[id] || "";
        el.firstChild.oninput = function () { if (!mask.test(this.value)) { this.value = vorig; return; } vorig = this.value; zet(id, this.value); };
      } else if (v.t === "txt") {
        el.innerHTML = '<textarea class="dg-veld' + (v.reken ? "" : " dg-veld-kort") + '" id="veld" aria-label="' + (v.reken ? "Jouw berekening" : "Jouw antwoord") + '" spellcheck="false"' + uit + ">" + esc(w[id] || "") + "</textarea>";
        var ta = el.querySelector("textarea"); ta.oninput = function () { zet(id, ta.value); };
        if (v.reken && !dicht) maakRekenbalk(ta);
      } else if (v.t === "mk") {
        var beeld = v.op.some(function (o) { return /<img/.test(o[1]); });
        el.setAttribute("role", v.meer ? "group" : "radiogroup"); el.setAttribute("aria-label", "Antwoordmogelijkheden"); if (beeld) el.className = "fq-beeldmk";
        el.innerHTML = v.op.map(function (o, i) {
          var aan = [].concat(w[id] || []).indexOf(o[0]) >= 0, k = !dicht ? "" : f.decl[id].goed.indexOf(o[0]) >= 0 ? " is-goed" : aan ? " is-fout" : "";
          return '<label class="fq-optie' + k + '"><input type="' + (v.meer ? "checkbox" : "radio") + '" name="fq-' + id + '" value="' + o[0] + '"' + (aan ? " checked" : "") + uit + "><span>" + (beeld ? '<span class="ol-sr">Plaatje ' + (i + 1) + "</span>" : "") + o[1] + "</span></label>";
        }).join("");
        el.onchange = function () { var x = Array.prototype.map.call(el.querySelectorAll("input:checked"), function (i) { return i.value; }); zet(id, v.meer ? (x.length ? x : null) : x[0]); };
      } else if (v.t === "klik") klikvraag(el, id, v, w, dicht, zet);
      else if (v.t === "sleep") sleepvraag(vak, el, id, v, f, w, dicht, zet);
      else if (v.t === "kruis") kruistabel(el, id, v, f, w, dicht, zet);
      else if (v.t === "geluid" || v.t === "isolatie") geluid(el, v.t === "isolatie");
      else if (v.t === "meter") meter(el, id, v, w, dicht, zet);
      else if (v.t === "batterij") batterij(el, id, v, w, dicht, zet);
      else if (v.t === "kompas") kompas(el, id, v, w, dicht, zet);
      else if (v.t === "teken") {
        var h = document.createElement("div"); h.className = "dg-bijlagehouder"; el.appendChild(h);
        window.DGSlot.adres(v.src).then(function (u) {
          if (!u) { h.appendChild(window.DGSlot.vak(300, "Tekening met wachtwoord")); return; }
          if (h.isConnected) window.DGTeken.maak(h, { src: u, breed: v.breed, hoog: v.hoog, schakel: v.schakel, raster: v.raster, cel: v.cel, start: v.start, vormen: w[id] || [], alleenLezen: dicht, wijzig: function (x) { zet(id, x.length ? x : null); } });
        }, function () { h.textContent = "De tekening kon niet worden geladen."; });
      } else if (v.t === "scoop") scoop(el, id, v, w, dicht, zet);
    });
    if (window.DGSlot.dicht() && /\.slot/.test(JSON.stringify([f.bron, f.vraag, f.v]))) window.DGSlot.formulier(vak, "Bij deze vraag hoort beeld van een andere maker. Dat staat voorlopig achter een wachtwoord. Je krijgt het van je docent.");
    media($("dg-vraagscherm"));
    $("dg-vraagscherm").classList.toggle("met-maat", /meetlat/i.test(vak.textContent));   // meten kan alleen op ware grootte: dan niet verkleinen
  }
  // Een klikvraag bewaart de ID van één te kiezen woord of plaats. Bij beeld zijn x en y percentages.
  function klikvraag(el, id, v, w, dicht, zet) {
    var beeld = v.beeld;
    if (beeld && window.DGSlot.opSlot(beeld.src)) return;
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", v.naam || "Kies je antwoord");
    el.classList.add(beeld ? "fq-klikbeeld" : "fq-kliktekst");
    if (beeld) {
      var img = document.createElement("img");
      img.alt = beeld.alt;
      img.setAttribute("data-m", beeld.src);
      el.appendChild(img);
    }
    var knoppen = v.op.map(function (optie, i) {
      if (!beeld && v.zin) el.append(v.zin[i] || "");
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "dg-klein fq-klikpunt";
      knop.disabled = dicht;
      knop.textContent = beeld ? String(i + 1) : optie[1];
      knop.setAttribute("aria-label", optie[1]);
      if (beeld) {
        knop.style.setProperty("--x", Number(optie[2]) + "%");
        knop.style.setProperty("--y", Number(optie[3]) + "%");
      }
      knop.onclick = function () {
        zet(id, w[id] === optie[0] ? null : optie[0]);
        toonKeuze();
      };
      el.appendChild(knop);
      return knop;
    });
    if (!beeld && v.zin) el.append(v.zin[v.op.length] || "");
    function toonKeuze() {
      knoppen.forEach(function (knop, i) { knop.setAttribute("aria-pressed", String(w[id] === v.op[i][0])); });
    }
    toonKeuze();
  }
  function inGoed(q, id, x) {
    var r = grenzen(q.f)[id], n = komma(x); if (r) return n >= (r[0] == null ? -Infinity : r[0]) && n <= (r[1] == null ? Infinity : r[1]);
    return q.f.decl[id].goed.map(String).indexOf(String(x == null ? "" : x).trim()) >= 0;
  }
  function kruistabel(el, id, v, f, w, dicht, zet) {
    var g = f.decl[id].goed, aan = w[id] || [];
    el.className = "fq-kruis";
    el.innerHTML = '<table><thead><tr><td></td>' + v.kol.map(function (k) { return '<th scope="col">' + k[1] + "</th>"; }).join("") + "</tr></thead><tbody>" + v.rij.map(function (r) {
      return '<tr><th scope="row">' + r[1] + "</th>" + v.kol.map(function (k) {
        var c = r[0] + " " + k[0], ja = aan.indexOf(c) >= 0, kl = !dicht || f.altijd ? "" : g.indexOf(c) >= 0 ? " is-goed" : ja ? " is-fout" : "";
        return '<td class="' + kl + '"><label><input type="radio" name="fq-' + id + r[0] + '" value="' + c + '"' + (ja ? " checked" : "") + (dicht ? " disabled" : "") + '><span class="ol-sr">' + esc(kaal(r[1]) + ": " + kaal(k[1])) + "</span></label></td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
    el.onchange = function () { zet(id, Array.prototype.map.call(el.querySelectorAll("input:checked"), function (i) { return i.value; })); };
  }
  function sleepvraag(vak, el, id, v, f, w, dicht, zet) {
    if (v.bakken) {   // sorteren: een tabel met bakken in plaats van gaten in de tekst
      var bak = document.createElement("div"); bak.className = "fq-bakken";
      bak.innerHTML = v.bakken.map(function (b, i) { return "<div><b>" + esc(b) + '</b><span class="fq-gat" data-gat="' + v.gaten[i] + '" data-bij="' + id + '"></span></div>'; }).join("");
      el.parentNode.insertBefore(bak, el);
    }
    var gaten = Array.prototype.slice.call(vak.querySelectorAll('.fq-gat[data-bij="' + id + '"]')), gekozen = null, vul = {};
    (w[id] || []).forEach(function (p) { p = p.split(" "); vul[p[1]] = p[0]; });
    el.innerHTML = '<div class="fq-chips" role="group" aria-label="Antwoorden om te slepen">' + v.op.map(function (o) { return '<button type="button" class="fq-chip" data-c="' + o[0] + '" aria-pressed="false"' + (dicht ? " disabled" : "") + ">" + o[1] + "</button>"; }).join("") + "</div>" +
      (dicht ? "" : '<p class="ol-muted et-klein">Sleep een antwoord naar een vak. Of klik op het antwoord en daarna op het vak. Klik op een gevuld vak om het leeg te maken.</p>');
    var chips = Array.prototype.slice.call(el.querySelectorAll(".fq-chip"));
    function html(c) { return v.op.filter(function (o) { return o[0] === c; })[0][1]; }
    function toon() {
      gaten.forEach(function (g, i) {
        var n = g.getAttribute("data-gat"), c = vul[n]; g.innerHTML = c ? html(c) : ""; g.classList.toggle("is-vol", !!c);
        if (dicht && f.rp && !f.altijd && (c || !v.bakken)) g.classList.add(c && f.decl[id].goed.indexOf(c + " " + n) >= 0 ? "is-goed" : "is-fout");
        var tekst = c ? (g.textContent.trim() || (g.querySelector("img") || {}).alt) : "leeg";
        g.setAttribute("aria-label", (v.bakken ? v.bakken[i] : "Vak " + (i + 1)) + ": " + tekst);
      });
      chips.forEach(function (c) { var k = c.getAttribute("data-c"); c.setAttribute("aria-pressed", String(k === gekozen)); c.classList.toggle("is-weg", Object.keys(vul).some(function (g) { return vul[g] === k; })); });
      media(vak);
    }
    function plaats(c, gat) {
      Object.keys(vul).forEach(function (g) { if (vul[g] === c) delete vul[g]; });
      if (gat) vul[gat] = c; gekozen = null; klaar();
    }
    function klaar() { var l = v.gaten.filter(function (g) { return vul[g]; }).map(function (g) { return vul[g] + " " + g; }); zet(id, l.length ? l : null); toon(); }
    toon(); if (dicht) return;
    gaten.forEach(function (g) {
      g.tabIndex = 0; g.setAttribute("role", "button");
      function klik() { var n = g.getAttribute("data-gat"); if (gekozen) plaats(gekozen, n); else if (vul[n]) { delete vul[n]; klaar(); } }
      g.onclick = klik; g.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); klik(); } };
    });
    chips.forEach(function (c) {
      var k = c.getAttribute("data-c"), sleep = false;
      c.onclick = function () { if (sleep) { sleep = false; return; } gekozen = gekozen === k ? null : k; toon(); };
      c.onpointerdown = function (e) {
        if (e.button) return; var x = e.clientX, y = e.clientY, z = null; c.setPointerCapture(e.pointerId); sleep = false;
        c.onpointermove = function (ev) {
          if (!z && Math.hypot(ev.clientX - x, ev.clientY - y) < 6) return;
          if (!z) { sleep = true; z = c.cloneNode(true); z.className = "fq-chip fq-zweef"; document.body.appendChild(z); }
          z.style.left = ev.clientX - 30 + "px"; z.style.top = ev.clientY - 20 + "px";
        };
        c.onpointerup = c.onpointercancel = function (ev) {
          c.onpointermove = c.onpointerup = c.onpointercancel = null; if (!z) return; z.remove();
          var o = document.elementFromPoint(ev.clientX, ev.clientY), g = o && o.closest(".fq-gat"); if (g && gaten.indexOf(g) >= 0) plaats(k, g.getAttribute("data-gat"));
        };
      };
    });
  }
  /* oscilloscoop: 10 bij 8 hokjes; de leerling stelt hoogte (amplitude) en aantal trillingen in */
  function scoop(el, id, v, w, dicht, zet) {
    var st = w[id] || { a: v.a0, n: v.n0 }, B = 400, H = 320, C = 40;
    function lijn(a, n) { var d = ""; for (var x = 0; x <= B; x += 2) d += (x ? "L" : "M") + x + " " + (H / 2 - a * C * Math.sin(2 * Math.PI * n * x / B)).toFixed(1); return d; }
    var r = ""; for (var i = 1; i < 10; i++) r += '<path d="M' + i * C + " 0V" + H + '"/>'; for (i = 1; i < 8; i++) r += '<path d="M0 ' + i * C + "H" + B + '"/>';
    el.className = "fq-scoop";
    el.innerHTML = '<svg viewBox="0 0 ' + B + " " + H + '" role="img" aria-label="Beeldscherm van de oscilloscoop"><rect width="100%" height="100%" fill="#86f7ab"/><g stroke="#2c5a3c" stroke-width="1">' + r + '</g><path d="' + lijn(v.a0, v.n0) + '" fill="none" stroke="#8a8a8a" stroke-width="2.5" stroke-dasharray="6 5"/><path class="s" fill="none" stroke="#0077a8" stroke-width="3"/></svg>' +
      '<p class="ol-muted et-klein">Stippellijn: het signaal uit de vraag. Doorgetrokken lijn: jouw signaal.</p>' +
      '<label>Hoogte van het signaal<input type="range" data-s="a" min="0" max="4" step="0.1"></label><label>Aantal trillingen op het scherm<input type="range" data-s="n" min="1" max="10" step="0.1"></label>';
    function toon() { el.querySelector(".s").setAttribute("d", lijn(st.a, st.n)); }
    el.querySelectorAll("input").forEach(function (x) { var k = x.getAttribute("data-s"); x.value = st[k]; x.disabled = dicht; x.oninput = function () { st = { a: st.a, n: st.n }; st[k] = +x.value; toon(); zet(id, st); }; });
    toon();
  }
  /* geluidsmeter: afstand en vermogen, of afstand, toon en materiaal. Rekent zoals de simulatie in het examen. */
  function geluid(el, iso) {
    var d = iso ? 8.2 : 820, b = iso ? "" : "25", hz = "100", MAT = { "": 1, "dubbelglas": 0.9, "enkelglas": 0.95, "beton": 0.7, "hout": 0.85 };
    function keuze(k, t, l) { return "<label>" + t + '<select data-k="' + k + '">' + l.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + "</option>"; }).join("") + "</select></label>"; }
    el.className = "fq-sim"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Simulatie: geluidssterkte meten");
    el.innerHTML = '<svg viewBox="0 0 400 110" aria-hidden="true"><path d="M14 30h10l12-10v36L24 46H14z" fill="#555"/><path d="M44 38H400" stroke="#4682b4" stroke-width="2" class="g"/><rect class="m" x="60" y="14" width="9" height="48" fill="#8a6d4b"/>' +
      '<g class="p"><path d="M0 46V84" stroke="#4682b4"/><circle cy="38" r="6" fill="#444"/><rect x="-7" y="46" width="14" height="22" rx="3" fill="#ddd" stroke="#555"/></g><path d="M44 88H392" stroke="#222"/></svg>' +
      '<p class="fq-uitlezing" role="status"></p>' +
      (iso ? keuze("b", "Materiaal", [["", "geen"], ["dubbelglas", "dubbelglas"], ["enkelglas", "enkelglas"], ["beton", "beton"], ["hout", "hout"]]) + keuze("hz", "Frequentie (Hz)", [["100", "100"], ["1000", "1000"], ["10000", "10.000"]])
        : keuze("b", "Vermogen (W)", [["25", "25"], ["50", "50"], ["100", "100"]])) +
      '<label>Afstand (m)<input type="range" min="' + (iso ? 1 : 10) + '" max="' + (iso ? 9 : 900) + '" step="' + (iso ? 0.1 : 10) + '" value="' + d + '"></label>';
    function toon() {
      var L;
      if (iso) { var s = MAT[b]; L = 10 * Math.log10(1.5 / (4 * Math.PI * 1e-4) / 1.2e-12) * s + (s === 1 ? 0 : hz === "100" ? 3 : hz === "10000" ? -3 : 0) - 6 * Math.log2(d / 0.01); }
      else L = 10 * Math.log10(+b / (4 * Math.PI * d * d) / 1.2e-12);
      var t = L.toFixed(1).replace(".", ","), x = 44 + 340 * d / (iso ? 9 : 900);
      el.querySelector(".fq-uitlezing").innerHTML = "Afstand: <b>" + String(d).replace(".", ",") + " m</b> · Geluidssterkte: <b>" + t + " dB</b>";
      el.querySelector(".p").setAttribute("transform", "translate(" + x + " 0)"); el.querySelector(".g").setAttribute("d", "M44 38H" + x);
      el.querySelector(".m").style.display = iso && b ? "" : "none";
    }
    el.querySelectorAll("select").forEach(function (s) { s.value = s.getAttribute("data-k") === "b" ? b : hz; s.onchange = function () { if (s.getAttribute("data-k") === "b") b = s.value; else hz = s.value; toon(); }; });
    el.querySelector("input").oninput = function () { d = +this.value; toon(); };
    toon();
  }
  /* ampèremeter: kies het meetbereik en zet de wijzer; w = stand in procenten van de hele schaal */
  function meter(el, id, v, w, dicht, zet) {
    var st = w[id] || { b: "", w: 0 }, uit = dicht ? " disabled" : "";
    el.className = "fq-meter";
    el.innerHTML = '<svg viewBox="0 0 300 283" role="img" aria-label="Schaal van de ampèremeter, met een wijzer"><image href="' + MAP + v.src + '" width="300" height="283"/><g class="w"><path d="M152 203V66" stroke="#0a7fb8" stroke-width="2.5"/><circle cx="152" cy="203" r="4" fill="#0a7fb8"/></g></svg>' +
      '<img data-m="' + v.src2 + '" width="300" alt="Aansluitingen: 0, 0,05 A, 0,5 A en 5 A">' +
      '<div role="radiogroup" aria-label="Meetbereik"><b>Meetbereik</b> ' + ["0,05", "0,5", "5"].map(function (b) { return '<label><input type="radio" name="fq-b" value="' + b + '"' + (st.b === b ? " checked" : "") + uit + "> " + b + " A</label>"; }).join(" ") + "</div>" +
      '<label>Stand van de wijzer<input type="range" min="0" max="100" step="0.5" value="' + st.w + '"' + uit + "></label>";
    function toon() { el.querySelector(".w").setAttribute("transform", "rotate(" + (-45 + 0.9 * st.w) + " 152 203)"); }
    el.querySelectorAll("[type=radio]").forEach(function (r) { r.onchange = function () { st = { b: r.value, w: st.w }; zet(id, st); }; });
    el.querySelector("[type=range]").oninput = function () { st = { b: st.b, w: +this.value }; toon(); zet(id, st); };
    toon();
  }
  /* batterijen in een houder: h = houder (0 links, 1 rechts), s = per plek "+-", "-+" of "" */
  function batterij(el, id, v, w, dicht, zet) {
    var st = w[id] || { h: null, s: ["", "", "", ""] }, uit = dicht ? " disabled" : "", X = [18, 246], Y = [31, 67, 101, 136];
    el.className = "fq-batterij";
    el.innerHTML = '<svg viewBox="0 0 440 194" role="img" aria-label="Twee batterijhouders met elk vier plekken"><image href="' + MAP + v.houders + '" width="440" height="194"/><g class="b"></g></svg>' +
      '<div role="radiogroup" aria-label="Batterijhouder"><b>Houder</b> ' + ["links", "rechts"].map(function (t, i) { return '<label><input type="radio" name="fq-h" value="' + i + '"' + (st.h === i ? " checked" : "") + uit + "> " + t + "</label>"; }).join(" ") + "</div>" +
      [0, 1, 2, 3].map(function (i) { return "<label>Plek " + (i + 1) + ' <select data-i="' + i + '"' + uit + '><option value="">leeg</option><option value="+-">+ links, − rechts</option><option value="-+">− links, + rechts</option></select></label>'; }).join("");
    function toon() {
      el.querySelector(".b").innerHTML = st.h == null ? "" : st.s.map(function (s, i) {
        if (!s) return "";
        var x = X[st.h] + 4, y = Y[i]; return '<image href="' + MAP + v.bat + '" x="' + x + '" y="' + y + '" width="100" height="27"' + (s === "-+" ? ' transform="rotate(180 ' + (x + 50) + " " + (y + 13.5) + ')"' : "") + "/>";
      }).join("");
    }
    el.querySelectorAll("[type=radio]").forEach(function (r) { r.onchange = function () { st = { h: +r.value, s: st.s }; toon(); zet(id, st); }; });
    el.querySelectorAll("select").forEach(function (s) { var i = +s.getAttribute("data-i"); s.value = st.s[i]; s.onchange = function () { var n = st.s.slice(); n[i] = s.value; st = { h: st.h, s: n }; toon(); zet(id, st); }; });
    toon();
  }
  /* kompasnaalden J, K en L draaien; I staat vast (rood naar rechts). Hoek 0 = rood omhoog. */
  function kompas(el, id, v, w, dicht, zet) {
    var st = w[id] || { J: 45, K: 45, L: 45 }, P = { J: [173.4, 7.7], K: [173.4, 167.4], L: [32.7, 86.9], I: [322.5, 86.9] };
    el.className = "fq-kompas";
    el.innerHTML = '<svg viewBox="-6 -30 368 236" role="img" aria-label="Spoel met vier kompasnaalden"><image href="' + MAP + v.achter + '" width="355.4" height="174.13"/>' + Object.keys(P).map(function (n) {
      return '<g data-n="' + n + '"><image href="' + MAP + v.naald + '" x="' + (P[n][0] - 34) + '" y="' + (P[n][1] - 34) + '" width="68" height="68"/></g><text x="' + (P[n][0] - 26) + '" y="' + (P[n][1] - 9) + '" font-size="12">' + n + "</text>";
    }).join("") + "</svg>" + ["J", "K", "L"].map(function (n) { return "<label>Naald " + n + ' draaien<input type="range" min="0" max="355" step="5" data-n="' + n + '" value="' + st[n] + '"' + (dicht ? " disabled" : "") + "></label>"; }).join("");
    function toon() { Object.keys(P).forEach(function (n) { el.querySelector('g[data-n="' + n + '"]').setAttribute("transform", "rotate(" + (n === "I" ? 90 : st[n]) + " " + P[n][0] + " " + P[n][1] + ")"); }); }
    el.querySelectorAll("input").forEach(function (x) { x.oninput = function () { st = { J: st.J, K: st.K, L: st.L }; st[x.getAttribute("data-n")] = +x.value; toon(); zet(id, st); }; });
    toon();
  }
  var api = { is: is, beantwoord: beantwoord, score: score, teken: teken, oordeel: oordeel, rubric: rubric, media: media, goedeTekst: goedeTekst,
    HULP: "<b>Digitale vraag.</b> Kies, typ, sleep of teken je antwoord. Gebruik Tab en Enter of spatie om woorden of plaatsen te kiezen. Slepen kan ook met klikken: eerst op het antwoord, dan op het vak. Je kunt alles veranderen tot je inlevert." };
  if (typeof module === "object" && module.exports) module.exports = api; else window.DGFacet = api;
})();
