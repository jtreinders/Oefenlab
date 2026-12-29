/* Het ei – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
export const WALK = [
  {id: 'inhoud', t: 'Wat zit er in een ei?', p: 'Het <b>wit</b> van een ei is vooral water. Ongeveer een tiende deel is <b>eiwit</b>. De <b>dooier</b> bestaat voor de helft uit water. Verder zitten er vet en eiwit in. Let op: met <em>eiwit</em> bedoelen we hier de stof. Die zit in het wit én in de dooier. Een ander woord is <b>proteïne</b>.',
    b: {scene: 'ei'}, zie: 'Een ei is van binnen vooral water, met eiwit en vet erin.'},
  {id: 'gevouwen', t: 'Eiwit is een opgevouwen keten', p: 'Een eiwitmolecuul is een heel lange keten. In een rauw ei is die keten opgevouwen tot een propje. Sommige stukjes van de keten stoten water af. Die zitten vooral binnenin. De stukjes die graag bij water zitten, zitten aan de buitenkant.',
    b: {scene: 'een', u0: 0, u1: 0}, zie: 'Oranje zit vooral binnenin, blauw aan de buitenkant.'},
  {id: 'uitrollen', t: 'Warmte rolt de keten uit', p: 'Verwarm je het ei, dan trillen de ketens steeds harder. Op een bepaald moment laten de bochten los en rolt de keten uit. Dat heet <b>denaturatie</b>. De keten zelf gaat niet kapot. Alleen de vorm verandert.',
    b: {scene: 'een', u0: 0, u1: 1}, zie: 'De keten blijft even lang, maar verliest zijn vorm.'},
  {id: 'netwerk', t: 'De ketens vormen een netwerk', p: 'De uitgerolde ketens komen elkaar tegen en haken aan elkaar. Zo ontstaat een <b>netwerk</b> door het hele ei. Het water kan niet meer weg stromen. Het ei is nu stevig. Dit heet <b>stollen</b>. Je kunt het niet terugdraaien door het ei te koelen.',
    b: {scene: 'temp', T: 92}, zie: 'Kantel je het glas, dan blijft gestold ei zitten waar het zit.'},
  {id: 'witgeel', t: 'Wit stolt eerder dan de dooier', p: 'In het wit zitten verschillende eiwitten. De eerste rolt al uit bij ongeveer 60 °C. Tussen <b>60 en 65 °C</b> stolt het wit. De dooier wordt dik vanaf ongeveer 62 °C en is stevig rond <b>70 °C</b>. Het eiwit dat het meest in het wit zit, rolt pas uit boven de 80 °C. Daardoor wordt heet wit steeds steviger en later rubberachtig.',
    b: {scene: 'temp', T: 66}, zie: 'Bij 66 °C is het wit gestold, maar de dooier nog smeuïg.'},
  {id: 'koken', t: 'Koken gaat van buiten naar binnen', p: 'In kokend water is het buiten 100 °C. De warmte heeft tijd nodig om het midden te bereiken. Het wit is dus eerder gaar, en de dooier het laatst. Na 6 minuten is het midden van dit ei nog vloeibaar. Na ongeveer 11 minuten is ook het midden 70 °C. Een groter of kouder ei heeft meer tijd nodig.',
    b: {scene: 'koken', t: 6, T0: 4}, zie: 'De onderste lijn is het midden. Die loopt ver achter.'},
  {id: 'rand', t: 'De grijsgroene rand', p: 'Kook je een ei heel lang, dan komt er zwavel los uit het wit. Die vormt een gas met de geur van rotte eieren. In de dooier zit ijzer. Waar ze elkaar raken, ontstaat <b>ijzersulfide</b>. Dat is grijsgroen. Je kunt het ei gewoon eten. Kook korter en leg het ei daarna in koud water. Dan blijft de rand weg.',
    b: {scene: 'koken', t: 15, T0: 4, na: 6, koel: 'pan'}, zie: 'De rand zit precies waar wit en dooier elkaar raken.'},
  {id: 'kloppen', t: 'Kloppen: eiwit houdt lucht vast', p: 'Ook kloppen rolt eiwitten uit. De garde slaat lucht in het wit. De uitgerolde ketens gaan om de luchtbellen zitten: de waterafstotende stukjes naar de lucht, de andere stukjes in het water. Samen vormen ze een vliesje. Zo ontstaat <b>schuim</b>. Vet of dooier verstoort het vliesje. Dan wordt het wit niet stijf.',
    b: {scene: 'schuim', m: 5}, zie: 'De oranje stukjes steken in de lucht, de blauwe in het water.'},
  {id: 'zonder', t: 'Ook zuur rolt eiwit uit', p: 'Leg je rauwe vis in limoensap, dan wordt hij wit en stevig. Het zuur rolt de eiwitten uit, zonder warmte. Toch is dat niet hetzelfde als gaar. Door warmte gaan bacteriën dood. Zuur doet dat niet betrouwbaar. Rauw ei en rauwe vis zijn daarom niet voor iedereen veilig.',
    b: {scene: 'een', u0: 0, u1: 1, oorzaak: 'zuur: de keten rolt uit zonder warmte'}, zie: 'Warmte, kloppen en zuur doen hetzelfde met de vorm van eiwit.'}
];
