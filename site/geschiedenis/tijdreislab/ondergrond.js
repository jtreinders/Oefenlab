// Ondergrond per detailniveau en de historische kust.
// Wereld: Natural Earth 1:110m. Europa: 1:50m. Lage Landen: 1:10m. Alles publiek domein.
import wereld from '../land.js';
import europa, {bereik as europaBereik, meren as europaMeren, rivieren as europaRivieren} from '../land-europa.js';
import lage, {bereik as lageBereik, meren as lageMeren, rivieren as lageRivieren} from '../land-lage-landen.js';
import {water} from './grenzen.js';
import {sea,coast,projection} from '../kaart.js';
import {trace} from '../tekenen.js';

export const lagen = [
  {naam:'lage', schaal:'1:10m', land:lage, meren:lageMeren, rivieren:lageRivieren, bereik:lageBereik, maxBreedte:20},
  {naam:'europa', schaal:'1:50m', land:europa, meren:europaMeren, rivieren:europaRivieren, bereik:europaBereik, maxBreedte:95},
  {naam:'wereld', schaal:'1:110m', land:wereld, meren:[], rivieren:[], bereik:[-180,-90,180,90], maxBreedte:Infinity}
];

// Wat er echt in beeld komt: het canvas is vaak breder dan de gevraagde uitsnede.
export function zichtbaar(canvas, bounds) {
  const project = projection(canvas,bounds);
  const [west,north] = project.invert([0,0]);
  const [east,south] = project.invert([canvas.width,canvas.height]);
  return [west,south,east,north];
}

// Het fijnste detailniveau dat de hele uitsnede dekt.
export function laagVoor([west,south,east,north]) {
  return lagen.find(({bereik:[w,s,e,n],maxBreedte}) =>
    east-west <= maxBreedte && west >= w && east <= e && south >= s && north <= n) ?? lagen.at(-1);
}

// Moderne meren die er in een peiljaar nog niet waren.
const jongeMeren = {IJsselmeer:1932, Lauwerszee:1969};

// Water dat in een peiljaar bestond (historische kust) plus de meren van de ondergrond.
export function waterIn(jaar, laag) {
  const meren = laag.meren.filter(([naam]) => !(jaar < (jongeMeren[naam] ?? -Infinity))).map(([,vlakken]) => vlakken);
  const historisch = water.filter(([,van,tot]) => jaar >= van && jaar < tot).map(([,,,vlakken]) => vlakken);
  return [...meren, ...historisch].flat();
}

export function historischeKust(jaar) {
  return water.filter(([,van,tot]) => jaar >= van && jaar < tot).map(([naam]) => naam);
}

function vlakkenPad(ctx, vlakken, project) {
  ctx.beginPath();
  for (const vlak of vlakken) for (const ring of vlak) { trace(ctx,ring.map(project)); ctx.closePath(); }
}

// Teken het water over land en gebieden heen. De kustlijn van het water komt alleen op het land.
export function tekenWater(ctx, project, jaar, laag) {
  const vlakken = waterIn(jaar,laag);
  if (!vlakken.length) return;
  ctx.save();
  ctx.fillStyle = sea;
  for (const vlak of vlakken) { vlakkenPad(ctx,[vlak],project); ctx.fill('evenodd'); }
  ctx.beginPath();
  for (const polygon of laag.land) for (const ring of polygon) { trace(ctx,ring.map(project)); ctx.closePath(); }
  ctx.clip('evenodd');
  vlakkenPad(ctx,vlakken,project);
  ctx.strokeStyle = coast;
  ctx.lineWidth = 1.15;
  ctx.stroke();
  ctx.restore();
}

export function tekenRivieren(ctx, project, laag) {
  ctx.save();
  ctx.strokeStyle = '#8db8c9';
  ctx.lineWidth = laag.naam === 'lage' ? 1.6 : 1.1;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const lijn of laag.rivieren) trace(ctx,lijn.map(project));
  ctx.stroke();
  ctx.restore();
}

// Bronvermelding voor Voor de docent.
export const kaartbronnen = `<h3>Kaartbronnen en licenties</h3>
<p><strong>Ondergrond.</strong> <a class="bron" href="https://www.naturalearthdata.com/">Natural Earth</a>: land, meren, rivieren en moderne landsgrenzen. Wereld 1:110m, Europa 1:50m, Lage Landen 1:10m. Natural Earth is publiek domein. Land en grenzen komen uit het npm-pakket world-atlas 2.0.2 (Natural Earth 4.1.0); meren en rivieren uit de Natural Earth-bestanden op GitHub. Zoom je in op de Lage Landen, dan wisselt de kaart naar 1:10m.</p>
<p><strong>Historische kust.</strong> Eigen schets, geen meting: de Zuiderzee tot de Afsluitdijk (1932), de Wieringermeer tot 1930, de Noordoostpolder tot 1942 en Flevoland tot 1957 en 1968, de Haarlemmermeer tot 1852 en het open IJ tot 1872. Voor 125 en 1000 staat er een binnenmeer (Flevomeer, later Almere) met het Vlie als uitloop. Wadden, Zeeland, de Dollard en de Lauwerszee zijn niet historisch getekend.</p>
<p><strong>Historische grenzen.</strong> 1993: Natural Earth. 1815: Natural Earth, zonder Eupen-Malmedy (toen Pruisisch) en zonder Savoye en Nice (toen Sardijns). 1923: west- en zuidgrens van Natural Earth, oostgrens eigen intekening. 125, 1000 en 1648: eigen intekening. De Romeinse grens volgt de echte Rijn (Natural Earth-rivierlijn) en de Oude Rijn tot Katwijk; de grens van 1000 volgt de Schelde; in 1648 volgt de grens van Opper-Gelre de Maas. Afwijkingen van enkele kilometers zijn normaal. Richtlijn voor controle: W.R. Shepherd, <em>Historical Atlas</em> (1911/1923, publiek domein), via de <a class="bron" href="https://maps.lib.utexas.edu/maps/historical/history_europe.html">Perry-Castañeda Library</a>. De lijnen zijn niet overgetrokken van een gescande kaart.</p>
<p><a class="bron" href="../kaartdata-licentie.txt">Licentie en herkomst van de kaartgegevens</a></p>`;
