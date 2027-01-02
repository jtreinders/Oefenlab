/* Presentatie Radioactief verval (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var HV = ['rv-alfaverval', 'rv-betaverval', 'rv-vergelijking', 'rv-dikte', 'rv-dosisstap'];   /* deze stappen staan in het lab alleen bij havo/vwo */
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/radioactief-verval/index.html', stap: stap, alt: alt, hulp: hulp, niveau: HV.indexOf(stap) < 0 ? 'vmbo' : 'havo' }; };
PRESENTATIELAB.add({
  id: 'radioactief-verval', vak: 'natuurkunde', titel: 'Radioactief verval', jaren: [3, 4, 5], bank: 'radioactief-verval', toets: 'radioactief-verval',
  lab: ['../natuurkunde/radioactief-verval/index.html?tab=oefen', 'Oefen bij Radioactief verval'],
  omschrijving: 'Alfa-, bèta- en gammastraling, isotopen, halveringstijd en activiteit, bestraling en besmetting, en straling in het ziekenhuis. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt'], ['havo', 'havo/vwo', 'havo']],
  leerdoelen: [{ id: 'soorten' }, { id: 'isotopen' }, { id: 'vergelijking' }, { id: 'halvering' }, { id: 'afscherming' }, { id: 'dosis' }, { id: 'veilig' }, { id: 'toepassing' }],
  dias: [
    { ld: 'soorten', titel: 'Wat is radioactief?', stap: true, punten: ['In een atoom zit een <b>kern</b>.', 'Sommige kernen zijn <b>niet stabiel</b>.', 'Ze veranderen vanzelf en zenden <b>straling</b> uit.'],
      beeld: b('rv-wat', 'Een onrustige atoomkern trilt en schiet een klein stukje weg. Daarna is hij rustig.', 'rv-wiebel') },
    { ld: 'soorten', titel: 'Drie soorten straling', stap: true, punten: ['<b>Alfa (α)</b>: 2 protonen en 2 neutronen.', '<b>Bèta (β)</b>: een snel elektron.', '<b>Gamma (γ)</b>: een soort heel sterk, onzichtbaar licht.'],
      beeld: b('rv-soorten', 'Drie soorten straling uit een kern: een zwaar stukje, een licht elektron en een golf.', 'rv-drie') },
    { ld: 'soorten', titel: 'Hoe ver komt straling?', stap: true, punten: ['α stopt al bij <b>papier</b>.', 'β stopt bij een paar millimeter <b>aluminium</b>.', 'γ gaat zelfs door lood, maar wordt wel <b>zwakker</b>.'],
      beeld: b('rv-ver', 'Alfastraling stopt bij papier, bètastraling bij aluminium. Gammastraling gaat deels door lood.') },
    { ld: 'soorten', bankvraag: 'rv04' },

    { ld: 'isotopen', titel: 'Isotopen', stap: true, punten: ['Elk koolstofatoom heeft <b>6 protonen</b>.', 'Het aantal neutronen kan verschillen.', 'Zulke atomen heten <b>isotopen</b>.'],
      beeld: b('rv-isotopen', 'Drie waterstofkernen. Ze hebben alle drie één proton, maar een ander aantal neutronen.', 'rv-isotoop') },
    { ld: 'isotopen', titel: 'Koolstof-14', stap: true, punten: ['14 is het <b>massagetal</b>: protonen + neutronen.', '14 − 6 = <b>8 neutronen</b>.', 'Koolstof-12 is stabiel, koolstof-14 is radioactief.'],
      beeld: b('rv-isotopen', 'Een koolstofatoom met vergroot de kern van koolstof-14: 6 protonen en 8 neutronen.') },
    { ld: 'isotopen', bankvraag: 'bij2' },

    { ld: 'vergelijking', titel: 'Alfaverval', lv: ['havo'], stap: true, punten: ['Er gaan 2 protonen en 2 neutronen weg.', 'Het massagetal daalt met <b>4</b>.', 'Het atoomnummer daalt met <b>2</b>.'],
      beeld: b('rv-alfaverval', 'Een curiumkern schiet 2 protonen en 2 neutronen weg. De tellers van massa en lading gaan omlaag.', 'rv-alfa') },
    { ld: 'vergelijking', titel: 'Bètaverval (β⁻)', lv: ['havo'], stap: true, punten: ['Een neutron wordt een <b>proton</b>.', 'Er vliegt een elektron weg.', 'Het massagetal blijft gelijk.', 'Het atoomnummer stijgt met <b>1</b>.'],
      beeld: b('rv-betaverval', 'In de kern verandert één neutron in een proton. Tegelijk vliegt er een elektron weg.', 'rv-min') },
    { ld: 'vergelijking', titel: 'Links en rechts evenveel', lv: ['havo'], stap: true, punten: ['Het totale <b>massagetal</b> blijft gelijk.', 'De totale <b>lading</b> blijft gelijk.', 'Ra-226 (88) → Rn-222 (86) + He-4 (2)'],
      beeld: b('rv-vergelijking', 'Links en rechts van de pijl staan evenveel deeltjes en evenveel lading, zoals bij een weegschaal.', 'rv-balans') },
    { ld: 'vergelijking', bankvraag: 'rv08', lv: ['havo'] },

    { ld: 'halvering', titel: 'Halveringstijd', stap: true, punten: ['De tijd waarin de <b>helft</b> van de kernen vervalt.', 'Na 1 keer is de helft over.', 'Na 2 keer een kwart, na 3 keer een achtste.'],
      beeld: b('rv-halveren', 'Een grafiek die steeds minder steil daalt. Na elke halveringstijd is de helft over.') },
    { ld: 'halvering', titel: 'Steeds de helft van de taart', stap: true, punten: ['Je eet steeds de helft van wat er nog ligt.', 'Het stuk wordt steeds kleiner.', 'Er blijft altijd iets over.'],
      beeld: b('rv-halveren', 'Van een taart eet je steeds de helft op van wat er nog ligt.', 'rv-taart') },
    { ld: 'halvering', titel: 'Steeds halveren', stap: true, tekst: 'Jood-131 heeft een halveringstijd van 8 dagen. Je begint met 800 kernen. Hoeveel zijn er na 24 dagen?', som: [['24 : 8 = 3', '', 'Zo vaak halveer je.'], ['800 → 400 → 200 → 100', '', 'Drie keer de helft.'], ['100 kernen', '', 'Dat is een achtste deel.']] },
    { ld: 'halvering', titel: 'Activiteit', stap: true, punten: ['Hoeveel kernen er <b>per seconde</b> vervallen.', 'Eenheid: <b>becquerel (Bq)</b>.', 'Ook de activiteit halveert steeds.', 'Net als popcorn: het ploffen wordt minder.'],
      beeld: b('rv-activiteit', 'Een pan popcorn. Eerst ploft er veel per seconde, later minder, want er zijn minder korrels.', 'rv-popcorn') },
    { ld: 'halvering', bankvraag: 'bij7' },

    { ld: 'afscherming', titel: 'Halveringsdikte', lv: ['havo'], stap: true, punten: ['De dikte die de <b>helft</b> van de straling doorlaat.', 'Elke laag laat weer de helft door.', '100 % → 50 % → 25 % → 12,5 %'],
      beeld: b('rv-dikte', 'Straling gaat door een rij platen. Elke plaat laat de helft door.', 'rv-brillen') },
    { ld: 'afscherming', bankvraag: 'bij9', lv: ['havo'] },

    { ld: 'dosis', titel: 'De dosis', lv: ['havo'], stap: true, punten: ['Geabsorbeerde dosis: <b>D = E : m</b>, in gray (Gy).', 'Equivalente dosis: <b>H = w · D</b>, in sievert (Sv).', 'Voor α is w = 20, voor β en γ is w = 1.'],
      beeld: b('rv-dosisstap', 'Dezelfde energie komt in een klein en in een groot stuk weefsel. In het kleine stuk is de dosis groter.', 'rv-dosis') },
    { ld: 'dosis', bankvraag: 'rv15', lv: ['havo'] },

    { ld: 'veilig', titel: 'Bestraling of besmetting?', stap: true, punten: ['<b>Bestraling</b>: de straling komt van buiten.', '<b>Besmetting</b>: de stof zit op of in je lichaam.', 'Weg bij de bron? Dan stopt de bestraling.'],
      beeld: b('rv-besmet', 'Links een persoon die straling van buiten krijgt. Rechts een persoon met radioactieve stof op en in het lichaam.') },
    { ld: 'veilig', titel: 'Een lamp of verf', stap: true, punten: ['Loop weg bij de lamp: het licht <b>stopt</b>.', 'Verf op je hand neem je <b>mee</b>.', 'Zo is het ook met besmetting.'],
      beeld: b('rv-besmet', 'Iemand loopt weg bij een felle lamp: het licht stopt. Iemand met verf op de hand neemt de verf mee.', 'rv-verf') },
    { ld: 'veilig', titel: 'Bescherm jezelf', stap: true, punten: ['<b>Afstand</b>: blijf ver van de bron.', '<b>Tijd</b>: blijf er kort bij.', '<b>Afscherming</b>: zet er lood of beton tussen.'],
      beeld: b('rv-bescherm', 'Een persoon bij een kampvuur. Verder weg, korter blijven of een muur ertussen: dan word je minder warm.', 'rv-kampvuur') },
    { ld: 'veilig', titel: 'Overal is een beetje straling', stap: true, punten: ['Uit de ruimte, uit de bodem en uit je eigen lichaam.', 'Dat heet <b>achtergrondstraling</b>.', 'De eenheid is millisievert (mSv).'],
      beeld: b('rv-rondom', 'Staven laten zien hoeveel straling je krijgt uit de ruimte, de bodem, je lichaam, een vlucht en een longfoto.') },
    { ld: 'veilig', bankvraag: 'bij17' },

    { ld: 'toepassing', titel: 'Een scan in het ziekenhuis', stap: true, punten: ['De stof moet <b>γ-straling</b> geven: die komt je lichaam uit.', 'De halveringstijd is een paar uur.', 'Dan is het snel weer weg.'],
      beeld: b('rv-ziekenhuis', 'Een stof in het lichaam. Gammastraling komt naar buiten en is te zien voor de camera.', 'rv-tent') },
    { ld: 'toepassing', titel: 'Hoe oud is het?', stap: true, punten: ['In alles wat leeft zit <b>koolstof-14</b>.', 'Na de dood komt er niets meer bij.', 'Hoe minder er over is, hoe ouder het is.'],
      beeld: b('rv-ouderdom', 'Een accu aan de lader blijft vol. Los van de lader loopt hij langzaam leeg.', 'rv-accu') },
    { ld: 'toepassing', titel: 'De rookmelder', stap: true, punten: ['Alfastraling maakt de lucht geladen: er loopt een klein stroompje.', 'Rook houdt de geladen deeltjes tegen.', 'Het stroompje wordt kleiner: <b>alarm</b>.'],
      beeld: b('rv-rookmelder', 'Tussen twee platen lopen geladen deeltjes. Rook vangt ze weg en het alarm gaat af.', 'rv-rook') },
    { ld: 'toepassing', bankvraag: 'rv20' },
  ]
});
})();
