// ===== Ecosysteemlab – soorten en voedselwebben =====
// Biomassa in kg koolstof per hectare (modelwaarden, niet exact gemeten).
// diet: aandeel van elke prooi in het voedsel bij evenwicht.
// mu: sterftekans per jaar (dieren), m: jaarlijkse afval/omzet (producenten)
// e: modelkeuze voor gegeten koolstof die biomassa wordt (10%, warmbloedigen 4%)
// f: deel dat onverteerd als ontlasting naar de dode resten gaat
// nc: stikstof per koolstof (N:C) in het lichaam
var ECO_DATA = (function(){
  var WARM = 0.04, KOUD = 0.10;
  var bos = {
    id:'bos', naam:'Het bos', sub:'Een Nederlands loofbos, zoals op de Veluwe',
    neerslagNaam:'Neerslag', mensNaam:'Houtkap en jacht',
    top:['vos','wolf'],
    species:[
      {id:'eik', naam:'Eik', groep:'producent', B:8000, m:0.08, kappa:0.8, nc:0.035, info:'Grote boom. Groeit langzaam en legt veel koolstof vast in hout. Bladeren en eikels zijn voedsel voor rupsen, muizen en herten.'},
      {id:'struik', naam:'Struikgewas', groep:'producent', B:300, m:0.08, kappa:0.3, nc:0.04, info:'Braam, hazelaar en lijsterbes. Herten en konijnen knabbelen eraan.'},
      {id:'gras', naam:'Grassen & kruiden', groep:'producent', B:200, m:0.3, kappa:0.3, nc:0.05, info:'Groeien snel op open plekken. Belangrijk voedsel voor konijnen, herten en slakken. Profiteren van extra stikstof.'},
      {id:'bosbes', naam:'Bosbes', groep:'producent', B:200, m:0.15, kappa:0.4, nc:0.04, nGevoelig:true, info:'Lage struik onder de bomen. Kan achteruitgaan bij veel stikstof. Het model vereenvoudigt dit tot een directe groeiremming.'},
      {id:'muis', naam:'Bosmuis', groep:'herbivoor', B:2.0, mu:1.2, e:WARM, f:0.3, nc:0.2, diet:{bosbes:0.4, eik:0.4, gras:0.2}, info:'Eet zaden, eikels en bessen. Voedsel voor bosuil, wezel en vos.'},
      {id:'hert', naam:'Edelhert', groep:'herbivoor', B:12.0, mu:0.08, s:0.15, e:WARM, f:0.4, nc:0.2, diet:{struik:0.5, gras:0.35, bosbes:0.1, eik:0.05}, jacht:0.12, info:'Grote grazer. Zonder wolf kan het aantal herten zo groeien dat jonge bomen en struiken worden kaalgegeten.'},
      {id:'konijn', naam:'Konijn', groep:'herbivoor', B:3.0, mu:0.5, e:WARM, f:0.4, nc:0.2, diet:{gras:0.8, struik:0.2}, info:'Eet vooral gras. Belangrijkste prooi van de vos.'},
      {id:'rups', naam:'Rupsen', groep:'herbivoor', B:3.0, mu:1.5, e:KOUD, f:0.4, nc:0.2, diet:{eik:0.7, struik:0.3}, info:'Eten bladeren van eik en struiken. Koolmezen voeren hun jongen met rupsen.'},
      {id:'slak', naam:'Slakken', groep:'herbivoor', B:4.0, mu:0.8, e:KOUD, f:0.4, nc:0.2, diet:{gras:0.6, bosbes:0.2, struik:0.2}, droogtegevoelig:true, info:'Eten kruiden en bladeren. Hebben vocht nodig: bij droogte sterven er veel.'},
      {id:'mees', naam:'Koolmees', groep:'carnivoor', B:0.25, mu:0.5, e:WARM, f:0.25, nc:0.2, diet:{rups:0.85, eik:0.15}, info:'Eet vooral rupsen, in de winter ook zaden. Een alleseter.'},
      {id:'egel', naam:'Egel', groep:'carnivoor', B:0.35, mu:0.35, e:WARM, f:0.25, nc:0.2, diet:{slak:0.65, rups:0.35}, info:'Zoekt \'s nachts naar slakken, kevers en rupsen.'},
      {id:'uil', naam:'Bosuil', groep:'carnivoor', B:0.06, mu:0.15, e:WARM, f:0.2, nc:0.2, diet:{muis:0.75, mees:0.15, konijn:0.1}, gifgevoelig:true, info:'Jaagt \'s nachts, vooral op muizen. Gif hoopt zich op in uilen (bioaccumulatie).'},
      {id:'wezel', naam:'Wezel', groep:'carnivoor', B:0.05, mu:0.5, e:WARM, f:0.2, nc:0.2, diet:{muis:0.85, mees:0.15}, info:'Kleinste roofdier van Nederland. Past door muizengangen.'},
      {id:'vos', naam:'Vos', groep:'top', B:0.12, mu:0.25, e:WARM, f:0.2, nc:0.2, diet:{konijn:0.5, muis:0.3, egel:0.1, bosbes:0.1}, jacht:0.3, gifgevoelig:true, info:'Eet konijnen en muizen, maar ook bessen: een alleseter aan de top.'},
      {id:'wolf', naam:'Wolf', groep:'top', B:0.15, mu:0.2, e:WARM, f:0.2, nc:0.2, diet:{hert:0.85, konijn:0.1, vos:0.05}, gifgevoelig:true, info:'Sinds 2019 weer op de Veluwe. Jaagt vooral op herten en houdt zo hun aantal in toom.'},
      {id:'schimmel', naam:'Schimmels & bodembacteriën', groep:'reducent', nc:0.2, info:'Breken dode resten (detritus) af. Daarbij komen CO\u2082 en mineralen (nitraat) vrij, die planten weer opnemen.'}
    ],
    houtkap:{eik:0.08, struik:0.08},
    events:[
      {id:'kap', naam:'Boskap', icoon:'\u{1FA93}', tekst:'Een groot stuk bos wordt gekapt. Eiken \u221240%, struiken \u221230%. Het hout wordt afgevoerd.'},
      {id:'ziekte', naam:'Infectieziekte', icoon:'\u{1F9A0}', tekst:'Myxomatose bij konijnen (\u221270%) en schurft bij vossen (\u221240%).'},
      {id:'droogte', naam:'Droogte', icoon:'\u2600\uFE0F', tekst:'Twee droge jaren. Gras en bosbes groeien slecht, slakken \u221260%.'},
      {id:'gif', naam:'Gifdumping', icoon:'\u2620\uFE0F', tekst:'Gif in de bodem. Bodemleven \u221290%. Gif hoopt zich op in de voedselketen: roofdieren aan de top \u221250%.'},
      {id:'rupsen', naam:'Rupsenplaag', icoon:'\u{1F41B}', tekst:'Na een warme lente vliegen er veel motten binnen: rupsen \u00d73. De mezen zijn te laat met broeden en eten minder rupsen.'}
    ]
  };
  var zee = {
    id:'noordzee', naam:'De Noordzee', sub:'Kustzee met Waddenzee, zandbanken en mosselbanken',
    neerslagNaam:'Zoetwaterinstroom (rivieren)', mensNaam:'Visserij',
    top:['kabeljauw','zeehond'],
    species:[
      {id:'fyto', naam:'Fytoplankton', groep:'producent', B:60, m:3.0, kappa:0.5, nc:0.15, info:'Microscopisch kleine algen die in het water zweven. Groeien razendsnel als er genoeg licht en voedingsstoffen zijn.'},
      {id:'wier', naam:'Zeewier', groep:'producent', B:150, m:0.6, kappa:0.6, nc:0.06, info:'Blaaswier en suikerwier op dijken, stenen en mosselbanken. Voedsel voor zee-egels.'},
      {id:'zeegras', naam:'Zeegras', groep:'producent', B:80, m:0.8, kappa:0.6, nc:0.05, info:'Echte plant (geen wier) op het wad. Rotganzen en wadslakjes eten ervan.'},
      {id:'slikalg', naam:'Slikalgen', groep:'producent', B:40, m:2.0, kappa:0.5, nc:0.13, info:'Kiezelwieren die als een bruin laagje op het slik groeien. Voedsel voor wadslakjes.'},
      {id:'zoo', naam:'Zo\u00f6plankton', groep:'herbivoor', B:15, mu:3.0, e:KOUD, f:0.3, nc:0.2, diet:{fyto:1.0}, plastic:true, info:'Kleine kreeftachtigen (roeipootkreeftjes) die fytoplankton eten. Voedsel voor haring en zandspiering.'},
      {id:'mossel', o2:0.35, naam:'Mossel', groep:'herbivoor', B:40, mu:0.3, e:KOUD, f:0.4, nc:0.2, diet:{fyto:0.85, slikalg:0.15}, bodem:true, kalk:true, plastic:true, vangst:0.2, info:'Filtert fytoplankton uit het water. Een mossel filtert tot 2 liter per uur.'},
      {id:'wadslak', o2:0.6, naam:'Wadslakje', groep:'herbivoor', B:6, mu:1.0, e:KOUD, f:0.4, nc:0.2, diet:{slikalg:0.7, zeegras:0.3}, bodem:true, kalk:true, info:'Piepklein slakje op het wad. Graast slikalgen en het laagje op zeegras.'},
      {id:'zeeegel', o2:1, naam:'Zee-egel', groep:'herbivoor', B:8, mu:0.3, e:KOUD, f:0.4, nc:0.2, diet:{wier:0.9, zeegras:0.1}, bodem:true, kalk:true, zoutgevoelig:true, info:'Graast zeewier. Zonder vijanden kan hij wiervelden kaal eten.'},
      {id:'rotgans', naam:'Rotgans', groep:'herbivoor', B:0.3, mu:0.25, e:WARM, f:0.55, nc:0.2, diet:{zeegras:0.7, wier:0.3}, olie:true, info:'Overwintert op het wad en eet zeegras en zeesla.'},
      {id:'haring', naam:'Haring', groep:'carnivoor', B:5, mu:0.5, e:KOUD, f:0.2, nc:0.2, diet:{zoo:1.0}, vangst:0.35, info:'Scholenvis die zo\u00f6plankton eet. Belangrijke prooi en belangrijke vangst.'},
      {id:'spiering', naam:'Zandspiering', groep:'carnivoor', B:4, mu:0.6, e:KOUD, f:0.2, nc:0.2, diet:{zoo:1.0}, warmtegevoelig:true, vangst:0.4, info:'Klein visje dat zich in het zand ingraaft. Voedsel voor kabeljauw, zeehonden en zeevogels.'},
      {id:'zeester', o2:1, naam:'Zeester', groep:'carnivoor', B:4, mu:0.3, e:KOUD, f:0.2, nc:0.2, diet:{mossel:0.8, zeeegel:0.1, wadslak:0.1}, bodem:true, zoutgevoelig:true, info:'Trekt mosselschelpen open met zijn zuignapjes.'},
      {id:'krab', o2:0.9, naam:'Strandkrab', groep:'carnivoor', B:3, mu:0.5, e:KOUD, f:0.2, nc:0.2, diet:{wadslak:0.4, mossel:0.4, zeeegel:0.2}, bodem:true, plastic:true, info:'Eet slakjes, jonge mosselen en kleine zee-egels.'},
      {id:'kabeljauw', o2:0.4, naam:'Kabeljauw', groep:'top', B:3, mu:0.25, e:KOUD, f:0.2, nc:0.2, diet:{haring:0.35, spiering:0.35, krab:0.2, zeeegel:0.1}, warmtegevoelig:true, vangst:0.35, info:'Grote roofvis. Trekt bij warmer water naar het noorden. Houdt krabben en zee-egels in toom.'},
      {id:'zeehond', naam:'Gewone zeehond', groep:'top', B:0.3, mu:0.12, e:WARM, f:0.2, nc:0.2, diet:{haring:0.35, kabeljauw:0.3, spiering:0.35}, olie:true, info:'Rust op zandplaten in de Waddenzee en jaagt op vis.'},
      {id:'bacterie', naam:'Mariene bacteri\u00ebn', groep:'reducent', nc:0.2, info:'Breken dode resten af op de bodem. Daarbij gebruiken ze zuurstof. Bij veel dode algen kan de zuurstof op raken.'}
    ],
    events:[
      {id:'olie', naam:'Olieramp', icoon:'\u{1F6E2}\uFE0F', tekst:'Een tanker lekt olie. Rotganzen \u221260%, zeehonden \u221240%, plankton en zeegras \u221230 tot \u221240%.'},
      {id:'warm', naam:'Hittegolf in zee', icoon:'\u{1F321}\uFE0F', tekst:'Het zeewater wordt 3 jaar lang warmer. Kabeljauw trekt naar het noorden, zandspiering en zeewier krijgen het moeilijk.'},
      {id:'overbevissing', naam:'Overbevissing', icoon:'\u{1F3A3}', tekst:'Een topjaar voor de vloot: haring \u221260%, kabeljauw \u221260%, zandspiering \u221250%.'},
      {id:'eutro', naam:'Eutrofi\u00ebring', icoon:'\u{1F33E}', tekst:'Rivieren voeren veel kunstmest aan. Het fytoplankton bloeit. Als de algen sterven, verbruiken bacteri\u00ebn zuurstof.'},
      {id:'plastic', naam:'Microplastics', icoon:'\u{1F9F4}', tekst:'Plastic deeltjes in het water. Zo\u00f6plankton, mosselen en krabben krijgen plastic binnen in plaats van voedsel.'}
    ]
  };
  return {bos:bos, noordzee:zee};
})();
if (typeof module !== 'undefined') module.exports = ECO_DATA;
