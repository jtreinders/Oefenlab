// Hulpteksten bij Uitleg (issue #2276, ronde 16). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'schijf-draait': { geen: 'De stap benoemt de onderdelen die je in het beeld ziet.' },
  'schijf-klauw': {
    snap: `<p>Er is maar één zuiger. Toch drukken er twee blokken. Hoe kan dat? Kijk naar een <strong>lijmtang</strong>. Die heeft ook maar aan één kant een schroef.</p>
      <div data-uh-anim="auto-lijmtang"></div>`
  },
  'schijf-koppel': {
    snap: `<p>Waarom maakt de afstand tot de as uit? Je merkt het bij een deur. Duw maar eens vlak bij het scharnier, en daarna bij de klink.</p>
      <div data-uh-anim="auto-deur"></div>`,
    voorkennis: [{ naar: '../../natuurkunde/hefbomen-katrollen.html', tekst: 'Hefbomen en katrollen', waarom: 'Daar oefen je met kracht en afstand tot het draaipunt.' }]
  },
  'schijf-los': { geen: 'De stap beschrijft wat je in het beeld ziet.' },
  'trommel-delen': { geen: 'De stap benoemt de onderdelen die je in het beeld ziet.' },
  'trommel-uitzetten': { geen: 'Het beeld laat zien hoe de schoenen naar buiten gaan.' },
  'trommel-oplopend': {
    snap: `<p>Twee gelijke schoenen, en toch remt de ene harder. Dat voel je zelf met een <strong>bezem</strong> op een ruwe vloer. Duwen en trekken is niet hetzelfde.</p>
      <div data-uh-anim="auto-bezem"></div>`
  },
  'trommel-veren': { geen: 'Het beeld laat zien hoe de veren de schoenen terugtrekken.' },
  'abs-sensor': { geen: 'De stap zegt alleen wat er gemeten wordt. Slip volgt in de volgende stap.' },
  'abs-slip': {
    snap: `<p>Slip is het verschil tussen wat het wiel <strong>rolt</strong> en wat de auto <strong>rijdt</strong>. Drie wielen leggen dezelfde afstand af.</p>
      <div data-uh-anim="auto-slip"></div>
      <p>Bij remmen zit de slip dus altijd tussen vrij rollen en helemaal blokkeren.</p>`
  },
  'abs-regelaar': {
    snap: `<p>Drie standen, twee kleppen en een pomp: dat is veel tegelijk. Het idee ken je van je fiets. Op een glad bruggetje knijp je niet één keer hard, maar steeds even.</p>
      <div data-uh-anim="auto-knijpen"></div>
      <p>Knijpen is de druk opbouwen. Loslaten is de druk verlagen. De kleppen en de pomp zijn de hand op de rem.</p>`
  },
  'abs-vergelijken': {
    meer: `<p>Waarom kan een blokkerend wiel op grind juist <strong>eerder</strong> stilstaan? Kijk wat er vóór het wiel gebeurt.</p>
      <div data-uh-anim="auto-grind"></div>
      <p>Toch is ABS ook dan handig. Een wiel dat niet draait, stuurt niet. Je schuift dan rechtdoor, ook als je het stuur draait.</p>`
  },
  'esp-gieren': {
    snap: `<p><strong>Gieren</strong> is een woord uit de scheepvaart. Het betekent: draaien om een rechtopstaande as, zoals een bureaustoel.</p>
      <div data-uh-anim="auto-gieren"></div>
      <p>Bij een auto staat die as recht omhoog door het midden van de auto.</p>`
  },
  'esp-afwijking': { geen: 'De twee namen voor deze afwijkingen zijn oefenvragen.' },
  'esp-remt': {
    snap: `<p>Hoe kun je sturen door te <strong>remmen</strong>? Dat doe je ook in een kano.</p>
      <div data-uh-anim="auto-kano"></div>
      <p>Rem je de rechterkant, dan draait de neus naar rechts. Rem je de linkerkant, dan draait hij naar links. ESP kiest dus het wiel aan de kant waar de neus heen moet.</p>`
  },
  'esp-grens': {
    snap: `<p>Een band kan niet alles tegelijk. Zie de grip als één <strong>portie</strong> die je moet verdelen over remmen en sturen.</p>
      <div data-uh-anim="auto-portie"></div>
      <p>Wie hard remt in een bocht, houdt dus minder grip over om te sturen.</p>`
  },
  'stuur-tandheugel': { geen: 'Het beeld laat zien hoe draaien schuiven wordt.' },
  'stuur-hulp': {
    snap: `<p>Wie stuurt er nu: jij of de auto? Allebei. Vergelijk het met het verschuiven van een zware kast.</p>
      <div data-uh-anim="auto-kast"></div>
      <p>De stuurbekrachtiging duwt mee in de richting waarin jij draait. Zij kiest niet zelf waar je heen gaat.</p>`
  },
  'stuur-omkeren': {
    meer: `<p>Hoe weet de hulpmotor welke kant jij op wilt, en hoe hard je stuurt? Daarvoor zit er een dun, buigzaam stuk in de stuuras.</p>
      <div data-uh-anim="auto-torsie"></div>
      <p>Bij hydraulische hulp gaat het net zo. Daar opent het verschil een klep, en olie duwt naar de goede kant.</p>`
  },
  'stuur-snelheid': { geen: 'Een afleesopdracht. Hulp zou de uitkomst verklappen.' },
  'veer-delen': { geen: 'De stap benoemt de onderdelen die je in het beeld ziet.' },
  'veer-wiel': { geen: 'Het beeld laat zien dat eerst het wiel en dan de carrosserie beweegt.' },
  'veer-demper': {
    snap: `<p>Een veer en een demper lijken hetzelfde te doen. Ze hebben toch een ander werk. Kijk naar twee blokken: één met demper en één zonder.</p>
      <div data-uh-anim="auto-dempen"></div>`
  },
  'veer-golven': {
    snap: `<p>Hoe kunnen kleine golven een auto zo hard laten deinen? Denk aan een kind op een <strong>schommel</strong>.</p>
      <div data-uh-anim="auto-schommel"></div>
      <p>Rijd je sneller of langzamer, dan komen de duwtjes op het verkeerde moment. Het deinen neemt dan weer af.</p>`,
    voorkennis: [{ stap: 'veer-demper', tekst: 'De schokdemper remt de beweging', waarom: 'Een goede demper haalt de beweging er weer uit.' }]
  },
  'oph-armen': { geen: 'De stap benoemt de onderdelen die je in het beeld ziet.' },
  'oph-camber': {
    snap: `<p>Waarom gaat het wiel scheef staan als beide armen even ver omhoog gaan? Omdat ze niet even <strong>lang</strong> zijn. Elke arm draait als een passer om zijn vaste punt.</p>
      <div data-uh-anim="auto-bogen"></div>`,
    meer: `<p>Is een schuin wiel niet slecht? In een bocht juist niet. De auto helt dan naar buiten en neemt het wiel mee. De ophanging zet het buitenste wiel er net tegenin.</p>
      <div data-uh-anim="auto-bocht"></div>`
  },
  'oph-rollen': { geen: 'Een afleesopdracht bij de tweede grafiek.' },
  'oph-drempels': { geen: 'Wat de rolhoek doet, is een oefenvraag.' },
  'gewicht-rust': { geen: 'De stap benoemt wat je in het beeld ziet.' },
  'gewicht-remmen': {
    snap: `<p>Waarom gaat de last naar voren? Je kent het gevoel uit een <strong>bus</strong> die remt. De vloer remt je voeten af, maar je bovenlijf wil door.</p>
      <div data-uh-anim="auto-bus"></div>
      <p>Hoe hoger je zwaartepunt, hoe sterker je voorover valt. Daarom zak je door je knieën.</p>`
  },
  'gewicht-grip': {
    snap: `<p>Hoe kan harder trappen niets opleveren? Duw eens tegen een <strong>doos</strong> die op ijs staat, terwijl je zelf ook op ijs staat. Als je schoenen glijden, kun je de doos nauwelijks vooruit duwen.</p>
      <div data-uh-anim="auto-grens"></div>`,
    voorkennis: [{ stap: 'abs-regelaar', tekst: 'De ABS-regelaar grijpt in', waarom: 'ABS houdt de band dicht bij de grens van de grip.' }]
  },
  'gewicht-afstand': {
    snap: `<p>Waarom telt de snelheid bij de remweg zo zwaar? Leg de remweg uit in <strong>tegels</strong>. Bij dubbele snelheid moet de rem vier keer zoveel bewegingsenergie omzetten.</p>
      <div data-uh-anim="auto-tegels"></div>`
  },
  'gewicht-bocht': {
    snap: `<p>Wanneer kantelt iets? Vergelijk een hoge smalle doos met een lage brede doos. Trek allebei even hard opzij.</p>
      <div data-uh-anim="auto-dozen"></div>
      <p>In het lab bepaal je de hoogte van het zwaartepunt. De breedte van de auto blijft gelijk.</p>`
  },
  vervolg: [
    { naar: '../fietstechnieklab/index.html', tekst: 'Fiets', waarom: 'Hoe je met je benen en tandwielen een wiel aandrijft.' },
    { naar: '../elektrische-voertuigenlab/index.html', tekst: 'Elektrische auto', waarom: 'Een elektrische auto remt voor een deel met zijn motor.' }
  ]
};
