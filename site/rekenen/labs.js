// Register van de rekenlabs "Rekenen, …" (voorstel JT 5 dec 2026, #889).
// Elke Rekenlab-vaardigheid hoort bij precies één lab.
// klaar: true = de pagina rekenen/<id>.html bestaat. Anders verwijzen links naar Rekenlab zelf.
// extraVoorkennis: labs die voorkennis zijn maar (nog) niet uit skills.mjs volgen.
// hierna: rekenlabs die er goed op volgen, maar niet uit skills.mjs komen.
// verder: labs van een ander vak waar je dit gebruikt [titel met vak, pad].
// wiskunde: aansluitende wiskundelabs (pad vanaf de sitemap).

export const DOMEINEN = [
 {id:'getallen', naam:'Getallen'},
 {id:'verhoudingen', naam:'Verhoudingen'},
 {id:'meten', naam:'Meten en meetkunde'},
 {id:'verbanden', naam:'Verbanden'}
];

const L = (id, titel, domein, vaardigheden, extra = {}) => ({id, titel, domein, vaardigheden:vaardigheden.split(' '), ...extra});

export const LABS = [
 L('hele-getallen','Hele getallen','getallen','rk.g.001 rk.g.002 rk.g.003 rk.g.004 rk.g.005 rk.g.006',{klaar:true}),
 L('optellen-aftrekken','Optellen en aftrekken','getallen','rk.g.007 rk.g.008 rk.g.009',{klaar:true, extraVoorkennis:['hele-getallen']}),
 L('tafels','Tafels en vermenigvuldigen','getallen','a.mul rk.g.010 rk.g.012 a.missing',{klaar:true}),
 L('delen','Delen en rest','getallen','a.divide rk.g.013 rk.g.014 a.remainder rk.g.017',{klaar:true}),
 L('rekenregels','Rekenregels en volgorde','getallen','a.order rk.g.018 rk.g.019 a.context rk.g.020',{klaar:true}),
 L('delers-veelvouden','Delers en veelvouden','getallen','rk.g.022 rk.g.023',{klaar:true}),
 L('breuken','Breuken','getallen','b.recognize rk.g.024 rk.g.025 rk.g.054 b.equivalent b.simplify b.compare b.order rk.g.026',
  {klaar:true, extraVoorkennis:['delen']}),
 L('rekenen-met-breuken','Rekenen met breuken','getallen','b.add b.subtract rk.g.033 rk.g.034 rk.g.035',{klaar:true, hierna:['breuk-van-hoeveelheid','procenten'], extraVoorkennis:['delers-veelvouden']}),
 L('kommagetallen','Kommagetallen','getallen','rk.g.036 rk.g.037 rk.g.038 rk.g.042 rk.g.043',{klaar:true, extraVoorkennis:['hele-getallen','breuken']}),
 L('rekenen-met-kommagetallen','Rekenen met kommagetallen','getallen','rk.g.039 rk.g.040 rk.g.041',{klaar:true, extraVoorkennis:['kommagetallen']}),
 L('negatieve-getallen','Negatieve getallen','getallen','rk.g.044 rk.g.045 rk.g.046 rk.m.009',{klaar:true, extraVoorkennis:['hele-getallen']}),
 L('machten-wortels','Machten, wortels en grote getallen','getallen','rk.g.047 rk.g.048 rk.g.049',{klaar:true}),
 L('schatten-rekenmachine','Schatten en rekenmachine','getallen','rk.g.050 rk.g.051 rk.g.052 rk.g.053',{klaar:true, wiskunde:[['Afronden en omrekenen','wiskunde/eenhedenlab.html']]}),
 L('verhoudingen','Verhoudingen','verhoudingen','rk.v.001 rk.v.002 rk.v.003 rk.v.004 rk.v.005 rk.v.022',{klaar:true, extraVoorkennis:['tafels','delen']}),
 L('breuk-van-hoeveelheid','Breuk van een hoeveelheid','verhoudingen','b.quantity rk.v.006 rk.v.007 rk.v.008',{klaar:true, hierna:['procenten']}),
 L('procenten','Procenten','verhoudingen','rk.v.009 rk.v.010 rk.v.011 rk.v.012 rk.v.013',
  {klaar:true, extraVoorkennis:['breuken','kommagetallen'], wiskunde:[['Procenten','wiskunde/procentenlab/index.html']]}),
 L('procentuele-verandering','Procentuele verandering','verhoudingen','rk.v.014 rk.v.015 rk.v.016 rk.v.017 rk.v.018',
  {klaar:true, extraVoorkennis:['procenten'], wiskunde:[['Groei','wiskunde/groeilab.html']]}),
 L('snelheid-prijs','Snelheid en prijs per maat','verhoudingen','rk.v.024 rk.v.025 rk.v.023 rk.v.026',{klaar:true, verder:[['Bewegingsdiagrammen (Natuurkunde)','natuurkunde/bewegingslab/index.html']]}),
 L('geld-budget','Geld en budget','verhoudingen','rk.m.023 rk.m.024',{klaar:true, hierna:['procentuele-verandering']}),
 L('schaal','Schaal en gelijkvormigheid','verhoudingen','rk.v.019 rk.v.020 rk.v.021 rk.m.036',{klaar:true, verder:[['Kaarten lezen (Aardrijkskunde)','aardrijkskunde/kaarten-lezen/index.html']], wiskunde:[['Gelijkvormigheid','wiskunde/gelijkvormigheidslab.html']]}),
 L('meten','Meten en eenheden','meten','rk.m.001 rk.m.002 rk.m.008 rk.m.010 rk.m.041',{klaar:true, verder:[['Meetinstrumenten (Natuurkunde)','natuurkunde/meetinstrumenten/index.html']]}),
 L('maten-omrekenen','Maten omrekenen','meten','rk.m.003 rk.m.004 rk.m.005 rk.m.006 rk.m.007',
  {klaar:true, extraVoorkennis:['kommagetallen'], wiskunde:[['Afronden en omrekenen','wiskunde/eenhedenlab.html']]}),
 L('tijd','Tijd en kalender','meten','rk.m.020 rk.m.021 rk.m.022',{klaar:true, hierna:['snelheid-prijs']}),
 L('omtrek-oppervlakte','Omtrek en oppervlakte','meten','rk.m.011 rk.m.012 rk.m.013 rk.m.014 rk.m.015 rk.m.016',
  {klaar:true, wiskunde:[['Oppervlakte','wiskunde/oppervlaktelab.html']]}),
 L('cirkel','Cirkel','meten','rk.m.029 rk.m.039',{klaar:true, wiskunde:[['Oppervlakte','wiskunde/oppervlaktelab.html']]}),
 L('inhoud','Inhoud en oppervlak van lichamen','meten','rk.m.017 rk.m.018 rk.m.019 rk.m.040',{klaar:true, wiskunde:[['Ruimtefiguren','wiskunde/ruimtelab.html']]}),
 L('ruimtefiguren','Ruimtefiguren en aanzichten','meten','rk.m.030 rk.m.031 rk.m.032',{klaar:true, wiskunde:[['Ruimtefiguren','wiskunde/ruimtelab.html']]}),
 L('hoeken-figuren','Lijnen, hoeken en figuren','meten','rk.m.025 rk.m.026 rk.m.027 rk.m.028 rk.m.042',{klaar:true, wiskunde:[['Vlakke figuren','wiskunde/vlakke-figuren/index.html']]}),
 L('plaats-symmetrie','Plaats, routes en symmetrie','meten','rk.m.033 rk.m.034 rk.m.035',{klaar:true, verder:[['Kaarten lezen (Aardrijkskunde)','aardrijkskunde/kaarten-lezen/index.html']], wiskunde:[['Symmetrie en verplaatsen','wiskunde/symmetrie-en-verplaatsen.html']]}),
 L('pythagoras','Pythagoras en goniometrie','meten','rk.m.037 rk.m.038',
  {klaar:true, wiskunde:[['Stelling van Pythagoras','wiskunde/pythagoraslab.html'],['Sinus, cosinus, tangens','wiskunde/goniometrielab.html']]}),
 L('tabellen','Tabellen','verbanden','c.read rk.b.001 rk.b.002 rk.b.003 c.fill',{klaar:true}),
 L('grafieken','Assenstelsel en grafieken','verbanden','rk.b.005 rk.b.006 c.point c.interpret rk.b.011 rk.b.012 rk.b.013 rk.b.019 rk.b.022',{klaar:true}),
 L('formules','Formules en lineaire verbanden','verbanden','c.formula c.graph rk.b.008 rk.b.009 rk.b.014 rk.b.015',{klaar:true}),
 L('groei','Groei, machten en omgekeerd evenredig','verbanden','rk.b.016 rk.b.017 rk.b.018',{klaar:true, wiskunde:[['Groei','wiskunde/groeilab.html']]}),
 L('vergelijkingen','Vergelijkingen en modellen','verbanden','rk.b.035 rk.b.036 rk.b.037 rk.b.038',{klaar:true, wiskunde:[['Vergelijkingen oplossen','wiskunde/vergelijkingen/index.html']]}),
 L('patronen','Patronen, algoritmen en netwerken','verbanden','rk.b.033 rk.b.034 rk.b.040',{klaar:true, hierna:['formules'], wiskunde:[['Rijen','wiskunde/rijen.html']]}),
 L('diagrammen','Diagrammen','verbanden','rk.b.020 rk.b.021 rk.b.023 rk.b.024 rk.b.025',{klaar:true, wiskunde:[['Statistiek','wiskunde/statistieklab.html']]}),
 L('gemiddelde','Gemiddelde, mediaan en spreiding','verbanden','rk.b.026 rk.b.027 rk.b.028 rk.b.029 rk.b.039',{klaar:true, wiskunde:[['Statistiek','wiskunde/statistieklab.html']]}),
 L('kans','Kans','verbanden','rk.b.030 rk.b.031 rk.b.032',{klaar:true, wiskunde:[['Kans','wiskunde/kanslab/index.html']]})
];

export const labPerVaardigheid = new Map(LABS.flatMap(lab => lab.vaardigheden.map(id => [id, lab])));
export const labPerId = new Map(LABS.map(lab => [lab.id, lab]));

// Voorkennis en vervolg, berekend uit de prerequisites in skills.mjs plus extraVoorkennis.
export function leerlijn(labId, skills){
 const lab = labPerId.get(labId);
 const eigen = new Set(lab.vaardigheden);
 const voor = new Map(), na = new Map();
 for(const id of lab.vaardigheden){
  for(const p of skills[id]?.prerequisites || []){
   const ander = labPerVaardigheid.get(p);
   if(ander && !eigen.has(p) && ander.id !== labId) voor.set(ander.id, ander);
  }
 }
 for(const extra of lab.extraVoorkennis || []) if(labPerId.has(extra)) voor.set(extra, labPerId.get(extra));
 for(const ander of LABS){
  if(ander.id === labId) continue;
  const viaData = ander.vaardigheden.some(id => (skills[id]?.prerequisites || []).some(p => eigen.has(p)));
  if(viaData || (ander.extraVoorkennis || []).includes(labId)) na.set(ander.id, ander);
 }
 for(const id of lab.hierna || []) if(labPerId.has(id)) na.set(id, labPerId.get(id));
 return {lab, voorkennis:[...voor.values()], vervolg:[...na.values()]};
}
