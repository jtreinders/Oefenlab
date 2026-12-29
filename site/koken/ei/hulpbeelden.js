/* Animaties onder de hulpknoppen van Het ei (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, pijl, mens, rij, maak, INKT, BLAUW, ORANJE, HUID, GRIJS} = globalThis.SceneBeeld;
const WOL = '#a65c8a', reeks = (n, g) => Array.from({length: n}, (_, i) => g(i));

/* Een bol wol die uitrolt tot een draad. */
maak('ei-wol', {naam: 'Een bol wol rolt uit tot een lange draad', h: 170, scenes: [
  ['Een bol wol is een lange draad, opgerold tot een propje. Zo zit eiwit in een rauw ei.', {r: 42, x: 80, d: 0}],
  ['Trek en schud eraan. De bol rolt uit. Dat doet warmte met eiwit.', {r: 24, x: 200, d: 1}],
  ['Er ligt nu een lange draad. Het is nog steeds dezelfde wol.', {r: 0, x: 300, d: 1.9}]],
teken: s => P(`M${80} 128` + reeks(24, i => `Q${80 + (s.x - 80) * (i + .5) / 24} ${128 + (i % 2 ? 7 : -7) * Math.min(1, s.d)} ${80 + (s.x - 80) * (i + 1) / 24} 128`).join(''), {r: WOL, d: 5}) + (s.r > 3 ? C(s.x, 128 - s.r, s.r, {k: '#e2b3d0'}) + rij(4, i => P(`M${s.x - s.r * .8} ${128 - s.r + (i - 1.5) * s.r * .35}Q${s.x} ${128 - s.r * 1.5 + (i - 1.5) * s.r * .35} ${s.x + s.r * .8} ${128 - s.r + (i - 1.5) * s.r * .35}`, {r: WOL, d: 3})) : '')});

/* Een netwerk houdt water vast, net als een spons. */
maak('ei-spons', {naam: 'Een spons houdt water vast', h: 190, scenes: [
  ['Giet water op een tafel. Het loopt alle kanten op.', {plas: 1, spons: 0, nat: 0}],
  ['Giet water op een spons. Het water blijft tussen de draden zitten.', {plas: 0, spons: 1, nat: .7}],
  ['In een gestold ei is het netwerk van eiwit de spons. Het water is er nog, maar het stroomt niet weg.', {plas: 0, spons: 1, nat: 1}]],
teken: s => L(20, 160, 340, 160, {d: 4}) + P(`M${180 - 130 * s.plas} 159Q180 ${159 - 16 * s.plas} ${180 + 130 * s.plas} 159Z`, {k: '#9cc2ea', r: BLAUW, v: s.plas}) + R(110, 80, 140, 78, {k: '#f7e08a', v: s.spons, rx: 12}) + rij(22, i => C(122 + (i * 37) % 118, 92 + (i * 23) % 56, 5 + i % 3, {k: i / 22 < s.nat ? '#6aa5e0' : '#fff', d: 1.4, v: s.spons})) + (s.plas > .5 || s.nat < .9 ? rij(3, i => P(`M${166 + 14 * i} 26v18`, {r: BLAUW, d: 4})) : '')});

/* Boter en suiker: elke stof heeft een eigen temperatuur. */
maak('ei-smelt', {naam: 'Boter smelt eerder dan suiker', h: 190, scenes: [
  ['Leg boter en suiker in een koude pan. Er gebeurt niets.', {b: 0, s: 0, vuur: 0}],
  ['Zet het vuur aan. De boter smelt al snel. De suiker blijft hard.', {b: 1, s: 0, vuur: .5}],
  ['Pas veel later smelt ook de suiker. Elke stof heeft een eigen temperatuur. Bij de eiwitten in een ei is dat ook zo.', {b: 1, s: 1, vuur: 1}]],
teken: s => P('M50 120H300V146Q300 154 290 154H60Q50 154 50 146Z', {k: GRIJS}) + L(300, 128, 350, 118, {d: 8}) + P(`M${100 - 28 * s.b} 120V${84 + 28 * s.b}H${140 + 28 * s.b}V120Z`, {k: '#ffd86b'}) + T(120, 70, 'boter') + rij(6, i => R(206 + 14 * (i % 3) - 6 * s.s, 92 + 14 * Math.floor(i / 3) + (1 - Math.floor(i / 3)) * 20 * s.s, 13 + 5 * s.s, 13 - 5 * s.s, {k: s.s > .5 ? '#e2a14a' : '#fff', rx: 2, d: 1.6})) + T(228, 78, 'suiker') + rij(5, i => P(`M${100 + 38 * i} 180q-9 -12 0 -${14 + 8 * s.vuur}q9 12 0 ${14 + 8 * s.vuur}z`, {k: '#f08a3c', r: ORANJE, d: 1.4, v: s.vuur}))});

/* Emmers doorgeven: warmte komt laat aan bij het midden. */
maak('ei-emmers', {naam: 'Een rij mensen geeft een warme steen door', h: 190, scenes: [
  ['Een rij mensen staat naast een vuur. De eerste krijgt een warme steen.', {x: 70, v: 1}],
  ['Zij geven de steen door. De tweede heeft hem al, de laatste nog niet.', {x: 150, v: 1}],
  ['De laatste krijgt de warmte pas veel later. In een ei is het midden van de dooier de laatste.', {x: 310, v: 1}]],
teken: s => P('M24 160q-14 -26 4 -46q2 14 10 18q0 -20 8 -30q14 28 4 58z', {k: '#f08a3c', r: ORANJE}) + rij(4, i => mens({x: 76 + 78 * i, y: 162, k: s.x >= 60 + 78 * i ? ORANJE : BLAUW, arm: [70, 80]})) + C(s.x + 28, 122, 10, {k: '#d9472b'}) + L(10, 164, 350, 164, {d: 3}) + T(76, 184, 'buitenkant', {m: 14}) + T(310, 184, 'midden', {m: 14})});

/* Zwavel uit het wit en ijzer uit de dooier komen elkaar tegen op de grens. */
maak('ei-grens', {naam: 'IJzer en zwavel ontmoeten elkaar op de grens', h: 180, scenes: [
  ['Links het wit met zwavel. Rechts de dooier met ijzer. Ze raken elkaar niet.', {z: 0, f: 0, g: 0}],
  ['Door lang verhitten komt zwavel los. Het trekt naar de dooier toe.', {z: 1, f: 0, g: 0}],
  ['Op de grens ontmoet zwavel het ijzer. Daar ontstaat grijsgroen ijzersulfide.', {z: 1, f: 1, g: 1}]],
teken: s => R(10, 16, 170, 130, {k: '#fdfdf6', rx: 0}) + R(180, 16, 170, 130, {k: '#f6d568', rx: 0}) + R(170, 16, 20, 130, {k: '#7e8f69', r: false, v: s.g * .9, rx: 0}) + rij(5, i => C(40 + (i % 2) * 30 + (110 - (i % 2) * 30) * s.z, 32 + 24 * i, 11, {k: '#f1d03a'}) + T(40 + (i % 2) * 30 + (110 - (i % 2) * 30) * s.z, 37 + 24 * i, 'S', {m: 14, halo: false})) + rij(5, i => C(310 - (i % 2) * 34 - (102 - (i % 2) * 34) * s.f, 32 + 24 * i, 12, {k: '#d9824f'}) + T(310 - (i % 2) * 34 - (102 - (i % 2) * 34) * s.f, 37 + 24 * i, 'Fe', {m: 14, halo: false})) + T(95, 168, 'wit') + T(265, 168, 'dooier')});

/* Een kring kinderen houdt een grote bal vast. */
maak('ei-kring', {naam: 'Een kring houdt een ballon vast', h: 200, scenes: [
  ['Kinderen staan in een kring om een grote ballon. Ze geven elkaar een hand.', {los: 0, r: 46, vet: 0}],
  ['Zolang de kring dicht is, blijft de ballon op zijn plek. Zo houdt eiwit een luchtbel vast.', {los: 0, r: 46, vet: 0}],
  ['Er dringen anderen tussen die geen hand geven. De kring gaat open. Dat doet vet uit de dooier.', {los: 1, r: 46, vet: 1}]],
teken: s => C(180 + 70 * s.los, 100 - 50 * s.los, s.r * (1 - .3 * s.los), {k: '#d9ebfb'}) + rij(9, i => { const h = i * 2 * Math.PI / 9, g = i === 7 || i === 8 ? s.vet : 0, a = 74 + 14 * g, x = 180 + a * Math.cos(h), y = 100 + a * Math.sin(h), h2 = (i + 1) * 2 * Math.PI / 9; return (g > .3 || (i === 6 && s.vet > .3) ? '' : L(x, y, 180 + 74 * Math.cos(h2), 100 + 74 * Math.sin(h2), {r: INKT, d: 4})) + C(x, y, 12, {k: g > .5 ? '#f5b73a' : HUID}); })});

/* Rauwe vis in limoensap: zuur rolt eiwit uit, zonder warmte. */
maak('ei-zuur', {naam: 'Rauwe vis wordt wit in limoensap', h: 180, scenes: [
  ['Een stukje rauwe vis is glazig. Je kunt er een beetje doorheen kijken.', {w: 0, d: 0}],
  ['Druppel er limoensap over. Het zuur trekt langzaam de vis in.', {w: .4, d: 1}],
  ['De vis wordt wit en stevig. Het eiwit is uitgerold. Bacteriën kunnen nog leven.', {w: 1, d: 0}]],
teken: s => P('M70 126Q90 84 180 82T300 122Q250 142 180 140T70 126Z', {k: `rgb(255,${Math.round(196 + 54 * s.w)},${Math.round(176 + 66 * s.w)})`}) + rij(4, i => P(`M${120 + 42 * i} 90q14 20 0 44`, {r: '#c98a78', d: 2})) + R(40, 142, 290, 10, {k: '#fff'}) + (s.d > .1 ? rij(4, i => P(`M${130 + 34 * i} ${46 + 8 * (i % 2)}q-7 12 0 14q7 -2 0 -14z`, {k: '#cfe58a', d: 1.4, v: s.d})) + C(180, 22, 17, {k: '#a9cf4a', v: s.d}) : '') + (s.w > .9 ? rij(3, i => C(140 + 40 * i, 112, 5, {k: '#7d8b55', d: 1.4}) + P(`M${145 + 40 * i} 112q8 -5 12 0`, {r: '#7d8b55'})) : '')});
