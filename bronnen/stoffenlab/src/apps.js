/* ============================================================
   DE APPS: één broncode, zes labs (plus links naar Formulelab en Massalab). De build zet window.APP_ID.
   groups: [kopje, ['id' | 'id:v' (alleen vmbo) | 'id:h' (alleen havo/vwo) | 'id:o' (alleen onderbouw) | 'id:ovh' (alle drie)]]
   ============================================================ */
const APPS={
 stoffenlab:{title:'Stoffenlab',sub:'stoffen, mengsels &amp; reacties',vak:'scheikunde',
  desc:'Oefen met stofeigenschappen, veilig werken, dichtheid, fasen, mengsels en chemische reacties, met bewegende deeltjes en een niveauknop voor vmbo en havo/vwo.',
  home:'water',groups:[['Stoffen herkennen',['ovw:o','oeig:o']],['Zuivere stoffen en mengsels',['ozm:o','omg:o','oopl:o']],['Massa en volume',['omas:o','oev:o']],['Dichtheid',['over:o','orho:o','ouit:o']],
   ['Stoffen herkennen',['vw','eig','rho']],['Fasen',['fa']],['Zuivere stoffen en mengsels',['zm','kt','mg']],['Reacties',['re']],['Herhalen',['door:ovh']]]},
 scheidingslab:{title:'Scheidingslab',sub:'mengsels scheiden',vak:'scheikunde',
  desc:'Filtreren, bezinken, centrifugeren, extraheren, adsorberen, indampen en destilleren. Met de opstelling én ingezoomd op de deeltjes.',
  home:'scheid',groups:[['Methoden',['sf','se','sk']],['Kiezen',['sch']]]},
 meetlab:{title:'Meetlab',sub:'meten, omrekenen &amp; significante cijfers',vak:'scheikunde',
  desc:'Grootheden en eenheden, omrekenen met voorvoegsels, machten van tien en wetenschappelijke notatie, significante cijfers, volume bepalen, rekenen met percentages en een verhoudingstabel, en concentratie in g/L.',
  home:'meet',groups:[['Meten',['gr','em','ev']],['Omrekenen',['vv','mt']],['Rekenen met meetwaarden',['sc']],['Rekenen met percentages',['pc','vt']],['Oplossingen',['cn']]]},
 deeltjeslab:{title:'Deeltjeslab',sub:'atomen, ionen &amp; soorten stoffen',vak:'scheikunde',
  desc:'Het periodiek systeem, de bouw van een atoom, ionen en het verschil tussen metalen, moleculaire stoffen en zouten.',
  home:'deeltjes',groups:[['Stoffen en elementen',['sv','ps']],['Atomen en ionen',['at','io']],['Soorten stoffen',['sz']],['Herhalen',['door']]]},
 formulelab:{title:'Formulelab',vak:'scheikunde',ext:1,desc:'Namen en formules van zouten en moleculaire stoffen, met Romeinse cijfers en samengestelde ionen.'},
 massalab:{title:'Massalab',vak:'scheikunde',ext:1,desc:'Massa van een deeltje in u, massapercentage en welk zout het is.'},
 gaslab:{title:'Gassen en druk',sub:'gas, druk &amp; gaswetten',vak:'natuurkunde',
  desc:'Wat doen gasdeeltjes in een afgesloten ruimte? Druk, temperatuur en volume, met de gaswetten voor havo/vwo.',
  home:'gas',groups:[['Gas en druk',['gasv']],['Rekenen (havo/vwo)',['gas:h','pv:h']]]},
 materialenlab:{title:'Materiaaleigenschappen',sub:'cohesie, rek &amp; spanning',vak:'natuurkunde',
  desc:'Cohesie, adhesie en capillaire werking. Voor havo/vwo: relatieve rek, mechanische spanning en elasticiteitsmodulus.',
  home:'cap',groups:[['Moleculen trekken elkaar aan',['co']],['Rekenen (havo/vwo)',['rek:h','spa:h','emod:h']]]},
};
const APPID=window.APP_ID||'stoffenlab', APPCFG=APPS[APPID];
const APP_HREF=id=>`../${APPS[id].vak}/${id}.html`;
/* knoppen naar andere labs, per onderdeel */
const MORE={
 rho:[['meetlab','Moeite met gram, kilogram of milliliter? Oefen het omrekenen in het Meetlab.']],
 fa:[['gaslab','Wat doen gasdeeltjes in een afgesloten fles? Kijk bij Gassen en druk.'],['materialenlab','Moleculen trekken elkaar aan. Meer daarover (cohesie en adhesie) bij Materiaaleigenschappen.']],
 kt:[['scheidingslab','Stoffen met een verschillend kookpunt kun je scheiden. Kijk bij indampen en destilleren in het Scheidingslab.']],
 mg:[['scheidingslab','Wil je weten hoe je een mengsel weer uit elkaar haalt? Ga naar het Scheidingslab.'],['meetlab','Hoeveel procent van het mengsel is de stof? Reken het uit in het Meetlab.']],
 zm:[['scheidingslab','Hoe haal je een mengsel weer uit elkaar? Ga naar het Scheidingslab.']],
 sf:[['stoffenlab','Oplossing, suspensie of emulsie? Herhaal de soorten mengsels in het Stoffenlab.']],
 se:[['stoffenlab','Wat is een oplosmiddel? Herhaal de soorten mengsels in het Stoffenlab.']],
 sk:[['stoffenlab','Wat is een kookpunt en een kooktraject? Kijk in het Stoffenlab.']],
 pc:[['stoffenlab','Wat is een mengsel precies? Kijk in het Stoffenlab.']],
 ev:[['stoffenlab','Met massa en volume reken je de dichtheid uit. Oefen het in het Stoffenlab.']],
 gasv:[['stoffenlab','Vast, vloeibaar, gas: herhaal het deeltjesmodel in het Stoffenlab.']],
 sv:[['stoffenlab','Mengsels en zuivere stoffen herhalen? Ga naar het Stoffenlab.'],['scheidingslab','Hoe scheid je een mengsel? Kijk in het Scheidingslab.']],
 at:[['massalab','Rekenen met atoommassa: molecuulmassa en massapercentage oefen je in het Massalab.']],
 io:[['formulelab','Ionen combineren tot een zout: verhoudingsformules oefen je in het Formulelab.']],
 sz:[['formulelab','Namen en formules van zouten en moleculaire stoffen oefen je in het Formulelab.'],['massalab','Molecuulmassa en massapercentage: ga naar het Massalab.']],
 co:[['stoffenlab','Herhaal het deeltjesmodel en de fasen in het Stoffenlab.']],
};
function moreLinks(id){ const M=(MORE[id]||[]).filter(([a])=>a!==APPID&&APPS[a]); if(!M.length) return '';
  return `<div class="morelabs">${M.map(([a,t])=>`<a class="morelink" href="${APP_HREF(a)}"><span>${t}</span><b>${APPS[a].title} →</b></a>`).join('')}</div>`; }
