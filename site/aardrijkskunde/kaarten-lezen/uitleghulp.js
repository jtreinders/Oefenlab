// Hulpknoppen bij x (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
import '../../gedeeld/uitleghulp.js';
import { BEELDSPRAAK } from './beeldspraak.js';
Object.assign(window.UitlegHulp.animaties, BEELDSPRAAK);
const INKT = '#1d211c', anim = n => `<div data-uh-anim="${n}"></div>`, A = window.UitlegHulp.animaties;
const tekst = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:calc(var(--bs,1)*24px);font-weight:700;fill:${INKT};stroke:#fff;stroke-width:5px;paint-order:stroke">${t}</text>`;
/* Een heuvel met een steile kant links en een flauwe kant rechts. Bij hoogte h ligt de rand op L(h) en R(h). */
const L = h => 190 + h * 1.15, R = h => 760 - h * 3.55, NIVEAU = [0, 20, 40, 60, 80], Y = h => 270 - h * 2;
A['kaart-heuvel'] = { duur: 13000, fasen: 5, naam: 'Water zakt langs een heuvel. Elke keer blijft een lijn achter: een hoogtelijn.', teken: t => {
  const h = Math.max(0, 88 - t * 100), punt = i => i * 100 / 24, rand = [...Array(25)].map((_, i) => [L(punt(i)), Y(punt(i))]).concat([...Array(25)].map((_, i) => [R(100 - punt(i)), Y(100 - punt(i))]));
  let s = `<rect width="900" height="700" fill="#eef6fb"/><path d="M0 290H900V270H${rand.map(p => p.join(' ')).join('L').replace(/^/, '190 270L')}L900 270V300H0Z" fill="#a8895a"/><path d="M${rand.map(p => p.join(' ')).join('L')}Z" fill="#8fb46a" stroke="${INKT}" stroke-width="3"/>`;
  s += `<rect x="0" y="${Y(h)}" width="900" height="${300 - Y(h)}" fill="#5aa9cf" opacity=".6"/>`;
  s += `<rect y="318" width="900" height="382" fill="#dfe9cf"/><g transform="translate(0 510)">`;
  const ovaal = (q, extra) => `<ellipse cx="${(L(q) + R(q)) / 2}" cy="0" rx="${(R(q) - L(q)) / 2}" ry="${(R(q) - L(q)) * .28}" ${extra}/>`;
  s += `<rect y="-192" width="900" height="382" fill="#5aa9cf" opacity="${h > 1 ? .6 : 0}"/>` + ovaal(h, 'fill="#8fb46a"');
  NIVEAU.filter(q => q >= h - 1).forEach(q => { s += ovaal(q, `fill="none" stroke="#8a4b12" stroke-width="4"`) + tekst(R(q) - 4, 8, q); });
  s += '</g>' + NIVEAU.filter(q => q >= h - 1).map(q => `<path d="M${L(q)} ${Y(q)}H${R(q)}" stroke="#8a4b12" stroke-width="4" stroke-dasharray="10 7"/>`).join('') + tekst(20, 40, 'van opzij', 'start') + tekst(20, 350, 'van boven: de kaart', 'start');
  return { svg: `<svg viewBox="0 0 900 700">${s}</svg>`, tekst: h > 1 ? `Het water staat op ${Math.round(h)} meter. De waterlijn is overal even hoog.` : 'Links is de heuvel steil. Daar liggen de lijnen op de kaart dicht bij elkaar.' }; } };

export const HULP = {
  plat: { geen: `Inleidende stap.` },
  hoogtelijn: { snap: `<p>Zet een heuvel in een bak water. De rand van het water is overal even hoog. Laat het water steeds een stukje zakken en teken elke keer de rand. Van boven zie je dan kringen. Dat zijn hoogtelijnen.</p>${anim('kaart-heuvel')}`, meer: `<p>NAP staat voor Normaal Amsterdams Peil. Het ligt ongeveer op de gemiddelde hoogte van de Noordzee. Door het hele land zitten duizenden bronzen boutjes in muren en bruggen, met precies bekende hoogte.</p><p>Tegenwoordig meet een vliegtuig met laserpulsen de hoogte van heel Nederland. Uit die metingen zijn ook de lijnen in dit lab gemaakt.</p>` },
  stap: { snap: `<p>Zie het als een trap. Elke lijn is een trede van 20 meter. Sta je tussen twee treden, dan weet je niet precies hoe hoog je bent, maar wel tussen welke twee getallen.</p>${anim('kaart-trap')}` },
  steil: { snap: `<p>Tussen elke twee lijnen ga je evenveel omhoog. Liggen ze dicht bij elkaar, dan moet je dat in een paar stappen doen: steil. Liggen ze ver uit elkaar, dan heb je er een lange wandeling voor: flauw.</p>${anim('kaart-klim')}` },
  doorsnede: { snap: `<p>Snijd een taart door en kijk tegen het snijvlak aan. Je ziet nu de zijkant in plaats van de bovenkant. De lijn van A naar B is de plek waar het mes gaat.</p>${anim('kaart-taart')}` },
  tekenen: { snap: `<p>Je zet twee dingen over naar de grafiek:</p><ol><li><b>Opzij:</b> hoe ver ligt de kruising van A?</li><li><b>Omhoog:</b> welk getal hoort bij de hoogtelijn?</li></ol><p>Kruis je op 4 kilometer van A de lijn van 30 meter? Dan komt er een punt bij 4 opzij en 30 omhoog.</p>${anim('kaart-punt')}` },
  uitvergroot: { geen: `De stap geeft zelf het rekenvoorbeeld.` },
  schaal: { voorkennis: [{ naar: '../../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar oefen je met de verhoudingstabel.' }], snap: `<p>Reken in twee stappen. Voorbeeld: schaal 1 : 200 000, op de kaart 3 centimeter.</p><p class="uh-som">3 × 200 000 = 600 000 cm in het echt</p><p class="uh-som">600 000 : 100 000 = 6 km</p><p>Controleer daarna: kan het kloppen? Een fietstocht van 6 kilometer wel, een van 600 kilometer niet.</p>`, meer: `<p>Let op bij <b>oppervlakte</b>. Op een kaart van 1 : 50 000 is 1 cm in het echt 500 m. Een vierkantje van 1 cm² is dan 500 bij 500 meter, dus 250 000 m². De lengte wordt 50 000 keer zo groot, maar de oppervlakte 50 000 × 50 000 keer.</p><p>Op een scherm klopt een schaalgetal vaak niet, want ieder scherm is anders. Daarom staat er een schaalbalk bij. Die groeit mee.</p>` },
  uitzoomen: { snap: `<p>De woorden voelen omgekeerd. <b>Grootschalig</b> betekent niet: een groot gebied. Het betekent dat de dingen <b>groot getekend</b> zijn, zoals op een plattegrond. Denk aan een breuk: 1/10 000 is een groter getal dan 1/1 000 000.</p>${anim('kaart-zoom')}` },
  vervolg: [{"naar": "../topografie/index.html", "tekst": "Topografie", "waarom": "Oefen de plaatsen op de kaart."}, {"naar": "../van-berg-tot-zandkorrel/index.html", "tekst": "Van berg tot zandkorrel", "waarom": "Waardoor is het ene gebied steil en het andere vlak?"}]
};
