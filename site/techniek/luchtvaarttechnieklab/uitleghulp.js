// Hulpteksten bij Uitleg (issue #2276, ronde 17). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'vleugel-lift': {
    snap: `<p>Hoe kan lucht een vliegtuig van tonnen omhoog duwen? Voel het zelf. Houd de <strong>bolle kant</strong> van een lepel tegen een straal water uit de kraan.</p>
      <div data-uh-anim="lucht-lepel"></div>`,
    voorkennis: [{ naar: '../../natuurkunde/impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Daar zie je dat duwen altijd twee kanten op werkt.' }]
  },
  'vleugel-welving': {
    snap: `<p>Een gewelfde vleugel ligt vlak in de wind en geeft toch lift. Let op waar de lucht hem <strong>verlaat</strong>. Vergelijk het met een glijbaan.</p>
      <div data-uh-anim="lucht-glijbaan"></div>`
  },
  'vleugel-loslaten': {
    snap: `<p>Steeds schuiner geeft eerst meer lift en dan opeens veel minder. De lucht kan de vleugel niet meer <strong>volgen</strong>. Jij kent dat van een te krappe bocht.</p>
      <div data-uh-anim="lucht-krappebocht"></div>`
  },
  'kracht-baan': {
    snap: `<p>Bij stijgen werkt een deel van het gewicht tegen. Dat voel je in je benen als je een <strong>helling</strong> op fietst.</p>
      <div data-uh-anim="lucht-helling"></div>
      <p>Zet in het lab de vliegbaan schuin en kijk wat er met de langskracht gebeurt.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Oefen met pijlen in verschillende richtingen.' }]
  },
  'kracht-dwars': { geen: 'De stap is een voorwaarde bij het model. In het beeld zie je de pijlen dwars op de baan.' },
  'kracht-snelheid': {
    snap: `<p>Veel mensen denken: zonder overgebleven kracht staat iets stil. Dat klopt niet. Kijk naar de <strong>snelheidsmeter</strong> van een fietser.</p>
      <div data-uh-anim="lucht-trapwind"></div>
      <p>Lees in het lab dus altijd twee dingen af: de snelheid zelf en of die verandert.</p>`
  },
  'stuur-rollen': {
    snap: `<p>Rollen, stampen en gieren haal je snel door elkaar. Je kunt ze alle drie nadoen met je <strong>hoofd</strong>. Dit is de eerste.</p>
      <div data-uh-anim="lucht-scheef"></div>
      <p>Vleugel omhoog, vleugel omlaag: dan denk je aan rollen.</p>`
  },
  'stuur-stampen': {
    snap: `<p>De tweede beweging: <strong>ja knikken</strong>. Doe maar mee en houd je schouders stil. Bij een vliegtuig gaat de neus dan op en neer.</p>
      <div data-uh-anim="lucht-jaknik"></div>
      <p>Neus omhoog, neus omlaag: dan denk je aan stampen.</p>`
  },
  'stuur-gieren': {
    snap: `<p>De derde beweging: <strong>nee schudden</strong>. Hiervoor kijk je van bovenaf. De neus van het vliegtuig gaat naar links en naar rechts.</p>
      <div data-uh-anim="lucht-neeschud"></div>
      <p>Neus naar links, neus naar rechts: dan denk je aan gieren.</p>`
  },
  'flap-start': { geen: 'Waarom flaps helpen bij lage snelheid, staat bij de volgende stap.' },
  'flap-landing': {
    snap: `<p>Waarom klapt een vliegtuig bij de landing van alles uit? Een <strong>vogel</strong> doet precies hetzelfde vlak voordat hij op een tak gaat zitten.</p>
      <div data-uh-anim="lucht-vogel"></div>
      <p>Lift om langzaam te kunnen vliegen, weerstand om af te remmen. Bij een landing wil je ze allebei.</p>`
  },
  'flap-spoiler': { geen: 'Bij Landingsgestellen, stap Remmen, laat een animatie zien waarom gewicht op de wielen helpt.' },
  'straal-comprimeren': {
    snap: `<p>Lucht wordt heet van samenpersen, nog voordat er brandstof bij komt. Dat merk je aan een <strong>fietspomp</strong>. De temperaturen zijn een voorbeeld.</p>
      <div data-uh-anim="lucht-bandpomp"></div>
      <p>In een echte motor wordt de lucht nog veel verder samengeperst en veel heter.</p>`,
    voorkennis: [{ naar: '../motorenlab/index.html', tekst: 'Verbrandingsmotoren', waarom: 'Een dieselmotor gebruikt dezelfde hitte om te ontsteken.' }]
  },
  'straal-turbine': {
    snap: `<p>Een straalmotor houdt zichzelf aan de gang: het hete gas achterin zorgt voor verse lucht voorin. Dat lijkt een kringetje. Bekijk het met een <strong>kaars</strong> en een molentje.</p>
      <div data-uh-anim="lucht-kaarsmolen"></div>`
  },
  'straal-bypass': {
    snap: `<p>Waarom hebben moderne motoren zo'n grote ventilator voorop? Veel lucht een klein zetje geven kost minder dan een beetje lucht een enorme duw. Gooi maar met <strong>ballen</strong>.</p>
      <div data-uh-anim="lucht-ballenkar"></div>`
  },
  'prop-stil': {
    snap: `<p>De propeller trekt uit alle macht, en toch is F × v nul. Is er dan geen kracht? Jawel. Zet een <strong>ventilator op een karretje</strong> maar eens vast.</p>
      <div data-uh-anim="lucht-ventilatorkar"></div>`
  },
  'prop-spoed': {
    snap: `<p>Een grovere spoed is voor een propeller wat een zwaardere <strong>versnelling</strong> is voor een fiets. Tel hoe vaak de trappers rondgaan.</p>
      <div data-uh-anim="lucht-versnelling"></div>
      <p>Bij het optrekken wil je juist een lichte versnelling, dus een fijne spoed.</p>`
  },
  'prop-turbo': { geen: 'Het verschil tussen turbine en straal staat bij Straalmotoren.' },
  'heli-collectief': {
    snap: `<p><strong>Collectief</strong> betekent: allemaal samen. Je hebt thuis misschien iets dat ook zo werkt. Trek aan het koord van een jaloezie.</p>
      <div data-uh-anim="lucht-jaloezie"></div>
      <p>De bladen krijgen dus nooit een verschillende hoek van deze hendel.</p>`
  },
  'heli-cyclisch': {
    snap: `<p>De ring staat stil en scheef, en toch gaat elke bladstang op en neer. Loop in gedachten een rondje over een <strong>scheve vloer</strong>.</p>
      <div data-uh-anim="lucht-draaimolen"></div>
      <p>Vergelijk dit met de vorige stap. Daar gingen alle stangen tegelijk omhoog.</p>`
  },
  'heli-koppel': {
    snap: `<p>Wie iets ronddraait, wordt zelf de andere kant op gedraaid. Dat heet het <strong>reactiekoppel</strong>. Je voelt het op een draaikruk.</p>
      <div data-uh-anim="lucht-kruk"></div>
      <p>Zolang de motor de rotor aandrijft, is dat terugduwen er ook.</p>`,
    meer: `<p>En als de motor uitvalt? Dan is een helikopter niet meteen verloren. De rotor kan blijven draaien op de lucht die van onderen komt. De natuur gebruikt die truc al heel lang.</p>
      <div data-uh-anim="lucht-esdoorn"></div>`
  },
  'landing-uitklappen': { geen: 'Het beeld laat het uitklappen zelf zien.' },
  'landing-demping': {
    snap: `<p>Een landing is een sprong op de grond. Hoe je landt, maakt veel uit. Kijk wat er gebeurt als je je <strong>knieën</strong> buigt.</p>
      <div data-uh-anim="lucht-sprong"></div>
      <p>Zet in het lab de daalsnelheid hoger en kijk hoe ver de veerpoot indrukt.</p>`,
    voorkennis: [{ naar: '../autotechnieklab/index.html#vering/uitleg', tekst: 'Auto: remmen, sturen en veren', waarom: 'Daar zie je wat een veer doet zonder demper.' }]
  },
  'landing-remmen': {
    snap: `<p>Remmen op de wielen lukt alleen als er genoeg <strong>gewicht</strong> op die wielen staat. Probeer het met je voet op een step.</p>
      <div data-uh-anim="lucht-step"></div>
      <p>Op een natte baan is er minder grip. Daar moet je dus nog zuiniger mee omgaan.</p>`,
    voorkennis: [{ naar: '../autotechnieklab/index.html#abs/uitleg', tekst: 'Auto: remmen, sturen en veren', waarom: 'Antiskid werkt als het ABS van een auto.' }]
  },
  'cabine-buiten': {
    snap: `<p>Waarom is er hoog in de lucht zo weinig druk? Lucht heeft gewicht, en onderin draagt ze alles wat erboven zit. Net als het onderste <strong>kussen</strong> van een stapel.</p>
      <div data-uh-anim="lucht-kussens"></div>`
  },
  'cabine-verschil': {
    snap: `<p>De lucht in de cabine duwt van binnen tegen de romp. Zo hard, dat het vliegtuig een beetje uitzet. Dat zie je ook bij een zak <strong>chips</strong> in de bergen.</p>
      <div data-uh-anim="lucht-chips"></div>`
  },
  'cabine-regeling': {
    snap: `<p>In de cabine wordt steeds verse lucht gepompt. De druk regel je dus aan de <strong>uitgang</strong>. Vergelijk het met een bad waarvan de kraan blijft lopen.</p>
      <div data-uh-anim="lucht-badkuip"></div>`,
    voorkennis: [{ naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar leer je hoe een regelaar meet, vergelijkt en bijstuurt.' }]
  },
  'fase-start': { geen: 'De stap beschrijft wat je ziet. De pijl bij de wielen laat zien wat ze nog dragen.' },
  'fase-klim': {
    snap: `<p>Hoe kan een vliegtuig klimmen zonder extra lift? Denk aan een <strong>kar</strong> die je een helling op duwt. Je duwkracht helpt de kar omhoog tegen de zwaartekracht in.</p>
      <div data-uh-anim="lucht-kar"></div>`
  },
  'fase-kruis': {
    snap: `<p>Als de krachten in evenwicht zijn, waarom valt het vliegtuig dan niet stil? Kijk naar een <strong>steen</strong> op glad ijs. Zonder tegenkracht blijft de steen met dezelfde snelheid doorglijden.</p>
      <div data-uh-anim="lucht-ijssteen"></div>`
  },
  'fase-nadering': { geen: 'Hoe flaps lift geven, staat uitgelegd bij Flaps, slats en spoilers.' },
  'fase-uitrol': { geen: 'De stap legt het verband uit. Een oefenvraag gaat hierover.' },
  vervolg: [
    { naar: '../scheepvaarttechnieklab/index.html', tekst: 'Schepen: drijven en varen', waarom: 'Daar werkt een schroef in water in plaats van in lucht.' },
    { naar: '../turbinelab/index.html', tekst: 'Turbines en centrales', waarom: 'Daar draait een turbine om stroom te maken.' }
  ]
};
