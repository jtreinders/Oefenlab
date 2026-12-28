/* Rekenen met complexe getallen — hulpteksten bij de uitlegstappen (proef, issue #2233).
   Sleutel = de vaste `id` van de stap in WALKS (lab.js). `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit site/gedeeld/uitleghulp.js.
   Bovenaan staat de animatie bij de stap Let op het kwadrant (HALVEDRAAI), daaronder de teksten (HULP). */

/* ---------- De halve draai: één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266) ----------

   Twee punten in het complexe vlak, recht tegenover elkaar. Ze hebben dezelfde breuk b / a, dus tan⁻¹ geeft voor beide
   dezelfde hoek. Die hoek wijst naar het punt rechts. Voor het punt links zit hij er een halve draai naast.

   In de hulptekst: <div data-uh-anim="halve-draai"></div>. Onderaan dit blok wordt de animatie onder die naam geregistreerd.
   Een variant is een instelling, geen kopie: HALVEDRAAI.registreer('halve-draai-boven', { punt: [5, 2] }).
   `punt` is het punt rechts van de imaginaire as, [a, b] met a van 1 tot 5 en b van −4 tot 4 (niet 0). Het tweede punt is
   het tegenoverliggende punt [−a, −b]. De hoeken worden nergens ingevuld: ze komen uit `machine` en `hoek`.

   Dit bestand wordt door bouw.py in de pagina gezet, vóór lab.js. Alles zit daarom in één naam (HALVEDRAAI) en gebruikt
   niets uit de motor. Geen DOM: `punten`, `machine`, `hoek`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/halve-draai.test.mjs */
const HALVEDRAAI=(()=>{
  const INKT='#16233b',ZACHT='#4f5a6e',RASTER='#e5e9f0',AS='#8a94a6';          // inkt, bijtekst, raster en assen zoals in het labbeeld
  const KLEUR={rechts:'#b45309',links:'#1d4fd8'},GOED='#17703f',FOUT='#b3261e';   // het punt rechts (amber, zoals w in het lab), het punt links (vakkleur)
  const klem=x=>Math.max(0,Math.min(1,x)),zacht=x=>x<.5?2*x*x:1-2*(1-x)*(1-x);

  /* ---------- rekenmodel ---------- */
  /** De getallen van het model: alleen het punt rechts. Bewust geen punt of breuk uit de oefenvragen (daar zijn a en b hoogstens 4). */
  const STANDAARD={punt:[5,-4]};
  /** Een halve draai, in graden. */
  const DRAAI=180;
  /** De twee punten: `rechts` = a + bi uit de instelling, `links` = het punt recht ertegenover. Een instelling die niet in het
      beeld past of geen nette breuk geeft, wordt geweigerd. */
  function punten(inst){
    const [a,b]=(inst&&inst.punt)||STANDAARD.punt;
    if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||a>5||b===0||Math.abs(b)>4)throw new Error(`halve draai: punt [${a}, ${b}] past niet (a van 1 tot 5, b van −4 tot 4, niet 0)`);
    if(Math.abs(b/a*100-Math.round(b/a*100))>1e-9)throw new Error(`halve draai: de breuk ${b} / ${a} heeft meer dan twee decimalen`);
    return {rechts:{a,b},links:{a:-a,b:-b}};
  }
  /** De breuk die in de rekenmachine gaat: het imaginaire deel gedeeld door het reële deel. */
  const breuk=p=>p.b/p.a;
  /** Wat tan⁻¹ teruggeeft, in graden. De rekenmachine krijgt alleen de breuk, niet de twee getallen apart. */
  const tanInv=x=>Math.atan(x)*180/Math.PI;
  const machine=p=>tanInv(breuk(p));
  /** Links van de imaginaire as zit tan⁻¹ er een halve draai naast. Rechts niet. */
  const erbij=p=>p.a<0?DRAAI:0;
  /** Het argument volgens de regel uit de stap: tan⁻¹(b / a), en links van de imaginaire as 180° erbij. */
  const hoek=p=>machine(p)+erbij(p);
  /** De richting van het punt zelf, zonder tan⁻¹ (voor de test): moet op een heel rondje na gelijk zijn aan `hoek`. */
  const richting=p=>Math.atan2(p.b,p.a)*180/Math.PI;

  /* ---------- tijdlijn ---------- */
  const FASEN=6,LOOP=.11;
  /** Fase i (vanaf 1) begint op `begin(i)`, beweegt `LOOP` lang en staat daarna stil. De tijden 0, 0,2, … , 1 (de beelden bij
      "minder beweging") vallen elk in de stilstand van een eigen fase: dat beeld is dus af. */
  const begin=i=>i/(FASEN-1)-.14;
  /** Wat er op tijdstip t te zien is. `benen` … `boog` lopen van 0 tot 1; `wijzer` en `wijzer2` zijn hoeken in graden. */
  function toestand(t,inst){
    const P=punten(inst),m=machine(P.rechts);t=klem(t);
    let fase=0;for(let i=1;i<FASEN;i++)if(t>=begin(i))fase=i;
    const deel=fase?klem((t-begin(fase))/LOOP):1,af=deel>=1;
    const loop=i=>fase>i?1:fase===i?deel:0,klaar=i=>loop(i)>=1;
    return {P,fase,deel,af,
      benen:loop(1),breuk:klaar(1),                                    // 1: a en b aflezen, de breuk uitrekenen
      wijzer:fase>=2?m*zacht(loop(2)):null,machine:klaar(2),           // 2: de wijzer draait naar de hoek van tan⁻¹
      spoor:loop(3),oordeel:klaar(3),                                  // 3: voor rechts klopt het, links ligt aan de andere kant
      wijzer2:fase>=4?m+DRAAI*zacht(loop(4)):null,draai:klaar(4),      // 4: een tweede wijzer draait een halve draai verder
      boog:hoek(P.links)*zacht(loop(5)),eind:klaar(5)};                // 5: de hoek van het punt links, vanaf de positieve reële as
  }

  /* ---------- getallen en namen zoals ze in beeld en zin staan ---------- */
  const minteken=s=>s.replace('-','−');
  /** Een hoek: één decimaal, met een komma. */
  const graden=x=>minteken(x.toFixed(1).replace('.',','));
  /** Een gewoon getal: hoogstens twee decimalen, met een komma. */
  const getal=x=>minteken(String(Math.round(x*100)/100).replace('.',','));
  /** Het punt als complex getal: 5 − 4i. */
  const naam=p=>`${getal(p.a)} ${p.b<0?'−':'+'} ${Math.abs(p.b)===1?'':getal(Math.abs(p.b))}i`;
  const deling=p=>`${getal(p.b)} / ${getal(p.a)}`;
  const kwadrant=p=>(p.a>0?'rechts':'links')+(p.b>0?'boven':'onder');

  const KOPPEN=['Twee punten, recht tegenover elkaar','Twee keer dezelfde breuk','De rekenmachine geeft één hoek','Die hoek wijst naar rechts','Een halve draai verder','Dezelfde breuk, twee hoeken'];
  /** De zes vaste zinnen, één per fase. Elk getal komt uit het model. */
  function teksten(inst){
    const {rechts:R,links:L}=punten(inst),br=getal(breuk(R)),m=graden(machine(R)),h=graden(hoek(L));
    return [
      `Twee punten liggen recht tegenover elkaar: ${naam(R)} ligt ${kwadrant(R)} en ${naam(L)} ligt ${kwadrant(L)}.`,
      `De rekenmachine krijgt alleen de breuk b / a. Voor ${naam(R)} is dat ${deling(R)} = ${br}. Voor ${naam(L)} is dat ${deling(L)} = ${br}. Twee keer dezelfde breuk.`,
      `Dezelfde breuk geeft dezelfde hoek: tan⁻¹(${br}) = ${m}°. De wijzer draait van de positieve reële as naar ${m}°.`,
      `De wijzer wijst naar rechts, naar ${naam(R)}. Voor dat punt klopt ${m}°. Het punt ${naam(L)} ligt precies aan de andere kant.`,
      `Draai de wijzer een halve draai verder: ${m}° + ${DRAAI}° = ${h}°. Nu wijst hij naar ${naam(L)}.`,
      `Dezelfde breuk, twee hoeken: ${m}° voor ${naam(R)} en ${h}° voor ${naam(L)}. Ze verschillen ${DRAAI}°. Kijk dus eerst waar het punt ligt.`
    ];
  }

  /* ---------- tekening (viewBox 360 × 392) ---------- */
  const OX=180,OY=176,U=26,TOP=36,BODEM=324,R1=48,R2=30,R3=100;   // oorsprong, px per eenheid, rand van het vlak, stralen van de drie bogen
  const f1=x=>x.toFixed(1);
  /** Plek van een punt a + bi in de tekening. */
  const plek=p=>[OX+U*p.a,OY-U*p.b];
  /** Plek op een cirkel om 0: hoek g in graden (linksom positief), straal in px. */
  const opCirkel=(g,straal)=>[OX+straal*Math.cos(g*Math.PI/180),OY-straal*Math.sin(g*Math.PI/180)];
  /** Lengte van een wijzer: tot vlak voor het punt. */
  const lengte=p=>U*Math.hypot(p.a,p.b)-12;
  const boogpad=(g0,g1,straal)=>{const n=Math.max(2,Math.ceil(Math.abs(g1-g0)/4)),pts=[];for(let i=0;i<=n;i++)pts.push(opCirkel(g0+(g1-g0)*i/n,straal).map(f1).join(','));return pts.join(' ');};
  const tekst=(x,y,inhoud,o={})=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${o.maat||14}"${o.vet?' font-weight="700"':''} text-anchor="${o.anker||'start'}" fill="${o.kleur||INKT}"${o.rand?' paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"':''}${o.g?` data-g="${o.g}"`:''}>${inhoud}</text>`;
  function wijzer(soort,g,len,kleur){
    const [x,y]=opCirkel(g,len),[bx,by]=opCirkel(g,len-12),r=g*Math.PI/180,dx=5.5*Math.sin(r),dy=5.5*Math.cos(r);
    return `<g data-wijzer="${soort}" data-graden="${g.toFixed(3)}"><line x1="${OX}" y1="${OY}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${kleur}" stroke-width="3.5" stroke-linecap="round"/><path d="M${f1(x)} ${f1(y)}L${f1(bx+dx)} ${f1(by+dy)}L${f1(bx-dx)} ${f1(by-dy)}z" fill="${kleur}"/></g>`;
  }

  /** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
  function beeld(t,inst){
    const S=toestand(t,inst),{rechts:R,links:L}=S.P,m=machine(R),len=lengte(R);
    let s=`<svg viewBox="0 0 360 392" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
    /* het vlak: raster per eenheid, de twee assen */
    for(let k=-6;k<=6;k++)s+=`<line x1="${OX+U*k}" y1="${TOP}" x2="${OX+U*k}" y2="${BODEM}" stroke="${RASTER}"/>`;
    for(let k=-5;k<=5;k++)s+=`<line x1="${OX-6.5*U}" y1="${OY-U*k}" x2="${OX+6.5*U}" y2="${OY-U*k}" stroke="${RASTER}"/>`;
    s+=`<line x1="${OX-6.5*U}" y1="${OY}" x2="${OX+6.5*U}" y2="${OY}" stroke="${AS}" stroke-width="1.6"/><line x1="${OX}" y1="${TOP}" x2="${OX}" y2="${BODEM}" stroke="${AS}" stroke-width="1.6"/>`;
    s+=tekst(346,OY-7,'reëel',{anker:'end',kleur:ZACHT})+tekst(OX+7,TOP+13,'imaginair',{kleur:ZACHT});
    /* de lijn door beide punten en 0: ze liggen recht tegenover elkaar */
    s+=`<line data-lijn x1="${f1(plek(L)[0])}" y1="${f1(plek(L)[1])}" x2="${f1(plek(R)[0])}" y2="${f1(plek(R)[1])}" stroke="${ZACHT}" stroke-width="1.2" stroke-dasharray="2 5"/>`;
    /* fase 1: a (langs de reële as) en b (omhoog of omlaag) aflezen. Daarna blijven ze dun staan. */
    if(S.fase>=1)for(const [k,p] of [['rechts',R],['links',L]]){
      const ha=klem(S.benen*2),hb=klem(S.benen*2-1),[x,y]=plek(p),nu=S.fase===1,stijl=nu?'stroke-width="3.5"':'stroke-width="1.5" stroke-dasharray="4 4"';
      s+=`<line data-been="${k}-a" x1="${OX}" y1="${OY}" x2="${f1(OX+(x-OX)*ha)}" y2="${OY}" stroke="${KLEUR[k]}" ${stijl}/>`;
      if(hb>0)s+=`<line data-been="${k}-b" x1="${f1(x)}" y1="${OY}" x2="${f1(x)}" y2="${f1(OY+(y-OY)*hb)}" stroke="${KLEUR[k]}" ${stijl}/>`;
      if(nu){s+=tekst((OX+x)/2,OY+(p.b>0?18:-8),getal(p.a),{anker:'middle',maat:15,vet:true,kleur:KLEUR[k],rand:true,g:`been-${k}-a`});
        if(hb>0)s+=tekst(x+(p.a>0?9:-9),(OY+y)/2+5,getal(p.b),{anker:p.a>0?'start':'end',maat:15,vet:true,kleur:KLEUR[k],rand:true,g:`been-${k}-b`});}
    }
    /* de bogen: de hoek van tan⁻¹, de halve draai, en de hoek van het punt links vanaf de positieve reële as */
    if(S.wijzer!==null&&S.wijzer!==0)s+=`<polyline data-boog="machine" points="${boogpad(0,S.wijzer,R1)}" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
    if(S.wijzer2!==null&&S.wijzer2!==m)s+=`<polyline data-boog="draai" points="${boogpad(m,S.wijzer2,R2)}" fill="none" stroke="${KLEUR.links}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    if(S.fase>=5&&S.boog!==0)s+=`<polyline data-boog="links" points="${boogpad(0,S.boog,R3)}" fill="none" stroke="${KLEUR.links}" stroke-width="3"/>`;
    /* fase 3: de wijzer wijst niet naar het punt links; dat ligt in het verlengde, aan de andere kant van 0 */
    if(S.fase>=3&&S.wijzer2===null){const [x,y]=opCirkel(m+DRAAI,len*S.spoor);s+=`<line data-spoor x1="${OX}" y1="${OY}" x2="${f1(x)}" y2="${f1(y)}" stroke="${FOUT}" stroke-width="2.5" stroke-dasharray="7 6"/>`;}
    /* de wijzers */
    if(S.wijzer!==null)s+=wijzer('machine',S.wijzer,len,INKT);
    if(S.wijzer2!==null)s+=wijzer('draai',S.wijzer2,len,KLEUR.links);
    s+=`<circle cx="${OX}" cy="${OY}" r="4" fill="${INKT}"/>`;
    /* de twee punten met hun naam, en vanaf fase 3 het oordeel erbij (teken én woord, niet alleen kleur) */
    for(const [k,p] of [['rechts',R],['links',L]]){
      const [x,y]=plek(p),boven=p.b>0,ax=p.a>0?Math.min(346,x+34):Math.max(14,x-34),anker=p.a>0?'end':'start';
      s+=`<circle data-punt="${k}" cx="${f1(x)}" cy="${f1(y)}" r="7.5" fill="${KLEUR[k]}" stroke="#fff" stroke-width="2"/>`;
      s+=tekst(ax,y+(boven?-13:23),naam(p),{anker,maat:16,vet:true,kleur:KLEUR[k],rand:true,g:`punt-${k}`});
      const goed=k==='rechts'?S.oordeel:S.draai,mis=k==='links'&&S.oordeel&&!S.draai;
      if(goed||mis)s+=`<text data-oordeel="${k}" x="${ax}" y="${f1(y+(boven?-30:40))}" font-size="14" font-weight="700" text-anchor="${anker}" fill="${goed?GOED:FOUT}" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${goed?'✓ hier wijst hij heen':'✗ hier wijst hij niet heen'}</text>`;
    }
    /* de getallen bij de bogen */
    const bij=(g,straal,inhoud,o)=>{const [x,y]=opCirkel(g,straal),c=Math.cos(g*Math.PI/180);return tekst(x,y+6,inhoud,{maat:19,vet:true,rand:true,anker:c>.35?'start':c<-.35?'end':'middle',...o});};
    if(S.machine)s+=bij(m/2,R1+14,`${graden(m)}°`,{g:'hoek-machine'});
    if(S.draai)s+=bij(m+DRAAI/2,R2+12,`+ ${DRAAI}°`,{g:'hoek-draai',kleur:KLEUR.links});
    if(S.eind)s+=bij(hoek(L)/2,R3+12,`${graden(hoek(L))}°`,{g:'hoek-links',kleur:KLEUR.links});
    /* de tabel onder het vlak loopt mee: de breuk na fase 1, de hoek zodra hij voor dat punt vaststaat */
    s+=tekst(14,345,'punt',{kleur:ZACHT})+tekst(104,345,'breuk b / a',{kleur:ZACHT})+tekst(346,345,'hoek',{kleur:ZACHT,anker:'end'});
    [['rechts',R,S.oordeel],['links',L,S.draai]].forEach(([k,p,weet],i)=>{
      const y=366+21*i;
      s+=tekst(14,y,naam(p),{maat:15,vet:true,kleur:KLEUR[k],g:`tabel-punt-${k}`});
      s+=tekst(104,y,S.breuk?`${deling(p)} = ${getal(breuk(p))}`:'?',{maat:15,g:`tabel-breuk-${k}`});
      s+=tekst(346,y,weet?`${graden(hoek(p))}°`:'?',{maat:19,vet:true,anker:'end',g:`tabel-hoek-${k}`});
    });
    /* de kop als laatste, met een witte rand: de draaiende wijzer komt er even achterlangs */
    s+=tekst(14,22,KOPPEN[S.fase],{maat:17,vet:true,rand:true,g:'kop'});
    return {svg:s+'</svg>',tekst:teksten(inst)[S.fase]};
  }

  /** Registreert de animatie onder een naam. Doet niets als UitlegHulp er niet is (in de test). */
  function registreer(naamAnimatie,inst){
    if(typeof window==='undefined'||!window.UitlegHulp)return;
    punten(inst);
    window.UitlegHulp.animaties[naamAnimatie]={duur:21000,fasen:FASEN,
      naam:'Het complexe vlak met twee punten recht tegenover elkaar. Een wijzer draait naar de hoek die tan⁻¹ geeft en wijst naar het punt rechts. Een tweede wijzer draait een halve draai verder, naar het punt links.',
      teken:t=>beeld(t,inst)};
  }
  return {STANDAARD,DRAAI,FASEN,LOOP,begin,punten,breuk,tanInv,machine,erbij,hoek,richting,toestand,graden,getal,naam,deling,kwadrant,teksten,plek,opCirkel,lengte,beeld,registreer,maten:{OX,OY,U,R1,R2,R3}};
})();
HALVEDRAAI.registreer('halve-draai');

/* ---------- Animaties bij de overige stappen (ronde 17 van #2276), met WisBeeld en WisVlak ----------
   CGANIM.X zijn de rekenmodellen voor de test: bronnen/tests/uitleghulp-ronde-17.test.mjs */
const CGANIM=(()=>{
  const {maak,zet,T,L,R,V,lijnpad,pijl,rij,nl,klem,VAK,INKT,BRUIN}=WisBeeld,pool=WisVlak.pool,AMB='#b45309',ROOD='#b3261e',GOED='#17703f';
  const maal=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],X={maal};

  X.loop=[[0,0],[2,0],[2,1],[3,1],[3,4]];
  zet('cg-lopen',maak({naam:'Twee wandelingen achter elkaar in het complexe vlak, van 0 naar 3 + 4i',hoog:236,scenes:[
    ['Loop 2 + i: 2 naar rechts en 1 omhoog.',{p:2}],
    ['Loop vanaf daar 1 + 3i: nog 1 naar rechts en 3 omhoog.',{p:4}],
    ['Je bent 3 naar rechts en 4 omhoog gegaan. De som is 3 + 4i.',{t:1}]],
  teken:s=>{const v=WisVlak(110,200,40),n=Math.min(3,Math.floor(s.p)),q=s.p-n,A=X.loop[n],B=X.loop[n+1],hier=s.p>=4?[3,4]:[A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q],pad=X.loop.slice(0,n+1).concat([hier]);
    return v.raster(-2,6,0,4)+lijnpad(pad.slice(0,3).map(z=>v.p(...z)),{k:VAK,d:4})+(n>=2?lijnpad(pad.slice(2).map(z=>v.p(...z)),{k:AMB,d:4}):'')+(s.t>0?v.pijl(3,4,{k:INKT,o:s.t}):'')+v.punt(...hier,s.t>.5?'3 + 4i':'',{k:INKT,dx:12,dy:4,a:'start'})+T(...[v.p(1,0)[0],v.p(0,0)[1]-8],'2',{k:VAK})+(s.p>=3?T(v.p(2.5,0)[0],v.p(0,1)[1]+20,'1',{k:AMB}):'')+(s.p>=3.6?T(v.p(3,0)[0]+14,v.p(0,2.2)[1],'3',{k:AMB}):'');}}));

  X.min={z:[4,1],w:[2,-3]};
  zet('cg-omkeren',maak({naam:'De pijl van 2 − 3i draait een halve slag en komt achter de pijl van 4 + i',hoog:262,scenes:[
    ['Dit zijn 4 + i en 2 − 3i. Je wilt 2 − 3i eraf halen.',{h:0,s:0}],
    ['Het minteken keert de hele pijl om. Beide delen wisselen van teken: −2 + 3i.',{h:180}],
    ['Zet de omgekeerde pijl achter 4 + i. Je komt uit op 2 + 4i.',{s:1}]],
  teken:s=>{const v=WisVlak(150,144,32),r=Math.hypot(2,3),g=Math.atan2(-3,2)*180/Math.PI,[a,b]=pool(r,g+s.h),x=4*s.s,y=s.s;
    return v.raster(-4,6,-3,4,{im:''})+v.pijl(4,1)+v.punt(4,1,'4 + i',{dy:22})+(s.h>1?v.pijl(2,-3,{k:AMB,o:.25}):'')+v.pijl(a+x,b+y,{van:[x,y],k:AMB})+(s.h<5?v.punt(2,-3,'2 − 3i',{k:AMB,dx:36,dy:2}):s.h>175&&s.s<.05?v.punt(-2,3,'−2 + 3i',{k:AMB}):'')+(s.s>.95?v.punt(2,4,'2 + 4i',{k:INKT,dx:36,dy:14}):'');}}));

  X.vakken={a:[1,2],b:[3,1],cel:[3,1,6,2],uit:[1,7]};
  zet('cg-vakken',maak({naam:'Een rechthoek met vier vakken; het vak met i in het kwadraat verandert in min 2',hoog:236,scenes:[
    ['Zet 1 + 2i langs de ene kant en 3 + i langs de andere. Er zijn vier vakken.',{n:0}],
    ['Vul elk vak: 1 · 3, 1 · i, 2i · 3 en 2i · i.',{n:4}],
    ['In het laatste vak staat i². Dat is −1, dus 2i² wordt −2. Samen: 3 − 2 = 1 en i + 6i = 7i.',{t:1}]],
  teken:s=>{const x=[96,196],y=[40,106],c=[['3','i'],['6i',s.t>.5?'−2':'2i²']];return T(146,28,'3',{k:AMB,m:20})+T(246,28,'+ i',{k:AMB,m:20})+T(66,80,'1',{k:VAK,m:20})+T(62,146,'+ 2i',{k:VAK,m:20})
    +rij(2,r=>rij(2,k=>{const o=klem(s.n-(r*2+k)),fel=r&&k&&s.t>.5;return R(x[k],y[r],100,66,{k:fel?2:(r+k)%2?'licht':'#fff'})+T(x[k]+50,y[r]+41,c[r][k],{m:22,o,k:fel?ROOD:INKT});}))+(s.t>.5?T(196,212,'1 + 7i',{m:24,k:GOED}):'');}}));

  X.kwart={z:[1,1],kwadraat:[0,2]};
  zet('cg-kwart',maak({naam:'De hoek van 45 graden wordt twee keer achter elkaar gezet en is dan 90 graden',hoog:226,scenes:[
    ['1 + i ligt schuin rechtsboven. De hoek is 45°.',{h:45,r:Math.SQRT2}],
    ['Vermenigvuldig met 1 + i. Er komt weer 45° bij, en de pijl wordt langer.',{h:90,r:2}],
    ['45° + 45° = 90°. De pijl wijst recht omhoog, naar 2i.',{t:1}]],
  teken:s=>{const v=WisVlak(180,190,72),[a,b]=pool(s.r,s.h);return v.raster(-2,2,0,2,{im:''})+v.hoek(0,45,.55,'45°')+v.hoek(45,s.h,.75,s.h>80?'45°':'',{k:AMB})+v.pijl(1,1)+v.punt(1,1,'1 + i',{dx:12,dy:6,a:'start'})+(s.h>46?v.pijl(a,b,{k:INKT}):'')+(s.t>.5?v.punt(0,2,'2i',{k:INKT,dx:-20,dy:8}):'');}}));

  X.rek={z:[2,1],w:[0,2],uit:[-2,4]};
  zet('cg-draairek',maak({naam:'Een pijl draait eerst een kwartslag en wordt daarna twee keer zo lang',hoog:246,scenes:[
    ['Neem z = 2 + i en vermenigvuldig met w = 2i. De afstand van w is 2 en de hoek is 90°.',{h:0,f:1}],
    ['Eerst draaien: z gaat 90° verder.',{h:90}],
    ['Dan rekken: de pijl wordt 2 keer zo lang. Je komt uit op −2 + 4i.',{f:2}]],
  teken:s=>{const v=WisVlak(180,212,44),g=Math.atan2(1,2)*180/Math.PI,r=Math.sqrt(5),[a,b]=pool(r*s.f,g+s.h);return v.raster(-3,3,0,4)+v.hoek(g,g+s.h,.8,s.h>60?'90°':'',{k:AMB})+v.pijl(2,1,{o:s.h>2?.35:1})+v.punt(2,1,'2 + i')+(s.h>1?v.pijl(a,b,{k:INKT}):'')+(s.f>1.95?v.punt(-2,4,'−2 + 4i',{k:INKT,dx:-12,dy:14,a:'end'}):s.h>88&&s.f<1.05?v.punt(-1,2,'−1 + 2i',{k:INKT,dx:-12,dy:4,a:'end'}):'');}}));

  X.spiegel={z:[-1,4],uit:[-1,-4],fout:[1,-4]};
  zet('cg-vijver',maak({naam:'Een punt boven de reële as krijgt een spiegelbeeld eronder, zoals in een vijver',hoog:268,scenes:[
    ['Zie de reële as als het water van een vijver. Boven het water ligt −1 + 4i.',{y:4}],
    ['Het spiegelbeeld ligt even ver onder water: −1 − 4i. Je gaat niet naar links of rechts.',{y:-4}],
    ['1 − 4i is dus fout. Dat punt ligt aan de andere kant van de imaginaire as.',{t:1}]],
  teken:s=>{const v=WisVlak(180,134,28);return R(12,134,336,124,{k:'#e1edf9',r:false})+v.raster(-6,6,-4,4)+v.streep(-1,4,-1,Math.min(4,s.y))+v.punt(-1,4,'−1 + 4i',{dx:-12,dy:8,a:'end'})+(s.y<3.9?v.punt(-1,s.y,s.y<-3.8?'−1 − 4i':'',{k:AMB,dx:-12,dy:4,a:'end'}):'')+(s.t>0?v.punt(1,-4,'✗ 1 − 4i',{k:ROOD,dx:12,dy:4,a:'start',o:s.t}):'');}}));

  X.weg={z:[1,2],uit:5};
  zet('cg-weg',maak({naam:'Twee vakken met plus en min 2i vallen tegen elkaar weg; 1 en 4 blijven over',hoog:236,scenes:[
    ['Reken (1 + 2i)(1 − 2i) uit met vier vakken.',{o:1}],
    ['In twee vakken staat hetzelfde, één keer met een min en één keer met een plus. Samen is dat 0.',{o:0}],
    ['In het laatste vak staat −4i². Dat is −4 keer −1, dus +4. Er blijft 1 + 4 = 5 over.',{t:1}]],
  teken:s=>{const x=[96,196],y=[40,106],c=[['1','−2i'],['+2i',s.t>.5?'+4':'−4i²']];return T(146,28,'1',{k:AMB,m:20})+T(246,28,'− 2i',{k:AMB,m:20})+T(66,80,'1',{k:VAK,m:20})+T(62,146,'+ 2i',{k:VAK,m:20})
    +rij(2,r=>rij(2,k=>{const m=r!==k;return R(x[k],y[r],100,66,{k:m?'#fff':s.t>.5?2:'licht'})+T(x[k]+50,y[r]+41,c[r][k],{m:22,o:m?.25+.75*s.o:1})+(m&&s.o<1?L(x[k]+22,y[r]+52,x[k]+78,y[r]+14,{k:ROOD,d:4,o:1-s.o}):'');}))+(s.t>.5?T(196,212,'1 + 4 = 5',{m:24,k:GOED}):'');}}));

  X.afsnijden={z:[3,4],om:7,recht:5};
  zet('cg-afsnijden',maak({naam:'Van 0 naar 3 + 4i: om de hoek lopen is 7, rechtdoor is 5',hoog:236,scenes:[
    ['Ga van 0 naar 3 + 4i. Loop je langs de rand, dan loop je 3 + 4 = 7.',{p:1}],
    ['De modulus is de afstand in een rechte lijn. Je snijdt dus de hoek af.',{q:1}],
    ['Die lijn is de schuine zijde van een rechthoekige driehoek: 5. Dat is korter dan 7.',{t:1}]],
  teken:s=>{const v=WisVlak(100,200,42),q=s.q||0,d=7*s.p,A=d<3?[d,0]:[3,d-3];return v.raster(-2,6,0,4)+lijnpad((d<3?[[0,0],A]:[[0,0],[3,0],A]).map(z=>v.p(...z)),{k:AMB,d:4})+(q>0?v.pijl(3*q,4*q):'')+v.punt(3,4,'3 + 4i',{dx:12,dy:4,a:'start'})+T(v.p(1.5,0)[0],v.p(0,0)[1]-8,'3',{k:AMB})+T(v.p(3,0)[0]+14,v.p(0,2)[1]+6,'4',{k:AMB})+(s.t>.5?T(v.p(1.2,0)[0],v.p(0,2.3)[1],'5',{k:VAK,m:22}):'');}}));

  X.klim={hoek:45,extra:360};
  zet('cg-klim',maak({naam:'Een pijl draait van de reële as omhoog tot hij naar 1 + i wijst',hoog:226,scenes:[
    ['Begin met een pijl langs de positieve reële as. De hoek is 0°.',{h:0,d:0}],
    ['Draai hem omhoog tot hij naar 1 + i wijst.',{h:45}],
    ['Naast de hoek ligt een zijde van 1. Ertegenover ligt ook een zijde van 1. 1 : 1 = 1, en daar hoort 45° bij.',{d:1}]],
  teken:s=>{const v=WisVlak(76,184,132),[a,b]=pool(Math.SQRT2,s.h);return v.raster(0,2,0,1)+(s.d>0?V([v.p(0,0),v.p(1,0),v.p(1,1)],{k:'licht',o:s.d,r:false})+L(...v.p(0,0),...v.p(1,0),{k:AMB,d:4,o:s.d})+L(...v.p(1,0),...v.p(1,1),{k:AMB,d:4,o:s.d})+T(142,204,'1',{k:AMB,o:s.d})+T(226,122,'1',{k:AMB,o:s.d}):'')+v.hoek(0,s.h,.4,Math.round(s.h)+'°')+v.pijl(a,b)+v.punt(1,1,'1 + i',{dx:12,dy:0,a:'start'});}}));

  X.rondje=[33.7,393.7];
  zet('cg-rondje',maak({naam:'Een pijl draait vanaf 33,7 graden een heel rondje en komt op dezelfde plek',hoog:236,scenes:[
    ['De pijl wijst naar 3 + 2i. De hoek is 33,7°.',{h:33.7}],
    ['Draai hem een heel rondje verder: 360° erbij.',{h:393.7}],
    ['Hij wijst weer naar hetzelfde punt. 33,7° en 393,7° horen dus bij hetzelfde getal.',{t:1}]],
  teken:s=>{const v=WisVlak(180,120,30),[a,b]=pool(Math.hypot(3,2),s.h),n=Math.max(2,Math.round(s.h/5));return v.raster(-5,5,-3,3)+lijnpad(Array.from({length:n+1},(_,i)=>{const g=s.h*i/n;return v.p(...pool(1+g/360*.9,g));}),{k:AMB,d:3.5})+v.pijl(a,b)+v.punt(3,2,'3 + 2i',{dx:12,dy:0,a:'start'})+T(70,60,nl(s.h,1)+'°',{k:AMB,m:22});}}));

  X.recht={teller:[10,0],noemer:[3,1],maal:[3,-1],nTeller:[30,-10],nNoemer:[10,0],uit:[3,-1]};
  zet('cg-rechtzetten',maak({naam:'Teller en noemer draaien samen mee tot de noemer op de reële as ligt',hoog:236,scenes:[
    ['Je wilt 10 delen door 3 + i. De noemer ligt scheef, naast de reële as. Delen door zo’n getal is lastig.',{u:0}],
    ['Vermenigvuldig allebei met 3 − i. Ze draaien samen even ver en worden even veel langer.',{u:1}],
    ['De noemer ligt nu op de reële as: 10. De teller is 30 − 10i. Delen door 10 kan gewoon: 3 − i.',{t:1}]],
  teken:s=>{const v=WisVlak(34,96,9.6),r=1+(Math.sqrt(10)-1)*s.u,g=-Math.atan2(1,3)*180/Math.PI*s.u,m=pool(r,g),t=maal([10,0],m),n=maal([3,1],m);return v.raster(-1,33,-11,8,{fijn:false,re:''})+v.pijl(...t)+v.pijl(...n,{k:AMB})+(s.u<.03?v.punt(10,0,'10',{dy:24})+v.punt(3,1,'3 + i',{k:AMB}):s.u>.97?v.punt(30,-10,'30 − 10i',{dx:-14,dy:20,a:'end'})+v.punt(10,0,'10',{k:AMB}):'')+(s.t>.5?T(240,46,'(30 − 10i) : 10 = 3 − i',{k:GOED}):'');}}));

  X.terug={z:[5,5],w:[1,2],uit:[3,-1]};
  zet('cg-terugdraaien',maak({naam:'De pijl van 5 + 5i draait terug en krimpt tot 3 − i',hoog:276,scenes:[
    ['Deel 5 + 5i door 1 + 2i. De afstanden zijn 7,07 en 2,24. De hoeken zijn 45° en 63,4°.',{u:0,k:0}],
    ['Delen is terugdraaien: 45° − 63,4° = −18,4°. De pijl komt onder de reële as.',{u:1}],
    ['En krimpen: 7,07 : 2,24 ≈ 3,16. Daar ligt 3 − i.',{k:1}]],
  teken:s=>{const v=WisVlak(70,190,32),g=Math.atan2(2,1)*180/Math.PI,r=Math.sqrt(50)*(1-s.k+s.k/Math.sqrt(5)),h=45-g*s.u,[a,b]=pool(r,h);return v.raster(-2,8,-2,5)+v.pijl(1,2,{k:AMB})+v.punt(1,2,'1 + 2i',{k:AMB,dx:-8,dy:-12})+(s.u>.02?v.pijl(5,5,{o:.3})+v.hoek(45,h,2.4,s.u>.9?'−63,4°':'',{k:AMB,ruim:30}):'')+v.punt(5,5,'5 + 5i',{dy:18,dx:36})+v.pijl(a,b,{k:s.u>.02?INKT:VAK})+(s.k>.95?v.punt(3,-1,'3 − i',{k:INKT,dy:22}):'');}}));

  X.omgekeerd={r:2,g:40,uit:[.5,-40]};
  zet('cg-omgekeerd',maak({naam:'Een punt op afstand 2 gaat naar afstand een half en spiegelt in de reële as',hoog:250,scenes:[
    ['Punt z ligt op afstand 2, met een hoek van 40°.',{r:2,g:40}],
    ['Voor 1 / z deel je 1 door de afstand. 2 wordt een half: het punt schiet naar binnen, door de cirkel met straal 1.',{r:.5}],
    ['De hoek krijgt een min: van 40° naar −40°. Daar ligt 1 / z.',{g:-40}]],
  teken:s=>{const v=WisVlak(150,136,84),z=pool(2,40),q=pool(s.r,s.g);return v.raster(-1,2,-1,1,{im:''})+v.cirkel(1,{s:1})+v.pijl(...z,{o:s.r<1.95?.35:1})+v.punt(...z,'z')+(s.r<1.95?v.pijl(...q,{k:INKT})+v.punt(...q,s.g<-38?'1 / z':'',{k:INKT,dy:24,dx:8}):'')+v.hoek(0,s.g,.3,'',{k:AMB})+T(250,214,'afstand '+nl(s.r,1),{k:AMB,m:18});}}));
  return {X};
})();

const HULP={
  'cg-optellen':{
    snap:`<p>Reken met i zoals je met een letter rekent. Bij (2 + x) + (1 + 3x) tel je de losse getallen bij elkaar en de x'en bij elkaar: 3 + 4x. Met i gaat het precies zo.</p>
<p>Je kunt het ook zien als twee stappen op een kaart. Het getal 2 + i betekent: 2 naar rechts, 1 omhoog. Daarna 1 + 3i: nog 1 naar rechts en 3 omhoog. Samen ben je 3 naar rechts en 4 omhoog gegaan: 3 + 4i.</p>
<div data-uh-anim="cg-lopen"></div>
<p>Het reële en het imaginaire deel blijven dus altijd gescheiden. Je kunt 3 + 4i niet verder optellen tot één getal.</p>`,
    voorkennis:[{naar:'imaginaire-getallen.html?tab=uitleg',tekst:'Imaginaire getallen',waarom:'Daar staat wat i is en hoe je een complex getal als punt in het vlak tekent.'}]},
  'cg-aftrekken':{
    snap:`<p>De meeste fouten komen door het minteken voor de haakjes. Dat minteken geldt voor <b>beide</b> delen.</p>
<p class="uh-som">−(1 + 3i) = −1 − 3i</p>
<p>Schrijf de haakjes eerst weg en tel daarna op. Een ander voorbeeld:</p>
<p class="uh-som">(4 + i) − (2 − 3i) = 4 + i − 2 + 3i = 2 + 4i</p>
<div data-uh-anim="cg-omkeren"></div>
<p>Let op de laatste term: min keer min wordt plus, dus −(−3i) = +3i.</p>`},
  'cg-haakjes':{
    snap:`<p>Elke term in de eerste haakjes vermenigvuldig je met elke term in de tweede. Dat zijn vier producten.</p>
<p>Een ander voorbeeld: (1 + 2i)(3 + i).</p>
<div data-uh-anim="cg-vakken"></div>
<p class="uh-som">1 · 3 = 3<br>1 · i = i<br>2i · 3 = 6i<br>2i · i = 2i² = −2</p>
<p>Tel op: 3 − 2 + i + 6i = 1 + 7i.</p>
<p>Twee fouten komen veel voor. De eerste: i² laten staan. De tweede: van 2i² het getal +2 maken. Omdat i² = −1, wordt het <b>−2</b>.</p>`},
  'cg-hoeken':{
    snap:`<p>Probeer het eerst met getallen waarbij je de hoek zo ziet.</p>
<ul><li>Het getal i ligt recht boven 0: een hoek van 90°. Dan is i · i een hoek van 90° + 90° = 180°. Dat is de negatieve reële as. En inderdaad: i² = −1.</li>
<li>Het getal 1 + i heeft een hoek van 45°. Dan heeft (1 + i)² een hoek van 90°: het ligt op de imaginaire as. Reken na: (1 + i)² = 1 + 2i + i² = 2i.</li></ul>
<div data-uh-anim="cg-kwart"></div>`,
    meer:`<p>Waarom tellen de hoeken op? Schrijf een complex getal met zijn afstand r en zijn hoek φ:</p>
<p class="uh-som">z = r · (cos φ + i · sin φ)</p>
<p>Vermenigvuldig je twee van zulke getallen en werk je de haakjes uit, dan staan er precies de somformules uit de goniometrie: cos(α + β) en sin(α + β). De afstanden vermenigvuldig je, de hoeken tel je op.</p>
<p>Deze schrijfwijze heet de <b>poolvorm</b>. Daarmee wordt machtsverheffen en worteltrekken met complexe getallen veel eenvoudiger.</p>`},
  'cg-afstanden':{
    snap:`<p>Controleer het met een eenvoudig geval. Neem 2i en 3. De afstanden tot 0 zijn 2 en 3. Het product is 6i, en dat ligt op afstand 6. Dat is 2 × 3.</p>
<p>Zet de twee regels nu naast elkaar. Vermenigvuldigen met een complex getal w doet twee dingen met een punt z:</p>
<ol><li>het <b>draait</b> z over de hoek van w;</li><li>het <b>rekt</b> de afstand van z met de afstand van w.</li></ol>
<div data-uh-anim="cg-draairek"></div>
<p>Vermenigvuldig je met i, dan draai je alleen 90°, want de afstand van i is 1.</p>`},
  'cg-spiegelen':{
    snap:`<p>Het streepje boven de z lees je als 'z-streep' of 'de geconjugeerde van z'. Er verandert maar één ding: het teken voor het stuk met i.</p>
<div data-uh-anim="cg-vijver"></div>
<table><thead><tr><th>z</th><th>z̄</th></tr></thead><tbody>
<tr><td>−1 + 4i</td><td>−1 − 4i</td></tr><tr><td>2 − 5i</td><td>2 + 5i</td></tr><tr><td>−2i</td><td>2i</td></tr><tr><td>5</td><td>5</td></tr></tbody></table>
<p>Veelgemaakte fout: ook het teken van het reële deel omdraaien. Van −1 + 4i maak je dus <b>niet</b> 1 − 4i.</p>
<p>Een reëel getal ligt op de spiegellijn zelf. Het is zijn eigen geconjugeerde.</p>`},
  'cg-z-zbar':{
    snap:`<p>Waarom vallen de termen met i altijd weg? Reken het uit met letters.</p>
<p class="uh-som">(a + bi)(a − bi) = a² − abi + abi − b²i²</p>
<p>De twee middelste termen zijn elkaars tegengestelde: samen 0. En −b²i² = −b² · −1 = +b². Er blijft a² + b² over.</p>
<p>Je kent dit patroon al als het merkwaardig product (a + b)(a − b) = a² − b². Hier wordt de min een plus, door i² = −1.</p>
<p>Nog een voorbeeld: (1 + 2i)(1 − 2i) = 1² + 2² = 5.</p>
<div data-uh-anim="cg-weg"></div>`,
    meer:`<p>Geconjugeerden komen vanzelf tevoorschijn bij kwadratische vergelijkingen. Is de discriminant negatief, dan zijn de twee oplossingen complex. Ze zijn dan altijd elkaars geconjugeerde, bijvoorbeeld 2 + 3i en 2 − 3i.</p>
<p>Dat volgt uit de abc-formule. De wortel uit de negatieve discriminant geeft het imaginaire deel, één keer met een plus en één keer met een min ervoor.</p>`},
  'cg-modulus':{
    snap:`<p>Teken het getal als punt en maak er een rechthoekige driehoek van. De horizontale zijde is het reële deel. De verticale zijde is het getal dat voor de i staat. De modulus is de schuine zijde.</p>
<div data-uh-anim="cg-afsnijden"></div>
<p>Een voorbeeld: |1 − 2i| = √(1² + 2²) = √5 ≈ 2,24.</p>
<p>Twee fouten komen veel voor:</p>
<ul><li>De delen optellen: |3 + 4i| is niet 3 + 4 = 7.</li>
<li>De i meenemen in het kwadraat: (4i)² = −16. Je gebruikt alleen het getal 4. Een afstand is een gewoon, positief getal.</li></ul>
<p>Een minteken maakt niet uit: door het kwadraat valt het weg.</p>`,
    voorkennis:[{naar:'pythagoraslab.html?tab=uitleg',tekst:'Stelling van Pythagoras',waarom:'De modulus bereken je met a² + b² = c² in een rechthoekige driehoek.'}]},
  'cg-argument':{
    snap:`<p>Kijk naar de driehoek uit de stap over de modulus. De hoek bij 0 is het argument.</p>
<p>De tangens van die hoek is de overstaande zijde gedeeld door de aanliggende zijde. Hier: het imaginaire deel gedeeld door het reële deel. Met tan⁻¹ reken je terug naar de hoek.</p>
<div data-uh-anim="cg-klim"></div>
<p>Een voorbeeld: bij 1 + i is dat tan⁻¹(1 / 1) = 45°. Dat klopt: het punt ligt precies schuin rechtsboven.</p>
<p>Krijg je een vreemd antwoord, zoals 0,588 in plaats van 33,7? Dan staat je rekenmachine op radialen in plaats van graden.</p>`,
    meer:`<p>Het argument ligt niet helemaal vast. Draai je een heel rondje verder, dan wijs je in dezelfde richting. 33,7° en 393,7° horen dus bij hetzelfde punt.</p>
<div data-uh-anim="cg-rondje"></div>
<p>Om verwarring te voorkomen, kiest men meestal de hoek tussen −180° en 180°. Die heet de <b>hoofdwaarde</b>.</p>
<p>In de wiskunde werk je vaak met radialen in plaats van graden. Een halve cirkel is dan π. Het argument van 3 + 2i is 0,588 rad.</p>`},
  'cg-kwadrant':{
    snap:`<p>Waarom gaat het hier mis? De rekenmachine ziet alleen de <b>breuk</b>, niet de twee getallen apart.</p>
<p>Voor −3 + 3i is de breuk 3 / −3 = −1. Voor 3 − 3i is de breuk −3 / 3 = −1. Dat is dezelfde breuk, dus tan⁻¹ geeft twee keer −45°. Maar de punten liggen recht tegenover elkaar.</p>
<p>tan⁻¹ geeft altijd een hoek aan de <b>rechterkant</b>, tussen −90° en 90°. Ligt je punt links, dan zit je er een halve draai naast.</p>
<p>Kijk hoe dat gaat bij twee andere punten: ${HALVEDRAAI.naam(HALVEDRAAI.punten().rechts)} en ${HALVEDRAAI.naam(HALVEDRAAI.punten().links)}.</p>
<div data-uh-anim="halve-draai"></div>
<p>Maak daarom altijd eerst een schets. Een voorbeeld: −2 − 2i ligt linksonder. tan⁻¹(−2 / −2) = 45°, en 45° + 180° = 225°.</p>`},
  'cg-onder-de-as':{geen:'Korte stap die direct volgt uit de twee stappen ervoor; het kwadrant is daar uitgelegd.'},
  'cg-delen-truc':{
    snap:`<p>Waarom mag je teller en noemer zomaar met iets vermenigvuldigen? Omdat je de breuk dan met 1 vermenigvuldigt. De waarde verandert niet, alleen de vorm.</p>
<p>Je kent dit van breuken: 1/2 = 3/6.</p>
<p>Het doel is een noemer zonder i, want door een gewoon getal kun je makkelijk delen. Uit de stap over z · z̄ weet je dat een getal keer zijn geconjugeerde altijd reëel is.</p>
<p>Een ander voorbeeld: 10 / (3 + i). Vermenigvuldig met 3 − i. De noemer wordt 3² + 1² = 10.</p>
<div data-uh-anim="cg-rechtzetten"></div>`,
    voorkennis:[{stap:'cg-z-zbar',tekst:'Stap: z · z̄ is een gewoon getal',waarom:'De truc werkt doordat een getal keer zijn geconjugeerde altijd reëel is.'}]},
  'cg-delen-uitrekenen':{
    snap:`<p>Houd een vaste volgorde aan.</p>
<ol><li>Reken de <b>noemer</b> uit. Die is nu een gewoon getal.</li>
<li>Werk de haakjes in de <b>teller</b> uit: vier producten.</li>
<li>Vervang i² door −1 en neem gelijke termen samen.</li>
<li>Deel <b>beide</b> delen van de teller door de noemer.</li></ol>
<p>Bij stap 4 gaat het vaak mis. (15 − 5i) / 5 is 15/5 − 5i/5. Je deelt dus ook het stuk met i.</p>
<p>Controleer je antwoord altijd door terug te vermenigvuldigen met de noemer waarmee je begon. Je moet dan weer op de teller uitkomen.</p>`},
  'cg-delen-vlak':{
    snap:`<p>Controleer de regel met de afstanden uit dit voorbeeld.</p>
<p class="uh-som">|5 + 5i| = √50 ≈ 7,07<br>|1 + 2i| = √5 ≈ 2,24<br>7,07 / 2,24 ≈ 3,16</p>
<div data-uh-anim="cg-terugdraaien"></div>
<p>En de afstand van het antwoord: |3 − i| = √10 ≈ 3,16. Dat klopt.</p>
<p>Voor de hoeken: het antwoord heeft een negatieve hoek en ligt dus onder de reële as. Dat past bij 3 − i.</p>
<p>Zo heb je een snelle controle. Past je uitkomst niet bij de afstand en de hoek, dan zit er een rekenfout in.</p>`,
    meer:`<p>Een bijzonder geval is 1 / z. De afstand van 1 is 1 en de hoek is 0°. Dus:</p>
<ul><li>de afstand van 1/z is 1 gedeeld door de afstand van z;</li><li>de hoek van 1/z is min de hoek van z.</li></ul>
<div data-uh-anim="cg-omgekeerd"></div>
<p>Een punt ver van 0 komt dus dicht bij 0 terecht, gespiegeld in de reële as. Een voorbeeld: 1/i = −i. Controle: i · −i = −i² = 1.</p>`},
  vervolg:[
    {naar:'complexe-vergelijkingen.html',tekst:'Vergelijkingen met complexe oplossingen',waarom:'Daar gebruik je dit rekenwerk om kwadratische vergelijkingen met een negatieve discriminant op te lossen.'},
    {naar:'poolvorm-euler.html',tekst:'Poolvorm en Euler',waarom:'Daar schrijf je een complex getal met afstand en hoek. Dat is verdieping na het vwo.'}]
};
