/* Animaties onder de hulpknoppen van Sterkteleer (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI} = Math, HOUT = '#d8b98a', rij = (n, g) => Array.from({length: n}, (_, i) => g(i));
const S = {soorten: {
  lijntouw: r => `<path d="M0 0V${f(r.l)}" stroke="#a16207" stroke-width="${f(r.d)}"/>`,
  tas: () => `<path d="M-20 0q20 -30 40 0" fill="none" stroke="${INKT}" stroke-width="3"/><rect x="-26" y="0" width="52" height="40" rx="5" fill="${VAK}" ${RAND}/>`,
  clip: r => `<path d="M0 0L${f(-84 * cos(r.h))} ${f(-84 * sin(r.h))}M0 0L84 0" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><circle r="4" fill="${INKT}"/>`,
  rails: r => `<path d="M-150 0${r.krom ? `C-80 0 -60 ${f(-r.krom)} 0 ${f(-r.krom)}S80 0 150 0` : `H${f(-r.sp / 2)}M${f(r.sp / 2)} 0H150`}" fill="none" stroke="#64748b" stroke-width="10"/>${rij(9, i => `<rect x="${-144 + i * 34}" y="8" width="14" height="10" fill="${HOUT}" ${RAND}/>`).join('')}`,
  boek: r => { const n = 9, h = 7; return rij(n, i => { const y = (i - n / 2) * h, b = 1 + r.z * (i - 4) * .03; return `<path d="M${f(-90 * b)} ${f(y - r.z * 22)}Q0 ${f(y + r.z * 22)} ${f(90 * b)} ${f(y - r.z * 22)}" fill="none" stroke="${i === 4 ? '#17703f' : i < 4 ? '#c2410c' : '#1d4fd8'}" stroke-width="${i === 4 ? 4 : 2.5}"/>`; }).join(''); },
  lat: r => `<path d="M-120 0Q0 ${f(2 * r.z)} 120 0" fill="none" stroke="${INKT}" stroke-width="${f(r.d + 4)}"/><path d="M-120 0Q0 ${f(2 * r.z)} 120 0" fill="none" stroke="${HOUT}" stroke-width="${f(r.d)}"/>`,
  blok: r => `<rect x="${f(-r.b / 2)}" y="${f(-r.h / 2)}" width="${f(r.b)}" height="${f(r.h)}" fill="${r.k || HOUT}" ${RAND}/>`,
  kaarten: r => rij(8, i => `<rect x="${f(-60 + (3.5 - i) * r.d)}" y="${f(-56 + i * 14)}" width="120" height="12" rx="2" fill="${i % 2 ? WIT : '#cfe0f6'}" ${RAND}/>`).join(''),
  doek: r => `<path d="M-110 -26H110V26H-110z" fill="#cfe0f6" ${RAND}/>${rij(7, i => { const p = rij(21, j => { const x = -110 + 11 * j, a = i * PI / 3.5 + r.h * j / 20; return cos(a) > 0 ? [x, -26 * sin(a)] : null; }); return `<path d="${p.map((q, j) => q ? `${j && p[j - 1] ? 'L' : 'M'}${f(q[0])} ${f(q[1])}` : '').join('')}" fill="none" stroke="${BLAUW}" stroke-width="2.5"/>`; }).join('')}`,
  riet: r => `<path d="M0 0Q${f(r.z)} ${f(-r.l / 2)} 0 ${f(-r.l)}" fill="none" stroke="${INKT}" stroke-width="9"/><path d="M0 0Q${f(r.z)} ${f(-r.l / 2)} 0 ${f(-r.l)}" fill="none" stroke="#fde68a" stroke-width="5"/>`,
  krijt: r => r.breuk ? `<g transform="rotate(${f(-r.w || 0)})"><path d="M-110 -14H-8L16 14H-110z" fill="${WIT}" ${RAND}/><path d="M8 -14H124V14H32z" fill="${WIT}" ${RAND}/></g>` : `<rect x="-110" y="-14" width="220" height="28" rx="3" fill="${WIT}" ${RAND}/><path d="M-20 -14v28M20 -14v28" stroke="${GRIJS}" stroke-width="2"/>`
}};
const vloer = L(20, 186, 320, 0);
film('sl-tas', 'Een zware tas aan een dun touwtje en aan een brede band. De band voelt minder zwaar belast.', 200, {},
  ['Een tas hangt aan een dun touw. Alle kracht gaat door een klein oppervlak.', {t: ['lijntouw', 110, 14, {l: 90, d: 3}], a: ['tas', 110, 110, {}]}],
  ['Neem een vier keer zo dikke band. De spanning is nu vier keer zo klein.', {t: ['lijntouw', 110, 14, {l: 90, d: 3}], a: ['tas', 110, 110, {}], u: ['lijntouw', 250, 14, {l: 90, d: 12}], b: ['tas', 250, 110, {}]}],
  ['Maak het touw twee keer zo lang. Dan rekt het ook twee keer zoveel uit.', {t: ['lijntouw', 110, 14, {l: 90, d: 3}], a: ['tas', 110, 110, {}], u: ['lijntouw', 250, 14, {l: 130, d: 3}], b: ['tas', 250, 150, {}]}], S);
film('sl-clip', 'Buig een paperclip een beetje en hij veert terug. Buig hem ver en hij blijft krom.', 190, {},
  ['Buig een draad een klein beetje. Laat los en hij veert terug: elastisch.', {c: ['clip', 180, 130, {h: .25}]}],
  ['Buig hem ver om. Nu is de vloeigrens bereikt.', {c: ['clip', 180, 130, {h: 1.9}]}],
  ['Laat los. Hij veert een stukje terug, maar blijft krom: plastisch.', {c: ['clip', 180, 130, {h: 1.5}]}], S);
film('sl-rails', 'Treinrails op een hete dag. Zonder ruimte willen ze opzij knikken.', 180, {},
  ['Vroeger zat er een spleet tussen twee stukken rails.', {r: ['rails', 180, 110, {sp: 16}]}],
  ['Op een warme dag worden de stukken langer. De spleet sluit.', {r: ['rails', 180, 110, {sp: 1}], z: ['bol', 300, 36, {r: 16, k: '#fcd34d'}]}],
  ['Is er geen ruimte meer, dan duwen ze tegen elkaar. Het spoor kan zelfs opzij knikken.', {q: ['rails', 180, 110, {krom: 26}], z: ['bol', 300, 36, {r: 16, k: '#fcd34d'}], a: P(20, 72, 46, 0), b: P(340, 72, -46, 0)}], S);
film('sl-boek', 'Buig een dik stuk schuim. De bovenkant wordt korter, de onderkant langer.', 190, {},
  ['Teken lange lijnen op een recht stuk schuim. Ze zijn even lang.', {b: ['boek', 180, 96, {z: 0}]}],
  ['Buig het. De bovenste lijnen worden korter, de onderste langer.', {b: ['boek', 180, 96, {z: 1}], u: T(180, 30, 'korter: druk', {m: 16}), v: T(180, 172, 'langer: trek', {m: 16})}],
  ['De groene lijn in het midden houdt zijn lengte. Daar is de spanning nul.', {b: ['boek', 180, 96, {z: 1}], t: T(180, 172, 'neutrale lijn', {m: 16})}], S);
film('sl-lat', 'Een liniaal buigt makkelijk als hij plat ligt. Op zijn kant buigt hij bijna niet.', 200, {},
  ['Leg een liniaal plat over een spleet en duw. Hij buigt ver door.', {l: ['lat', 180, 80, {z: 34, d: 5}], p: P(180, 46, 0, 46), d: ['blok', 180, 170, {b: 60, h: 8}]}],
  ['Zet dezelfde liniaal op zijn kant. Hij buigt bijna niet meer.', {l: ['lat', 180, 80, {z: 1, d: 32}], p: P(180, 14, 0, 42), d: ['blok', 180, 164, {b: 8, h: 56}]}],
  ['Er is evenveel materiaal. Het zit nu verder van de neutrale lijn.', {d: ['blok', 180, 104, {b: 20, h: 130}], n: L(110, 104, 140, 0, {k: '#17703f', d: 3}), t: T(320, 109, 'midden', {m: 15})}], S);
film('sl-kaart', 'Duw tegen een stapel kaarten. De kaarten schuiven langs elkaar.', 180, {},
  ['Een stapel kaarten ligt recht.', {k: ['kaarten', 180, 90, {d: 0}]}],
  ['Duw boven naar rechts en onder naar links. De stapel wordt scheef.', {k: ['kaarten', 180, 90, {d: 9}], a: P(40, 40, 70, 0), b: P(320, 138, -70, 0)}],
  ['Zo werkt schuifspanning: lagen willen langs elkaar glijden.', {k: ['kaarten', 180, 90, {d: 9}], t: T(180, 172, 'schuiven', {m: 16})}], S);
film('sl-doek', 'Wring een natte handdoek uit. De draden lopen dan schuin rond.', 180, {},
  ['Houd een natte handdoek strak. De strepen lopen recht.', {d: ['doek', 180, 90, {h: 0}]}],
  ['Wring hem. De strepen lopen nu schuin om de doek heen.', {d: ['doek', 180, 90, {h: 2.4}]}],
  ['Aan de buitenkant verschuift de stof het meest. Daar is de schuifspanning het grootst.', {d: ['doek', 180, 90, {h: 4}], p: P(180, 20, 0, 36)}], S);
film('sl-riet', 'Duw op een rietje. Een lang rietje knikt makkelijk, een kort stuk niet.', 200, {g: vloer},
  ['Duw op een lang rietje. Het blijft eerst recht.', {r: ['riet', 180, 184, {l: 140, z: 0}], p: P(180, 0, 0, 36)}],
  ['Duw iets harder. Opeens schiet het opzij. Dat is knik.', {r: ['riet', 180, 184, {l: 124, z: 90}], p: P(180, 4, 0, 48)}],
  ['Knip het doormidden. Het korte rietje houdt veel meer.', {r: ['riet', 180, 184, {l: 70, z: 0}], p: P(180, 34, 0, 70)}], S);
film('sl-krijt', 'Draai een krijtje kapot. Het breekt schuin, in een hoek van ongeveer 45 graden.', 180, {},
  ['Pak een krijtje en draai de einden tegen elkaar in.', {k: ['krijt', 180, 90, {}], a: ['pad', 50, 90, {d: 'M0 -34Q-22 0 0 34', b: 4, r: '#17703f'}], b: ['pad', 310, 90, {d: 'M0 34Q22 0 0 -34', b: 4, r: '#17703f'}]}],
  ['Het breekt niet recht af, maar schuin.', {q: ['krijt', 180, 90, {breuk: 1}]}],
  ['In die schuine richting is er trek. Krijt kan slecht tegen trek.', {q: ['krijt', 180, 90, {breuk: 1}], p: P(196, 62, 34, -34), r: P(184, 118, -34, 34), t: T(300, 40, 'trek', {m: 16})}], S);
