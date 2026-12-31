/* Hulpteksten bij Uitleg van Stoffen om je heen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../schoonmaak/index.html', tekst: 'Zeep en schoonmaken', waarom: 'Daar lees je de etiketten van shampoo, crème en tandpasta.' },
    { naar: '../../natuurkunde/veilig-werken/index.html', tekst: 'Veilig werken', waarom: 'Daar leer je wat je doet met gevaarlijke stoffen, ook thuis.' }
  ],
  'etiket': { snap: `<p>Je maakt een smoothie met drie bananen, twee kiwi’s en één theelepel honing. Je schrijft op wat erin zit, het meeste eerst. Zo werkt een etiket ook.</p>${beeld('so-lijst')}`,
    meer: '<p>Suiker heeft veel namen. Glucosestroop, dextrose en fructose zijn ook suikers. Staan er drie soorten in de lijst, dan staat elke soort apart wat verder naar achteren. Samen kan het toch veel zijn.</p>' },
  'enummer': { snap: `<p>Denk aan de kamers in een groot hotel. Kamer 211 ligt op de tweede verdieping. Alles op die verdieping hoort bij elkaar. Zo hoort E211 bij de tweehonderd: stoffen tegen bederf.</p>${beeld('so-hotel')}`,
    meer: '<p>Ook stoffen uit de natuur hebben een E-nummer. E300 is vitamine C. E160a is caroteen, de kleurstof uit wortels. Een fabrikant mag de naam opschrijven in plaats van het nummer. Zoetstoffen vind je vooral van E950 tot E969.</p>' },
  'verven': { snap: `<p>Denk aan een scheepje in een fles. De losse stukjes passen door de hals. Binnen zet je ze in elkaar. Nu past het scheepje er niet meer uit.</p>${beeld('so-fles')}`,
    meer: '<p>Uitwasbare verf werkt anders. Die kleurstof blijft aan de buitenkant van het haar zitten. Er is geen reactie in het haar en de kleur spoelt langzaam weg. Sommige mensen zijn allergisch voor haarverf. Test daarom altijd eerst een klein plekje, zoals op de verpakking staat.</p>' },
  'permanent': { snap: `<p>Een ladder houdt zijn vorm door de sporten. Haal je de sporten los, dan kun je de zijkanten buigen. Zet je nieuwe sporten vast, dan blijft hij gebogen.</p>${beeld('so-ladder')}`,
    meer: '<p>De bruggen bestaan uit twee zwavelatomen. Ze heten zwavelbruggen. De eerste vloeistof breekt ze open. In de tweede vloeistof zit waterstofperoxide, net als bij haarverf. Nieuw haar groeit gewoon steil aan. Daar zijn de bruggen niet veranderd.</p>' },
  'cement': { snap: `<p>Klei wordt hard door drogen. Maak je klei weer nat, dan wordt hij zacht. Bij beton zijn nieuwe stoffen gemaakt. Dat blijft hard, zelfs onder water.</p>${beeld('so-klei')}`,
    meer: '<p>De reactie gaat in het begin snel en daarna steeds langzamer. Bouwers testen beton vaak na 28 dagen. Nat cement is sterk basisch. Het kan je huid aantasten. Draag dus handschoenen.</p>' },
  'carbid': { voorkennis: [{ naar: '../reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar oefen je wat de getallen in een reactievergelijking betekenen.' }], snap: `<p>Een bruistablet doet pas iets als er water bij komt. Dan zie je belletjes gas. Zo maakt ook carbid gas met water. Er is wel een groot verschil: het gas uit een bruistablet brandt niet, ethyn brandt heel goed.</p>${beeld('so-bruis')}`,
    meer: '<p>Lassers gebruiken ethyn met zuivere zuurstof. De vlam wordt dan ongeveer 3 100 °C. In de lamp blijft een wit poeder achter: calciumhydroxide, ook wel gebluste kalk. Probeer carbid nooit zelf. Een mengsel van ethyn en lucht ontploft makkelijk.</p>' },
  'scheiden': { snap: `<p>Gooi je alle kleuren klei door elkaar, dan krijg je bruin. Je krijgt de kleuren er niet meer uit. Hou je ze apart, dan kun je elke kleur opnieuw gebruiken.</p>${beeld('so-kleuren')}`,
    meer: '<p>De regels verschillen per gemeente. Soms haalt een machine het plastic en metaal later uit het restafval. Kijk bij twijfel op de Afvalscheidingswijzer. In 2025 was er 449 kg huishoudelijk afval per inwoner. Ongeveer 60 % daarvan was gescheiden.</p>' },
  'gft': { snap: `<p>Een hoop gras wordt vanzelf warm van binnen. Kleine beestjes, schimmels en bacteriën eten het op. Met lucht erbij wordt het compost. Zonder lucht maken andere bacteriën brandbaar gas.</p>${beeld('so-hoop')}`,
    meer: '<p>Biogas bestaat vooral uit methaan en CO₂. Haal je de CO₂ eruit, dan heet het groen gas. Dat mag in het gewone gasnet. Gft levert vaak twee dingen op: eerst biogas en daarna compost.</p>' },
  'rest': { snap: `<p>Je hebt een oude houten stoel. Verbrand je hem, dan heb je één avond warmte. De stoel is daarna weg. Repareer of verkoop je hem, dan gaat hij nog jaren mee. Bij afval is dat ook zo.</p>${beeld('so-stoel')}`,
    meer: '<p>De rook gaat eerst door filters. Die halen er stof en giftige gassen uit. De CO₂ blijft wel over. Een deel van de as komt onder wegen terecht. Bij een stortplaats vangt men het methaan op, maar niet alles.</p>' },
  'voorraad': { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je rekenen met een deel van het geheel.' }], snap: `<p>Je hebt een pot met 12 knikkers en verliest er elke dag 4. Na 3 dagen is de pot leeg. Vind je er elke dag 2 terug, dan verlies je er maar 2. Hoeveel dagen kun je nu spelen?</p>${beeld('so-knikkers')}`,
    meer: '<p>De echte voorraad is lastig te schatten. Er worden nieuwe plekken gevonden en het gebruik verandert. Recyclen lukt ook nooit helemaal. Een deel raakt kwijt of is te vies.</p>' }
};
