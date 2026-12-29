import {blue, flow, pipe, text, valveCheck} from '../machines/beeld.js';
import {bank, metric as M} from '../machines/gegevens.js';
import {centrifugalView} from './beeld.js';
import {networkExample, solveNetwork} from './netmodel.js';
import {maakNetOefenen} from './net-oefenen.js';
import {connectionGeometry} from './netroutes.js';

const number = (v, d = 2) => v.toLocaleString('nl-NL', {maximumFractionDigits:d});
const name = node => (node.type === 'Reservoir' ? 'R' : 'K') + node.id;
const options = (values, selected) => values.map(([value, label]) =>
  `<option value="${value}" ${String(value) === String(selected) ? 'selected' : ''}>${label}</option>`).join('');
const choices = (values, selected) => options(values.map(value => [value, value]), selected);
const grid = Array.from({length:24}, (_, i) => ({x:62 + (i % 6) * 103.2, y:76 + Math.floor(i / 6) * 63}));
const initial = () => structuredClone(networkExample);

function overview(graph, result, t, view) {
  const {nodes, edges} = graph;
  const byId = new Map(nodes.map(node => [node.id,node]));
  const routes = edges.map((edge, i) => {
    const a = byId.get(edge.from), b = byId.get(edge.to), q = result.flows[i].q;
    const turn = Math.atan2(b.y-a.y,b.x-a.x) * 180 / Math.PI;
    const {path,flowPath,mid:{x:midX,y:midY}} = connectionGeometry(a,b,nodes);
    const symbol = edge.closed
      ? `<rect x="${midX-4}" y="${midY-13}" width="8" height="26" fill="#334155" transform="rotate(${turn} ${midX} ${midY})"/>`
      : edge.type === 'Pomp' || edge.check ? valveCheck(midX,midY,q>0,turn) : '';
    return pipe(path,13) + symbol + (view.flow && result.error<1e-6 && Math.abs(q)>1e-6 ? flow(flowPath(q<0),t*Math.min(1.7,Math.abs(q)/20),blue,2.4) : '') +
      `<g class="machine-label"><rect x="${midX-16}" y="${midY+16}" width="32" height="20" rx="4" fill="white"/>${text((edge.type==='Pomp'?'P':'B')+edge.id,midX,midY+31)}</g>`;
  }).join('');
  const fittings = nodes.map(node => {
    if (node.type === 'Reservoir') {
      return `<g transform="translate(${node.x} ${node.y})"><path d="M-21 -10V13H21V-10" fill="#a5d9ec" fill-opacity=".72" stroke="#30495d" stroke-width="2"/><path d="M-21 -10H21" stroke="#4284a6"/><circle r="4" fill="#dff6ff"/><text class="machine-label" x="0" y="-19" text-anchor="middle">${name(node)}</text></g>`;
    }
    return `<circle cx="${node.x}" cy="${node.y}" r="8" fill="#105b83" stroke="white" stroke-width="1.5"/><g class="machine-label">${text(name(node),node.x,node.y-14)}</g>`;
  }).join('');
  return routes + fittings + text('P  pomp met terugslagklep   ·   B  buis',320,335);
}

function builder(panel, redraw) {
  const key = 'pompenlab-netmontage-v1';
  let graph = initial();
  try { graph = JSON.parse(localStorage.getItem(key)) ?? graph; } catch {}
  let selectedNode = graph.nodes[0]?.id, selectedEdge = graph.edges[0]?.id;
  let result;
  const update = (refresh = true) => {
    result = solveNetwork(graph.nodes,graph.edges);
    const node = graph.nodes.find(n => n.id === selectedNode);
    const edge = graph.edges.find(e => e.id === selectedEdge);
    const nodeOptions = graph.nodes.map(n => [n.id, name(n)]);
    const used = grid.filter(point => !graph.nodes.some(n => Math.hypot(n.x-point.x,n.y-point.y)<10));
    const occupancy = used.map(point => [grid.indexOf(point), `Kolom ${grid.indexOf(point)%6+1}, rij ${Math.floor(grid.indexOf(point)/6)+1}`]);
    panel.innerHTML = `<div class="machine-row machine-title"><h2>Bouw het leidingnet</h2>
      <details class="machine-help"><summary aria-label="Hulp bij montage">?</summary><p>Een stip is een verbinding. Kruisende buizen wisselen geen water uit. Door de pomp kan water alleen naar de perszijde. Gebruikte roostervakken blijven bezet tot je het onderdeel verplaatst of verwijdert.</p></details></div>
      <p>Kies een plaats voor een reservoir of knooppunt. Verbind daarna twee onderdelen.</p>
      <button type="button" data-action="example">Voorbeeld herstellen</button>
      <form data-form="node" class="machine-fields">
        <label class="machine-field">Onderdeel<select name="type">${choices(['Knooppunt','Reservoir'])}</select></label>
        <label class="machine-field">Plaats<select name="position">${options(occupancy)}</select></label>
        <button ${!occupancy.length || graph.nodes.length>=12?'disabled':''}>Onderdeel toevoegen</button>
      </form>
      <label class="machine-field">Kies onderdeel<select data-select="node">${options(nodeOptions,selectedNode)}</select></label>
      ${node ? `<form data-form="edit-node" class="machine-fields">
        ${node.type==='Reservoir' ? `<label class="machine-field">Waterhoogte (m)<input name="head" type="number" min="0" max="35" step=".5" value="${node.head}" required></label>` : ''}
        <label class="machine-field">Verplaats naar<select name="position"><option value="">Huidige plaats</option>${options(occupancy)}</select></label>
        <button>Onderdeel bijwerken</button><button type="button" data-action="remove-node">Onderdeel en aansluitingen verwijderen</button>
      </form>` : ''}
      <h3>Verbindingen</h3>
      <form data-form="edge" class="machine-fields">
        <label class="machine-field">Van<select name="from">${options(nodeOptions)}</select></label>
        <label class="machine-field">Naar<select name="to">${options(nodeOptions,graph.nodes[1]?.id)}</select></label>
        <label class="machine-field">Verbinding<select name="type">${choices(['Buis','Pomp'])}</select></label>
        <button ${graph.nodes.length<2 || graph.edges.length>=22?'disabled':''}>Verbinding toevoegen</button>
      </form>
      <label class="machine-field">Kies verbinding<select data-select="edge">${options(graph.edges.map(e=>[e.id,`${e.type} ${e.id} · ${name(graph.nodes.find(n=>n.id===e.from))} → ${name(graph.nodes.find(n=>n.id===e.to))}`]),selectedEdge)}</select></label>
      ${edge ? `<form data-form="edit-edge" class="machine-fields">
        <label class="machine-field">Weerstand (m/(m³/h)²)<input name="resistance" type="number" min=".02" max=".3" step=".01" value="${edge.resistance}" required></label>
        ${edge.type==='Pomp'
          ? `<label class="machine-field">Toerental (omw/min)<input name="rpm" type="number" min="0" max="2200" step="50" value="${edge.rpm}" required></label>`
          : `<label><input name="check" type="checkbox" ${edge.check?'checked':''}> Terugslagklep</label>`}
        <label><input name="closed" type="checkbox" ${edge.closed?'checked':''}> Afsluiter dicht</label>
        <button>Verbinding bijwerken</button><button type="button" data-action="remove-edge">Verbinding verwijderen</button>
      </form>` : ''}
      <p role="status" data-net-status></p>
      <details><summary>Debieten en controle</summary>
      ${result.error>1e-6 ? '<p>Balans bereikt de gevraagde nauwkeurigheid nog niet.</p>' : ''}
      <ul>${graph.edges.map((e,i)=>`<li>${e.type} ${e.id}: ${number(result.flows[i].q)} m³/h</li>`).join('')}</ul>
      <p>Positief is van het eerste naar het tweede onderdeel. Negatief is terugstroming.</p>
      <ul>${graph.nodes.map((n,i)=>`<li>${name(n)} · ${n.type==='Reservoir' ? `netto in vat: ${number(result.balance[i])} m³/h` : `netto in knooppunt: ${number(result.balance[i],6)} m³/h`}</li>`).join('')}</ul>
      </details><details><summary>Voor de docent</summary><p>Stationair net van volle waterleidingen. Reservoirs staan op constant niveau. Een externe aan- of afvoer compenseert hun nettostroom. De montagepositie is schematisch. Het model gebruikt kwadratische plus kleine lineaire leidingverliezen en een ideale terugslagklep bij elke pomp. Gesloten netdelen hebben geen bepaald absoluut drukniveau. Pijlsnelheid is didactisch geschaald.</p></details>`;
    try { localStorage.setItem(key,JSON.stringify(graph)); } catch {}
    if (refresh) redraw();
  };
  panel.addEventListener('change', event => {
    const key = event.target.dataset.select;
    if (!key) return;
    if (key === 'node') selectedNode = Number(event.target.value);
    else selectedEdge = Number(event.target.value);
    update();
    panel.querySelector(`[data-select="${key}"]`).focus();
  });
  panel.addEventListener('click', event => {
    const action = event.target.dataset.action;
    if (!action) return;
    if (action === 'example') {graph = initial(); selectedNode = 1; selectedEdge = 1;}
    if (action === 'remove-node') {
      graph.edges = graph.edges.filter(edge => edge.from !== selectedNode && edge.to !== selectedNode);
      graph.nodes = graph.nodes.filter(node => node.id !== selectedNode);
      selectedNode = graph.nodes[0]?.id;
      selectedEdge = graph.edges[0]?.id;
    }
    if (action === 'remove-edge') {
      graph.edges = graph.edges.filter(edge => edge.id !== selectedEdge);
      selectedEdge = graph.edges[0]?.id;
    }
    update();
    panel.querySelector(action === 'example' ? '[data-action="example"]' :
      action === 'remove-node' ? '[data-select="node"]' : '[data-select="edge"]').focus();
  });
  panel.addEventListener('submit', event => {
    event.preventDefault();
    const kind = event.target.dataset.form;
    const data = new FormData(event.target);
    const nextId = rows => Math.max(0,...rows.map(row=>row.id))+1;
    if (kind === 'node') {
      selectedNode = nextId(graph.nodes);
      graph.nodes.push({id:selectedNode, type:data.get('type'), head:0, ...grid[Number(data.get('position'))]});
    }
    if (kind === 'edge') {
      const from = Number(data.get('from')), to = Number(data.get('to'));
      const same = graph.edges.some(e => (e.from===from && e.to===to) || (e.from===to && e.to===from));
      if (from === to || same) {
        panel.querySelector('[data-net-status]').textContent = 'Kies twee verschillende onderdelen zonder rechtstreekse verbinding. Voeg voor een parallelle tak een extra knooppunt toe.';
        return;
      }
      selectedEdge = nextId(graph.edges);
      graph.edges.push({id:selectedEdge,from,to,type:data.get('type'),rpm:1500,resistance:.08});
    }
    if (kind === 'edit-node') {
      const node = graph.nodes.find(n=>n.id===selectedNode);
      if (data.has('head')) node.head = Number(data.get('head'));
      if (data.get('position') !== '') Object.assign(node,grid[Number(data.get('position'))]);
    }
    if (kind === 'edit-edge') {
      const edge = graph.edges.find(e=>e.id===selectedEdge);
      Object.assign(edge,{resistance:Number(data.get('resistance')),check:data.has('check'),closed:data.has('closed')});
      if (data.has('rpm')) edge.rpm = Number(data.get('rpm'));
    }
    update();
    panel.querySelector(`[data-form="${kind}"] button`).focus();
    panel.querySelector('[data-net-status]').textContent = 'Het leidingnet is bijgewerkt.';
  });
  // Eerste render gebeurt voordat de gedeelde speler de builder heeft gekoppeld.
  update(false);
  return {draw(time,view) {
    if (view.overlay === 'Pompdoorsnede') {
      const i = graph.edges.findIndex(edge=>edge.id===selectedEdge && edge.type==='Pomp');
      if (i<0) return text('Kies een pomp bij Verbindingen.',320,180);
      const {rpm} = graph.edges[i];
      const q = result.error<1e-6 ? result.flows[i].q : 0;
      return centrifugalView({n:rpm},{q},time*rpm/1500*.58,{...view,overlay:'Geen',flowPhase:time*.58});
    }
    return overview(graph,result,time,view);
  }};
}

export const netbouw = {
  id:'net-montage',title:'Leidingnet vrij monteren',
  summary:'Bouw knooppunten en reservoirs. Volg de debieten, ook bij terugstroming in een buis.',
  inputs:[],overlays:['Leidingnet','Pompdoorsnede'],builder,
  stapIds:['net-splitsing','net-terugstroming','net-pomp'],
  steps:[
    ['Splitsing en samenvoeging','Bij elk knooppunt gaat evenveel water weg als erin komt.',.4],
    ['Terugstroming','Vergelijk bij een buis het teken van het debiet met de pijl. Verander de tweede pomp of het peil van een vat.',1],
    ['Een pomp van binnen','Water treedt bij het midden van de waaier in. Het gaat tussen de schoepen naar buiten. De terugslagklep sluit als de druk van de perszijde te groot is.',1.4,'Pompdoorsnede']
  ],
  model:() => solveNetwork(networkExample.nodes,networkExample.edges),
  metrics:r=>[M('Balans bij de knooppunten',r.error,'m³/h',6)],
  speed:()=>1,
  oefenen:maakNetOefenen(overview),
  questions:bank(`Waar kan water tussen twee takken wisselen?|Bij een gedeeld knooppunt|Bij elke getekende kruising|Ook zonder verbinding|Een getekende kruising vormt pas een verbinding als daar een knooppunt staat.
Wat betekent een debiet van −3 m³/h?|3 m³/h tegen de montagerichting in|De buis is leeg|De waterhoogte is negatief|Het teken geeft de richting aan.
Wat doet de terugslagklep als de druk aan de perszijde te groot is?|Hij sluit|Hij draait de pomp om|Hij vergroot de leiding|Een terugslagklep blokkeert terugstroming.
Bij een splitsing komt 9 m³/h binnen. Door de ene tak gaat 4 m³/h weg. Hoeveel gaat door de andere tak weg?|5 m³/h|13 m³/h|4 m³/h|Zonder opslag is de som van de uitgaande debieten gelijk aan het inkomende debiet.
Twee takken voeren 2 en 6 m³/h naar één afvoer. Wat is het debiet in de afvoer?|8 m³/h|4 m³/h|3 m³/h|Beide takken voeren water aan, dus tel je de debieten op.
Welke grootheid heeft op één knooppunt één waarde voor alle aangesloten leidingen?|De druk op het knooppunt|De snelheid in elke leiding|Het debiet in elke tak|De leidingen delen één aansluitpunt. Hun debieten en doorsneden kunnen verschillen.
Wat geldt voor twee leidingen tussen dezelfde twee knooppunten?|Het drukverschil tussen de uiteinden is gelijk|De lengtes zijn altijd gelijk|De stroomsnelheden zijn altijd gelijk|Beide leidingen hebben dezelfde begin- en einddruk.
Een volle buis heeft een debiet van nul. Wat weet je dan zeker?|Er is geen netto watertransport|De druk is nul|De buis is lek|Stilstaand water kan wel onder druk staan.`)[0],
  draw:(_p,r,t,view)=>view.overlay==='Pompdoorsnede'
    ? centrifugalView({n:1200},{q:r.flows[0].q},t*.46,{...view,overlay:'Geen'}) : overview(networkExample,r,t,view)
};
