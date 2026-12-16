/* =====================================================================
   indicatoren.js – kleuren van zuur-base-indicatoren bij een pH (ES-module)

   Eén plek voor de indicatorkleuren van Oefenlab, zodat labs dezelfde kleuren tonen.
   De omslaggebieden volgen Binas vmbo-kgt tabel 36 (nagemeten 16-12-2026; havo/vwo: tabel 52A).
   Rodekoolsap staat niet in Binas: dat volgt de afbeelding uit de NaSk-methode.
   scheikunde/titreerlab.html en scheikunde/buffers/ hebben een eigen lijst met dezelfde waarden.

   Gebruik:
     import {INDICATOREN, indicatorKleur, kleurNaam, universeelKleur} from '../gedeeld/indicatoren.js';
     indicatorKleur('fenolftaleine', 9.2)   // hex; in het omslaggebied een mengkleur
     kleurNaam('lakmoes', 3)                // 'rood'
     kleurNaam('lakmoes-blauw', 7)          // 'blauw'   (blauw lakmoespapier blijft blauw)

   Lakmoespapier: het papiertje heeft al een kleur. In het omslaggebied (5,5–8) houdt het
   zijn eigen kleur. Zo klopt de tabel van de methode: blauw papier wordt alleen rood in een
   zure oplossing, rood papier wordt alleen blauw in een basische oplossing.
   Universeel indicatorpapier geeft per hele pH een eigen kleur (gangbare kleurenkaart).
   ===================================================================== */

export const KLEUR={
  rood:'#d8262b', roze:'#f2a7c3', paars:'#7b3fa0', blauw:'#2a6fd1', groen:'#2f9a46', geel:'#f2cf1d',
  oranje:'#ef8a1f', kleurloos:'#ffffff', lichtroze:'#f7cfe2'
};

// stops: [pH, kleurnaam, (eigen hex)]. Tussen twee stops met een andere kleur ligt het omslaggebied.
export const INDICATOREN=[
  {id:'rodekoolsap',naam:'rodekoolsap',soort:'oplossing',stops:[[0,'rood'],[2.5,'rood'],[3.5,'paars'],[6.2,'paars'],[7.5,'blauw'],[10,'blauw'],[11,'groen'],[12.4,'groen'],[13.2,'geel'],[14,'geel']]},
  {id:'lakmoes',naam:'lakmoes',soort:'oplossing',stops:[[0,'rood'],[5.5,'rood'],[8,'blauw'],[14,'blauw']]},
  {id:'lakmoes-blauw',naam:'blauw lakmoespapier',soort:'papier',papier:'blauw',stops:[[0,'rood'],[5.5,'rood'],[5.51,'blauw'],[14,'blauw']]},
  {id:'lakmoes-rood',naam:'rood lakmoespapier',soort:'papier',papier:'rood',stops:[[0,'rood'],[7.99,'rood'],[8,'blauw'],[14,'blauw']]},
  {id:'fenolftaleine',naam:'fenolftaleïne',soort:'oplossing',stops:[[0,'kleurloos'],[8.2,'kleurloos'],[10,'paars','#b0237e'],[14,'paars','#b0237e']]},
  {id:'broomthymolblauw',naam:'broomthymolblauw',soort:'oplossing',stops:[[0,'geel'],[6,'geel'],[6.9,'groen'],[7.1,'groen'],[7.6,'blauw'],[14,'blauw']]},
  {id:'methyloranje',naam:'methyloranje',soort:'oplossing',stops:[[0,'rood'],[3.2,'rood'],[4.4,'oranje'],[14,'oranje']]},
  {id:'methylrood',naam:'methylrood',soort:'oplossing',stops:[[0,'rood'],[4.8,'rood'],[6,'geel'],[14,'geel']]},
  {id:'universeel',naam:'universeel indicatorpapier',soort:'papier',stops:null},
];

// Gangbare kleurenkaart van universeel indicatorpapier, pH 0 t/m 14.
export const UNIVERSEEL=['#b3132b','#d8262b','#ec5a23','#f2862b','#f6ad2e','#f4d13a','#c9d73c','#6dbb45','#2f9a5c','#22867f','#2a6fd1','#3c4fb8','#4b3a9b','#5a2d84','#4a1f6b'];
const UNIVERSEEL_NAAM=['donkerrood','rood','oranjerood','oranje','geeloranje','geel','geelgroen','groen','blauwgroen','groenblauw','blauw','donkerblauw','blauwpaars','paars','donkerpaars'];

const hex=h=>h.match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);t=Math.max(0,Math.min(1,t));return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const klem=ph=>Math.max(0,Math.min(14,Number(ph)));

export function vindIndicator(id){const i=INDICATOREN.find(x=>x.id===id);if(!i)throw new RangeError('Onbekende indicator: '+id);return i;}

export function universeelKleur(ph){const p=klem(ph),i=Math.floor(p),t=p-i;return i>=14?UNIVERSEEL[14]:mix(UNIVERSEEL[i],UNIVERSEEL[i+1],t);}
export function universeelNaam(ph){return UNIVERSEEL_NAAM[Math.round(klem(ph))];}

// Kleur als hex. In een omslaggebied: een mengkleur.
export function indicatorKleur(id,ph){
  if(!Number.isFinite(Number(ph)))throw new RangeError('pH moet een getal zijn');
  if(id==='universeel')return universeelKleur(ph);
  const s=vindIndicator(id).stops,p=klem(ph);
  for(let k=0;k<s.length-1;k++){const [x0,c0,h0]=s[k],[x1,c1,h1]=s[k+1],k0=h0||KLEUR[c0],k1=h1||KLEUR[c1];if(p>=x0&&p<=x1)return c0===c1?k0:mix(k0,k1,(p-x0)/(x1-x0));}
  return s.at(-1)[2]||KLEUR[s.at(-1)[1]];
}

// Kleurnaam zoals een leerling hem noemt. In een omslaggebied: 'paars tot blauw' (met de twee kleuren).
export function kleurNaam(id,ph){
  if(id==='universeel')return universeelNaam(ph);
  const s=vindIndicator(id).stops,p=klem(ph);
  for(let k=0;k<s.length-1;k++){const [x0,c0]=s[k],[x1,c1]=s[k+1];if(p>=x0&&p<=x1){if(c0===c1)return c0;if(p===x0)return c0;if(p===x1)return c1;return `${c0} tot ${c1}`;}}
  return s.at(-1)[1];
}

// In welk pH-gebied heeft de indicator deze kleur? Geeft [van, tot] (zonder omslaggebieden).
export function gebiedVanKleur(id,kleur){
  const s=vindIndicator(id).stops;let van=null,tot=null;
  for(const [x,c] of s){if(c===kleur){if(van===null)van=x;tot=x;}}
  return van===null?null:[van,tot];
}

// Zuur, neutraal of basisch (pH 7 telt als neutraal).
export const soortBijPH=ph=>ph<7?'zuur':ph>7?'basisch':'neutraal';
