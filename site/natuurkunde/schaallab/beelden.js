const pilot = {
  aarde: 'Illustratie van de aarde',
  jupiter: 'Illustratie van Jupiter',
  'rode-bloedcel': 'Medische illustratie van een rode bloedcel',
  voetbal: 'Illustratie van een voetbal',
};

export const beelden = Object.fromEntries(Object.entries(pilot).map(([id, alt]) => [id, {
  src: 'assets/' + id + '.webp',
  fallback: 'assets/' + id + '.svg',
  alt,
  goedgekeurd: true,
  credit: 'Oefenlab / OpenAI · origineel beeld uit de goedgekeurde beeldpilot',
  bron: 'https://github.com/jtreinders/Oefenlab/commit/b486fd82eb25b7ffe2c786e49eaed6910594807d',
}]));

for (const id of ['mercurius', 'venus', 'mars', 'saturnus', 'uranus', 'neptunus', 'maan', 'zon']) {
  beelden[id] = {
    src: 'assets/' + id + '.webp',
    alt: 'Schijfmodel met Solar System Scope-textuur',
    goedgekeurd: false,
    credit: 'Solar System Scope · CC BY 4.0 · textuur geprojecteerd op een schijf',
    bron: 'https://www.solarsystemscope.com/textures/',
  };
}

const waarnemingen = {
  orionnevel: ['heic0601a', 'Gas en stof in het centrum van de Orionnevel', 'NASA, ESA, M. Robberto (STScI/ESA) en Hubble Space Telescope Orion Treasury Project Team', 620, 620],
  krabnevel: ['heic0515a', 'Filamenten in de Krabnevel', 'NASA, ESA, Allison Loll en Jeff Hester (Arizona State University), met dank aan Davide De Martin (ESA/Hubble)', 620, 620],
  andromeda: ['heic1502a', 'Mozaïek van een gedeelte van Andromeda', 'NASA, ESA, J. Dalcanton, B. F. Williams en L. C. Johnson (University of Washington, USA), het PHAT-team en R. Gendler', 768, 245],
  triangulum: ['heic1901a', 'Hubble-mozaïek van het Driehoekstelsel', 'NASA, ESA, M. Durbin, J. Dalcanton en B. F. Williams (University of Washington)', 768, 432],
};
for (const [id,[hubble,alt,maker,width,height]] of Object.entries(waarnemingen)) {
  beelden[id] = {
    foto: true, src: 'assets/' + id + '.webp', alt, width, height, goedgekeurd: false,
    credit: maker + ' · CC BY 4.0 · verkleind',
    bron: 'https://esahubble.org/images/' + hubble + '/',
  };
}

export const schaalRasterbeelden = Object.create(null);

// Alleen objectbeelden waarvan de gemeten zijde of as is vastgelegd.
// Detailfoto’s met onbekende uitsnede blijven buiten de schaalweergave.
for (const [id,as,verhouding,alt] of [
  ['kubus-cm','breedte',1,'Vooraanzicht van een kubus van één kubieke centimeter'],
  ['papier-a4','hoogte',210/297,'Een A4-vel, gemeten langs de lange zijde'],
  ['mens','hoogte',.43,'Illustratie van een rechtopstaande volwassene'],
  ['struisvogel','hoogte',.65,'Illustratie van een rechtopstaande struisvogel'],
  ['tafeltennisbal','breedte',1,'Illustratie van een tafeltennisbal'],
  ['foerageerbij','breedte',1.8,'Zijaanzicht van een honingbij'],
]) {
  schaalRasterbeelden[id] = {
    src:'assets/schaal-'+id+'.webp', as, verhouding, alt, goedgekeurd:true,
    asFractie:id==='foerageerbij'?400/462:1,
    credit:'Oefenlab / OpenAI · schaalillustratie',
    bron:'./assets/schaal-'+id+'.webp',
  };
}

// Enkel geometrische modellen waar de gemeten afmeting daadwerkelijk aan de
// afgebeelde fysieke doorsnede of as toe te kennen is. Niet bij routes,
// bindingslengtes, golflengtes of afstanden tussen verschillende objecten.
const schema = {
  bol:[100,100,'<circle cx="50" cy="50" r="50" fill="url(#licht)"/>'],
  kern:[100,100,'<circle cx="50" cy="50" r="50" fill="url(#licht)"/><circle cx="37" cy="38" r="17" fill="#ffffff" opacity=".17"/><circle cx="63" cy="57" r="18" fill="#20354b" opacity=".18"/>'],
  staaf:[100,33,'<rect width="100" height="33" rx="16.5" fill="url(#licht)"/><path d="M22 18Q38 6 54 18T78 12" fill="none" stroke="#fff" opacity=".45"/>'],
  schijf:[100,45,'<ellipse cx="50" cy="22.5" rx="50" ry="22.5" fill="url(#licht)"/><ellipse cx="50" cy="22.5" rx="30" ry="12" fill="#f3d9b8" opacity=".4"/>'],
  spoor:[100,100,'<circle cx="50" cy="50" r="42" fill="none" stroke="url(#licht)" stroke-width="16"/>'],
  veld:[100,45,'<rect width="100" height="45" fill="#285879"/><path d="M1 1H99V44H1ZM50 1V44M14 1V44M86 1V44M1 7H99M1 38H99" stroke="#fff" fill="none"/>'],
  spiegel:[100,93,'<path d="M25 0H75L100 46.5L75 93H25L0 46.5Z" fill="url(#licht)"/><path d="M25 0L75 93M75 0L25 93M0 46.5H100" stroke="#fbf4cb" stroke-width="1" opacity=".75"/>'],
  toren:[35,100,'<path d="M16 0H19V12L22 44L28 73L35 100H27L22 84H13L8 100H0L7 73L13 44L16 12Z" fill="url(#licht)"/><path d="M4 88H31M8 74H27M12 52H23" stroke="#fff" opacity=".65"/>'],
  boom:[67,100,'<path d="M32 0Q41 18 42 27Q56 28 52 42Q64 44 59 59Q71 62 65 74Q62 82 41 83L43 100H24L26 81Q4 84 1 74Q-2 64 10 58Q3 45 18 40Q13 30 25 25Z" fill="url(#licht)"/>'],
  giraffe:[64,100,'<path d="M53 0L56 1L58 6Q64 8 64 13L55 15L50 12L45 40L38 64L40 100H35L31 73L23 73L19 100H14L15 71L8 68L5 100H0L1 65Q2 54 14 53L30 54L39 26L44 5L48 7L48 0L51 1L51 6Z" fill="url(#licht)"/><path d="M44 21l4 4-5 5-2-4zM23 58l4 4-4 5-5-3zM34 66l3 2-1 6-4-4zM9 62l4-3 3 6-6 2z" fill="#6e4931"/>'],
  vinvis:[100,31,'<path d="M0 17Q4 6 22 5Q58 0 83 11L94 7L100 3L97 13L100 18L91 17L81 15Q64 24 48 24L39 31L31 30L34 24Q7 24 0 17Z" fill="url(#licht)"/><path d="M8 17Q29 23 48 20" fill="none" stroke="#f4f7f8" opacity=".8"/><circle cx="10" cy="12" r="1" fill="#142837"/>'],
  eenvoudigDier:[100,50,'<path d="M0 25Q0 6 24 4Q36 0 65 2Q96 5 100 19Q101 39 80 46Q66 51 41 49Q0 50 0 25Z" fill="url(#licht)"/><path d="M14 23Q47 11 82 24" fill="none" stroke="#f4fbfc" opacity=".6"/>'],
  mier:[100,50,'<g fill="url(#licht)"><ellipse cx="22" cy="26" rx="22" ry="15"/><ellipse cx="53" cy="24" rx="13" ry="11"/><circle cx="82" cy="23" r="14"/></g><path d="M51 22L37 5L20 0M53 25L47 42L35 50M58 25L67 41L82 46M88 15L94 5L100 3" fill="none" stroke="#423729" stroke-width="2.5"/>'],
  iss:[100,56,'<g fill="#344c8b" stroke="#92aecc"><rect x="0" y="0" width="17" height="56"/><rect x="20" y="0" width="16" height="56"/><rect x="64" y="0" width="16" height="56"/><rect x="83" y="0" width="17" height="56"/></g><path d="M0 28H100M45 15H55V42H45Z" fill="#bed0dd" stroke="#dfe8ef" stroke-width="2"/>'],
  brug:[100,34,'<path d="M0 23Q50 56 100 23M0 34H100M1 0V34M99 0V34M0 2Q50 57 100 2" fill="none" stroke="#a9574f" stroke-width="2"/><path d="M16 20V34M28 27V34M40 30V34M50 30V34M60 30V34M72 27V34M84 20V34" stroke="#b87768"/>'],
  burj:[28,100,'<path d="M14 0H15V23H17V36H20V53H22V67H25V84H28V100H0V89H3V73H6V58H9V42H12V23H14Z" fill="url(#licht)"/>'],
  haar:[100,100,'<circle cx="50" cy="50" r="50" fill="#664733"/><circle cx="50" cy="50" r="42" fill="#a37251"/><circle cx="50" cy="50" r="15" fill="#6e503d"/>'],
  raket:[26,100,'<path d="M13 0Q20 9 20 24V76L26 94L22 100H17V88H9V100H4L0 94L6 76V24Q6 10 13 0Z" fill="url(#licht)"/><path d="M6 57H20M6 63H20M6 78H20" stroke="#fff" opacity=".74"/>'],
};
const schemaData = (key,kleur) => {
 const [w,h,shape]=schema[key];
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><radialGradient id="licht" cx=".35" cy=".29" r=".75"><stop stop-color="#f8fafc"/><stop offset=".45" stop-color="'+kleur+'"/><stop offset="1" stop-color="#263d58"/></radialGradient></defs>'+shape+'</svg>';
 return ['data:image/svg+xml,'+encodeURIComponent(svg),w/h];
};
const bekendeSchema = {
  fullereen:['bol','#5f7c90','Bolmodel van het koolstofskelet'],
  coronavirus:['bol','#bd7480','Schijfmodel: breedte van de envelop'],
  rinovirus:['bol','#af7a99','Schijfmodel van de virusdiameter'],
  tmv:['staaf','#739f6f','Staafmodel van het tabaksmozaïekvirus'],
  'e-coli':['staaf','#77a968','Staafmodel van de bacterie'],
  stafylokok:['bol','#d6a45e','Schijfmodel van één bacterie'],
  eicel:['bol','#dfa0a2','Schijfmodel van de eicel'],
  celkern:['bol','#a180c0','Vereenvoudigd breedtemodel van de celkern'],
  volvox:['bol','#79aa67','Benaderend bolmodel van de kolonie'],
  zandkorrel:['bol','#d8b27e','Benaderend doorsnedemodel van één zandkorrel'],
  reuzenkwal:['schijf','#a68ccb','Breedtemodel van het scherm, zonder tentakels'],
  haar:['haar','#a37251','Schematische dwarsdoorsnede van één haar'],
  pantoffeldiertje:['eenvoudigDier','#9cb676','Schematische lichaamslengte van een pantoffeldiertje'],
  mier:['mier','#7e6352','Schematische voorbeeldlengte van een mier'],
  giraffe:['giraffe','#d3a568','Hoogtesilhouet van een giraffe','hoogte'],
  'blauwe-vinvis':['vinvis','#637e91','Lengtesilhouet van snuit tot staartpunt'],
  sequoiadendron:['boom','#588459','Schematische hoogte van de mammoetboom','hoogte'],
  'burj-khalifa':['burj','#8ca3b1','Architectonische hoogte tot de spits','hoogte'],
  iss:['iss','#9eb9c4','Schematische breedte met zonnepanelen'],
  'golden-gate':['brug','#bb6d56','Schema van de hoofdoverspanning tussen twee pijlers'],
  'waarneembare-heelal':['bol','#8296bc','Schematische diameter van de waarneembare ruimte'],
  badmintonveld:['veld','#4a8298','Schematisch bovenaanzicht, gehele veldlengte'],
  eiffeltoren:['toren','#978475','Hoogtesilhouet van de Eiffeltoren','hoogte'],
  'saturn-v':['raket','#b2b4b8','Hoogtesilhouet van Saturn V','hoogte'],
  jwst:['spiegel','#d5a649','Model van de hoofdspiegel, niet de hele telescoop'],
  'sagittarius-a':['spoor','#e79954','Schematische diameter van de emissiering'],
  melkweg:['schijf','#96a1cb','Schematische diameter van de sterschijf'],
  andromeda:['schijf','#99a6cf','Schematische breedte van de sterschijf'],
  triangulum:['schijf','#9a9fc8','Schematische diameter van de sterschijf'],
};
export function schaalModelVoor(o) {
 const bekende=bekendeSchema[o.id];
 const data=bekende||(
  o.categorie==='atomen' ? ['bol','#78a9cc','Cirkelmodel van tweemaal de opgegeven referentiestraal'] :
  o.categorie==='kernen' ? ['kern','#b483ae','Cirkelmodel van de opgegeven kernmaat'] :
  o.categorie==='sterren' && /diameter/.test(o.maat) ? ['bol','#eab965','Cirkelmodel van de opgegeven sterdiameter'] :
  /^(maan-|sb-)/.test(o.id)&&/diameter/.test(o.maat) ? ['bol','#aaa3a1','Cirkelmodel van de opgegeven (gemiddelde) diameter'] :
  null
 );
 if(!data)return null;
 const [src,verhouding]=schemaData(data[0],data[1]);
 return {src,verhouding,as:data[3]||'breedte',alt:data[2],schema:true};
}

// Herkenbare schaalillustraties, met het lokale schema als laadfallback.
for (const [id,as,verhouding,alt] of [
  ['giraffe','hoogte',280/418,'Illustratie van een rechtopstaande giraffe'],
  ['blauwe-vinvis','breedte',432/100,'Zijaanzicht van een blauwe vinvis'],
  ['sequoiadendron','hoogte',276/424,'Illustratie van een volwassen mammoetboom'],
  ['burj-khalifa','hoogte',153/418,'Illustratie van Burj Khalifa tot de spits'],
  ['eiffeltoren','hoogte',256/430,'Illustratie van de Eiffeltoren tot de antenne'],
  ['saturn-v','hoogte',84/429,'Illustratie van de volledige Saturn V-raket'],
  ['mier','breedte',419/171,'Zijaanzicht langs het lichaam van een mier'],
  ['reuzenkwal','breedte',406/295,'Illustratie van het scherm van een Nomurakwal'],
]) {
  const d=bekendeSchema[id];
  schaalRasterbeelden[id]={
    src:'assets/schaal-'+id+'.webp', fallback:schemaData(d[0],d[1])[0], fallbackSchema:true,
    as, verhouding, alt, goedgekeurd:true,
    asFractie:id==='mier'?294/419:1, asBegin:id==='mier'?84/419:0,
    credit:'Oefenlab / OpenAI · schaalillustratie', bron:'./assets/schaal-'+id+'.webp',
  };
}
