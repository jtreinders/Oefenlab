/* Tekent één beeldvlak van Sportbewegingen: vloer, sporter, meetlijnen en hulpbeelden.
   paintScene geeft de schermposities van gewrichten en spieren terug, voor de aanwijsvragen. */
import {release} from './model.js';
import {drawAthlete, drawFront, jointPoint, muscleShape, label} from './lichaam.js';
import {muscles, joints} from './anatomie.js';

const ink = '#16233b';
const blue = '#1f4e96';
const green = '#0f6b54';
const warm = '#9a3c0c';
let K = 1;

export function line(ctx, points, color, width = 1, dash = []) {
  if (!points.length) return;
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
}

export function text(ctx, value, x, y, color = ink, size = 15, align = 'left') {
  ctx.font = `700 ${Math.round(size*K)}px "Atkinson Hyperlegible", sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.strokeText(value, x, y);
  ctx.fillStyle = color; ctx.fillText(value, x, y);
}

export function arrow(ctx, a, b, color, width = 3.5) {
  if (Math.hypot(b[0]-a[0], b[1]-a[1]) < 4) return;
  line(ctx, [a, b], color, width);
  const angle = Math.atan2(b[1]-a[1], b[0]-a[0]);
  ctx.beginPath(); ctx.moveTo(...b);
  ctx.lineTo(b[0]-11*Math.cos(angle-.45), b[1]-11*Math.sin(angle-.45));
  ctx.lineTo(b[0]-11*Math.cos(angle+.45), b[1]-11*Math.sin(angle+.45));
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
}

/* Krachtenschaal zoals in Druk: een vast lijntje met het aantal newton (1, 2 of 5 × 10^n). pxN = pixels per newton. */
function forceScale(ctx, right, y, pxN) {
  const m = 10**Math.floor(Math.log10(60/pxN));
  const n = [5, 2, 1].map(k => k*m).find(v => v*pxN <= 60 + 1e-9), px = n*pxN;
  const value = `${n.toLocaleString('nl-NL').replace(/\./g,'\u00a0')} N`;
  text(ctx, value, right, y + 5, ink, 13, 'right');
  const x = right - ctx.measureText(value).width - 9 - px;
  for (const [color, width] of [['#fff', 6], [ink, 2.5]]) {
    line(ctx, [[x, y], [x + px, y]], color, width);
    line(ctx, [[x, y - 5], [x, y + 5]], color, width);
    line(ctx, [[x + px, y - 5], [x + px, y + 5]], color, width);
  }
}

export function dot(ctx, x, y, r, color) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 2*Math.PI); ctx.fillStyle = color; ctx.fill();
}

function angleMark(ctx, F, a, b, c, scale) {
  const [x, y] = F(b), [ax, ay] = F(a), [cx, cy] = F(c);
  const start = Math.atan2(ay-y, ax-x), end = Math.atan2(cy-y, cx-x);
  const diff = Math.atan2(Math.sin(end-start), Math.cos(end-start));
  const r = Math.max(14, scale*.12);
  ctx.beginPath(); ctx.arc(x, y, r, start, start+diff, diff < 0);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = warm; ctx.lineWidth = 2.5; ctx.stroke();
  // Alleen de boog: het beeld toont geen exacte lesgetallen (besluit JT 13-12-2026).
}

const fitHeight = {lopen:2.05, springen:2.75, werpen:2.45, kracht:2.1, balans:2.1, voor:1.95};
const zoomTarget = {
  voet: pose => {const l=pose.legs[0]; return {x:(l.ankle.x+l.toe.x)/2, y:(l.ankle.y+l.toe.y)/2+.05};},
  knie: pose => pose.legs[0].knee,
  heup: pose => ({x:(pose.hip.x*2+pose.shoulder.x)/3, y:(pose.hip.y*2+pose.shoulder.y)/3}),
  schouder: pose => ({x:(pose.shoulder.x*2+pose.arms[0].elbow.x)/3, y:(pose.shoulder.y*2+pose.arms[0].elbow.y)/3})
};
export const zoomNames = {heel:'Hele lichaam', voet:'Voet en enkel', knie:'Knie', heup:'Heup en romp', schouder:'Schouder en arm'};

export function camera(width, height, id, pose, zoom = 'heel', config = {}) {
  const tall = id === 'springen' ? 2.15 + (config.height || .35) : fitHeight[id] || 2.1;
  const centerX = id === 'werpen' ? .2 : id === 'lopen' ? pose.hip.x + .05 : id === 'balans' ? .05 : 0;
  const span = id === 'werpen' ? 2.1 : id === 'lopen' ? 1.75 : id === 'voor' ? 1.1 : 1.7;
  const base = Math.min(.9*height/tall, width/span);
  if (zoom === 'heel' || !zoomTarget[zoom]) {
    const s = base;
    const wy = (.46*height)/s;
    return {scale:s, F:p => [width/2 + (p.x-centerX)*s, height/2 - (p.y-wy)*s + 0], ground: height*.96};
  }
  const s = base*2.6;
  const target = id === 'voor' ? {x:0, y:pose.legs[0].knee.y} : zoomTarget[zoom](pose);
  return {scale:s, F:p => [width/2 + (p.x-target.x)*s, height/2 - (p.y-target.y)*s], ground: height/2 + target.y*s};
}

function floor(ctx, width, height, F, scale, shift = 0) {
  ctx.fillStyle = '#f5f9fc'; ctx.fillRect(0, 0, width, height);
  const [, gy] = F({x:0, y:0});
  const step = .25*scale;
  if (step > 6) {
    const [ox] = F({x:0, y:0});
    for (let x = ((ox - shift*scale) % step + step) % step; x < width; x += step) line(ctx, [[x, 0], [x, Math.min(gy, height)]], '#dde8f0', 1);
    for (let y = gy - step; y > 0; y -= step) line(ctx, [[0, y], [width, y]], '#dde8f0', 1);
  }
  if (gy < height) {
    ctx.fillStyle = '#d6e2e5'; ctx.fillRect(0, gy, width, height-gy);
    line(ctx, [[0, gy], [width, gy]], '#365166', 2.5);
    const hatch = .15*scale;
    for (let i = -hatch*2; i < width + hatch*2; i += hatch) {
      const x = i - ((shift*scale) % hatch);
      line(ctx, [[x, gy], [x - hatch*.6, gy + hatch*.8]], '#9fb4bd', 1.2);
    }
  }
}

function bar(ctx, F, r, scale) {
  const [x, y] = F(r.bar);
  const plate = Math.max(10, scale*.22);
  line(ctx, [[x - plate*1.1, y], [x + plate*1.1, y]], ink, Math.max(3, scale*.025));
  for (const d of [-.55, .55]) {
    ctx.fillStyle = '#263c50'; ctx.fillRect(x + d*plate - plate*.13, y - plate*.5, plate*.26, plate);
  }
}

function topView(ctx, x, y, chain) {
  const r = 30*K;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r+6, 0, 2*Math.PI); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill();
  ctx.strokeStyle = '#b8c8d4'; ctx.lineWidth = 1; ctx.stroke();
  arrow(ctx, [x + r - 4, y + r + 2], [x + r + 22, y + r + 2], ink, 2);
  const bar = (deg, color, w, len) => {
    const a = deg*Math.PI/180;
    // 90° = zijwaarts (lijn wijst naar het doel), 0° = borst naar het doel (lijn dwars)
    const dx = Math.sin(a)*len, dy = Math.cos(a)*len;
    line(ctx, [[x - dx, y - dy], [x + dx, y + dy]], color, w);
  };
  bar(chain.heupHoek, green, 6, r*.75);
  bar(chain.schouderHoek, '#684086', 4, r);
  ctx.restore();
  text(ctx, 'Bovenaanzicht', x, y - r - 12, ink, 12, 'center');
}

/* Teken de sporter met alles wat erbij hoort. Geeft posities terug voor markeringen. */
export function paintScene(scene, id, r, opts) {
  const {ctx, width, height} = scene;
  const {config, path, zoom = 'heel', showMuscles, showJoints, lines, act, numbers = [], front, ghost, hideLabels} = opts;
  const cam = camera(width, height, front ? 'voor' : id, r.pose, zoom, config);
  const {F, scale} = cam;
  K = Math.min(1.1, Math.max(.68, scale/170));
  floor(ctx, width, height, F, scale, id === 'lopen' ? r.distance : 0);
  if (id === 'kracht' && config.lift === 'squat') bar(ctx, F, r, scale);
  if (front) {
    drawFront(ctx, F, r.pose, scale, {kneeIn:r.kneeIn, active:showMuscles ? act.muscles : {}, load:act.joints, showMuscles, showJoints, numbers, k:K});
    if (lines) {
      for (const s of [-1, 1]) {
        const [x1, y1] = F({x:.12*s, y:r.pose.legs[0].ankle.y}), [x2] = F({x:.12*s, y:0});
        line(ctx, [[x1, F({x:0, y:r.pose.hip.y})[1]], [x2, y1]], green, 2, [5, 5]);
      }
      if (!hideLabels) text(ctx, 'Lijn boven de voet', width/2, height - 10, green, 13, 'center');
    }
  } else {
    if (ghost) drawAthlete(ctx, F, ghost.pose, scale, {ghost:true});
    drawAthlete(ctx, F, r.pose, scale, {active:showMuscles ? act.muscles : {}, load:act.joints, showMuscles, showJoints, numbers, k:K});
  }
  if (id === 'kracht' && config.lift !== 'squat') bar(ctx, F, r, scale);
  const [gx, gy] = F({x:0, y:0});
  if (!front && lines) {
    const pose = r.pose;
    if (id === 'lopen') {
      angleMark(ctx, F, pose.hip, pose.legs[0].knee, pose.legs[0].ankle, scale);
      const ahead = pose.legs.map((l, i) => ({l, i})).filter(({l}) => l.ankle.y < .09 && l.ankle.x > 0);
      const [hx, hy] = F(pose.hip);
      line(ctx, [[hx, hy], [hx, gy]], blue, 2, [5, 5]);
      if (ahead.length) {
        const foot = ahead[0].l.ankle;
        const [fx] = F(foot);
        line(ctx, [[hx, gy - 14], [fx, gy - 14]], blue, 2.5);
        line(ctx, [[fx, gy - 22], [fx, gy - 6]], blue, 2.5);
        if (!hideLabels) text(ctx, 'voet vóór heup', (hx + fx)/2, gy - 26, blue, 13, 'center');
        if (r.phaseKey === 'opvang' || ahead[0].i === 1) {
          const len = Math.min(110, 30 + r.metrics.brake*260);
          arrow(ctx, [fx + 6, gy + 12], [fx + 6 - len, gy + 12], warm, 3);
          if (!hideLabels && gy + 30 < height) text(ctx, 'remkracht (niet op schaal)', fx - len/2, gy + 30, warm, 13, 'center');
        }
      }
    }
    if (id === 'springen') {
      const [cx, cy] = F(r.com);
      dot(ctx, cx, cy, 8, '#fff'); dot(ctx, cx, cy, 5.5, green);
      const unit = scale/170;
      // Eén schaal voor beide pijlen; zo gekozen dat de grootste kracht in beeld past.
      const pxN = 130*unit/(opts.peakForce || r.peakForce);
      const weight = r.gravity*pxN, reaction = r.groundForce*pxN;
      arrow(ctx, [cx + 14, cy], [cx + 14, cy + weight], warm);
      if (!hideLabels) text(ctx, 'zwaartekracht', cx + 20, cy + weight + 4, warm, 13);
      if (reaction > 3) {
        const fx = F(pose.legs[0].ankle)[0] - 18;
        arrow(ctx, [fx, gy], [fx, gy - reaction], blue);
        if (!hideLabels) text(ctx, 'kracht van de vloer', fx - 6, gy - reaction - 6, blue, 13, 'right');
      }
      if (!hideLabels) forceScale(ctx, width - 10, 18, pxN);
      angleMark(ctx, F, pose.hip, pose.legs[0].knee, pose.legs[0].ankle, scale);
    }
    if (id === 'kracht') {
      const [x, y] = F(r.bar), [hipX, hipY] = F(pose.hip), [kneeX, kneeY] = F(pose.legs[0].knee);
      line(ctx, [[x, y], [x, gy]], warm, 2, [5, 5]);
      line(ctx, [[hipX, hipY], [x, hipY]], green, 3);
      line(ctx, [[kneeX, kneeY], [x, kneeY]], blue, 3, [4, 3]);
      if (!hideLabels) {
        text(ctx, 'arm heup', (hipX + x)/2, hipY - 6, green, 13, 'center');
        text(ctx, 'arm knie', (kneeX + x)/2, kneeY + 16, blue, 13, 'center');
      }
    }
    if (id === 'balans') {
      const [a, b] = r.support.map(x => F({x, y:0})[0]);
      ctx.fillStyle = 'rgba(15,107,84,.22)'; ctx.fillRect(a, gy - 3, b - a, 14);
      line(ctx, [[a, gy + 14], [a, gy + 6], [b, gy + 6], [b, gy + 14]], green, 3);
      const [x, y] = F(r.com);
      dot(ctx, x, y, 8, '#fff'); dot(ctx, x, y, 5.5, green);
      line(ctx, [[x, y], [x, gy + 10]], r.margin >= 0 ? green : warm, 2, [5, 5]);
      if (!hideLabels) text(ctx, 'steunvlak', (a + b)/2, Math.min(height - 6, gy + 30), green, 13, 'center');
    }
  }
  if (id === 'werpen') {
    const [bx, by] = F(r.ball);
    if (bx > -10 && bx < width + 10 && by > -10) { dot(ctx, bx, by, Math.max(5, scale*.04), '#fff'); dot(ctx, bx, by, Math.max(3.5, scale*.032), warm); }
    if (!hideLabels) topView(ctx, 12 + 34*K, 44 + 38*K, r.chain);
    // kleine kaart met de hele baan
    const mw = Math.min(150, width*.42), mh = mw*.45, mx = width - mw - 8, my = 8;
    ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.fillRect(mx, my, mw, mh);
    ctx.strokeStyle = '#b8c8d4'; ctx.lineWidth = 1; ctx.strokeRect(mx, my, mw, mh);
    const xmax = 36, ymax = 12;
    const M = p => [mx + 6 + (p.x/xmax)*(mw - 12), my + mh - 6 - (p.y/ymax)*(mh - 16)];
    line(ctx, path.map(M), blue, 2, [4, 3]);
    if (opts.time >= release) { const [x, y] = M(r.ball); dot(ctx, x, y, 3.5, warm); }
  }
  if (!hideLabels) text(ctx, r.phase, 10, 22, ink, 15);
  // posities voor aanwijzen
  const jointsAt = {}, musclesAt = {};
  if (!front) {
    for (const k of Object.keys(joints)) jointsAt[k] = F(jointPoint(r.pose, k));
    for (const k of Object.keys(muscles)) musclesAt[k] = F(muscleShape(r.pose, k).mid);
  }
  return {F, scale, joints:jointsAt, muscles:musclesAt};
}

/* De kinetische keten als kleine grafiek: wanneer is elk lichaamsdeel het snelst? */
export function paintChain(scene, series, t, end) {
  const {ctx, width, height} = scene;
  ctx.fillStyle = '#fbfdff'; ctx.fillRect(0, 0, width, height);
  const left = 8, right = width - 8, top = 22, bottom = height - 8;
  const X = u => left + (right - left)*u/end, Y = v => bottom - (bottom - top)*v;
  line(ctx, [[left, bottom], [right, bottom]], '#50647b', 1.5);
  text(ctx, 'Snelheid per lichaamsdeel', left, 15, ink, 12);
  const colors = {heup:green, romp:'#684086', elleboog:blue, hand:warm};
  for (const [key, points] of Object.entries(series)) line(ctx, points.map(([u, v]) => [X(u), Y(v)]), colors[key], 2.5, key === 'romp' ? [6, 3] : key === 'elleboog' ? [2, 3] : []);
  line(ctx, [[X(t), top], [X(t), bottom]], ink, 1.5, [3, 4]);
  line(ctx, [[X(release), top], [X(release), bottom]], warm, 1, [1, 3]);
}
export const chainColors = {heup:green, romp:'#684086', elleboog:blue, hand:warm};
