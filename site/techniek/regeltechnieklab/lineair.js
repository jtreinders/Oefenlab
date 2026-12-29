import {bank, fmt, node, range, readings, svg} from '../mechatronica/lab.js';
import {chart} from '../mechatronica/grafiek.js';
import {tijdproef} from '../mechatronica/tijdproef.js';
import {cascade, stateSpace} from './lineair-model.js';

function blok(ctx) {
  const options = {gain:2, t1:1, t2:2, feedback:1};
  let model = cascade(options);
  const image = svg(ctx.stage,'Blokdiagram van twee eerste-ordeprocessen', '0 0 480 175');
  const graph = chart(ctx.plots, 'Signalen tijdens de stap', [
    {key:'error',label:'Ingang eerste blok'}, {key:'a',label:'Tussen de blokken'}, {key:'b',label:'Uitgang'}
  ]);
  const formula = node('p');
  ctx.controls.append(formula);
  for (const [key,label,min,max,inc,unit] of [
    ['gain','Versterking K',.25,8,.25,''], ['t1','Tijdconstante blok 1',.5,4,.1,'s'],
    ['t2','Tijdconstante blok 2',.5,4,.1,'s'], ['feedback','Terugkoppelfactor H',0,2,.1,'']
  ]) range(ctx.controls,label,min,max,inc,options[key],v=>{options[key]=v; model=cascade(options); player.reset();},unit);
  const player = tijdproef(ctx, () => 160, index => {
    const row = model.rows[index*5];
    const blocks = [[112,'K / (τ₁s + 1)',row.a],[282,'1 / (τ₂s + 1)',row.b]];
    const [a,b,c] = model.coefficients;
    formula.textContent = `Y(s) / R(s) = ${fmt(options.gain)} / (${fmt(a)} s² + ${fmt(b)} s + ${fmt(c)})`;
    image.innerHTML = `
      <defs><marker id="blok-punt" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="var(--vak)"/></marker></defs>
      <g fill="none" stroke="var(--vak)" stroke-width="2" marker-end="url(#blok-punt)">
        <path d="M16 64H47"/><path d="M75 64H112"/><path d="M235 64H282"/><path d="M405 64H462"/>
        ${options.feedback ? '<path d="M430 64V137H61V78"/>' : ''}
      </g>
      <circle cx="61" cy="64" r="14" fill="white" stroke="var(--vak)"/>
      <text x="61" y="69" text-anchor="middle">${options.feedback?'−':'+'}</text>
      <text x="16" y="48">r</text><text x="85" y="49">e</text><text x="444" y="49">y</text>
      ${blocks.map(([x,label,v])=>`<rect x="${x}" y="41" width="123" height="46" rx="4" fill="white" stroke="var(--vak)"/>
        <rect x="${x+4}" y="79" width="${115*Math.min(1,Math.abs(v)/options.gain)}" height="4" fill="var(--vak)"/>
        <text x="${x+61}" y="67" text-anchor="middle">${label}</text>`).join('')}
      ${options.feedback ? '<circle cx="430" cy="64" r="4" fill="var(--vak)"/><text x="245" y="130" text-anchor="middle">H × uitgang</text>' : ''}
      <text x="240" y="166" text-anchor="middle">${options.feedback?'Gesloten kring':'Open kring'}</text>`;
    graph(model.rows, undefined, row.x);
    readings(ctx.meter,[['Tijd',fmt(row.x,1)+' s'],['Afwijking e',fmt(row.error)],['Uitgang blok 1',fmt(row.a)],
      ['Uitgang blok 2',fmt(row.b)],['Eindwaarde bij eenheidstap',fmt(model.final)]]);
  }, 16);
  return {...player, explain:i=>player.show(i ? 40 : 0)};
}
function toestanden(ctx) {
  const options = {mass:1, damping:.7, spring:2, force:1};
  let model = stateSpace(options);
  const image = svg(ctx.stage,'Massa, veer en demper', '0 0 480 170');
  const graph = chart(ctx.plots,'Toestanden', [
    {key:'a',label:'Positie (m)'}, {key:'b',label:'Snelheid (m/s)'}
  ]);
  const formula = node('p');
  ctx.controls.append(formula);
  for (const [key,label,min,max,inc,unit] of [
    ['mass','Massa',.5,4,.1,'kg'], ['damping','Demping',0,4,.1,'N·s/m'],
    ['spring','Veerstijfheid',.5,5,.1,'N/m'], ['force','Constante kracht',0,2,.1,'N']
  ]) range(ctx.controls,label,min,max,inc,options[key],v=>{options[key]=v; model=stateSpace(options); player.reset();},unit);
  const player = tijdproef(ctx, () => 160, index => {
    const row = model.rows[index*5];
    const x = 225+20*row.a;
    const spring = Array.from({length:12},(_,i)=>`L${60+(x-80)*(i+1)/13},${i%2?54:38}`).join('');
    formula.textContent = `A = [0, 1 | ${fmt(model.matrix[1][0])}, ${fmt(model.matrix[1][1])}] · B = [0, ${fmt(model.input[1])}]ᵀ · C = [1, 0] · D = 0`;
    image.innerHTML = `<path d="M37 24V140 H445" fill="none" stroke="#64748b" stroke-width="3"/>
      <path d="M37 46H60 ${spring} L${x},46 M37 96H75 V82 H125 V110 H75 V96 M108 84V108 M108 96H${x}" fill="none" stroke="var(--vak)" stroke-width="3"/>
      <rect x="${x}" y="29" width="70" height="100" rx="5" fill="#e1e8f0" stroke="#334155" stroke-width="2"/>
      <text x="${x+35}" y="86" text-anchor="middle">massa</text>
      ${options.force ? `<path d="M${x+70} 80h${20*options.force} l-7 -5 m7 5 l-7 5" fill="none" stroke="#994e00" stroke-width="3"/>` : ''}
      <text x="85" y="26" text-anchor="middle">veer</text><text x="95" y="129" text-anchor="middle">demper</text>
      <path d="M225 138v12" stroke="#334155"/><text x="225" y="166" text-anchor="middle">x = 0</text>`;
    graph(model.rows, undefined, row.x);
    readings(ctx.meter,[['Tijd',fmt(row.x,1)+' s'],['Positie',fmt(row.a)+' m'],['Snelheid',fmt(row.b)+' m/s'],
      ['Veerkracht',fmt(row.springForce)+' N'],['Demperkracht',fmt(row.damperForce)+' N']]);
  }, 16);
  return {...player, explain:i=>player.show(i ? 26 : 0)};
}
export const lineair = [
  {id:'laplace',title:'Laplace en blokdiagram',summary:'Bouw een keten van twee blokken en voeg negatieve terugkoppeling toe.',mount:blok,
    steps:[['Volg de reeks','De uitgang van het eerste blok is de ingang van het tweede. In Laplace vermenigvuldig je de overdrachtsfuncties.'],
      ['Sluit de kring','Met H groter dan nul trek je H × uitgang af van de gewenste waarde. In Laplace wordt de gesloten overdracht G / (1 + GH).']],
    questions:bank(`
Hoe combineer je twee blokken in serie in Laplace? | Vermenigvuldigen | Optellen | Aftrekken | De uitgang van blok één gaat het tweede blok in.
Wat is e bij r = 1, y = 0,5 en H = 1? | 0,5 | 1,5 | 0 | Trek H × y af van r.
Wanneer is de lus open? | H = 0 | H = 1 | De tijdconstante is 1 s | De uitgang beïnvloedt e dan niet.
Welke noemer hoort bij negatieve terugkoppeling van G met factor H? | 1 + GH | 1 − GH | H − G | Schrijf y = G(r − Hy) en breng GHy naar links.
Wat doet een grotere tijdconstante van één blok meestal met dat blok? | Het reageert trager | Het reageert direct | Het wordt een sensor | Na één tijdconstante is een los eerste-ordeblok op 63,2% van zijn stap.
Wat is de eindwaarde bij K = 2 en H = 1 na een eenheidstap? | 2/3 | 2 | 3 | Vul s = 0 in. Dan blijft K / (1 + KH) over.`)},
  {id:'toestandsruimte',title:'Toestandsruimte',summary:'Stuur een massa met een veer en demper en lees de toestanden en matrices af.',mount:toestanden,
    steps:[['Kies toestanden','Positie en snelheid zijn nodig om te voorspellen waar de massa straks is. De kracht is de invoer.'],
      ['Lees de matrices','A beschrijft de invloed van positie en snelheid. B verbindt kracht met versnelling. C kiest positie als uitgang.']],
    questions:bank(`
Wat zijn de twee toestanden van deze proef? | Positie en snelheid | Massa en tijd | Invoer en veerstijfheid | De huidige positie en snelheid zijn voldoende om de volgende stap te berekenen.
Wat is de afgeleide van positie? | Snelheid | Versnelling | Kracht | Snelheid is de verandering van positie per seconde.
Welke matrix verbindt de ingang met de toestandsafgeleiden? | B | A | C | De vergelijking luidt x′ = Ax + Bu.
Welke waarde kiest C = [1, 0] als uitgang? | Positie | Snelheid | Kracht | Het eerste getal vermenigvuldigt de eerste toestand.
Wat gebeurt er zonder demping bij een constante krachtstap? | De massa blijft rond het evenwicht bewegen | De massa komt meteen tot rust | De massa beweegt steeds sneller dezelfde kant op | Veer en massa wisselen energie uit zonder dissipatie.
Wat is de evenwichtspositie bij 1 N en 2 N/m? | 0,5 m | 1 m | 2 m | In rust heffen de externe kracht en de veerkracht elkaar op. F = kx.`)}
];
export const lineaireHulp = {
  'laplace-serie':{snap:'Volg r naar het eerste blok en vervolgens de tussenwaarde naar het tweede blok. Elke overdracht werkt op het signaal dat binnenkomt.'},
  'laplace-lus':{snap:'Zet H eerst op nul en daarna op één. De aftakking rechts brengt een deel van de uitgang terug naar de somkring.'},
  'toestand-positie':{snap:'Twee bewegende massa’s kunnen op dezelfde plek staan. Hun volgende positie kan verschillen doordat hun snelheden verschillen.'},
  'toestand-matrices':{snap:'Vergroot de massa en lees B af. Dezelfde kracht geeft minder versnelling bij een grotere massa.'}
};
lineair[0].stapIds=['laplace-serie','laplace-lus'];
lineair[1].stapIds=['toestand-positie','toestand-matrices'];
