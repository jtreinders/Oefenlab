'use strict';

const Kansbeeld = (() => {
  const M = typeof module === 'undefined' ? Kansmodel : require('./model.js');
  const nl = new Intl.NumberFormat('nl-NL', {maximumFractionDigits: 4});
  const fmt = value => nl.format(value);
  const pct = value => {
    if (value > 0 && value < .000001) return '< 0,0001%';
    if (value < 1 && value > .999999) return '> 99,9999%';
    return fmt(100 * value) + '%';
  };
  const esc = text => String(text).replace(/[&<>"']/g, c =>
    ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const names = {coin: 'Kop of munt', dice: 'Dobbelstenen', galton: 'Galtonbord'};

  function lastText(exp, outcome) {
    if (!outcome) return 'Nog geen uitkomst.';
    if (exp === 'coin') return outcome.index ? 'Kop' : 'Munt';
    if (exp === 'dice') return outcome.ogen.join(' + ') + ' = ' + M.som(outcome.ogen);
    return outcome.rechts.map(right => right ? 'R' : 'L').join(' · ') + ' → vak ' + outcome.index;
  }

  const pips = {
    1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
  };
  const svg = (className, width, height, label, content) =>
    `<svg class="${className}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">${content}</svg>`;

  function coinMarkup() {
    return svg('mech', 448, 150, 'Munt met twee zijden: kop en munt', `
      <ellipse cx="224" cy="134" rx="53" ry="5" fill="#d4deef"/>
      <g data-coin><circle class="coin-rim" r="49"/><circle class="coin-face" r="41"/>
      <text class="coin-text" text-anchor="middle" y="7" font-size="24">?</text></g>
      <text x="92" y="81" text-anchor="middle" font-size="19">Kop</text>
      <text x="356" y="81" text-anchor="middle" font-size="19">Munt</text>`);
  }

  function diceMarkup(s) {
    const dice = Array.from({length: s.k}, (_, i) => {
      const x = 224 + (i - (s.k - 1) / 2) * 112;
      return `<ellipse cx="${x}" cy="133" rx="39" ry="5" fill="#d4deef"/>
        <g data-die transform="translate(${x} 80)">
          <rect class="die" x="-34" y="-34" width="68" height="68" rx="12"/>
          <g data-eyes></g>
        </g>`;
    });
    return svg('mech', 448, 150, `${s.k} ${s.k === 1 ? 'dobbelsteen' : 'dobbelstenen'}`, dice.join(''));
  }

  function galtonGeometry(rows) {
    const width = 30;
    const shelf = 207;
    const x = (row, slot) => 224 + (slot - row / 2) * width;
    const y = row => 26 + row * 112 / rows;
    return {width, shelf, x, y};
  }

  function galtonMarkup(s) {
    const {width, shelf, x, y} = galtonGeometry(s.rows);
    const pins = Array.from({length: s.rows}, (_, row) =>
      Array.from({length: row + 1}, (_, slot) => `<circle class="pin" cx="${x(row, slot)}" cy="${y(row) + 4}" r="3"/>`).join('')).join('');
    const bins = M.labels('galton', s).map(slot => {
      const left = x(s.rows, slot) - width / 2;
      return `<rect class="fill" data-fill x="${left + 2}" y="${shelf}" width="${width - 4}" height="0"/>
        <path class="bin" d="M${left} 151V${shelf}h${width}v-56"/>
        <text x="${left + width / 2}" y="225" text-anchor="middle" font-size="16">${slot}</text>`;
    });
    return svg('mech galton', 448, 233, 'Galtonbord met pinnen en opvangvakken. De nummers geven het aantal stappen naar rechts aan.',
      `<text x="15" y="20" font-size="16">Links ${100 - s.p}%</text>
       <text x="433" y="20" text-anchor="end" font-size="16">Rechts ${s.p}%</text>
       ${pins}${bins}<polyline class="trail" data-trail/><circle class="ball" data-ball r="6" cx="224" cy="8"/>`);
  }

  function tekenMunt(el, proef, fraction) {
    const turn = proef?.onderweg ? (proef.onderweg.index ? 1 : -1) * Math.cos(fraction * 5 * Math.PI) : 1;
    const lift = proef?.onderweg ? 24 * Math.sin(Math.PI * fraction) : 0;
    const face = proef?.onderweg ? (turn < 0 ? 'Kop' : 'Munt') : lastText('coin', proef?.laatste);
    el.setAttribute('transform', `translate(224 ${80 - lift}) scale(${Math.max(.06, Math.abs(turn))} 1)`);
    el.lastElementChild.textContent = proef?.onderweg || proef?.laatste ? face : '?';
  }

  function tekenDobbelstenen(el, proef, fraction) {
    const lift = proef?.onderweg ? 23 * Math.sin(Math.PI * fraction) : 0;
    el.forEach((die, i) => {
      const x = 224 + (i - (el.length - 1) / 2) * 112;
      const angle = proef?.onderweg ? fraction * (i % 2 ? -360 : 360) : 0;
      die.setAttribute('transform', `translate(${x} ${80 - lift}) rotate(${angle})`);
      const eye = proef?.onderweg ? null : proef?.laatste?.ogen[i];
      const face = proef?.onderweg ? 'rolling' : String(eye);
      const group = die.lastElementChild;
      if (group.dataset.face === face) return;
      group.dataset.face = face;
      group.innerHTML = eye ? pips[eye].map(([px, py]) =>
        `<circle class="pip" cx="${px * 17}" cy="${py * 17}" r="4.8"/>`).join('')
        : proef?.onderweg ? '<rect x="-13" y="-13" width="26" height="26" rx="4" fill="#d4deef"/>'
          : '<text y="7" font-size="24" text-anchor="middle">?</text>';
    });
  }

  function galtonPositie(s, uitkomst, fraction) {
    const {x, y, shelf} = galtonGeometry(s.rows);
    const path = [[224, 8], ...M.route(uitkomst.rechts).map(({rij, vak}) => [x(rij, vak), y(rij)])];
    path.push([x(s.rows, uitkomst.index), shelf - 7]);
    const pos = Math.min(1, Math.max(0, fraction)) * (path.length - 1);
    const segment = Math.min(Math.floor(pos), path.length - 2);
    const t = pos - segment;
    const [x1, y1] = path[segment];
    const [x2, y2] = path[segment + 1];
    const point = [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
    return {point, points: [...path.slice(0, segment + 1), point]};
  }

  function mechanisme(container, exp, s) {
    container.innerHTML = exp === 'coin' ? coinMarkup() : exp === 'dice' ? diceMarkup(s) : galtonMarkup(s);
    if (exp === 'coin') {
      const coin = container.querySelector('[data-coin]');
      return proef => tekenMunt(coin, proef, proef ? proef.verstreken / M.duur(proef) : 0);
    }
    if (exp === 'dice') {
      const dice = [...container.querySelectorAll('[data-die]')];
      return proef => tekenDobbelstenen(dice, proef, proef ? proef.verstreken / M.duur(proef) : 0);
    }
    const ball = container.querySelector('[data-ball]');
    const trail = container.querySelector('[data-trail]');
    const fills = [...container.querySelectorAll('[data-fill]')];
    let gevuld = -1;
    return proef => {
      const {shelf} = galtonGeometry(s.rows);
      const gedaan = proef?.gedaan || 0;
      if (gedaan !== gevuld) {
        const max = Math.max(1, ...(proef?.counts || []));
        fills.forEach((rect, i) => {
          const height = 53 * (proef?.counts[i] || 0) / max;
          rect.setAttribute('y', shelf - height);
          rect.setAttribute('height', height);
        });
        gevuld = gedaan;
      }
      const current = proef?.onderweg || proef?.laatste;
      const fraction = proef?.onderweg ? proef.verstreken / M.duur(proef) : 1;
      const pos = current ? galtonPositie(s, current, fraction) : {point: [224, 8], points: []};
      ball.setAttribute('cx', pos.point[0]);
      ball.setAttribute('cy', pos.point[1]);
      trail.setAttribute('points', pos.points.map(point => point.join(',')).join(' '));
    };
  }

  function grafiek(exp, s, data, {observedOnly = false} = {}) {
    const coin = exp === 'coin';
    const expected = data?.expected || M.theorie(exp, s);
    const measured = expected.map((_, i) => M.frequentie(data?.counts[i] || 0, data?.gedaan));
    const max = coin ? 1 : Math.min(1, Math.ceil(10 * Math.max(.01, ...measured, ...(observedOnly ? [] : expected))) / 10);
    const left = 51, right = 439, top = 27, bottom = 122;
    const y = value => bottom - value / max * (bottom - top);
    const axis = coin ? 'Worpnummer' : exp === 'dice' ? 'Som van ogen' : 'Aantal stappen naar rechts';
    const title = coin ? 'Relatieve frequentie van kop' : 'Verdeling van de uitkomsten';
    const ticks = Array.from({length: 5}, (_, i) => {
      const h = y(max * i / 4);
      return `<line class="grid" x1="${left}" y1="${h}" x2="${right}" y2="${h}"/>
        <text x="${left - 5}" y="${h + 5}" text-anchor="end">${fmt(100 * max * i / 4)}</text>`;
    }).join('');
    const frame = `<text x="5" y="16">%</text>${ticks}
      <path class="axes" fill="none" d="M${left} ${top}V${bottom}H${right}"/>
      <text x="245" y="166" text-anchor="middle">${axis}</text>`;
    const textData = coin ? `Na ${fmt(data?.gedaan || 0)} worpen: ${data?.gedaan ? pct(measured[1]) : 'nog geen meting'}. Theoretische kans ${pct(expected[1])}.`
      : M.labels(exp, s).map((v, i) => `${v}: ${data?.gedaan ? pct(measured[i]) : 'geen meting'}${observedOnly ? '' : ', theorie ' + pct(expected[i])}`).join('. ');
    let plot;
    if (coin) {
      const x = i => left + i / s.n * (right - left);
      const trace = data?.trace || [];
      // Houd de pieken en dalen per groep zichtbaar wanneer duizenden punten op één scherm passen.
      const step = Math.max(1, Math.ceil(s.n / 390));
      const points = [];
      for (let i = 0; i < trace.length; i += step) {
        let min = i, max = i;
        for (let j = i + 1; j < Math.min(i + step, trace.length); j++) {
          if (trace[j] < trace[min]) min = j;
          if (trace[j] > trace[max]) max = j;
        }
        points.push(...(min === max ? [min] : [min, max].sort((a, b) => a - b)));
      }
      if (trace.length > 1 && points.at(-1) !== trace.length - 1) points.push(trace.length - 1);
      plot = `<line class="theory reference" x1="${left}" y1="${y(expected[1])}" x2="${right}" y2="${y(expected[1])}"/>
        <polyline class="trace" points="${points.map(i => `${x(i + 1).toFixed(2)},${y(trace[i]).toFixed(2)}`).join(' ')}"/>
        ${trace.length ? `<circle class="observed" cx="${x(trace.length)}" cy="${y(trace.at(-1))}" r="3.5"/>` : ''}
        ${[0, s.n / 2, s.n].map(v => `<text x="${x(v)}" y="143" text-anchor="${v === s.n ? 'end' : 'middle'}">${fmt(v)}</text>`).join('')}`;
    } else {
      const w = (right - left) / expected.length;
      plot = M.labels(exp, s).map((v, i) => {
        const x = left + i * w;
        const height = bottom - y(measured[i]);
        return `<rect class="observed" x="${x + .5}" y="${bottom - height}" width="${w - 1}" height="${height}"/>
          ${observedOnly ? '' : `<line class="theory" x1="${x + w * .15}" y1="${y(expected[i])}" x2="${x + w * .85}" y2="${y(expected[i])}"/>`}
          <text x="${x + w / 2}" y="143" text-anchor="middle">${v}</text>`;
      }).join('');
    }
    return `<div class="chart"><h3>${title}</h3>
      ${svg('graph', 448, 174, textData, `<g font-size="16">${frame}${plot}</g>`)}
      <div class="legend"><span><i class="${coin ? 'line-key' : ''}" aria-hidden="true"></i>Relatieve frequentie</span>
        ${observedOnly ? '' : `<span><i class="theory-key ${coin ? '' : 'marker-key'}" aria-hidden="true"></i>Theoretische kans</span>`}</div></div>`;
  }

  function tabel(exp, s, proef) {
    const expected = proef?.expected || M.theorie(exp, s);
    return `<table class="telling">
      <thead><tr><th scope="col">${exp === 'dice' ? 'Som' : exp === 'galton' ? 'Vak' : 'Uitkomst'}</th><th scope="col">Aantal</th>
        <th scope="col"><abbr title="Relatieve frequentie">Rel. freq.</abbr></th><th scope="col">Theorie</th></tr></thead>
      <tbody>${M.labels(exp, s).map((label, i) => `<tr data-count="${proef?.counts[i] || 0}"><th scope="row">${label}</th>
        <td>${fmt(proef?.counts[i] || 0)}</td><td>${proef?.gedaan ? esc(pct(proef.counts[i] / proef.gedaan)) : '–'}</td>
        <td>${esc(pct(expected[i]))}</td></tr>`).join('')}</tbody></table>`;
  }

  function combinatietabel() {
    const eyes = [1, 2, 3, 4, 5, 6];
    return `<p>De 36 geordende paren zijn even waarschijnlijk. Som 2 kan alleen met (1, 1). Som 7 kan op zes manieren, van (1, 6) tot (6, 1).</p>
      <table class="pairs"><caption>Som van dobbelsteen 1 en 2</caption>
      <thead><tr><th scope="col">1 ↓ / 2 →</th>${eyes.map(a => `<th scope="col">${a}</th>`).join('')}</tr></thead>
      <tbody>${eyes.map(a => `<tr><th scope="row">${a}</th>${eyes.map(b => {
        const sum = a + b;
        return `<td class="${sum === 7 ? 'seven' : sum === 2 ? 'two' : ''}">${sum}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table>`;
  }

  return {fmt, pct, esc, names, lastText, mechanisme, grafiek, tabel, combinatietabel, galtonPositie};
})();

if (typeof module !== 'undefined') module.exports = Kansbeeld;
