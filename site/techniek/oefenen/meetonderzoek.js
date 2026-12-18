import { esc } from './motor.js';

const format = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 3 });
const fmt = n => format.format(n);
const parseer = invoer => /^[-+]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(invoer?.trim() ?? '')
  ? Number(invoer.trim().replace(',', '.')) : NaN;

function tekenGrafiek(canvas, meetpunten, [begin, eind]) {
  const values = meetpunten.map(([, y]) => y);
  const min = Math.min(0, ...values), max = Math.max(0, ...values);
  const marge = (max - min) * .1 || 1;
  const onder = min - marge, boven = max + marge;
  const sx = x => 64 + 268 * (x - begin) / (eind - begin);
  const sy = y => 160 - 146 * (y - onder) / (boven - onder);
  canvas.innerHTML = `
    <path d="M64 14V160H332" fill="none" stroke="#30455b" stroke-width="1.5"/>
    <g fill="#30455b" font-size="12">
      ${Array.from({ length: 5 }, (_, i) => {
        const y = onder + i * (boven - onder) / 4;
        return `<path d="M64 ${sy(y)}H332" stroke="#c7d7e3"/><text x="60" y="${sy(y) + 4}" text-anchor="end">${fmt(y)}</text>`;
      }).join('')}
      <text x="64" y="179" text-anchor="middle">${fmt(begin)}</text>
      <text x="332" y="179" text-anchor="middle">${fmt(eind)}</text>
    </g>
    <polyline points="${meetpunten.map(([x, y]) => sx(x) + ',' + sy(y)).join(' ')}" fill="none" stroke="#146b78" stroke-width="2"/>
    ${meetpunten.map(([x, y]) => `<circle cx="${sx(x)}" cy="${sy(y)}" r="3.5" fill="#146b78"/>`).join('')}`;
}

export function startMeetonderzoek(root, proef, state, { model, meet, bewaar }) {
  const {vraag, xLabel, punten, yLabel, constant, digits = 3} = proef;
  const $ = selector => root.querySelector(selector);
  root.innerHTML = `
    <h3>Onderzoek</h3>
    <p><strong>${esc(vraag)}</strong></p>
    <p>${esc(constant)}</p>
    <label for="proef-voorspelling">Voorspel wat de meter doet en leg uit waarom.</label>
    <textarea id="proef-voorspelling" rows="2"></textarea>
    <div class="row machine-row">
      <label>Instelling: ${esc(xLabel)}
        <select id="proef-instelling">${punten.map((v, i) => `<option value="${i}">${fmt(v)}</option>`).join('')}</select>
      </label>
      <button type="button" class="btn primary" id="proef-meet">Meet</button>
    </div>
    <div id="proef-model"></div>
    <p id="proef-waarde" role="status"></p>
    <p>Lees de waarde af en vul die in bij de instelling die je hebt gemeten.</p>
    <table class="onderzoek-tabel">
      <thead><tr><th scope="col">${esc(xLabel)}</th><th scope="col">${esc(yLabel)}</th></tr></thead>
      <tbody>${punten.map((v, i) => `<tr><th scope="row">${fmt(v)}</th>
        <td><input type="text" inputmode="decimal" maxlength="24" data-punt="${i}" aria-label="${esc(yLabel)} bij ${esc(xLabel.toLowerCase())} ${fmt(v)}"></td></tr>`).join('')}</tbody>
    </table>
    <p id="proef-grafiekstatus" role="status"></p>
    <figure id="proef-grafiek" hidden>
      <figcaption>Horizontaal: ${esc(xLabel)}. Verticaal: ${esc(yLabel)}.</figcaption>
      <svg viewBox="0 0 360 184" role="img" aria-label="Grafiek van je meetpunten. De waarden staan in de meettabel."></svg>
    </figure>
    <label for="proef-conclusie">Trek een conclusie. Gebruik minstens twee meetpunten en vergelijk met je voorspelling.</label>
    <textarea id="proef-conclusie" rows="3"></textarea>`;

  const instelling = $('#proef-instelling');
  instelling.value = instelling.options[state.punt]?.value ?? '0';
  $('#proef-voorspelling').value = state.voorspelling ?? '';
  $('#proef-conclusie').value = state.conclusie ?? '';
  state.waarden ??= [];
  const invoer = [...root.querySelectorAll('[data-punt]')];
  invoer.forEach((input, i) => { input.value = state.waarden[i] ?? ''; });
  if (model) $('#proef-model').append(model);

  function toonInstrument(gemeten) {
    const x = punten[Number(instelling.value)];
    const waarde = meet(x, gemeten);
    const getal = Number.isFinite(waarde) ? waarde.toLocaleString('nl-NL', { maximumFractionDigits: digits, useGrouping: false }) : '—';
    $('#proef-waarde').textContent = gemeten ? `${yLabel} bij ${fmt(x)}: ${getal}.` : 'Druk op Meet om deze instelling te meten.';
  }

  function toonGrafiek() {
    const data = [];
    invoer.forEach((input, i) => {
      const waarde = parseer(input.value);
      const geldig = Number.isFinite(waarde) && Math.abs(waarde) <= 1e9;
      input.setAttribute('aria-invalid', String(Boolean(input.value.trim()) && !geldig));
      if (geldig) data.push([punten[i], waarde]);
    });
    const onjuist = invoer.some(input => input.getAttribute('aria-invalid') === 'true');
    const status = data.length ? `${data.length} van de ${punten.length} meetpunten in de grafiek.` : 'Vul de tabel in om je meetpunten in de grafiek te zien.';
    $('#proef-grafiekstatus').textContent = onjuist ? status + ' Gebruik een getal zonder eenheid in elk ingevuld vak.' : status;
    $('#proef-grafiek').hidden = !data.length;
    if (data.length) tekenGrafiek($('#proef-grafiek svg'), data, [punten[0], punten.at(-1)]);
  }

  instelling.addEventListener('change', () => {
    state.punt = Number(instelling.value);
    state.gemeten = false;
    toonInstrument(false);
    bewaar();
  });
  $('#proef-meet').addEventListener('click', () => {
    state.gemeten = true;
    toonInstrument(true);
    bewaar();
  });
  for (const naam of ['voorspelling', 'conclusie']) {
    const veld = $('#proef-' + naam);
    veld.addEventListener('input', () => { state[naam] = veld.value; bewaar(); });
  }
  invoer.forEach((input, i) => input.addEventListener('input', () => {
    state.waarden[i] = input.value;
    toonGrafiek();
    bewaar();
  }));
  toonInstrument(state.gemeten);
  toonGrafiek();
}
