// Uitsluitend berekende dagwaarden; geen interpolatie tot klimaatvoorspellingen.
export const GRAFIEKEN=Object.freeze({
 water:{naam:'Neerslag en werkelijke evapotranspiratie',eenheid:'mm/dag',velden:['neerslag','verdamping']},
 bodem:{naam:'Bodemwater',eenheid:'mm',voorraad:true},
 afvoer:{naam:'Totale afvoer',eenheid:'mm/dag'},
 afstroming:{naam:'Oppervlakkige afstroming',eenheid:'mm/dag'},
 grondwater:{naam:'Grondwatervoorraad',eenheid:'mm',voorraad:true},
 sneeuw:{naam:'Sneeuwvoorraad (waterequivalent)',eenheid:'mm',voorraad:true},
 smelt:{naam:'Smeltwater',eenheid:'mm/dag'}
});
const getal=v=>v.toLocaleString('nl-NL',{maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function grafiekData(a,b,keuze='bodem',namen=['Basis','Nieuw']){
 const g=GRAFIEKEN[keuze];if(!g)throw new RangeError('Onbekende grafiek');
 const series=[];
 for(const [i,r] of [a,b].entries())for(const veld of g.velden||[keuze]){
  const punten=r.dagen.map((d,j)=>({dag:j+1,waarde:g.voorraad?d.eind[veld]:d.flux[veld]}));
  if(g.voorraad)punten.unshift({dag:0,waarde:r.begin[veld]});
  series.push({naam:namen[i]+(g.velden?' · '+(veld==='neerslag'?'neerslag':'werkelijke ET'):''),punten});
 }
 const hoogste=Math.max(0,...series.flatMap(s=>s.punten.map(p=>p.waarde)));
 // Gemeenschappelijke nulas, afgeronde bovengrens; ook nulreeksen hebben een schaal.
 const orde=10**Math.floor(Math.log10(hoogste||1));
 const maximum=Math.ceil((hoogste||1)/orde)*orde;
 return {naam:g.naam,eenheid:g.eenheid,series,maximum,dagen:a.dagen.length};
}
export function tekenGrafiek(a,b,keuze='bodem',namen){
 const g=grafiekData(a,b,keuze,namen),x=d=>58+d/g.dagen*326,y=v=>186-v/g.maximum*144;
 const kleuren=['#165e8c','#7a5a12','#17703f','#8e354a'];
 const patronen=g.series.length===4?['7 5','2 4','','10 3 2 3']:['7 5',''];
 const symbolen=g.series.length===4?['┄┄','····','━━','━·━']:['┄┄','━━'];
 return `<figure class="water-grafiek"><figcaption><strong>${g.naam}</strong> · berekend onderwijsmodel</figcaption>
 <svg viewBox="0 0 400 230" role="img" aria-label="${esc(g.naam)}, ${g.eenheid}, dagen 0 tot ${g.dagen}. Dezelfde schaal voor alle reeksen. Dagwaarden, afgerond op twee decimalen, staan in de uitklapbare tabel.">
 <text x="58" y="22">${g.eenheid}</text>
 ${[0,.5,1].map(f=>`<line x1="58" x2="384" y1="${y(f*g.maximum)}" y2="${y(f*g.maximum)}" stroke="#bcc5cd"/><text x="50" y="${y(f*g.maximum)+6}" text-anchor="end">${getal(f*g.maximum)}</text>`).join('')}
 ${[0,10,20,30].filter(d=>d<=g.dagen).map(d=>`<text x="${x(d)}" y="210" text-anchor="middle">${d}</text>`).join('')}
 <text x="218" y="229" text-anchor="middle">Dag</text>
 ${g.series.map((s,i)=>`<polyline data-reeks="${i}" points="${s.punten.map(p=>`${x(p.dag)},${y(p.waarde)}`).join(' ')}" fill="none" stroke="${kleuren[i]}" stroke-width="2.5" ${patronen[i]?'stroke-dasharray="'+patronen[i]+'"':''}/>`).join('')}</svg>
 <ul class="water-grafieklegenda">${g.series.map((s,i)=>`<li><span aria-hidden="true" style="color:${kleuren[i]}">${symbolen[i]}</span> ${esc(s.naam)}</li>`).join('')}</ul>
 <p>Voorraad: dag 0 is het begin, andere dagen zijn eindstanden. Stromen: hoeveelheid in die dag. Lijnen verbinden dagwaarden; veranderingen binnen een dag worden niet berekend.</p>
 <details><summary>Dagwaarden als tabel</summary><div class="atlas-tabelvak"><table class="atlas-processen"><caption>${g.naam}, ${g.eenheid}; twee decimalen. De grafiek gebruikt onafgeronde waarden.</caption><thead><tr><th scope="col">Dag</th>${g.series.map(s=>`<th scope="col">${esc(s.naam)}</th>`).join('')}</tr></thead><tbody>${g.series[0].punten.map((p,j)=>`<tr><th scope="row">${p.dag}</th>${g.series.map(s=>`<td>${getal(s.punten[j].waarde)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details></figure>`;
}
export function koppelGrafiek(host,lees,namen,begin='bodem',bewaar=()=>{}){
 let keuze=Object.hasOwn(GRAFIEKEN,begin)?begin:'bodem',vorigeA,vorigeB,vorigeKeuze;
 host.innerHTML=`<h3>Onderzoek de tijdgrafiek</h3><label>Wat wil je vergelijken? <select data-grafiekkeuze>${Object.entries(GRAFIEKEN).map(([k,g])=>`<option value="${k}">${g.naam}</option>`).join('')}</select></label><div data-grafiekbeeld></div>`;
 const select=host.querySelector('select');select.value=keuze;
 function ververs(){const [a,b]=lees();if(a===vorigeA&&b===vorigeB&&keuze===vorigeKeuze)return;vorigeA=a;vorigeB=b;vorigeKeuze=keuze;host.querySelector('[data-grafiekbeeld]').innerHTML=tekenGrafiek(a,b,keuze,namen);}
 select.onchange=()=>{keuze=select.value;ververs();bewaar(keuze);};ververs();return {ververs};
}
