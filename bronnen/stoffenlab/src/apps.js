/* ============================================================
   DE APPS: één broncode, zes labs (plus links naar Formulelab en Massalab). De build zet window.APP_ID.
   groups: [kopje, ['id' | 'id:v' (alleen vmbo) | 'id:h' (alleen havo/vwo) | 'id:o' (alleen onderbouw) | 'id:ovh' (alle drie)]]
   ============================================================ */
const APPS={
 stoffenlab:{title:'Stoffen',sub:'stoffen, mengsels &amp; reacties',vak:'scheikunde',
  desc:'Oefen met stofeigenschappen, veilig werken, dichtheid, fasen, mengsels en chemische reacties, met bewegende deeltjes en een niveauknop voor vmbo en havo/vwo.',
  home:'water',groups:[['Stoffen herkennen',['ovw:o','oeig:o']],['Zuivere stoffen en mengsels',['ozm:o','omg:o','oopl:o']],['Massa en volume',['omas:o','oev:o']],['Dichtheid',['over:o','orho:o','ouit:o']],
   ['Stoffen herkennen',['vw','eig','rho']],['Fasen',['fa']],['Zuivere stoffen en mengsels',['zm','kt','mg']],['Reacties',['re']],['Herhalen',['door:ovh']]]},
 scheidingslab:{title:'Scheidingsmethoden',sub:'mengsels scheiden',vak:'scheikunde',
  desc:'Filtreren, bezinken, centrifugeren, extraheren, adsorberen, indampen en destilleren. Met de opstelling én ingezoomd op de deeltjes.',
  home:'scheid',groups:[['Methoden',['sf','se','sk']],['Kiezen',['sch']]]},
 meetlab:{title:'Meten en eenheden',sub:'meten, omrekenen &amp; significante cijfers',vak:'scheikunde',
  desc:'Grootheden en eenheden, omrekenen met voorvoegsels, machten van tien en wetenschappelijke notatie, significante cijfers, volume bepalen, rekenen met percentages en een verhoudingstabel, en concentratie in g/L.',
  home:'meet',groups:[['Meten',['gr','em','ev']],['Omrekenen',['vv','mt']],['Rekenen met meetwaarden',['sc']],['Rekenen met percentages',['pc','vt']],['Oplossingen',['cn']]]},
 deeltjeslab:{title:'Atomen en ionen',sub:'atomen, ionen &amp; soorten stoffen',vak:'scheikunde',
  desc:'Het periodiek systeem, de bouw van een atoom, isotopen, ionen en het verschil tussen metalen, moleculaire stoffen en zouten.',
  home:'deeltjes',groups:[['Stoffen en elementen',['sv','ps']],['Atomen en ionen',['at','iso','gam:h','io']],['Soorten stoffen',['sz']],['Herhalen',['door']]]},
 formulelab:{title:'Formules en namen',vak:'scheikunde',ext:1,desc:'Namen en formules van zouten en moleculaire stoffen, met Romeinse cijfers en samengestelde ionen.'},
 massalab:{title:'Massa en massapercentage',vak:'scheikunde',ext:1,desc:'Massa van een deeltje in u, massapercentage en welk zout het is.'},
 gaslab:{title:'Gassen en druk',sub:'gas, druk &amp; gaswetten',vak:'natuurkunde',
  desc:'Wat doen gasdeeltjes in een afgesloten ruimte? Druk, temperatuur en volume, met de gaswetten voor havo/vwo.',
  home:'gas',groups:[['Gas en druk',['gasv']],['Rekenen (havo/vwo)',['gas:h','pv:h']]]},
 materialenlab:{title:'Materiaaleigenschappen',sub:'cohesie, rek &amp; spanning',vak:'natuurkunde',
  desc:'Cohesie, adhesie en capillaire werking. Voor havo/vwo: relatieve rek, mechanische spanning en elasticiteitsmodulus.',
  home:'cap',groups:[['Moleculen trekken elkaar aan',['co']],['Rekenen (havo/vwo)',['rek:h','spa:h','emod:h']]]},
};
const APPID=window.APP_ID||'stoffenlab', APPCFG=APPS[APPID];
const APP_HREF=id=>`../${APPS[id].vak}/${id}.html`;
/* alle labs beginnen op Vrij proberen (besluit JT 31-10-2026); een link kiest met ?tab= een ander tabblad */
/* knoppen naar andere labs, per onderdeel */
const MORE={
 rho:[['meetlab','Moeite met gram, kilogram of milliliter? Oefen het omrekenen bij Meten en eenheden.']],
 fa:[['gaslab','Wat doen gasdeeltjes in een afgesloten fles? Kijk bij Gassen en druk.'],['materialenlab','Moleculen trekken elkaar aan. Meer daarover (cohesie en adhesie) bij Materiaaleigenschappen.']],
 kt:[['scheidingslab','Stoffen met een verschillend kookpunt kun je scheiden. Kijk bij indampen en destilleren bij Scheidingsmethoden.']],
 mg:[['scheidingslab','Wil je weten hoe je een mengsel weer uit elkaar haalt? Ga naar het onderdeel Scheidingsmethoden.'],['meetlab','Hoeveel procent van het mengsel is de stof? Reken het uit bij Meten en eenheden.']],
 zm:[['scheidingslab','Hoe haal je een mengsel weer uit elkaar? Ga naar het onderdeel Scheidingsmethoden.']],
 sf:[['stoffenlab','Oplossing, suspensie of emulsie? Herhaal de soorten mengsels bij Stoffen.']],
 se:[['stoffenlab','Wat is een oplosmiddel? Herhaal de soorten mengsels bij Stoffen.']],
 sk:[['stoffenlab','Wat is een kookpunt en een kooktraject? Kijk bij Stoffen.']],
 pc:[['stoffenlab','Wat is een mengsel precies? Kijk bij Stoffen.']],
 ev:[['stoffenlab','Met massa en volume reken je de dichtheid uit. Oefen het bij Stoffen.']],
 gasv:[['stoffenlab','Vast, vloeibaar, gas: herhaal het deeltjesmodel bij Stoffen.']],
 sv:[['stoffenlab','Mengsels en zuivere stoffen herhalen? Ga naar het onderdeel Stoffen.'],['scheidingslab','Hoe scheid je een mengsel? Kijk bij Scheidingsmethoden.']],
 at:[['massalab','Rekenen met atoommassa: molecuulmassa en massapercentage oefen je bij Massa en massapercentage.']],
 io:[['formulelab','Ionen combineren tot een zout: verhoudingsformules oefen je bij Formules en namen.']],
 sz:[['formulelab','Namen en formules van zouten en moleculaire stoffen oefen je bij Formules en namen.'],['massalab','Molecuulmassa en massapercentage: ga naar het onderdeel Massa en massapercentage.']],
 co:[['stoffenlab','Herhaal het deeltjesmodel en de fasen bij Stoffen.']],
};
function moreLinks(id){ const M=(MORE[id]||[]).filter(([a])=>a!==APPID&&APPS[a]); if(!M.length) return '';
  return `<div class="morelabs">${M.map(([a,t])=>`<a class="morelink" href="${APP_HREF(a)}"><span>${t}</span><b>${APPS[a].title} →</b></a>`).join('')}</div>`; }
