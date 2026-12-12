/* Speelhal — gedeelde hulp voor de verborgen spellen (alleen localStorage, prefix speelhal_).
   Gebruik in een spel:  <script src="../speelhal/speelhal.js"></script>  en dan window.Speelhal.
   Niets wordt naar een server gestuurd. */
(function () {
  'use strict';
  const PREFIX = 'speelhal_';

  function lees(sleutel, standaard) {
    try { const s = localStorage.getItem(sleutel); return s === null ? standaard : JSON.parse(s); } catch (e) { return standaard; }
  }
  function bewaar(sleutel, waarde) {
    try { localStorage.setItem(sleutel, JSON.stringify(waarde)); return true; } catch (e) { return false; }
  }

  /* Instellingen die voor de hele speelhal gelden. */
  const instellingen = Object.assign({ scanlines: true, geluid: false, demo: true }, lees(PREFIX + 'instellingen', {}));
  function zet(naam, waarde) { instellingen[naam] = waarde; bewaar(PREFIX + 'instellingen', instellingen); }

  /* Ranglijst per spel: 10 plekken met drie letters (alleen op dit apparaat). */
  function ranglijst(spel) { return lees(PREFIX + 'records_' + spel, []); }
  function isRecord(spel, score) {
    const r = ranglijst(spel); return score > 0 && (r.length < 10 || score > r[r.length - 1].score);
  }
  function voegToe(spel, letters, score) {
    const naam = String(letters || 'AAA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3).padEnd(3, 'A');
    const r = ranglijst(spel); r.push({ naam, score: Math.round(score), datum: new Date().toISOString().slice(0, 10) });
    r.sort((a, b) => b.score - a.score); r.length = Math.min(r.length, 10);
    bewaar(PREFIX + 'records_' + spel, r); return r;
  }

  const minderBeweging = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  window.Speelhal = { lees, bewaar, instellingen, zet, ranglijst, isRecord, voegToe, minderBeweging };
})();
