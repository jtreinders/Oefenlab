// Lab "Laatste letter: d of t". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/d-of-t.js';

export default {
  hulp: HULP,
  titel: 'Laatste letter: d of t',
  regels: {
    d: 'Verleng het woord: zet er -e, -en, -eren of -ig achter. Je hoort een <b>d</b>. Dus schrijf je een <b>d</b> aan het eind.',
    t: 'Verleng het woord: zet er -e, -en, -eren of -ig achter. Je hoort een <b>t</b>. Dus schrijf je een <b>t</b> aan het eind.'
  },
  uitleg: {
    wat: 'Veel woorden eindigen op een <b>t-klank</b>, zoals <i>paard</i> en <i>olifant</i>. Je hoort aan het eind altijd een t. Toch schrijf je soms een <b>d</b>. Met de <b>verlengproef</b> ontdek je welke letter het is.',
    tabel: [['verleng', 'je hoort', 'dus'], ['paarden', 'd', 'paard'], ['olifanten', 't', 'olifant'], ['kinderen', 'd', 'kind'], ['korte', 't', 'kort'], ['moedig', 'd', 'moed']],
    stappen: ['Hoor je aan het eind van een woord een t-klank? Doe dan de verlengproef.', 'Maak het woord langer: zet er -e, -en, -eren of -ig achter. <i>Hond → honden.</i>', 'Hoor je nu een d? Schrijf dan een <b>d</b>: hond.', 'Hoor je een t? Schrijf dan een <b>t</b>: olifant.'],
    letop: ['Is het woord een <b>persoonsvorm</b>? Dan werkt de verlengproef niet. Gebruik dan de regels van de werkwoordspelling: <i>hij vindt</i>.', 'Sommige woorden klinken hetzelfde, maar betekenen iets anders: <i>de graad</i> (graden) en <i>de graat</i> (graten).', 'Twijfel je nog? Kijk in een woordenboek.'],
    voorbeelden: [
      { id: 'vb-paard', zin: 'Het [paard] staat in de wei.', tekst: 'Verleng: paarden. Je hoort een d. Dus: <b>paard</b>.' },
      { id: 'vb-olifant', zin: 'De [olifant] drinkt water.', tekst: 'Verleng: olifanten. Je hoort een t. Dus: <b>olifant</b>.' },
      { id: 'vb-kind', zin: 'Het [kind] speelt buiten.', tekst: 'Verleng: kinderen. Je hoort een d. Dus: <b>kind</b>.' },
      { id: 'vb-koud', zin: 'Het is [koud] buiten.', tekst: 'Verleng: koude. Je hoort een d. Dus: <b>koud</b>.' },
      { id: 'vb-graat', zin: 'De vis heeft een scherpe [graat].', tekst: 'Verleng: graten. Je hoort een t. Dus: <b>graat</b>. Bij temperatuur is het <i>graad</i>, want: graden.' }
    ]
  },
  stappen: [
    { id: 'kies-hulp', vorm: 'kies', naam: 'Kiezen met hulp', kort: 'De verlengde vorm staat erbij.', vraag: 'Is de laatste letter een d of een t? Kijk naar de verlengde vorm tussen haakjes.', opties: ['d', 't'], hint: 'Spreek de verlengde vorm hardop uit. Hoor je een d of een t?',
      zinnen: ['Het paar___ rent door de wei. (paarden)|d|d', 'De olifan___ heeft een lange slurf. (olifanten)|t|t', 'Mijn hon___ is erg lief. (honden)|d|d', 'Ik lees de kran___. (kranten)|t|t', 'Het brui___ draagt een witte jurk. (bruiden)|d|d', 'Het hou___ komt van een oude eik. (houten)|t|t', 'Ik eet een broo___ met kaas. (broden)|d|d', 'De plan___ staat op de vensterbank. (planten)|t|t', 'We spelen op het stran___. (stranden)|d|d', 'Hij maakt een fou___. (fouten)|t|t', 'Mijn vrien___ komt morgen. (vrienden)|d|d', 'Het her___ loopt in het bos. (herten)|t|t', 'Het water is erg kou___. (koude)|d|d', 'De film was te kor___. (korte)|t|t', 'Er zit een won___ op zijn been. (wonden)|d|d', 'Het is al laa___. (late)|t|t', 'Zet het bor___ op tafel. (borden)|d|d', 'Er zit een vogel in het nes___. (nesten)|t|t', 'Hij heeft een rode hoe___ op. (hoeden)|d|d', 'In de nach___ is het donker. (nachten)|t|t', 'Wat een moeilijk woor___! (woorden)|d|d', 'Mijn opa is erg ou___. (oude)|d|d', 'Het huis is heel groo___. (grote)|t|t', 'Doe je han___ omhoog. (handen)|d|d'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Doe zelf de verlengproef.', vraag: 'Is de laatste letter een d of een t? Doe zelf de verlengproef.', opties: ['d', 't'], hint: 'Zet er -e, -en, -eren of -ig achter. Wat hoor je?',
      zinnen: ['Ik lig lekker in mijn be___.|d|d', 'Ik heb een lich___ aan in mijn kamer.|t|t', 'Er ligt een dikke ijslaag op het lan___.|d|d', 'Zij heeft een rond gezich___.|t|t', 'Na de lange tocht had hij dors___.|t|t', 'Het is een wil___ dier.|d|d', 'Ik draag een warm ves___.|t|t', 'De zon gaat onder in het wes___.|t|t', 'Na de val had hij een won___ op zijn knie.|d|d', 'Mijn zus heeft blon___ haar.|d|d', 'De ruiter zit op zijn paar___.|d|d', 'Het is één graa___ onder nul.|d|d', 'Pas op voor de graa___ in de vis.|t|t', 'Ik heb geen tij___ meer.|d|d', 'De kat heeft een lange staar___.|t|t', 'De soep is te hee___.|t|t', 'Het brood is nog vers en zach___.|t|t', 'Hij heeft een goe___ idee.|d|d', 'Een kwar___ is vijftien minuten.|t|t', 'De rivier is heel bree___.|d|d', 'Mijn opa heeft een grijze baar___.|d|d', 'Hij woont aan de ran___ van het dorp.|d|d', 'De poes slaapt in een man___.|d|d', 'De lucht kleurt roo___ als de zon ondergaat.|d|d'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf d of t.', vraag: 'Typ de laatste letter: d of t.', hint: 'Maak het woord langer. Hoor je een d? Schrijf een d. Hoor je een t? Schrijf een t.',
      zinnen: ['Het kin___ huilt.|d|d', 'De boo___ vaart naar Texel.|t|t', 'Ik ga naar be___.|d|d', 'Er zit een ka___ op het dak.|t|t', 'Mijn tan___ doet pijn.|d|d', 'Wij eten vis in de avon___.|d|d', 'Hij draagt een pe___.|t|t', 'Het is een goede spor___.|t|t', 'Ik heb een rui___ gebroken.|t|t', 'Het is erg kou___ vandaag.|d|d', 'Zij heeft een groene ban___ om haar arm.|d|d', 'Het licht is fel en wi___.|t|t', 'De rivier is heel diep en bree___.|d|d', 'Er staat een gezonde plan___ in de kamer.|t|t', 'Wij lopen over het smalle pa___.|d|d', 'Hij heeft heel veel moe___.|d|d', 'De tas is erg zwaar en groo___.|t|t', 'Ik ben de sleutel van de kas___ kwijt.|t|t', 'Hij kreeg een hoog cijfer en was blij met het resultaa___.|t|t', 'De klok slaat om middernach___.|t|t', 'Het eten is een beetje zou___.|t|t', 'De muur is roo___ geverfd.|d|d', 'Mijn vrien___ woont in Leiden.|d|d', 'Er hangt een mooi kleed aan de wan___.|d|d'] }
  ]
};
