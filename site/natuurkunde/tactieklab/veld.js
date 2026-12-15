import {canvas, line, text} from '../../lo/sportbeeld.js';
import {zoneLayout, zoneOf} from './opstellingen.js';

const kleur = {A:'#164c84', B:'#873b11', loop:'#154f88', pass:'#3f245d', druk:'#b3261e', schuif:'#17703f', goed:'#17703f', fout:'#b3261e'};

export function makeField() {
  const stage = canvas('Speelveld met genummerde spelers, bal en getekende routes', 800, 475);
  const {ctx, width, height, view} = stage;
  let rectangle;

  // Op een smal scherm wordt het canvas verkleind. k maakt shirts en tekst dan groter,
  // zodat een nummer op 390 px nog ongeveer 11 px hoog is.
  const factor = () => Math.min(2.3, Math.max(1, width / (view.clientWidth || width) * .85));

  function arrow(points, color, size, dash = [], label = '', k = 1) {
    line(ctx, points, '#fff', size + 4);
    line(ctx, points, color, size, dash);
    const [x, y] = points.at(-1), [px, py] = points.at(-2);
    const angle = Math.atan2(y - py, x - px), head = 12 * k;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - head * Math.cos(angle - .45), y - head * Math.sin(angle - .45));
    ctx.lineTo(x - head * Math.cos(angle + .45), y - head * Math.sin(angle + .45));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (label) badge(label, (points[0][0] + x) / 2, (points[0][1] + y) / 2 - 12 * k, color, k);
  }

  function badge(label, x, y, color, k, fill = '#ffffffee') {
    ctx.font = `700 ${Math.round(13 * k)}px "Atkinson Hyperlegible", sans-serif`;
    const w = ctx.measureText(label).width + 10 * k, h = 19 * k;
    const left = Math.min(width - w - 2, Math.max(2, x - w / 2));
    ctx.fillStyle = fill;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(left, y - h / 2, w, h, 5 * k);
    ctx.fill();
    ctx.stroke();
    text(ctx, label, left + w / 2, y + 4.6 * k, color === '#fff' ? '#16233b' : color, Math.round(13 * k), 'center');
  }

  function drawDrill(drill) {
    const k = factor();
    ctx.fillStyle = '#dceae6';
    ctx.fillRect(0, 0, width, height);
    const scale = Math.min((width - 60) / drill.w, (height - 70) / drill.h);
    const left = (width - drill.w * scale) / 2, top = (height - drill.h * scale) / 2 + 8;
    const from = ([x, y]) => [left + x * drill.w * scale, top + y * drill.h * scale];
    ctx.fillStyle = '#2f725b';
    ctx.fillRect(left, top, drill.w * scale, drill.h * scale);
    line(ctx, [[left, top], [left + drill.w * scale, top], [left + drill.w * scale, top + drill.h * scale], [left, top + drill.h * scale], [left, top]], '#e5f7ed', 2);
    for (const [x, y, w, h] of drill.doelen || []) {
      const [gx, gy] = from([x, y]);
      ctx.fillStyle = '#fff';
      ctx.fillRect(gx - w * scale / 2, gy - h * scale / 2, w * scale, h * scale);
    }
    text(ctx, `${drill.naam} · ${drill.w} × ${drill.h} m`, 14, 26, '#16233b', Math.round(18 * Math.min(k, 1.6)));
    for (const p of drill.pijlen || []) arrow([from(p.van), from(p.naar)], kleur[p.soort] || kleur.loop, 3.5 * Math.min(k, 1.5), p.soort === 'pass' ? [7, 5] : []);
    const colors = {a:'#164c84', v:'#873b11', n:'#5b5f66', k:'#1f6f4a'};
    for (const [team, x, y, label = ''] of drill.spelers) {
      const [cx, cy] = from([x, y]);
      ctx.beginPath();
      ctx.arc(cx, cy, 11 * k, 0, 2 * Math.PI);
      ctx.fillStyle = colors[team];
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (label) text(ctx, label, cx, cy + 4.6 * k, '#fff', Math.round(13 * k), 'center');
    }
    if (drill.bal) {
      const [bx, by] = from(drill.bal);
      ctx.beginPath();
      ctx.arc(bx, by, 6 * k, 0, 2 * Math.PI);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = '#182a40';
      ctx.stroke();
    }
    rectangle = null;
  }

  function draw(sport, id, actors, routes, selected, editing, pass, extra = {}) {
    if (extra.drill) return drawDrill(extra.drill);
    const k = factor();
    // extra.zoom = {x0, y0, x1, y1} in meter: alleen dat deel van het veld in beeld. Shirts en tekst blijven even groot,
    // zodat spelers die dicht bij elkaar staan uit elkaar komen. Zonder zoom: het hele veld.
    const z = extra.zoom || {x0: 0, y0: 0, x1: sport.length, y1: sport.width};
    const scale = Math.min((width - 72) / (z.x1 - z.x0), (height - 75) / (z.y1 - z.y0));
    const left = (width - (z.x1 - z.x0) * scale) / 2 - z.x0 * scale;
    const top = (height - (z.y1 - z.y0) * scale) / 2 - z.y0 * scale;
    const from = ({x, y}) => [left + x * scale, top + y * scale];
    rectangle = {left, top, scale};
    const warm = ['basketbal','handbal','korfbal'].includes(id);
    const field = warm ? '#eccb9c' : id === 'volleybal' ? '#e7aa8d' : '#2f725b';
    const mark = warm || id === 'volleybal' ? '#395169' : '#e5f7ed';
    const {length: l, width: w} = sport;
    const mx = l / 2, my = w / 2;
    const stroke = (points, color = mark, size = 2, dash = []) => line(ctx, points.map(([x, y]) => from({x, y})), color, size, dash);
    const box = (x, y, a, b) => stroke([[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]]);
    const arc = (x, y, r, a = 0, b = 2 * Math.PI, dash = []) => {
      ctx.beginPath();
      ctx.arc(...from({x,y}), r * scale, a, b);
      ctx.strokeStyle = mark;
      ctx.lineWidth = 2.2;
      ctx.setLineDash(dash);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    ctx.fillStyle = warm ? '#f3e5d1' : id === 'volleybal' ? '#e3ecf1' : '#dceae6';
    ctx.fillRect(0,0,width,height);
    ctx.fillStyle = field;
    ctx.fillRect(left,top,l * scale,w * scale);
    for (let strip = 0; strip < 10; strip++) {
      ctx.fillStyle = strip % 2 ? '#ffffff0d' : '#102b4408';
      ctx.fillRect(left + strip * l * scale / 10,top,l * scale / 10,w * scale);
    }
    if (warm) {
      for (let y = .4; y < w; y += .42) stroke([[0,y],[l,y]], '#512d1a13', .8);
    }
    box(0,0,l,w);
    if (id === 'volleybal') {
      stroke([[mx-3,0],[mx-3,w]]);
      stroke([[mx+3,0],[mx+3,w]]);
      stroke([[mx,-.65],[mx,w+.65]], '#233551', 5);
      stroke([[mx,-.58],[mx,w+.58]], '#e6f4ff', 1.5, [3,4]);
      for (const y of [-.65,w+.65]) text(ctx, '●', ...from({x:mx,y:y+.13}), '#233551', 15,'center');
      [[.14,.81],[.41,.81],[.41,.5],[.41,.19],[.14,.19],[.14,.5]].forEach(([x,y], i) => {
        for (const [px,py] of [[x,y],[1-x,1-y]]) text(ctx, String(i+1), ...from({x:px*l,y:py*w+.56}), '#39455a', 14,'center');
      });
    } else {
      stroke([[mx,0],[mx,w]]);
      // Middencirkel: voetbal 9,15 m; basketbal 1,8 m; handbal: de aftrapcirkel van de IHF (4 m doorsnede, dus straal 2 m).
      arc(mx,my,id === 'voetbal' ? 9.15 : id === 'hockey' || id === 'korfbal' ? .4 : id === 'handbal' ? 2 : 1.8);
      for (const sign of [1,-1]) {
        const gx = sign === 1 ? 0 : l;
        const x = delta => gx + delta * sign;
        if (id === 'voetbal') {
          box(gx,my-20.16,16.5*sign,40.32);
          box(gx,my-9.16,5.5*sign,18.32);
          box(gx,my-3.66,-2*sign,7.32);
          const angle = Math.acos(5.5 / 9.15);
          arc(x(11),my,.3);
          arc(x(11),my,9.15,sign === 1 ? -angle : Math.PI-angle,sign === 1 ? angle : Math.PI+angle);
        }
        if (id === 'hockey' || id === 'handbal') {
          const half = id === 'hockey' ? 1.83 : 1.5;
          const radius = id === 'hockey' ? 14.63 : 6;
          const end = sign === 1 ? 0 : Math.PI;
          if (sign === 1) {
            arc(gx,my-half,radius,-Math.PI/2,end);
            arc(gx,my+half,radius,end,Math.PI/2);
          } else {
            arc(gx,my-half,radius,end,3*Math.PI/2);
            arc(gx,my+half,radius,Math.PI/2,end);
          }
          stroke([[x(radius),my-half],[x(radius),my+half]]);
          box(gx,my-half,-.9*sign,2*half);
          if (id === 'hockey') stroke([[x(22.9),0],[x(22.9),w]]);
          else {
            const dash = [6, 5];
            const delta = Math.min(Math.PI / 2, Math.asin((my-half)/9));
            if (sign === 1) {
              arc(gx,my-half,9,-delta,0,dash);
              arc(gx,my+half,9,0,delta,dash);
            } else {
              arc(gx,my-half,9,Math.PI,Math.PI+delta,dash);
              arc(gx,my+half,9,Math.PI-delta,Math.PI,dash);
            }
            stroke([[x(9),my-half],[x(9),my+half]],mark,2,dash);
            // 7-meterlijn: 1 m lang, op 7 m van de doellijn, midden voor het doel.
            stroke([[x(7),my-.5],[x(7),my+.5]],mark,3);
            // 4-meterstreep van de keeper: in het echt 15 cm; iets langer getekend (0,6 m) zodat hij zichtbaar is.
            stroke([[x(4),my-.3],[x(4),my+.3]],mark,3);
          }
        }
        if (id === 'korfbal') {
          // Paal op l/6 van de eindlijn, strafworppunt 2,5 m ervoor (richting midden), strafworpgebied en vrije worpgebied (r 2,5 m).
          const paal = l / 6, punt = paal + 2.5;
          arc(x(punt),my,2.5,0,2*Math.PI,[5,4]);
          arc(x(paal),my,2.5,sign === 1 ? Math.PI/2 : -Math.PI/2,sign === 1 ? 3*Math.PI/2 : Math.PI/2);
          for (const y of [my-2.5,my+2.5]) stroke([[x(paal),y],[x(punt),y]]);
          stroke([[x(punt),my-.35],[x(punt),my+.35]], mark, 4);
          ctx.beginPath();
          ctx.arc(...from({x:x(paal),y:my}),Math.max(5, .3 * scale),0,2*Math.PI);
          ctx.fillStyle = '#f2c230';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#5b4300';
          ctx.stroke();
        }
        if (id === 'basketbal') {
          box(gx,my-2.45,5.8*sign,4.9);
          arc(x(5.8),my,1.8,sign === 1 ? -Math.PI/2 : Math.PI/2,sign === 1 ? Math.PI/2 : 3*Math.PI/2);
          const angle = Math.asin(6.6 / 6.75);
          arc(x(1.575),my,6.75,sign === 1 ? -angle : Math.PI-angle,sign === 1 ? angle : Math.PI+angle);
          const join = 1.575 + Math.sqrt(6.75 ** 2 - 6.6 ** 2);
          for (const y of [my-6.6,my+6.6]) stroke([[gx,y],[x(join),y]]);
          stroke([[x(1.2),my-.9],[x(1.2),my+.9]], '#2b405b', 4);
          arc(x(1.575),my,.23);
        }
      }
    }
    if (!extra.zoom) {
      text(ctx,'TEAM A',left,top-12,'#17436e',Math.round(19 * Math.min(k, 1.5)));
      text(ctx,'TEAM B',left + l * scale,top-12,'#813806',Math.round(19 * Math.min(k, 1.5)),'right');
    }
    if (extra.zones) {
      const layout = zoneLayout(id);
      const dashColor = warm || id === 'volleybal' ? '#16233b99' : '#ffffffcc';
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, top, l * scale, w * scale);
      ctx.clip();
      for (const [a, b] of layout.lines) line(ctx, [from({x:a[0],y:a[1]}), from({x:b[0],y:b[1]})], dashColor, 2, [8, 6]);
      for (const c of layout.circles) {
        ctx.beginPath();
        ctx.arc(...from(c), c.r * scale, 0, 2 * Math.PI);
        ctx.strokeStyle = dashColor;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
      const marked = new Set(extra.zoneMarks ? Object.keys(extra.zoneMarks).map(Number) : []);
      const players = Object.values(actors).map(from);
      // Zoek per vak een plek voor het label die zo ver mogelijk van de spelers af ligt.
      const spots = layout.labels.map((spot, i) => {
        let best = from(spot), score = -Infinity;
        for (let gx = 1; gx < 30; gx++) for (let gy = 1; gy < 20; gy++) {
          const p = {x: gx * l / 30, y: gy * w / 20};
          if (zoneOf(id, p) !== i) continue;
          const [px, py] = from(p);
          const near = Math.min(90, ...players.map(([ax, ay]) => Math.hypot((ax - px) * .8, ay - py)));
          const value = near - Math.hypot(p.x - spot.x, p.y - spot.y) * scale * .08;
          if (value > score) { score = value; best = [px, py]; }
        }
        return best;
      });
      layout.labels.forEach((spot, i) => {
        const [x, y] = spots[i];
        const counts = extra.zones.counts?.[i];
        const mark = extra.zoneMarks?.[i];
        if (mark) {
          ctx.beginPath();
          ctx.arc(x, y, 30 * k, 0, 2 * Math.PI);
          ctx.fillStyle = mark === 'fout' ? '#b3261e33' : mark === 'goed' ? '#17703f40' : '#ffffff55';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = mark === 'fout' ? kleur.fout : mark === 'goed' ? kleur.goed : '#16233b';
          ctx.stroke();
        }
        if (counts && (counts.a || counts.b)) {
          const tint = counts.verschil > 0 ? '#17703f' : counts.verschil < 0 ? '#b3261e' : '#334155';
          const sign = counts.verschil > 0 ? ' +' + counts.verschil : counts.verschil < 0 ? ' −' + -counts.verschil : ' =';
          badge(`${counts.a}–${counts.b}${sign}`, x, y, tint, k);
        } else if (extra.zones.namen && !marked.has(i)) {
          badge(String(i + 1), x, y, '#16233b', k * .9, '#ffffffcc');
        }
      });
    }
    const pos = ref => typeof ref === 'string' ? from(actors[ref]) : from({x: ref[0] * l, y: ref[1] * w});
    // Hulplijnen: {x} is een lijn dwars over het veld (bijvoorbeeld de grens van de druk), {y} een lijn in de lengte (de helplijn).
    // {van, naar}: een stippellijn tussen twee spelers of punten (korfbal: van de aanvaller naar de paal).
    for (const h of extra.lijnen || []) {
      if (h.van && (typeof h.van !== 'string' || actors[h.van]) && (typeof h.naar !== 'string' || actors[h.naar])) {
        line(ctx, [pos(h.van), pos(h.naar)], '#3f245d', 2 * Math.min(k, 1.6), [6, 6]);
        continue;
      }
      if (h.van) continue;
      const [a, b] = h.x != null ? [from({x: h.x * l, y: 0}), from({x: h.x * l, y: w})] : [from({x: 0, y: h.y * w}), from({x: l, y: h.y * w})];
      line(ctx, [a, b], '#ffffffcc', 6 * Math.min(k, 1.6));
      line(ctx, [a, b], '#3f245d', 2.5 * Math.min(k, 1.6), [12, 7]);
      if (h.label) badge(h.label, h.x != null ? a[0] : a[0] + (b[0] - a[0]) * .3, h.x != null ? a[1] + 14 * Math.min(k, 1.6) : a[1] - 14 * Math.min(k, 1.6), '#3f245d', Math.min(k, 1.6));
    }
    for (const group of extra.linies || []) {
      const pts = group.filter(key => actors[key]).map(key => from(actors[key])).sort((a, b) => a[1] - b[1]);
      if (pts.length > 1) { line(ctx, pts, '#ffffffaa', 8 * Math.min(k, 1.6)); line(ctx, pts, group[0][0] === 'A' ? '#164c84' : '#873b11', 3 * Math.min(k, 1.6), [10, 6]); }
    }
    for (const tri of extra.driehoeken || []) {
      const pts = tri.filter(key => actors[key]).map(key => from(actors[key]));
      if (pts.length === 3) {
        ctx.beginPath();
        pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
        ctx.closePath();
        ctx.fillStyle = '#ffe9a855';
        ctx.fill();
        ctx.strokeStyle = '#ffd25e';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }

    for (const [actor, route] of Object.entries(routes)) {
      if (route.length < 2) continue;
      const coords = route.map(from);
      const color = actor === 'bal' ? '#3f245d' : actor[0] === 'A' ? '#154f88' : '#822f19';
      line(ctx, coords, '#fff', 7);
      line(ctx, coords, color, 3.5, actor === 'bal' ? [6,4] : []);
      const [x,y] = coords.at(-1), [px,py] = coords.at(-2);
      const angle = Math.atan2(y-py,x-px);
      line(ctx, [[x-12*Math.cos(angle-.46),y-12*Math.sin(angle-.46)],[x,y],[x-12*Math.cos(angle+.46),y-12*Math.sin(angle+.46)]], color, 4);
    }
    if (pass) {
      line(ctx, pass.map(from), '#fff', 7);
      line(ctx, pass.map(from), '#49206a', 3, [3,5]);
    }
    const items = Object.entries(actors).sort(([a],[b]) => Number(a === selected) - Number(b === selected));
    // Op een smal scherm en bij de kleine velden (veel spelers dicht op elkaar) tekenen we nummers in rondjes.
    const round = k > 1.35 || id === 'handbal' || id === 'basketbal' || id === 'korfbal';
    const nadruk = new Set(extra.nadruk || []);
    for (const [actor, p] of items) {
      const [x,y] = from(p);
      const marked = extra.spelerMarks?.[actor];
      if (actor === selected || nadruk.has(actor) || marked) {
        ctx.beginPath();
        ctx.arc(x,y,(round ? 17 : 21) * k,0,2*Math.PI);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.strokeStyle = marked === 'goed' ? kleur.goed : marked === 'fout' ? kleur.fout : nadruk.has(actor) && actor !== selected ? '#c98a00' : '#172d44';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      if (actor === 'bal') {
        ctx.beginPath();
        ctx.arc(x,y,7 * k,0,2*Math.PI);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#182a40';
        ctx.lineWidth = 2;
        ctx.stroke();
        text(ctx,'•',x,y+5 * k,'#182a40',Math.round(14 * k),'center');
        continue;
      }
      const fill = kleur[actor[0]];
      if (round) {
        ctx.beginPath();
        ctx.arc(x,y,11.5 * k,0,2*Math.PI);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        text(ctx,actor.slice(1),x,y+4.7 * k,'#fff',Math.round(13.5 * k),'center');
      } else {
        const outline = [[-7,-11],[-12,-10],[-18,-3],[-13,3],[-9,0],[-9,12],[9,12],[9,0],[13,3],[18,-3],[12,-10],[7,-11],[4,-7],[-4,-7]];
        ctx.beginPath();
        outline.forEach(([dx,dy], i) => i ? ctx.lineTo(x+dx*k,y+dy*k) : ctx.moveTo(x+dx*k,y+dy*k));
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        text(ctx,actor.slice(1),x,y+6 * k,'#fff',Math.round(14 * k),'center');
      }
      if (extra.geslacht?.[actor]) {
        // Korfbal: een klein label D (dame) of H (heer) boven het shirt; links bij blauw, rechts bij oranje, zodat twee tegenstanders vlak bij elkaar elk een zichtbaar label houden.
        const gx2 = x + (actor[0] === 'A' ? -1 : 1) * (round ? 11 : 14) * k, gy2 = y - (round ? 11 : 12) * k;
        ctx.beginPath();
        ctx.arc(gx2, gy2, 7.5 * Math.min(k, 1.5), 0, 2 * Math.PI);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = fill;
        ctx.stroke();
        text(ctx, extra.geslacht[actor], gx2, gy2 + 3.8 * Math.min(k, 1.5), '#16233b', Math.round(10.5 * Math.min(k, 1.5)), 'center');
      }
      if (extra.rollen?.[actor]) badge(extra.rollen[actor], x, y + (round ? 22 : 24) * k, fill, Math.min(k, 1.4) * .85);
    }
    // Pijlen komen bovenop de spelers, maar beginnen net naast het shirt zodat het nummer leesbaar blijft.
    for (const p of extra.pijlen || []) {
      let [a, b] = [pos(p.van), pos(p.naar)];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const gap = (round ? 14 : 18) * k;
      if (typeof p.van === 'string' && len > gap * 2) a = [a[0] + (b[0] - a[0]) * gap / len, a[1] + (b[1] - a[1]) * gap / len];
      if (typeof p.naar === 'string' && len > gap * 2) b = [b[0] - (b[0] - a[0]) * gap / len, b[1] - (b[1] - a[1]) * gap / len];
      arrow([a, b], kleur[p.soort] || kleur.loop, 4 * Math.min(k, 1.5), p.soort === 'pass' ? [8, 6] : [], '', Math.min(k, 1.6));
    }
    for (const p of extra.pijlen || []) if (p.label) {
      const [a, b] = [pos(p.van), pos(p.naar)];
      badge(p.label, a[0] + (b[0] - a[0]) * .6, a[1] + (b[1] - a[1]) * .6 - 14 * Math.min(k, 1.6), kleur[p.soort] || kleur.loop, Math.min(k, 1.6));
    }
    if (editing) text(ctx, 'Route tekenen', left, height - 11, '#16233b', 20);
  }

  return {...stage, draw, factor, rect: () => rectangle, toField(event) {
    const rect = view.getBoundingClientRect();
    if (!rectangle) return {x: NaN, y: NaN, hitRadius: 0};
    const {left, top, scale} = rectangle;
    return {x: ((event.clientX - rect.left) / rect.width * width - left) / scale,
      y: ((event.clientY - rect.top) / rect.height * height - top) / scale, hitRadius: 28 * factor() / scale};
  }};
}
