import { klimaatstations } from './klimaatstations.mjs';
import { LOCATIES } from './klimaatlocaties.mjs';

const maanden = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const namen = ['Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni', 'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December'];
const getal = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format;

export const klimaatdiagramHTML = `<section class="atlas-diagram atlas-jaar" aria-labelledby="diagram-kop">
  <h3 id="diagram-kop">Temperatuur en neerslag door het jaar</h3>
  <div class="atlas-diagram-keuzes">
    <label>Vergelijk met <select id="diagram-vergelijk"></select></label>
    <label>Bekijk maand <select id="diagram-maand">${namen.map((naam, i) => `<option value="${i}">${naam}</option>`).join('')}</select></label>
  </div>
  <div id="diagram-beelden" class="atlas-diagram-beelden"></div>
  <p id="diagram-maandinfo" aria-live="polite"></p>
  <details><summary>Tabel en gegevensbron</summary><div id="diagram-tabel"></div>
    <p>NASA POWER/MERRA-2, heranalyseklimatologie januari 2001–december 2025, raster circa 0,5° × 0,625°. Temperatuur op 2 m (T2M) en gecorrigeerde neerslag (PRECTOTCORR). De hoogte is de modelhoogte van de rastercel. De regencijfers zijn daggemiddelden per maand, inclusief sneeuw als water. Lokale hoogte, weerstations en meetperioden kunnen afwijken.</p>
    <p>Opgehaald op ${klimaatstations.retrieved}. <a href="https://power.larc.nasa.gov/docs/services/api/temporal/climatology/">NASA POWER · klimaatgegevens</a></p>
  </details>
  <details><summary>Wat verandert hoger op de berg?</summary>
    <p>Als vuistregel daalt de temperatuur ongeveer 6,5 °C per kilometer hoogte. Dit geldt gemiddeld in de vrije atmosfeer. In een lokale situatie kan de verandering groter, kleiner of omgekeerd zijn.</p>
    <label>Hoogte boven de gekozen rastercel
      <input id="diagram-hoogte" type="range" min="0" max="2000" step="100" value="0">
    </label>
    <p id="diagram-hoogteinfo" aria-live="polite"></p>
  </details>
</section>`;

export function schaal(stations) {
  const temp = stations.flatMap(station => maanden.map(m => station.temperature[m]));
  const regen = stations.flatMap(station => maanden.map(m => station.precipitation[m]));
  return {
    low: Math.min(0, Math.floor(Math.min(...temp) / 10) * 10),
    high: Math.max(10, Math.ceil(Math.max(...temp) / 10) * 10),
    rain: Math.max(2, Math.ceil(Math.max(...regen) / 2) * 2)
  };
}

function teken(canvas, station, maand, range) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const width = 460, height = 220;
  const left = 43, right = 412, top = 29, bottom = 178;
  const x = i => left + (i + .5) * (right - left) / 12;
  const y = t => top + (bottom - top) * (range.high - t) / (range.high - range.low);
  context.clearRect(0, 0, width, height);
  context.fillStyle = '#fff';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#f6edce';
  context.fillRect(x(maand) - 13, top, 26, bottom - top);
  context.font = 'bold 15px sans-serif';
  context.fillStyle = '#954b40';
  context.fillText('°C', 9, 20);
  context.fillStyle = '#235d78';
  context.fillText('mm/dag', 375, 20);
  context.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const t = range.low + (range.high - range.low) * i / 4;
    const h = y(t);
    context.beginPath();
    context.moveTo(left, h);
    context.lineTo(right, h);
    context.strokeStyle = '#d5dde0';
    context.stroke();
    context.fillStyle = '#954b40';
    context.textAlign = 'right';
    context.fillText(getal(t), 35, h + 4);
    context.textAlign = 'left';
    context.fillStyle = '#235d78';
    context.fillText(getal(range.rain * i / 4), 417, h + 4);
  }
  maanden.forEach((m, i) => {
    const bar = (bottom - top) * station.precipitation[m] / range.rain;
    context.fillStyle = i === maand ? '#235d78' : '#73a6bb';
    context.fillRect(x(i) - 8, bottom - bar, 16, bar);
    context.fillStyle = '#253844';
    context.textAlign = 'center';
    context.fillText(namen[i][0], x(i), 201);
  });
  context.textAlign = 'left';
  context.beginPath();
  maanden.forEach((m, i) => {
    if (i === 0) context.moveTo(x(i), y(station.temperature[m]));
    else context.lineTo(x(i), y(station.temperature[m]));
  });
  context.strokeStyle = '#a64c38';
  context.lineWidth = 3.5;
  context.stroke();
  context.beginPath();
  context.arc(x(maand), y(station.temperature[maanden[maand]]), 5, 0, Math.PI * 2);
  context.fillStyle = '#a64c38';
  context.fill();
}

export function koppelKlimaatdiagram(locatie) {
  const $ = id => document.getElementById(id);
  const target = $('diagram-vergelijk');
  target.innerHTML = '<option value="">Eén regio</option>' + LOCATIES.filter(p => p !== locatie)
    .map(p => `<option value="${p.id}">${p.naam}</option>`).join('');
  function render() {
    const index = Number($('diagram-maand').value);
    const month = maanden[index];
    const other = LOCATIES.find(p => p.id === target.value);
    const locaties = other ? [locatie, other] : [locatie];
    const stations = locaties.map(p => klimaatstations.points[p.id]);
    const range = schaal(stations);
    $('diagram-beelden').innerHTML = locaties.map(({ naam }, i) => {
      const [, lat, hoogte] = stations[i].coord;
      return `<figure><figcaption><strong>${naam}</strong> · ${getal(Math.abs(lat))}° ${lat < 0 ? 'Z' : 'N'} · ${getal(Math.round(hoogte))} m modelhoogte</figcaption><canvas width="460" height="220" role="img" aria-label="Klimaatdiagram ${naam}, temperatuur als lijn en neerslag als balken. Waarden staan in de tabel."></canvas></figure>`;
    }).join('');
    $('diagram-beelden').querySelectorAll('canvas').forEach((canvas, i) => teken(canvas, stations[i], index, range));
    $('diagram-maandinfo').textContent = `${namen[index]} · ${locaties.map(({ naam }, i) =>
      `${naam}: ${getal(stations[i].temperature[month])} °C, ${getal(stations[i].precipitation[month])} mm/dag`).join(' · ')}`;
    $('diagram-tabel').innerHTML = `<table><thead><tr><th scope="col">Maand</th>${locaties.map(({ naam }) =>
      `<th scope="col">${naam} °C</th><th scope="col">${naam} mm/dag</th>`).join('')}</tr></thead><tbody>${maanden.map((m, i) =>
      `<tr><th scope="row">${namen[i]}</th>${stations.map(s => `<td>${getal(s.temperature[m])}</td><td>${getal(s.precipitation[m])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    renderHoogte();
  }
  function renderHoogte() {
    const extra = Number($('diagram-hoogte').value);
    const month = Number($('diagram-maand').value);
    const station = klimaatstations.points[locatie.id];
    const value = station.temperature[maanden[month]];
    $('diagram-hoogteinfo').textContent = `${namen[month]} · ${getal(extra)} m hoger: ${getal(value - 6.5 * extra / 1000)} °C volgens de vuistregel. Rasterwaarde: ${getal(value)} °C.`;
  }
  target.addEventListener('change', render);
  $('diagram-maand').addEventListener('change', render);
  $('diagram-hoogte').addEventListener('input', renderHoogte);
  render();
}
