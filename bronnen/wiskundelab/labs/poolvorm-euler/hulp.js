/* Poolvorm en Euler — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a), met twee animaties.
   Sleutel = de vaste stap-ID uit WALKS in lab.js. `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   bouw.py zet dit bestand in de pagina; alles van de animaties staat daarom in één naam (POOLANIM).
   Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const POOLANIM=(()=>{
  const INKT='#16233b',ZACHT='#4f5a6e',AS='#8a94a6',KLEUR=['#1d4fd8','#b45309','#be185d'],G=Math.PI/180;
  const klem=x=>Math.max(0,Math.min(1,x)),deel=(x,a,b)=>klem((x-a)/(b-a)),glad=u=>u*u*(3-2*u),f1=x=>(+x).toFixed(1);
  const nl=(x,d=0)=>x.toFixed(d).replace('-','−').replace('.',',');

  /* ---------- 1. drie wijzers: elke wortel zet drie gelijke sprongen en komt bij hetzelfde punt uit ---------- */
  const wijzers={FASEN:5,HOEK:135,N:3,
    /** De hoeken van de wortels en waar ze na N sprongen uitkomen. Niets is ingevuld: het volgt uit hoek / N + k · 360 / N. */
    wortels(){return [...Array(this.N)].map((_,k)=>{const h=(this.HOEK+360*k)/this.N;return {hoek:h,totaal:h*this.N,rondes:k};});},
    teksten(){const W=this.wortels(),n=['eerste','tweede','derde'];return [
      `Je zoekt een hoek die na ${this.N} gelijke sprongen uitkomt op ${this.HOEK}°. Daar staat het doel.`,
      ...W.map((w,k)=>`De ${n[k]} wijzer springt steeds ${nl(w.hoek)}°. ${this.N} × ${nl(w.hoek)}° = ${nl(w.totaal)}°. ${k?`Dat is ${k===1?'één hele ronde':'twee hele rondes'} en dan nog ${this.HOEK}°: weer raak.`:'Raak.'}`),
      `Drie hoeken komen op het doel uit: ${W.map(w=>nl(w.hoek)+'°').join(', ').replace(/, ([^,]*)$/,' en $1')}. Ze liggen ${360/this.N}° uit elkaar.`];},
    toestand(t){const p=klem(t)*4,f=Math.min(4,Math.floor(p+.5)),W=this.wortels();return {fase:f,nu:f>=1&&f<=3?W[f-1].totaal*glad(deel(p,f-.5,f-.06)):null,gehad:f===4?3:Math.max(0,f-1)};},
    beeld(t){const S=this.toestand(t),W=this.wortels(),CX=180,CY=150,R=104,pk=(g,r)=>[CX+r*Math.cos(g*G),CY-r*Math.sin(g*G)];
      let s=`<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="52" y1="${CY}" x2="308" y2="${CY}" stroke="${AS}"/><line x1="${CX}" y1="22" x2="${CX}" y2="278" stroke="${AS}"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${AS}" stroke-width="1.5"/><text x="312" y="${CY+5}" font-size="14" fill="${ZACHT}">0°</text>`;
      const [dx,dy]=pk(this.HOEK,R);s+=`<circle data-doel="" cx="${f1(dx)}" cy="${f1(dy)}" r="13" fill="#fff" stroke="${INKT}" stroke-width="3"/><circle cx="${f1(dx)}" cy="${f1(dy)}" r="5" fill="${INKT}"/><text x="${f1(dx-18)}" y="${f1(dy-12)}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">doel ${this.HOEK}°</text>`;
      const wijzer=(g,k,dik,naam)=>{const [x,y]=pk(g,R-14),[a,b]=pk(g+4,R-26),[c,d]=pk(g-4,R-26);return `<g data-wijzer="${naam}" data-graden="${g.toFixed(2)}"><line x1="${CX}" y1="${CY}" x2="${f1(x)}" y2="${f1(y)}" stroke="${KLEUR[k]}" stroke-width="${dik}"/><path d="M${f1(x)} ${f1(y)}L${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}z" fill="${KLEUR[k]}" stroke="${KLEUR[k]}"/></g>`;};
      const kaart=(k,o)=>{const [x,y]=pk(W[k].hoek,R+(k===2?20:22));return `<text x="${f1(x)}" y="${f1(y+5)}" font-size="16" font-weight="700" text-anchor="${k===0?'start':k===1?'end':'middle'}" fill="${KLEUR[k]}">${nl(W[k].hoek)}°</text>`;};
      for(let k=0;k<S.gehad;k++)s+=wijzer(W[k].hoek,k,3,'wortel'+k)+kaart(k);
      if(S.nu!==null){const k=S.fase-1,sprong=W[k].hoek,gedaan=S.nu/sprong;
        const n=Math.max(2,Math.ceil(S.nu/5)),pts=[];for(let i=0;i<=n;i++){const g=S.nu*i/n;pts.push(pk(g,34+g/855*44).map(f1).join(','));}
        s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${KLEUR[k]}" stroke-width="2.5"/>`;
        s+=wijzer(S.nu,k,3.5,'loopt');
        for(let j=1;j<=this.N;j++)if(gedaan>=j-1e-9){const [x,y]=pk(sprong*j,34+sprong*j/855*44);s+=`<g data-sprong=""><circle cx="${f1(x)}" cy="${f1(y)}" r="9.5" fill="${KLEUR[k]}"/><text x="${f1(x)}" y="${f1(y+5)}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${j}</text></g>`;}}
      return {svg:s+'</svg>',tekst:this.teksten()[S.fase]};}};

  /* ---------- 2. in kleine stapjes: (1 + iφ/n)^n gaat naar het punt op de cirkel ---------- */
  const stapjes={FASEN:5,PHI:120,STAPPEN:[1,2,4,12,60],
    /** De tussenpunten van 1 · (1 + iφ/n) · (1 + iφ/n) · … */
    baan(n){const q=this.PHI*G/n,P=[[1,0]];for(let k=0;k<n;k++){const [a,b]=P[k];P.push([a-b*q,b+a*q]);}return P;},
    teksten(){return this.STAPPEN.map((n,i)=>{const [a,b]=this.baan(n).at(-1),r=nl(Math.hypot(a,b),2);
      return i===0?`Begin bij 1 en zet één grote stap, recht omhoog. De lengte van die stap is φ. Je eindigt ver buiten de cirkel: afstand ${r}.`
        :i===1?`Neem nu ${n} stappen van φ/${n}. Elke stap staat haaks op de pijl vanaf 0. Afstand: ${r}.`
        :i===4?`Met ${n} stapjes loop je bijna over de cirkel. Afstand: ${r}. Met oneindig veel stapjes kom je precies op e^(iφ).`
        :`Met ${n} stappen buigt de route verder mee. Afstand: ${r}.`;});},
    toestand(t){const p=klem(t)*4,f=Math.min(4,Math.floor(p+.5));return {fase:f,n:this.STAPPEN[f],deel:f?glad(deel(p,f-.5,f-.06)):1};},
    beeld(t){const S=this.toestand(t),CX=150,CY=236,U=100,X=a=>CX+U*a,Y=b=>CY-U*b,P=this.baan(S.n),tot=S.deel*S.n,k=Math.min(S.n,Math.floor(tot)),pts=P.slice(0,k+1);
      if(k<S.n){const r=tot-k;pts.push([P[k][0]+(P[k+1][0]-P[k][0])*r,P[k][1]+(P[k+1][1]-P[k][1])*r]);}
      const [ex,ey]=pts.at(-1),dl=[Math.cos(this.PHI*G),Math.sin(this.PHI*G)],bg=[];for(let i=0;i<=60;i++)bg.push(`${f1(X(Math.cos(i*3*G)))},${f1(Y(Math.sin(i*3*G)))}`);
      let s=`<svg viewBox="0 0 360 268" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="30" y1="${CY}" x2="330" y2="${CY}" stroke="${AS}"/><line x1="${CX}" y1="12" x2="${CX}" y2="${CY}" stroke="${AS}"/><polyline points="${bg.join(' ')}" fill="none" stroke="${AS}" stroke-width="2" stroke-dasharray="5 5"/>`;
      s+=`<circle cx="${f1(X(dl[0]))}" cy="${f1(Y(dl[1]))}" r="7" fill="#fff" stroke="${INKT}" stroke-width="3"/><text x="${f1(X(dl[0])-12)}" y="${f1(Y(dl[1])-8)}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">e^(iφ)</text><text x="${X(1)+4}" y="${CY+19}" font-size="15" text-anchor="middle" fill="${INKT}">1</text><text x="${CX}" y="${CY+19}" font-size="15" text-anchor="middle" fill="${INKT}">0</text>`;
      s+=`<line x1="${CX}" y1="${CY}" x2="${f1(X(ex))}" y2="${f1(Y(ey))}" stroke="${KLEUR[1]}" stroke-width="2" stroke-dasharray="6 5"/><polyline data-route="${S.n}" points="${pts.map(([a,b])=>`${f1(X(a))},${f1(Y(b))}`).join(' ')}" fill="none" stroke="${KLEUR[0]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
      if(S.n<=12)s+=pts.slice(1,k+1).map(([a,b])=>`<circle cx="${f1(X(a))}" cy="${f1(Y(b))}" r="4.5" fill="${KLEUR[0]}"/>`).join('');
      s+=`<text x="348" y="30" font-size="16" font-weight="700" text-anchor="end" fill="${KLEUR[0]}">${S.n} ${S.n===1?'stap':'stappen'}</text>`;
      return {svg:s+'</svg>',tekst:this.teksten()[S.fase]};}};

  if(typeof window!=='undefined'&&window.UitlegHulp){
    window.UitlegHulp.animaties['drie-wijzers']={duur:30000,fasen:5,naam:'Een cirkel met een doel bij 135 graden. Drie wijzers springen elk drie keer en komen alle drie op het doel uit.',teken:t=>wijzers.beeld(t)};
    window.UitlegHulp.animaties['kleine-stapjes']={duur:28000,fasen:5,naam:'Een route van rechte stappen vanaf 1. Met meer en kleinere stappen volgt de route steeds beter de cirkel.',teken:t=>stapjes.beeld(t)};
  }
  return {wijzers,stapjes};
})();

const HULP={
  'pe-afstand':{
    snap:`<p>Er zijn twee manieren om iemand vanaf 0 naar een punt te sturen. Neem 8 + 15i.</p>
<ol><li><b>Met a en b:</b> ga 8 naar rechts en 15 omhoog.</li><li><b>Met r en φ:</b> draai eerst naar de goede richting en loop dan rechtdoor.</li></ol>
<p>Voor de tweede manier reken je twee dingen uit:</p>
<p class="uh-som">r = √(8² + 15²) = √289 = 17<br>φ = tan⁻¹(15 / 8) ≈ 61,9°</p>
<p>Dus: draai 61,9° linksom vanaf rechts en loop 17. Je komt op hetzelfde punt uit.</p>`,
    meer:`<p>De hoek van een punt is niet uniek. Draai je een hele ronde extra, dan wijs je dezelfde kant op. 61,9° en 421,9° horen dus bij hetzelfde punt, en −298,1° ook. Meestal kies je de hoek tussen −180° en 180°. Verderop, bij wortels, heb je juist die andere hoeken nodig.</p>
<p>Het getal 0 is een uitzondering. De afstand is 0, maar het heeft geen richting. arg(0) bestaat daarom niet.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar oefen je modulus en argument, ook links van de imaginaire as.'}]
  },
  'pe-terug':{
    snap:`<p>Laat vanaf het punt een lijn recht omlaag vallen op de reële as. Je krijgt een rechthoekige driehoek. De schuine zijde is r.</p>
<ul><li>a ligt <b>tegen</b> de hoek φ aan. Aanliggend hoort bij cos.</li><li>b ligt <b>tegenover</b> φ. Overstaand hoort bij sin.</li></ul>
<p>Neem r = 5 en φ = 20°:</p>
<p class="uh-som">a = 5 · cos 20° ≈ 4,70<br>b = 5 · sin 20° ≈ 1,71</p>
<p>Controleer met je ogen. 20° is een kleine hoek, dus het punt ligt ver naar rechts en een beetje omhoog. Klopt.</p>`,
    meer:`<p>Bij het zoeken van de hoek moest je opletten aan welke kant het punt ligt. Hier hoeft dat niet. cos en sin krijgen vanzelf het goede teken.</p>
<p>Neem r = 5 en φ = 110°. Dan is a = 5 · cos 110° ≈ −1,71 en b = 5 · sin 110° ≈ 4,70. De min bij a zegt al: links van de imaginaire as.</p>
<p>Zie je dat dit dezelfde getallen zijn als bij 20°, maar verwisseld en met een min? Dat komt doordat 110° precies een kwartslag verder is. Een kwartslag is keer i: (4,70 + 1,71i) · i = −1,71 + 4,70i.</p>`,
    voorkennis:[{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Daar staat wanneer je sin en wanneer je cos gebruikt.'},{stap:'pe-afstand',tekst:'Stap: Afstand en hoek',waarom:'Dit is dezelfde omzetting, de andere kant op.'}]
  },
  'pe-radialen':{
    snap:`<p>Onthoud één ding: <b>π is een halve draai</b>, dus 180°. De rest volgt daaruit.</p>
<ol><li><b>Van graden naar π:</b> hoe vaak past de hoek in 180°? 20° past er 9 keer in. Dus 20° = π/9.</li><li><b>Van π naar graden:</b> vervang π door 180°. 2π/5 wordt 2 · 180° / 5 = 72°.</li></ol>
<p>Past de hoek niet mooi in 180°? Deel dan gewoon en vereenvoudig de breuk. 50° = 50/180 · π = 5π/18.</p>
<p>Let op je rekenmachine. Bij cos(π/9) moet hij op radialen staan, bij cos(20°) op graden.</p>`,
    meer:`<p>Waarom zo'n vreemd getal? 360 graden is een afspraak van mensen. Radialen horen bij de cirkel zelf. De hoek in radialen is de <b>lengte van de boog</b> op een cirkel met straal 1. Een hele cirkel met straal 1 is 2π lang, dus een hele draai is 2π.</p>
<p>Eén radiaal is ongeveer 57,3°: de hoek waarbij de boog precies even lang is als de straal.</p>
<p>In formules met e moet φ in radialen. De regel dat cos x de afgeleide is van sin x, geldt ook alleen in radialen. In graden zou er overal een extra factor π/180 bij komen.</p>`,
    voorkennis:[{naar:'goniometrielab.html',tekst:'Sinus, cosinus, tangens',waarom:'Handig als je het rekenen met hoeken wilt opfrissen.'}]
  },
  'pe-euler':{
    snap:`<p>Lees e^(iφ) als een opdracht: <b>begin bij 1 en draai φ over de cirkel</b>. Waar je uitkomt, dat getal is het.</p>
<p>Neem φ = 25°:</p>
<p class="uh-som">cos 25° ≈ 0,91 (zo ver naar rechts)<br>sin 25° ≈ 0,42 (zo ver omhoog)<br>het punt is dus ≈ 0,91 + 0,42i</p>
<p>De afstand tot 0 blijft altijd 1, want cos²φ + sin²φ = 1. Een grotere φ maakt het getal dus niet groter. Je draait alleen verder. Dat is heel anders dan bij e², e³ en e⁴ zonder i.</p>`,
    meer:`<p>Waarom draait een e-macht met i? Een gewone e-macht kun je opbouwen uit kleine stapjes: neem (1 + x/n)ⁿ met een heel grote n. Doe je dat met x = iφ, dan is elke vermenigvuldiging een klein stapje.</p>
<p>Keer i is een kwartslag. Daarom staat elk stapje haaks op de pijl vanaf 0. Wie steeds haaks op de pijl stapt, loopt een rondje.</p>
<div data-uh-anim="kleine-stapjes"></div>
<p>Met heel kleine stapjes is de route samen φ lang. Zo ver loop je dus over de cirkel, en dat is precies de hoek in radialen.</p>`,
    voorkennis:[{stap:'pe-terug',tekst:'Stap: Terug naar a + bi',waarom:'Met r = 1 is dat precies deze formule.'},{naar:'imaginaire-getallen.html',tekst:'Imaginaire getallen',waarom:'Daar zie je waarom keer i een kwartslag is.'}]
  },
  'pe-mooiste':{
    snap:`<p>Reken het rustig uit, stap voor stap.</p>
<ol><li>π is een halve draai, dus φ = 180°.</li><li>cos 180° = −1. Je staat helemaal links.</li><li>sin 180° = 0. Je staat niet hoger en niet lager dan de as.</li><li>Samen: −1 + 0i, en dat is gewoon −1.</li></ol>
<p>Je hebt e dus niet 'π keer met zichzelf vermenigvuldigd'. Je bent een halve cirkel gaan lopen, van 1 naar −1.</p>
<p>Tel er 1 bij op en er staat 0. Zo krijg je de tweede vorm van de formule.</p>`,
    meer:`<p>De formule verbindt drie delen van de wiskunde die niets met elkaar te maken leken te hebben: e uit de groei, π uit de meetkunde en i uit de vergelijkingen.</p>
<p>Ga je na een hoek φ nog een hele ronde verder, dan sta je weer op dezelfde plek. Dus e^(i(φ + 2π)) = e^(iφ). Een gewone e-macht heeft dat niet: e^x geeft voor elk gewoon getal x iets anders.</p>
<p>Daardoor heeft 'de logaritme van een complex getal' niet één uitkomst, maar oneindig veel. Ze liggen steeds 2πi uit elkaar.</p>`,
    voorkennis:[{stap:'pe-euler',tekst:'Stap: e^(iφ)',waarom:'Daar staat wat de i in de macht doet.'},{stap:'pe-radialen',tekst:'Stap: Hoeken in π',waarom:'Daar staat waarom π een halve draai is.'}]
  },
  'pe-poolvorm':{
    snap:`<p>In z = r · e^(iφ) heeft elk stuk één taak:</p>
<ul><li><b>e^(iφ)</b> zorgt voor de richting. De lengte daarvan is altijd 1.</li><li><b>r</b> maakt die pijl langer of korter.</li></ul>
<p>Neem weer 8 + 15i, met r = 17 en φ ≈ 61,9° ≈ 1,08 rad:</p>
<p class="uh-som">8 + 15i ≈ 17 · e^(i·1,08)</p>
<p>Controleer terug: 17 · cos 61,9° ≈ 8 en 17 · sin 61,9° ≈ 15. Er is dus geen nieuw getal ontstaan. Het is hetzelfde punt met een andere naam.</p>
<p>r is nooit negatief. Een min zit altijd in de hoek.</p>`,
    meer:`<p>Twee bewerkingen worden in poolvorm heel kort:</p>
<ul><li><b>Geconjugeerde.</b> Spiegelen in de reële as laat r gelijk en keert de hoek om: z̄ = r · e^(−iφ).</li><li><b>Eén gedeeld door z.</b> 1/z = (1/r) · e^(−iφ). Ook de hoek keert om, en de afstand wordt 1/r.</li></ul>
<p>Bij r = 1 zijn die twee gelijk. Op de eenheidscirkel is 1/z dus hetzelfde als z̄.</p>
<p>Voor optellen is de poolvorm juist onhandig. Daarvoor zet je de getallen eerst terug naar a + bi. Kies de vorm die bij de bewerking past.</p>`,
    voorkennis:[{stap:'pe-afstand',tekst:'Stap: Afstand en hoek',waarom:'Daar staat hoe je r en φ vindt.'}]
  },
  'pe-maal':{
    snap:`<p>Doe twee losse sommen. Meng ze niet.</p>
<p class="uh-som">2,5 · e^(i·20°) · 4 · e^(i·35°)<br>moduli: 2,5 × 4 = 10<br>hoeken: 20° + 35° = 55°<br>uitkomst: 10 · e^(i·55°)</p>
<p>Waarom keer én plus? Een hoek zit in de macht. Bij machten met hetzelfde grondtal tel je op: x² · x³ = x⁵. De moduli staan ervoor, en die vermenigvuldig je gewoon.</p>
<p>Delen is de weg terug: 10 · e^(i·55°) : 4 · e^(i·35°) = 2,5 · e^(i·20°). Dus delen en aftrekken.</p>`,
    meer:`<p>Met deze regel krijg je twee bekende formules cadeau. Schrijf e^(ia) · e^(ib) op twee manieren.</p>
<ol><li>Hoeken optellen: cos(a + b) + i · sin(a + b).</li><li>Haakjes uitwerken: (cos a + i sin a)(cos b + i sin b). Omdat i² = −1 geeft dat (cos a cos b − sin a sin b) + i(sin a cos b + cos a sin b).</li></ol>
<p>De reële delen moeten gelijk zijn, en de imaginaire ook:</p>
<p class="uh-som">cos(a + b) = cos a cos b − sin a sin b<br>sin(a + b) = sin a cos b + cos a sin b</p>
<p>Wie Euler kent, hoeft de optelformules dus niet uit het hoofd te leren.</p>`,
    voorkennis:[{naar:'complexe-getallen.html',tekst:'Rekenen met complexe getallen',waarom:'Daar zie je in het vlak dat vermenigvuldigen draaien en rekken is.'}]
  },
  'pe-moivre':{
    snap:`<p>Een macht is steeds opnieuw vermenigvuldigen. Doe het één keer helemaal uitgeschreven:</p>
<p class="uh-som">(3 · e^(i·20°))⁴<br>moduli: 3 · 3 · 3 · 3 = 3⁴ = 81<br>hoeken: 20° + 20° + 20° + 20° = 4 · 20° = 80°<br>uitkomst: 81 · e^(i·80°)</p>
<p>Daar gaat het vaak mis: de modulus gaat <b>tot de macht</b> 4, de hoek gaat <b>keer</b> 4. 3 · 4 = 12 is dus fout.</p>
<p>Wordt de hoek groter dan 360°, haal er dan hele rondes af. 7 × 80° = 560°, en 560° − 360° = 200°.</p>`,
    meer:`<p>Teken je z, z², z³, … dan zie je aan r wat er gebeurt:</p>
<ul><li>r groter dan 1: de punten draaien naar buiten, een spiraal.</li><li>r kleiner dan 1: ze draaien naar binnen, naar 0.</li><li>r = 1: ze blijven op de cirkel.</li></ul>
<p>Met n = 2 en r = 1 vind je weer twee formules. (cos φ + i sin φ)² is volgens De Moivre cos 2φ + i · sin 2φ. Werk je de haakjes uit, dan staat er cos²φ − sin²φ + 2i · sin φ cos φ. Dus cos 2φ = cos²φ − sin²φ en sin 2φ = 2 sin φ cos φ.</p>`,
    voorkennis:[{stap:'pe-maal',tekst:'Stap: Vermenigvuldigen',waarom:'Een macht is die stap een paar keer achter elkaar.'}]
  },
  'pe-drie':{
    snap:`<p>Worteltrekken is terugrekenen. Bij de derde macht gaat de hoek <b>keer 3</b>. Je zoekt dus hoeken die keer 3 op de goede plek uitkomen. Een hele ronde extra mag, want dan sta je op dezelfde plek.</p>
<p>Neem z³ = 64 · e^(i·135°). De modulus is ∛64 = 4. Voor de hoeken:</p>
<div data-uh-anim="drie-wijzers"></div>
<p>Je deelt dus drie keer door 3:</p>
<p class="uh-som">135° : 3 = 45°<br>(135° + 360°) : 3 = 165°<br>(135° + 720°) : 3 = 285°</p>
<p>Met nog een ronde erbij krijg je 405°. Dat is weer 45°. Na drie ben je dus klaar.</p>`,
    meer:`<p>Geloof je de tweede oplossing van z³ = 8 niet? Reken haar na zonder poolvorm. 2 · e^(i·2π/3) is in gewone vorm −1 + √3 · i.</p>
<p class="uh-som">(−1 + √3 i)² = 1 − 2√3 i − 3 = −2 − 2√3 i<br>(−2 − 2√3 i)(−1 + √3 i) = 2 − 2√3 i + 2√3 i + 6 = 8</p>
<p>De derde oplossing, −1 − √3 · i, is de geconjugeerde. Dat moet ook wel: z³ − 8 = 0 heeft alleen gewone getallen als coëfficiënten, en dan komen complexe oplossingen in paren.</p>`,
    voorkennis:[{stap:'pe-moivre',tekst:'Stap: De Moivre',waarom:'Daar staat waarom de hoek keer n gaat.'}]
  },
  'pe-nhoek':{
    snap:`<p>Zoek één oplossing en zet daarna steeds dezelfde stap. Neem z⁸ = 256 · e^(i·40°).</p>
<ol><li><b>Afstand:</b> de achtste-machtswortel van 256 is 2, want 2⁸ = 256.</li><li><b>Eerste hoek:</b> 40° : 8 = 5°.</li><li><b>Stap:</b> 360° : 8 = 45°.</li></ol>
<p class="uh-som">5°, 50°, 95°, 140°, 185°, 230°, 275°, 320°</p>
<p>Nog een stap geeft 365°, en dat is weer 5°. Je hebt er dus precies acht.</p>
<p>Verwar de twee delingen niet. De eerste hoek hangt af van w. De stap hangt alleen af van n.</p>`,
    meer:`<p>Bij kleine n ziet de figuur er anders uit. Bij n = 2 liggen de oplossingen recht tegenover elkaar, 180° uit elkaar. Dat ken je: een getal heeft twee wortels, met plus en met min.</p>
<p>Waarom moet w ≠ 0 zijn? Alleen 0 heeft macht 0, dus zⁿ = 0 heeft één oplossing. Laat je w naar 0 gaan, dan krimpt de n-hoek tot één punt. De n oplossingen vallen dan samen.</p>
<p>Draai je w een heel rondje om 0, dan draait de n-hoek maar 1/n rondje. Elk hoekpunt schuift dan één plek op. De figuur ziet er weer precies hetzelfde uit.</p>`,
    voorkennis:[{stap:'pe-drie',tekst:'Stap: Drie wortels',waarom:'Daar staat waarom een hele ronde extra een nieuwe oplossing geeft.'}]
  },
  'pe-eenheid':{
    snap:`<p>Neem zⁿ = 1 met n = 8. Je hebt maar twee vragen nodig:</p>
<ol><li><b>Waar begin ik?</b> Bij 1, want 1⁸ = 1. Hoek 0°.</li><li><b>Hoe ver is het naar de volgende?</b> 360° : 8 = 45°.</li></ol>
<p>Zet dan steeds een stap van 45°: 0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°. De volgende is 360°, en daar begon je.</p>
<p>De modulus is altijd 1. Zou een punt verder weg liggen, dan werd het bij elke vermenigvuldiging nog verder weg, en nooit 1.</p>`,
    meer:`<p>Noem de eerste eenheidswortel na 1 even ω (omega): ω = e^(i·2π/n). Alle andere zijn machten van ω: 1, ω, ω², tot ωⁿ⁻¹. Eén getal levert dus de hele n-hoek.</p>
<p>Tel je ze allemaal op, dan krijg je <b>0</b> (vanaf n = 2). De punten liggen gelijk verdeeld om 0 en trekken even hard naar alle kanten.</p>
<p>Computers gebruiken dit de hele dag. Een geluid of foto wordt met eenheidswortels uit elkaar gehaald in trillingen (de Fouriertransformatie). Zo werkt ook het samenpersen van muziek.</p>`,
    voorkennis:[{stap:'pe-drie',tekst:'Stap: Drie wortels',waarom:'Daar staat waarom er meer dan één oplossing is.'}]
  },
  vervolg:[
    {naar:'complexe-vergelijkingen.html',tekst:'Vergelijkingen met complexe oplossingen',waarom:'De abc-formule als de discriminant negatief is.'},
    {naar:'../natuurkunde/quantummechanicalab.html',tekst:'Quantummechanica',waarom:'In dat vak zijn golffuncties vaak complexe getallen in poolvorm.'}
  ]
};
