/* Vergelijkingen met complexe oplossingen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a), met één animatie.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. De knoppen komen uit gedeeld/uitleghulp.js.
   Vast voorbeeld in de hulp: z² − 8z + 41 = 0 met z = 4 ± 5i. Dat komt niet in Oefenen voor (daar ligt p tussen −3 en 3).
   bouw.py zet dit bestand in de pagina; alles van de animatie staat daarom in één naam (LOSLATEN).
   Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const LOSLATEN=(()=>{
  const INKT='#16233b',ZACHT='#4f5a6e',AS='#8a94a6',ORANJE='#b45309',BLAUW='#1d4fd8';
  const klem=x=>Math.max(0,Math.min(1,x)),deel=(x,a,b)=>klem((x-a)/(b-a)),glad=u=>u*u*(3-2*u),f1=x=>(+x).toFixed(1);
  const nl=x=>String(Math.round(x*100)/100).replace('-','−').replace('.',',');
  /* y = (x − P)² + h. De hoogte h van de top loopt langs deze waarden, één per beeld. */
  const FASEN=5,P=2.5,H=[-4,-1,0,1,4];
  /** De twee oplossingen van (z − P)² + h = 0. */
  const oplossingen=h=>h<=0?[[P-Math.sqrt(-h),0],[P+Math.sqrt(-h),0]]:[[P,Math.sqrt(h)],[P,-Math.sqrt(h)]];
  const naam=([a,b])=>b===0?nl(a):`${nl(a)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':nl(Math.abs(b))}i`;
  const toestand=t=>{const p=klem(t)*4,f=Math.min(4,Math.floor(p+.5)),u=f?glad(deel(p,f-.5,f-.06)):1,van=H[Math.max(0,f-1)];return {fase:f,h:van+(H[f]-van)*u,af:u>=1};};
  const teksten=()=>{const w=H.map(h=>oplossingen(h).map(naam));return [
    `De top ligt onder de as. De parabool snijdt de as twee keer: ${w[0][0]} en ${w[0][1]}. Dat zijn de oplossingen.`,
    `Schuif de parabool omhoog. De oplossingen komen naar elkaar toe: ${w[1][0]} en ${w[1][1]}.`,
    `De top raakt de as. De twee oplossingen vallen samen: ${w[2][0]}.`,
    `De parabool laat de as los. De oplossingen blijven bestaan, maar gaan nu omhoog en omlaag: ${w[3][0]} en ${w[3][1]}.`,
    `Hoe hoger de top, hoe verder ze uit elkaar gaan: ${w[4][0]} en ${w[4][1]}. Ze staan recht boven en onder elkaar.`];};
  function beeld(t){
    const S=toestand(t),U=30,OX=88,OY=178,X=a=>OX+U*a,Y=b=>OY-U*b,W=oplossingen(S.h),pts=[];
    for(let i=0;i<=120;i++){const x=P-3.4+6.8*i/120,y=(x-P)**2+S.h;if(y<5.6)pts.push(`${f1(X(x))},${f1(Y(y))}`);}
    let s=`<svg viewBox="0 0 360 312" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="10" y1="${OY}" x2="350" y2="${OY}" stroke="${AS}" stroke-width="1.6"/><line x1="${OX}" y1="10" x2="${OX}" y2="304" stroke="${AS}" stroke-width="1.6"/>`;
    for(let k=1;k<=7;k++)s+=`<line x1="${X(k)}" y1="${OY-4}" x2="${X(k)}" y2="${OY+4}" stroke="${AS}"/><text x="${X(k)}" y="${OY+19}" font-size="14" text-anchor="middle" fill="${ZACHT}">${k}</text>`;
    s+=`<text x="350" y="${OY-8}" font-size="14" text-anchor="end" fill="${ZACHT}">reëel</text><text x="${OX-6}" y="302" font-size="14" text-anchor="end" fill="${ZACHT}">imaginair</text>`;
    s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${ORANJE}" stroke-width="3"/><circle data-top="${S.h.toFixed(3)}" cx="${X(P)}" cy="${f1(Y(S.h))}" r="5" fill="${ORANJE}"/>`;
    if(S.h>0)s+=`<line x1="${X(P)}" y1="${f1(Y(W[0][1]))}" x2="${X(P)}" y2="${f1(Y(W[1][1]))}" stroke="${BLAUW}" stroke-width="2" stroke-dasharray="5 5"/>`;
    W.forEach(([a,b],k)=>{s+=`<circle data-oplossing="${a.toFixed(3)},${b.toFixed(3)}" cx="${f1(X(a))}" cy="${f1(Y(b))}" r="8.5" fill="${BLAUW}" stroke="#fff" stroke-width="2"/>`;
      if(S.af&&!(S.h===0&&k))s+=S.h>0?`<text x="${f1(X(a)+15)}" y="${f1(Y(b)+(k?20:S.h<2?-12:5))}" font-size="16" font-weight="700" fill="${BLAUW}" paint-order="stroke" stroke="#fff" stroke-width="4">${naam([a,b])}</text>`:`<text x="${f1(X(a)+(S.h===0?0:k?14:-14))}" y="${OY-14}" font-size="16" font-weight="700" text-anchor="${S.h===0?'middle':k?'start':'end'}" fill="${BLAUW}" paint-order="stroke" stroke="#fff" stroke-width="4">${naam([a,b])}</text>`;});
    return {svg:s+'</svg>',tekst:teksten()[S.fase]};
  }
  if(typeof window!=='undefined'&&window.UitlegHulp)window.UitlegHulp.animaties['loslaten']={duur:28000,fasen:FASEN,naam:'Een parabool schuift omhoog. De twee oplossingen schuiven over de as naar elkaar toe en gaan daarna omhoog en omlaag uit elkaar.',teken:beeld};
  return {FASEN,P,H,oplossingen,naam,toestand,teksten,beeld};
})();

const HULP={
  'cv-geen':{
    snap:`<p>Probeer zelf een kwadraat te vinden dat negatief is.</p>
<ul><li>Een positief getal: 5 · 5 = 25. Positief.</li><li>Een negatief getal: −5 · −5 = 25. Min keer min is plus, dus ook positief.</li><li>Nul: 0 · 0 = 0. Niet negatief.</li></ul>
<p>Meer soorten gewone getallen zijn er niet. Er is dus geen gewoon getal waarvan het kwadraat −9 is.</p>
<p>In de grafiek zoek je de hoogte −9. De parabool y = x² begint pas bij hoogte 0. Op hoogte −9 kom je hem nergens tegen.</p>`,
    meer:`<p>'Dit heeft geen oplossing' betekent eigenlijk: niet met de getallen die je nu hebt. Dat is al vaker gebeurd.</p>
<ul><li>x + 5 = 2 kan niet met alleen 0, 1, 2, 3, … Daarvoor zijn negatieve getallen bedacht.</li><li>3x = 2 kan niet met hele getallen. Daarvoor zijn er breuken.</li><li>x² = 2 kan niet met breuken. Daarvoor zijn er wortels.</li></ul>
<p>Steeds kwamen er getallen bij en bleven de oude regels gelden. Met i gebeurt precies hetzelfde.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar staat hoe je x² = k oplost als k positief is.'}]
  },
  'cv-meti':{
    snap:`<p>Doe het in twee stappen. Neem z² = −400.</p>
<ol><li>Vergeet de min even. Welk getal in het kwadraat is 400? Dat is 20.</li><li>De min komt van i, want i² = −1. Zet dus een i achter de 20.</li></ol>
<p class="uh-som">(20i)² = 20² · i² = 400 · (−1) = −400<br>(−20i)² = (−20)² · i² = 400 · (−1) = −400</p>
<p>Het zijn er dus twee, net als bij z² = 400. Vergeet de tweede niet.</p>
<p>Let op de volgorde: het hele stuk 20i gaat in het kwadraat, dus ook de 20.</p>`,
    meer:`<p>In het complexe vlak zie je waarom het klopt. Keer i is een kwartslag draaien. Keer 20i is dus: 20 keer zo groot maken én een kwartslag draaien.</p>
<p>Doe je dat twee keer, beginnend bij 1, dan heb je twee kwartslagen gemaakt. Dat is een halve slag: je wijst naar links, naar de negatieve kant.</p>
<p>Met −20i draai je de andere kant op, twee keer een kwartslag rechtsom. Ook dan kom je links uit. Daarom zijn er twee oplossingen, recht tegenover elkaar.</p>`,
    voorkennis:[{naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Daar staat waar i vandaan komt en waarom i² = −1.'}]
  },
  'cv-disc':{
    snap:`<p>Schrijf eerst a, b en c op, met hun teken. Neem z² − 8z + 41 = 0:</p>
<p class="uh-som">a = 1, b = −8, c = 41<br>b² = (−8)² = 64<br>4ac = 4 · 1 · 41 = 164<br>D = 64 − 164 = −100</p>
<p>Zet haakjes om een negatieve b. Zonder haakjes maakt je rekenmachine van −8² het getal −64, en dat is fout.</p>
<p>Vergelijk dan b² met 4ac. Is 4ac groter, dan is D negatief. Er zijn dan geen snijpunten met de x-as, maar wel twee complexe oplossingen.</p>`,
    meer:`<p>Waar komt D vandaan? Je kunt elke vergelijking az² + bz + c = 0 herschrijven tot:</p>
<p class="uh-som">(z + b/2a)² = D / 4a²</p>
<p>Links staat een kwadraat. De noemer 4a² is altijd positief. Het teken van D bepaalt dus of er rechts iets positiefs of iets negatiefs staat.</p>
<p>D zegt nog meer. De afstand tussen de twee oplossingen is √|D| gedeeld door |a|. Bij D = −100 en a = 1 liggen ze dus 10 uit elkaar. Dat geldt ook als ze boven elkaar liggen.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar oefen je de discriminant met gewone oplossingen.'}]
  },
  'cv-wortel':{
    snap:`<p>Ga verder met z² − 8z + 41 = 0. Je had D = −100.</p>
<ol><li>√−100 = 10i.</li><li>−b is −(−8), dus 8.</li><li>Vul in: z = (8 ± 10i) / 2.</li><li>Deel <b>allebei</b> de stukken door 2: z = 4 ± 5i.</li></ol>
<p>De meeste fouten zitten in stap 4. 4 ± 10i is fout: dan is alleen de 8 gedeeld. De breukstreep loopt onder het hele stuk door.</p>
<p>± betekent dat er twee oplossingen zijn: 4 + 5i en 4 − 5i.</p>`,
    meer:`<p>De regel √a · √b = √(a · b) mag je niet zomaar gebruiken met twee negatieve getallen. Kijk maar:</p>
<p class="uh-som">√−4 · √−9 = 2i · 3i = 6i² = −6<br>√(−4 · −9) = √36 = 6</p>
<p>De uitkomsten zijn verschillend. De eerste is goed, de tweede niet. Haal daarom altijd <b>eerst</b> de i eruit en reken daarna verder.</p>
<p>Bij √−100 = √100 · √−1 gaat het wel goed, want daar is maar één van de twee negatief.</p>`,
    voorkennis:[{stap:'cv-disc',tekst:'Stap: De discriminant',waarom:'Daar staat hoe je aan D komt.'},{stap:'cv-meti',tekst:'Stap: Wel met i',waarom:'Daar staat hoe je de wortel uit een negatief getal neemt.'}]
  },
  'cv-controle':{
    snap:`<p>Reken de drie stukken apart uit en tel ze pas daarna op. Neem z = 4 + 5i in z² − 8z + 41:</p>
<div class="tabelvak"><table><thead><tr><th>stuk</th><th>reëel</th><th>imaginair</th></tr></thead><tbody>
<tr><td>z²</td><td>16 − 25 = −9</td><td>+ 40i</td></tr>
<tr><td>−8z</td><td>−32</td><td>− 40i</td></tr>
<tr><td>+ 41</td><td>41</td><td></td></tr>
<tr><td><b>samen</b></td><td><b>0</b></td><td><b>0</b></td></tr></tbody></table></div>
<p>Bij z² komt er 2 · 4 · 5i = 40i uit en (5i)² = −25. Vooral die min wordt vaak vergeten.</p>
<p>Beide kolommen moeten 0 zijn. Is er maar één nul, dan klopt de oplossing niet.</p>`,
    meer:`<p>Het kan sneller. Bij z² + bz + c = 0 horen twee snelle controles:</p>
<ul><li>de oplossingen opgeteld geven −b;</li><li>de oplossingen vermenigvuldigd geven c.</li></ul>
<p>Voor 4 + 5i en 4 − 5i: opgeteld 8, en −b is ook 8. Vermenigvuldigd 16 + 25 = 41, en dat is c. Klaar.</p>
<p>De andere oplossing hoef je niet apart te controleren. Zijn a, b en c gewone getallen en klopt 4 + 5i, dan klopt het spiegelbeeld 4 − 5i vanzelf.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar oefen je haakjes uitwerken met i.'}]
  },
  'cv-afsplitsen':{
    snap:`<p>Je zoekt een kwadraat dat bijna past. Neem z² − 8z + 41 = 0.</p>
<ol><li>Neem de helft van −8. Dat is −4.</li><li>Schrijf (z − 4)². Uitgewerkt is dat z² − 8z + 16.</li><li>Je hebt 41 nodig en je hebt er 16. Je komt er 25 tekort.</li><li>Dus z² − 8z + 41 = (z − 4)² + 25.</li><li>Breng 25 naar de andere kant: <b>(z − 4)² = −25</b>.</li></ol>
<p>Het gaat om de helft in stap 1. Bij het uitwerken van (z − 4)² komt −4z namelijk twee keer voor, en samen is dat −8z.</p>`,
    meer:`<p>De vorm (z − 4)² + 25 vertelt meteen waar de top van de parabool ligt. Een kwadraat is voor gewone getallen op zijn kleinst 0. Dat gebeurt bij x = 4. De laagste waarde is dan 25. De top is dus (4, 25).</p>
<p>Het eerste getal van de top is het reële deel van de oplossingen. Uit het tweede getal trek je straks de wortel. Kwadraat afsplitsen en 'de top zoeken' zijn dus dezelfde berekening.</p>`,
    voorkennis:[{naar:'kwadratische-vergelijkingen/index.html',tekst:'Kwadratische vergelijkingen',waarom:'Daar staat kwadraat afsplitsen met gewone getallen.'}]
  },
  'cv-nemen':{
    snap:`<p>Je hebt (z − 4)² = −25. Behandel het stuk tussen haakjes als één ding.</p>
<ol><li>'Iets' in het kwadraat is −25. Dan is dat iets 5i of −5i.</li><li>Dus z − 4 = 5i of z − 4 = −5i.</li><li>Tel aan beide kanten 4 op: z = 4 + 5i of z = 4 − 5i.</li></ol>
<p>Kijk goed naar het teken. In de haakjes staat <b>min</b> 4, in het antwoord <b>plus</b> 4. Staat er (z + 6)², dan wordt het reële deel dus −6.</p>`,
    meer:`<p>De abc-formule is niets anders dan deze twee stappen, één keer gedaan voor alle vergelijkingen tegelijk. Met letters:</p>
<p class="uh-som">(z + b/2a)² = D / 4a²<br>z + b/2a = ± √D / 2a<br>z = (−b ± √D) / 2a</p>
<p>Welke methode kies je? Is a = 1 en is b even, dan is kwadraat afsplitsen vaak sneller en maak je minder rekenfouten. In andere gevallen is de abc-formule handiger. De uitkomst is altijd gelijk.</p>`,
    voorkennis:[{stap:'cv-afsplitsen',tekst:'Stap: Afsplitsen',waarom:'Daar staat hoe je aan het kwadraat komt.'}]
  },
  'cv-snijpunten':{
    snap:`<p>In het beeld staan twee tekeningen over elkaar. De verticale as heeft in elk een andere betekenis.</p>
<div class="tabelvak"><table><thead><tr><th>wat je ziet</th><th>verticaal staat</th></tr></thead><tbody>
<tr><td>de parabool</td><td>de uitkomst y</td></tr><tr><td>de punten (oplossingen)</td><td>het imaginaire deel</td></tr></tbody></table></div>
<p>De oplossingen hoeven dus niet op de parabool te liggen. Dat doen ze ook niet.</p>
<p>De parabool laat alleen zien wat er gebeurt als je <b>gewone</b> getallen invult. De complexe oplossingen zijn geen gewone getallen. Daarom zie je ze niet als snijpunt.</p>`,
    meer:`<p>Wat gebeurt er als je wél complexe getallen invult? Neem z² − 8z + 41 = (z − 4)² + 25. Loop vanaf 4 recht omhoog in het complexe vlak, dus z = 4 + ti:</p>
<p class="uh-som">(ti)² + 25 = 25 − t²</p>
<p>De uitkomst is weer een gewoon getal, maar nu wordt ze <b>kleiner</b> als je verder loopt. Bij t = 5 is ze 0. Daar ligt de oplossing 4 + 5i.</p>
<p>In die richting hangt er dus een omgekeerde parabool aan de top. Die snijdt de hoogte 0 wel, precies op de twee complexe oplossingen.</p>`,
    voorkennis:[{naar:'parabolenlab.html',tekst:'Parabolen',waarom:'Daar staat wat de top en de snijpunten van een parabool zijn.'}]
  },
  'cv-top':{
    snap:`<p>Lees twee getallen af aan de top en doe er elk iets anders mee. Neem een parabool met a = 1 en top (4, 25).</p>
<ol><li><b>Eerste getal:</b> 4. Neem het zo over. Dat is het reële deel.</li><li><b>Tweede getal:</b> 25. Neem de <b>wortel</b>: 5. Dat is het imaginaire deel, met plus en met min.</li></ol>
<p>De oplossingen zijn 4 + 5i en 4 − 5i.</p>
<p>Vaak vergeet men de wortel. Dan komt er 4 ± 25i uit. Denk aan de vergelijking (z − 4)² = −25: daar moet je de wortel ook nog nemen.</p>`,
    meer:`<p>De regel geldt zo alleen bij a = 1. Is a een ander getal, dan deel je eerst de hoogte van de top door a:</p>
<p class="uh-som">imaginair deel = √(y van de top / a)</p>
<p>Neem 2z² − 16z + 82 = 0. De top is (4, 50). 50 / 2 = 25, en √25 = 5. De oplossingen zijn weer 4 ± 5i. Dat klopt: deel de vergelijking door 2 en je hebt z² − 8z + 41 = 0.</p>
<p>De parabool wordt door die 2 smaller en hoger, maar de oplossingen verschuiven niet.</p>`,
    voorkennis:[{stap:'cv-snijpunten',tekst:'Stap: Geen snijpunten',waarom:'Daar staat waarom de punten niet op de parabool liggen.'}]
  },
  'cv-zelf':{
    snap:`<p>Kijk eerst hoe de oplossingen bewegen als de parabool omhoog schuift. Let op de blauwe punten.</p>
<div data-uh-anim="loslaten"></div>
<p>Er zijn drie momenten:</p>
<ul><li>D positief: twee punten op de as.</li><li>D nul: de punten vallen samen.</li><li>D negatief: twee punten recht boven elkaar.</li></ul>
<p>Doe het daarna zelf na bij <b>Vrij proberen</b>. Zet b op een vaste waarde en verander alleen c.</p>`,
    meer:`<p>Rond het moment van loslaten bewegen de punten heel snel. Schuif de parabool uit de animatie van precies rakend 0,01 omhoog. De oplossingen gaan dan √0,01 = 0,1 omhoog en omlaag. Dat is tien keer zo ver als de parabool zelf.</p>
<p>Schuif je 0,0001, dan is het 0,01: honderd keer zo ver. Een klein foutje in c geeft daar dus een veel grotere fout in de oplossing. Wie met een computer vergelijkingen oplost, moet bij bijna gelijke oplossingen dus extra oppassen.</p>`,
    voorkennis:[{stap:'cv-top',tekst:'Stap: Boven en onder de top',waarom:'Daar staat hoe ver de punten van de as af liggen.'}]
  },
  'cv-paren':{
    snap:`<p>Kijk waar de i in de abc-formule zit:</p>
<p class="uh-som">z = (8 ± 10i) / 2</p>
<p>De ± staat alleen vóór het stuk met i. Het reële stuk is voor beide oplossingen hetzelfde. Het imaginaire stuk krijgt één keer een plus en één keer een min.</p>
<p>Ken je dus 4 + 5i, dan is de andere 4 − 5i. Je verandert alleen het teken vóór de i. Het reële deel blijft 4 en wordt niet −4.</p>
<p>In het vlak is de ene het spiegelbeeld van de andere, met de reële as als spiegel.</p>`,
    meer:`<p>De voorwaarde 'gewone getallen' is echt nodig. Neem z² = 2i. Daar staat een i in de vergelijking zelf. De oplossingen zijn 1 + i en −1 − i:</p>
<p class="uh-som">(1 + i)² = 1 + 2i + i² = 2i</p>
<p>Die twee zijn elkaars tegengestelde, maar niet elkaars geconjugeerde.</p>
<p>De regel geldt wel voor hogere graden. Bij een derdegraadsvergelijking met gewone coëfficiënten komen de complexe oplossingen ook in paren. Er blijft er dan altijd minstens één over die reëel is.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar staat wat de geconjugeerde is.'}]
  },
  'cv-opstellen':{
    snap:`<p>Je hebt maar twee sommen nodig: optellen en vermenigvuldigen. Neem 4 + 5i en 4 − 5i.</p>
<ol><li><b>Optellen:</b> (4 + 5i) + (4 − 5i) = 8. De i valt weg.</li><li>b is het tegengestelde: <b>b = −8</b>.</li><li><b>Vermenigvuldigen:</b> (4 + 5i)(4 − 5i) = 4² + 5² = 41. Ook hier valt de i weg.</li><li><b>c = 41</b>.</li></ol>
<p>De vergelijking is z² − 8z + 41 = 0.</p>
<p>Bij het vermenigvuldigen staat er een <b>plus</b> tussen de kwadraten. Dat komt door −(5i)² = −25 · i² = +25.</p>`,
    meer:`<p>Deze regel werkt voor alle oplossingen, ook gewone. Neem 3 en −7. Opgeteld is dat −4, dus b = 4. Vermenigvuldigd is het −21, dus c = −21. De vergelijking is z² + 4z − 21 = 0.</p>
<p>Ken je dit niet ergens van? Bij ontbinden in factoren zoek je twee getallen met een bepaalde som en een bepaald product. Dat is dezelfde regel, maar dan de andere kant op.</p>
<p>De regel heet naar de Franse wiskundige Viète. Er bestaan ook versies voor derdegraads- en hogere vergelijkingen.</p>`,
    voorkennis:[{stap:'cv-paren',tekst:'Stap: Geconjugeerde paren',waarom:'Daar staat hoe je de tweede oplossing vindt.'}]
  },
  'cv-hoofd':{
    snap:`<p>De graad is de hoogste macht in de vergelijking. Die vertelt hoeveel oplossingen er zijn. Neem z⁴ = 625, graad 4. Je zoekt er dus vier.</p>
<ul><li>5, want 5⁴ = 625.</li><li>−5, want (−5)⁴ = 625.</li><li>5i, want (5i)⁴ = 625 · i⁴ = 625.</li><li>−5i, om dezelfde reden.</li></ul>
<p>Soms lijken het er te weinig. (z − 5)² = 0 heeft graad 2, maar alleen de oplossing 5. Die telt dubbel, want de factor (z − 5) staat er twee keer. Zo klopt het aantal weer.</p>`,
    meer:`<p>De stelling zegt <i>dat</i> er oplossingen zijn. Ze zegt niet hoe je ze vindt. Voor graad 2 heb je de abc-formule. Voor graad 3 en 4 bestaan er ook formules, maar die zijn heel lang.</p>
<p>Vanaf graad 5 is er geen algemene formule meer met alleen +, −, ×, : en wortels. Dat is geen gebrek aan zoeken: rond 1824 bewees de Noor Niels Abel dat zo'n formule niet kan bestaan.</p>
<p>De oplossingen zijn er dus wel, precies n stuks. Je benadert ze dan met een computer.</p>`,
    voorkennis:[{stap:'cv-meti',tekst:'Stap: Wel met i',waarom:'Daar staat waarom een kwadraat met i negatief kan zijn.'}]
  },
  vervolg:[
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Daar los je zⁿ = w op voor elke n, met een regelmatige n-hoek.'},
    {naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Handig als je vermenigvuldigen en delen met i nog wilt oefenen.'}
  ]
};
