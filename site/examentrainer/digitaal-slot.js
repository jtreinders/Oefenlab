/* Beeld op slot bij de digitale examens. Beeld van andere makers dan Cito/CvTE is versleuteld (<naam>.slot, gemaakt met
   bronnen/examentrainer/facet/slot.py: AES-256-GCM, sleutel uit het wachtwoord met PBKDF2). De sleutel blijft op dit apparaat.
   Zonder sleutel staat er een vak op de plek van het beeld. */
(function () {
  "use strict";
  var MAP = "facet/media/", LS = "examendigitaal_slot", info = null, sleutel = null, blobs = {}, naOpenen = null;
  var KAN = !!(window.crypto && crypto.subtle);
  function b64(t) { return Uint8Array.from(atob(t), function (c) { return c.charCodeAt(0); }); }
  function opSlot(n) { return /\.slot$/.test(n || ""); }
  function ontcijfer(k, b) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, k, b.slice(12)); }
  function probeer(ruw) {   // klopt de sleutel met de proef in het vakbestand?
    return crypto.subtle.importKey("raw", ruw, "AES-GCM", false, ["decrypt"]).then(function (k) {
      return ontcijfer(k, b64(info.proef)).then(function () { sleutel = k; return true; });
    }).catch(function () { return false; });
  }
  /* i = { zout, ronden, proef } uit het vakbestand, of niets als er geen beeld op slot staat */
  function zet(i, na) {
    info = i || null; sleutel = null; blobs = {}; naOpenen = na;
    if (!info || !KAN) return Promise.resolve();
    var t = null; try { t = localStorage.getItem(LS); } catch (e) {}
    return t ? Promise.resolve().then(function () { return probeer(b64(t)); }).catch(function () {}) : Promise.resolve();
  }
  function openMet(ww) {
    if (!KAN) return Promise.resolve(false);
    var schoon = String(ww).toLowerCase().replace(/[^a-z0-9]/g, "");
    return crypto.subtle.importKey("raw", new TextEncoder().encode(schoon), "PBKDF2", false, ["deriveBits"]).then(function (k) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: b64(info.zout), iterations: info.ronden }, k, 256);
    }).then(function (bits) {
      return probeer(bits).then(function (ok) {
        if (ok) try { localStorage.setItem(LS, btoa(String.fromCharCode.apply(null, new Uint8Array(bits)))); } catch (e) {}
        return ok;
      });
    }).catch(function () { return false; });
  }
  /* belofte met het adres van een beeld; null als het op slot blijft */
  function adres(n) {
    if (!opSlot(n)) return Promise.resolve(MAP + n);
    if (!sleutel) return Promise.resolve(null);
    if (!blobs[n]) blobs[n] = fetch(MAP + n).then(function (r) { if (!r.ok) throw new Error(n); return r.arrayBuffer(); })
      .then(function (b) { return ontcijfer(sleutel, new Uint8Array(b)); })
      .then(function (b) { return URL.createObjectURL(new Blob([b], { type: /\.webm\./.test(n) ? "video/webm" : "image/webp" })); })
      .catch(function (e) { delete blobs[n]; throw e; });
    return blobs[n];
  }
  function vak(breed, tekst, naam) {
    var v = document.createElement("span"); v.className = "fq-dicht"; v.style.width = breed + "px";
    v.setAttribute("role", "img"); v.setAttribute("aria-label", naam || tekst); v.textContent = tekst; return v;
  }
  function media(r) {
    r.querySelectorAll("[data-m]").forEach(function (e) {
      if (e.getAttribute("src")) return;
      var n = e.getAttribute("data-m"), soort = e.tagName === "VIDEO" ? "Filmpje" : "Beeld";
      if (!opSlot(n)) { e.src = MAP + n; return; }
      if (!sleutel) {
        var b = +e.getAttribute("width") || 200;
        e.replaceWith(vak(b, b < 120 ? "op slot" : soort + " met wachtwoord", soort + " met wachtwoord" + (e.alt && e.alt !== "Afbeelding bij de vraag" ? ": " + e.alt : ""))); return;
      }
      adres(n).then(function (u) { e.src = u; }, function () { e.setAttribute("alt", "Dit beeld kon niet worden geladen"); });
    });
  }
  /* formulier voor het wachtwoord, boven in doel */
  function formulier(doel, tekst) {
    var f = document.createElement("form"); f.className = "fq-slot";
    f.innerHTML = "<p>" + tekst + '</p><label>Wachtwoord <input type="text" autocomplete="off" autocapitalize="none" spellcheck="false"></label> <button type="submit" class="dg-klein">Openen</button><p role="status"></p>';
    f.onsubmit = function (e) {
      e.preventDefault(); var i = f.querySelector("input"), st = f.querySelector("[role=status]"), k = f.querySelector("button");
      st.textContent = "Even controleren…"; k.disabled = true;
      openMet(i.value).then(function (ok) {
        k.disabled = false;
        if (ok) { if (naOpenen) naOpenen(); } else { st.textContent = "✗ Dit wachtwoord klopt niet. Vraag het aan je docent."; i.focus(); }
      });
    };
    doel.insertBefore(f, doel.firstChild);
  }
  window.DGSlot = { zet: zet, adres: adres, media: media, vak: vak, formulier: formulier, opSlot: opSlot, dicht: function () { return !!info && !sleutel; } };
})();
