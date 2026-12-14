// Beelden voor "Trainen en conditie": weekschema, hartslagzones, FITT en het lichaam.
// Alles is gewone HTML of inline SVG, zodat het op elke schermbreedte leesbaar blijft.
import {DAGEN, DAGKORT, SOORTEN, ZONES, belasting, samenvatting, karvonen, ZWAAR} from './model.js';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const VERHOOG = {duur:'langer trainen', keer:'één keer vaker', zwaarte:'zwaarder trainen'};

export function verhoogTekst(verhoog) {
  const lijst = Object.keys(VERHOOG).filter(k => verhoog[k]).map(k => VERHOOG[k]);
  return lijst.length ? lijst.join(', ') : 'niets';
}

export function dagTekst(dag) {
  const soort = SOORTEN[dag.soort];
  if (dag.soort === 'rust') return 'rust';
  if (!soort.training) return `${soort.kort.toLowerCase()} bewegen, ${dag.minuten} minuten`;
  return `${soort.kort.toLowerCase()}, ${dag.minuten} minuten, RPE ${dag.rpe}${dag.rpe >= ZWAAR ? ' (zwaar)' : ''}`;
}

export function weekBeschrijving(schema) {
  return 'Weekschema. ' + schema.dagen.map((d, i) => `${DAGEN[i]}: ${dagTekst(d)}.`).join(' ') + ` Volgende week: ${verhoogTekst(schema.verhoog)}.`;
}

// Staafjes per dag: hoogte = belasting (minuten × RPE). Rustdagen zijn een lege kolom.
export function weekHTML(schema, {markeer = [], titel = '', blok = true, schaal = null, verborgen = false} = {}) {
  const punten = schema.dagen.map(belasting);
  const max = schaal || Math.max(300, ...punten);
  const kolommen = schema.dagen.map((dag, i) => {
    const soort = SOORTEN[dag.soort];
    const hoogte = soort.training ? Math.max(6, 100 * punten[i] / max) : dag.soort === 'licht' ? 6 : 0;
    const zwaar = soort.training && dag.rpe >= ZWAAR;
    const mark = markeer.includes(i);
    return `<div class="tw-dag${mark ? ' tw-mark' : ''}">
      <div class="tw-staaf"><span class="tw-blok tw-${dag.soort}" style="height:${hoogte}%"></span>${zwaar ? '<b class="tw-zwaar">zwaar</b>' : ''}${mark ? '<b class="tw-let" aria-hidden="true">!</b>' : ''}</div>
      <strong>${DAGKORT[i]}</strong>
      <span class="tw-soort">${soort.kort}</span>
      <span class="tw-getal">${dag.soort === 'rust' ? '–' : soort.training ? `${dag.minuten}′ · ${dag.rpe}` : `${dag.minuten}′`}</span>
    </div>`;
  }).join('');
  const s = samenvatting(schema);
  return `<figure class="tw-figuur" role="img" aria-label="${esc((titel ? titel + '. ' : '') + weekBeschrijving(schema))}">
    ${titel ? `<figcaption class="tw-titel">${esc(titel)}</figcaption>` : ''}
    <div class="tw-week" aria-hidden="true">${kolommen}</div>
    <p class="tw-as" aria-hidden="true">Per dag: soort · minuten′ · RPE. Hoogte = minuten × RPE.</p>
    ${blok ? `<p class="tw-volgende${markeer.includes('blok') ? ' tw-mark' : ''}" aria-hidden="true"><strong>Volgende week:</strong> ${verborgen ? '?' : esc(verhoogTekst(schema.verhoog))}</p>` : ''}
    <p class="tw-tot" aria-hidden="true">${s.minuten} minuten training · ${s.punten} punten · ${s.zwaar} zware ${s.zwaar === 1 ? 'dag' : 'dagen'}</p>
  </figure>`;
}

export function legendaHTML() {
  return `<div class="tw-legenda" aria-hidden="true">${['duur','interval','kracht','sport','licht'].map(k =>
    `<span><i class="tw-blok tw-${k}"></i>${SOORTEN[k].kort}</span>`).join('')}</div>`;
}

// Zones als tabel. verberg = true: geen hartslaggetallen (die verklappen dan het antwoord).
export function zonesHTML(rust, max, {verberg = false, markeer = null, titel = null} = {}) {
  const rij = z => {
    const van = Math.round(karvonen(rust, max, z.van).doel);
    const tot = Math.round(karvonen(rust, max, z.tot).doel);
    return `<tr class="${markeer === z.id ? 'tw-rij-mark' : ''}"><th scope="row">${z.naam}</th><td>${z.van}–${z.tot}%</td><td>${verberg ? '?' : `${van}–${tot}`}</td><td>${z.rpe}</td><td>${z.praat}</td></tr>`;
  };
  return `<div class="tw-zones">
    <p class="tw-titel">${titel || `Rust ${rust} · maximum ${max} · reserve ${max - rust} slagen per minuut`}</p>
    <div class="tw-scroll" tabindex="0" role="region" aria-label="Tabel met hartslagzones"><table>
    <caption class="sr-only">Hartslagzones als percentage van de hartslagreserve</caption>
    <thead><tr><th scope="col">Zone</th><th scope="col">% reserve</th><th scope="col">Hartslag</th><th scope="col">RPE</th><th scope="col">Praattest</th></tr></thead>
    <tbody>${[...ZONES].reverse().map(rij).join('')}</tbody></table></div>
    <p class="tw-as">Doel = rust + % × (max − rust).</p></div>`;
}

export function fittHTML() {
  const vakken = [['F','Frequentie','Hoe vaak?','3 keer per week'],['I','Intensiteit','Hoe zwaar?','RPE 5–6: praten gaat, zingen niet'],
    ['T','Tijd','Hoe lang?','30 minuten'],['T','Type','Welke soort?','joggen']];
  return `<div class="tw-fitt">${vakken.map(([l, n, v, x]) => `<div><b aria-hidden="true">${l}</b><strong>${n}</strong><span>${v}</span><em>${x}</em></div>`).join('')}</div>`;
}

export function lichaamSVG() {
  return `<svg class="tw-lichaam" viewBox="0 0 520 330" role="img" aria-label="Schema van het lichaam bij inspanning. Longen nemen zuurstof op. Het hart pompt bloed met zuurstof naar de spieren in het been. De spieren maken warmte. Bloed brengt warmte naar de huid en je gaat zweten.">
    <defs><marker id="tw-pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#16233b"/></marker></defs>
    <g transform="translate(30 0)"><circle cx="150" cy="38" r="26" fill="#f4ede4" stroke="#16233b" stroke-width="2"/>
    <path d="M110 72h80l16 120h-28l-6 120h-22l-4-100l-4 100h-22l-6-120h-28z" fill="#f4ede4" stroke="#16233b" stroke-width="2"/>
    <ellipse cx="133" cy="112" rx="15" ry="27" fill="#9fc3e6" stroke="#16233b" stroke-width="1.5"/>
    <ellipse cx="168" cy="112" rx="15" ry="27" fill="#9fc3e6" stroke="#16233b" stroke-width="1.5"/>
    <path d="M152 124c-8-10-22-4-17 8c4 9 17 17 17 17s13-8 17-17c5-12-9-18-17-8z" fill="#c0392b" stroke="#16233b" stroke-width="1.5"/>
    <rect x="128" y="222" width="20" height="56" rx="8" fill="#d98b6a" stroke="#16233b" stroke-width="1.5"/>
    <path d="M152 150C150 185 140 200 140 222" fill="none" stroke="#c0392b" stroke-width="3" marker-end="url(#tw-pijl)"/>
    </g>
    <path d="M260 60H208" stroke="#16233b" stroke-width="2" marker-end="url(#tw-pijl)"/>
    <text x="266" y="56" font-size="17" font-weight="700" fill="#16233b">zuurstof in</text><text x="266" y="76" font-size="15" fill="#42546b">longen: sneller ademen</text>
    <path d="M260 135H206" stroke="#16233b" stroke-width="2" marker-end="url(#tw-pijl)"/>
    <text x="266" y="131" font-size="17" font-weight="700" fill="#16233b">hart</text><text x="266" y="151" font-size="15" fill="#42546b">sneller en krachtiger pompen</text>
    <path d="M260 245H182" stroke="#16233b" stroke-width="2" marker-end="url(#tw-pijl)"/>
    <text x="266" y="241" font-size="17" font-weight="700" fill="#16233b">spieren</text><text x="266" y="261" font-size="15" fill="#42546b">gebruiken zuurstof, maken warmte</text>
    <path d="M118 250C88 230 88 190 128 170" fill="none" stroke="#9d410c" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#tw-pijl)"/>
    <text x="8" y="150" font-size="17" font-weight="700" fill="#9d410c">warmte</text><text x="8" y="168" font-size="15" fill="#42546b">naar de huid:</text><text x="8" y="185" font-size="15" fill="#42546b">zweten</text>
  </svg>`;
}
