/* Presentatie Industriële chemie (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/industriele-chemie/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vwo' }; };
PRESENTATIELAB.add({
  id: 'industriele-chemie', vak: 'scheikunde', titel: 'Industriële chemie', jaren: [4, 5, 6], bank: 'industriele-chemie', toets: 'industriele-chemie',
  lab: ['../scheikunde/industriele-chemie/index.html?tab=oefen', 'Oefen bij Industriële chemie'],
  omschrijving: 'Blokschema’s, massabalans, rendement, atoomeconomie, E-factor en groene chemie. Met de schema’s uit het lab.',
  niveaus: [['havo','havo','havo'],['vwo','vwo','havo']],
  leerdoelen: [{ id: 'blok' }, { id: 'rend' }, { id: 'ae' }, { id: 'groen' }],
  dias: [
    { ld: 'blok', titel: 'Een blokschema', stap: true, punten: ['<b>R</b>: reactor, hier is de reactie', '<b>S</b>: scheidingsruimte', 'Pijlen: <b>stofstromen</b>', 'Zet bij elke pijl alle stoffen.'],
      beeld: b('b-schema', 'Het blokschema van de ammoniakproductie met een reactor en een scheidingsruimte.') },
    { ld: 'blok', titel: 'In het echt', stap: true, punten: ['Het blokschema laat alleen de <b>stappen</b> zien.', 'Pompen en leidingen staan er niet in.'],
      foto: { src: '../techniek/procesindustrielab/beelden/praktijk-fabriek.webp', w: 1200, h: 793, alt: 'Een fabriek met veel leidingen, pompen en vaten.', bron: 'Foto: Bitjungle, Wikimedia Commons (CC BY-SA 3.0), verkleind' } },
    { ld: 'blok', titel: 'Batch of continu', stap: true, punten: ['<b>Continu</b>: steeds erin en eruit, goedkoper per kg', '<b>Batch</b>: portie voor portie, flexibeler', 'Bier brouwen: vaak batch'],
      foto: { src: '../techniek/procesindustrielab/beelden/praktijk-batchreactor.webp', w: 1200, h: 900, alt: 'Grote brouwketels in een brouwerij.', bron: 'Foto: Bernt Rostad, Wikimedia Commons (CC BY 2.0), verkleind' } },
    { ld: 'blok', titel: 'Recycling', stap: true, punten: ['Een evenwicht loopt niet af.', 'Wat niet reageert, gaat <b>terug</b> naar de reactor.', 'Zo gaat er bijna niets verloren.'],
      beeld: b('b-recycling', 'Een blokschema waarin stikstof en waterstof van de scheiding terug naar de reactor gaan.') },
    { ld: 'blok', titel: 'Massabalans', stap: true, punten: ['In een stabiele fabriek:', '<b>massa erin = massa eruit</b>', 'De recyclestroom telt <b>niet</b> mee.'],
      beeld: b('b-massabalans', 'Een blokschema met bij elke stroom de massa per uur.') },
    { ld: 'blok', lv: ['vwo'], titel: 'De recyclestroom', stap: true, punten: ['Deel <b>c</b> reageert per doorgang.', 'vers = c × stroom naar de reactor', '10 ton/uur vers, 25 % omzetting: <b>40 ton/uur</b> naar de reactor', '30 ton/uur gaat terug.'],
      beeld: b('v-recycle', 'Een fabriek met een recyclestroom start op. De kring vult zich tot er evenveel reageert als er vers bij komt.', 'opstarten') },
    { ld: 'blok', bankvraag: 'bij1' },
    { ld: 'rend', titel: 'Rendement', stap: true, punten: ['<b>werkelijk : theoretisch × 100 %</b>', 'Theoretisch: via de <b>molverhouding</b>', 'Oorzaken: evenwicht, nevenreacties, verlies bij scheiden'],
      beeld: b('g-rendement', 'Twee staven: de theoretische en de werkelijke opbrengst.') },
    { ld: 'rend', titel: 'Zo reken je', stap: true, tekst: 'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. 100 kg glucose geeft 41,0 kg ethanol. Bereken het rendement.', som: [['100 : 180,16 = 0,5551 kmol glucose', '', ''], ['× 2 = 1,110 kmol ethanol', '', 'Molverhouding 1 : 2.'], ['1,110 × 46,07 = 51,1 kg', '', 'De theoretische opbrengst.'], ['41,0 : 51,1 × 100 % = 80,2 %', '', '']] },
    { ld: 'rend', lv: ['vwo'], titel: 'Meer stappen', stap: true, punten: ['<b>Vermenigvuldig</b> de rendementen.', '0,90 × 0,80 = 0,72, dus <b>72 %</b>', 'Zo weinig mogelijk stappen is beter.'],
      beeld: b('v-stappen', 'Een balk van 100 kg gaat door twee stappen. Elke stap houdt een deel over.', 'stap-voor-stap') },
    { ld: 'rend', bankvraag: 'bij10' },
    { ld: 'ae', titel: 'Atoomeconomie', stap: true, punten: ['massa <b>gewenst product</b> : massa <b>alle beginstoffen</b> × 100 %', 'Reken met de coëfficiënten.', 'Alleen uit de reactievergelijking'],
      beeld: b('g-atoomeconomie', 'Balken van beginstoffen en producten bij de vergisting van glucose. De atoomeconomie is 51,1 procent.') },
    { ld: 'ae', titel: 'E-factor', stap: true, punten: ['<b>kg afval : kg product</b>', 'Hoe <b>kleiner</b>, hoe beter', 'Bulkchemie: vaak minder dan 1', 'Medicijnen: 25 tot 100'],
      beeld: b('g-efactor', 'Blokjes afval per blokje product.') },
    { ld: 'ae', titel: 'Zo reken je', stap: true, tekst: 'CaCO₃ → CaO + CO₂. Bereken de atoomeconomie voor CaO.', som: [['beginstof: 100,09 u', '', ''], ['gewenst product: 56,08 u', '', ''], ['56,08 : 100,09 × 100 % = 56,0 %', '', 'De rest is CO₂.']] },
    { ld: 'ae', bankvraag: 'bij7' },
    { ld: 'groen', titel: 'Groene chemie', stap: true, punten: ['Weinig <b>afval</b>, hoge atoomeconomie', '<b>Katalysator</b> gebruiken', '<b>Hernieuwbare</b> grondstoffen', 'Weinig energie', 'Veilige stoffen'],
      beeld: b('g-groen', 'Balken van de oude route naar epoxyethaan. De atoomeconomie is 25,5 procent.') },
    { ld: 'groen', titel: 'Twee routes vergelijken', stap: true, tabel: { kop: ['Epoxyethaan', 'Oude route', 'Directe oxidatie'], rijen: [['atoomeconomie', '25,5 %', '100 %'], ['afval volgens de vergelijking', 'CaCl₂ en H₂O', 'geen']] }, na: 'Kijk ook naar energie, veiligheid en het echte rendement.' },
    { ld: 'groen', bankvraag: 'ic14' },
  ]
});
})();
