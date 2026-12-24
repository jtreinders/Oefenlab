const inkt = '#162b44';
const stil = '#8193a6';
const elektrisch = '#0879a7';
const mechanisch = '#a9470c';
const rem = '#a12b56';
const regeling = '#674899';
const groen = '#176f53';
const letter = 'Atkinson Hyperlegible, sans-serif';

function tekenvlak(canvas, w, h) {
  const dpr = Math.min(devicePixelRatio, 2);
  const px = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const py = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== px || canvas.height !== py) {
    canvas.width = px;
    canvas.height = py;
  }
  const c = canvas.getContext('2d');
  c.setTransform(px / w, 0, 0, py / h, 0, 0);
  c.clearRect(0, 0, w, h);
  return c;
}

function pad(c, route, vul, rand, dikte = 2) {
  const p = new Path2D(route);
  if (vul) { c.fillStyle = vul; c.fill(p); }
  if (rand) { c.strokeStyle = rand; c.lineWidth = dikte; c.stroke(p); }
}

function balk(c, x,y,w,h, vul, rand, radius = 8) {
  c.beginPath();
  c.roundRect(x,y,w,h,radius);
  if (vul) { c.fillStyle = vul; c.fill(); }
  if (rand) { c.strokeStyle = rand; c.lineWidth = 2; c.stroke(); }
}

function cirkel(c, x,y,r, vul, rand, dikte = 2) {
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  if (vul) { c.fillStyle = vul; c.fill(); }
  if (rand) { c.strokeStyle = rand; c.lineWidth = dikte; c.stroke(); }
}

function tekst(c, t,x,y, grootte = 24, gewicht = 700, kleur = inkt, uitlijning = 'left') {
  c.font = `${gewicht} ${grootte}px ${letter}`;
  c.fillStyle = kleur;
  c.textAlign = uitlijning;
  c.fillText(t,x,y);
}

function kleurverloop(c, y, h, kleuren) {
  const gradient = c.createLinearGradient(0,y,0,y+h);
  kleuren.forEach(([stop,kleur]) => gradient.addColorStop(stop,kleur));
  return gradient;
}

function stroompad(c, punten, vermogen, kleur, klok) {
  const om = vermogen < 0;
  const actief = Math.abs(vermogen) > 0.02;
  const [begin,...rest] = om ? [...punten].reverse() : punten;
  c.beginPath();
  c.moveTo(...begin);
  for (const punt of rest) c.lineTo(...punt);
  c.lineJoin = 'round';
  c.lineWidth = actief ? 4 + Math.min(Math.sqrt(Math.abs(vermogen)), 9) * 0.55 : 2;
  c.strokeStyle = actief ? kleur : '#91a5b8';
  if (actief) {
    c.setLineDash([12,10]);
    c.lineDashOffset = -klok * 28;
  }
  c.stroke();
  c.setLineDash([]);
  if (!actief) return;
  const [x,y] = rest.at(-1);
  const [xp,yp] = rest.at(-2) ?? begin;
  c.save();
  c.translate(x,y);
  c.rotate(Math.atan2(y-yp,x-xp));
  pad(c, 'M 0 0 L -14 -7 L -14 7 Z', kleur);
  c.restore();
}

function label(c, naam, x,y, px,py) {
  pad(c, `M${x} ${py<y?y-24:y+6} L${x} ${py} L${px} ${py}`, null, '#748da2', 1.6);
  cirkel(c,px,py,3,inkt);
  tekst(c,naam,x-2,y,23,700,inkt,'center');
}

function wiel(c, x, hoek, remWarmte) {
  const y = 350;
  cirkel(c,x,y,72,kleurverloop(c,y-72,144,[[0,'#506275'],[0.4,'#1d2c3b'],[1,'#0f1b28']]),inkt,4);
  cirkel(c,x,y,61,null,'#7f909f',1.5);
  cirkel(c,x,y,51,'#aec1d0','#d3e2ec',4);
  cirkel(c,x,y,41,remWarmte ? '#edb4a0' : '#e3eaf0','#647d93',2);
  c.save();
  c.translate(x,y);
  c.rotate(hoek);
  for (let i=0;i<10;i++) {
    c.rotate(Math.PI/5);
    pad(c,'M -8 -9 L -9 -43 L 1 -47 L 7 -39 L 5 -10 Z','#7a91a6','#dae5ed',1);
    cirkel(c,15,-32,2.4,'#536b80');
    cirkel(c,13,-24,2.4,'#536b80');
    pad(c,'M -5 -64 L -2 -68 L 6 -68',null,'#90a0ae',1.4);
  }
  c.restore();
  cirkel(c,x,y,13,'#37556b','#d9e7ee',3);
  balk(c,x+28,y-27,19,45,remWarmte ? '#b93429' : '#485d71','#253d51',5);
  cirkel(c,x+36,y-14,3,'#e1e9ef');
}

function rotor(c, x,y, hoek) {
  cirkel(c,x,y,34,'#e9edf4','#3d5a74',3);
  for (let i=0;i<12;i++) {
    const a = i * Math.PI/6;
    cirkel(c,x+25*Math.cos(a),y+25*Math.sin(a),4.8,'#be6c41','#784222',1);
  }
  c.save();
  c.translate(x,y);
  c.rotate(hoek);
  cirkel(c,0,0,16,'#7b9fbb',inkt,2);
  balk(c,-14,-4,28,8,'#cedee9','#42627b',2);
  c.restore();
  cirkel(c,x,y,4,inkt);
}

export function voertuigBeeld(canvas, f, p, klok, hoek, accent, proef) {
  const c = tekenvlak(canvas,900,475);
  const type = p.type;
  // De achtergrond en vloer geven snijvlakken oriëntatie.
  c.fillStyle = kleurverloop(c,0,475,[[0,'#f5faff'],[1,'#e4edf5']]);
  c.fillRect(0,0,900,475);
  for (let x=10;x<900;x+=32) for (let y=16;y<460;y+=32) cirkel(c,x,y,1,'#d0deea');
  pad(c,'M 36 423 H 862 M 57 439 H 845',null,'#819aad',2);
  for (let x=65;x<830;x+=28) pad(c,`M${x} 439 l -10 8`,null,'#91a8ba',1.4);

  const huid = kleurverloop(c,124,280,[[0,'#e4f3fc'],[0.55,'#c7dce9'],[0.88,'#9bb7cb'],[1,'#bfd0dd']]);
  pad(c,'M 51 325 Q 51 274 82 250 L 132 225 L 216 218 L 302 151 Q 332 127 382 125 Q 463 121 517 143 L 633 220 L 756 234 Q 820 240 845 278 L 860 307 V 355 L 836 380 H 801 A 80 80 0 0 0 644 380 H 269 A 80 80 0 0 0 112 380 H 73 L 48 363 Z',huid,'#456680',4);
  const glas= kleurverloop(c,140,117,[[0,'#abd4e9'],[1,'#dbeef6']]);
  pad(c,'M 247 218 L 316 160 Q 336 145 381 143 L 405 141 L 405 222 Z M 420 141 Q 476 140 511 160 L 599 222 H 420 Z',glas,'#587a94',3);
  pad(c,'M 270 214 L 327 168 L 380 155 M 435 153 L 475 156 L 558 210',null,'#f4fcff',4);
  pad(c,'M 228 253 H 639 M 418 225 V 320 M 607 230 L 624 298 M 452 241 H 478 M 295 241 H 321',null,'#7f9db2',2);
  pad(c,'M 389 296 H 456 L 445 265 Q 442 258 427 257 H 405 Z M 548 294 H 601 L 578 249 Q 575 241 566 245 L 557 250 Z','#b3c9da','#7291a8',2);
  pad(c,'M 581 244 l 14 -14 l 16 6 M 582 242 l 14 14',null,'#46657c',4);
  pad(c,'M 257 361 H 646 L 665 374 H 250 Z','#758aa2','#435f78',2);
  pad(c,'M 83 263 L 122 248 L 126 263 L 99 278 Z','#e48e80','#824548',2);
  pad(c,'M 775 251 Q 816 258 827 276 L 793 273 Z','#fff2bc','#9c874b',2);
  pad(c,'M 71 345 H 111 M 805 345 H 848',null,'#577690',5);

  wiel(c,190,hoek,f.schijfKW>1);
  wiel(c,720,hoek,f.schijfKW>1);

  if (type) {
    balk(c,104,235,77,43,'#e2dded','#665580',7);
    pad(c,'M 112 265 H 173 V 270 H 112 Z','#856da1');
    tekst(c,'Tank',142,257,19,700,inkt,'center');
    balk(c,244,198,120,59,'#e6d9cd','#8b593a',8);
    // Vier zuigers in doorsnede. Ze staan stil als de brandstofmotor uit is.
    const loopt = f.fuelKW > 0, kruk = loopt ? klok * 9 : 0.6;
    pad(c,'M 250 248 H 358',null,'#5b4636',5);
    for(let i=0;i<4;i++) {
      const x=264+i*27, a=kruk+[0,Math.PI,Math.PI,0][i], px=x+5*Math.sin(a), py=248-5*Math.cos(a), top=py-22;
      balk(c,x-9,204,18,30,'#f4efe8','#8b593a',2);
      if(loopt) balk(c,x-7,206,14,Math.max(1,top-206),Math.sin(a)>0?'#f0a35c':'#cfe0ea',null,1);
      pad(c,`M${x} ${top+4} L${px} ${py}`,null,'#5b4636',3.5);
      balk(c,x-7,top,14,8,'#9aa7b0','#5b4636',2);
      cirkel(c,px,py,3,'#5b4636');
    }
    if(type==='serie') {
      rotor(c,368,242,f.genKW>0 ? klok*4 : 0);
      tekst(c,'Generator',384,209,21);
    }
    if(type==='plugin') {
      balk(c,96,287,50,37,'#e1f4ef','#497c70',7);
      pad(c,'M 108 297 h 19 v 14 h -19 z M 129 301 h 8 M 129 307 h 8',null,'#23675a',2.5);
      tekst(c,'Laadpoort',92,346,19);
    }
    stroompad(c,[[180,255],[215,255],[215,215],[245,215]],f.fuelKW,regeling,klok);
    if(type==='serie') stroompad(c,[[374,257],[385,286],[530,286],[530,315]],f.genKW,elektrisch,klok);
    else {
      stroompad(c,[[306,257],[306,272],[751,272],[751,303]],f.directKW+f.genKW,mechanisch,klok);
    }
    label(c,'Brandstofmotor',304,102,304,193);
  }

  if (accent === 'accu') balk(c,251,301,283,66,'#fff0c7','#bb720e',12);
  balk(c,262,311,262,47,'#446783','#1f3a55',7);
  for(let i=0;i<12;i++) {
    const x=269+i*20.8;
    balk(c,x,318,17,33,'#c5d6e4','#95b2c8',3);
    const hoogte=27*f.soc/100;
    balk(c,x+3,348-hoogte,11,hoogte,'#438eae',null,2);
  }
  balk(c,561,292,64,55,'#cfdeec','#3f607f',7);
  for(let i=0;i<6;i++) pad(c,`M${569+i*9} 300 v 17`,null,'#587e99',3);
  balk(c,573,324,37,8,'#a5bacd','#647c91',2);
  rotor(c,668,305,hoek*p.i);
  balk(c,728,292,53,43,'#a9c1d1','#456680',10);
  // Eerste trap van de reductie: 8 tanden op de motoras, 20 tanden op de tussenas. Ze draaien tegengesteld.
  const motorhoek=hoek*p.i;
  for (const [x,y,r,tanden,a0] of [[737,306,5.6,8,motorhoek],[756,314,14,20,-motorhoek*8/20]]) {
    cirkel(c,x,y,r,'#dce7ed','#485e72',1.6);
    for(let i=0;i<tanden;i++) {
      const a=i*Math.PI*2/tanden+a0;
      cirkel(c,x+(r+1)*Math.cos(a),y+(r+1)*Math.sin(a),1.3,'#526d82');
    }
    pad(c,`M${x} ${y} L${x+r*Math.cos(a0)} ${y+r*Math.sin(a0)}`,null,'#a9470c',2);
    cirkel(c,x,y,2.2,'#486579');
  }
  stroompad(c,[[522,330],[545,330],[545,315],[563,315]],f.accuKW,elektrisch,klok);
  for(let i=0;i<3;i++) stroompad(c,[[624,301+i*7],[635,301+i*7]],f.inverterKW,elektrisch,klok+i*0.12);
  stroompad(c,[[701,305],[730,305]],f.asKW,mechanisch,klok);
  // Parallel: de brandstofmotor drijft via de reductie de elektromotor aan; die werkt dan als generator en laadt de accu.
  if (type && type !== 'serie' && f.genKW > 0.02) {
    stroompad(c,[[730,305],[701,305]],f.genKW,mechanisch,klok);
    stroompad(c,[[638,308],[622,308]],f.genKW,elektrisch,klok);
    tekst(c,'Elektromotor werkt als generator',52,104,20,700,elektrisch);
  }
  stroompad(c,[[754,328],[754,351],[721,351]],f.asKW + f.directKW,mechanisch,klok);
  stroompad(c,[[614,322],[635,337],[635,386],[558,386]],f.hulpKW,elektrisch,klok);
  tekst(c,'Hulpverbruik',561,405,21,700,inkt,'right');
  label(c,'Accupakket',348,402,348,360);
  label(c,'Inverter',590,189,589,289);
  label(c,'Motor',674,208,667,269);
  label(c,'Reductie',780,177,770,290);
  if (f.schijfKW > 1) {
    cirkel(c,755,348,26,null,rem,4);
    tekst(c,'Remschijf',782,405,21,700,rem,'center');
  }

  if (proef) {
    // Proef bij constante snelheid: krachten op één schaal, en de verwarming als eigen stroom.
    const schaal = 0.2, krachtpijl = (x, y, N, naam, tx, ty, lijnuit) => {
      const L = Math.max(10, N * schaal);
      pad(c,`M${x} ${y} H${x-L+12}`,null,'#a12b56',9);
      pad(c,`M${x-L} ${y} l 20 -12 v 24 Z`,'#a12b56');
      tekst(c,`${naam} ${Math.round(N)} N`,tx,ty,21,700,'#8a1f45',lijnuit);
    };
    krachtpijl(864,132,proef.lucht,'Luchtweerstand',864,107,'right');
    krachtpijl(470,456,proef.rol,'Rolweerstand',484,463,'left');
    if (p.heat > 0) {
      stroompad(c,[[480,314],[480,236]],p.heat,'#c2521b',klok);
      for (const x of [452,480,508]) pad(c,`M${x} 226 q -7 -9 0 -18 t 0 -18`,null,'#e0752e',4);
      tekst(c,`Verwarming ${p.heat.toLocaleString('nl-NL')} kW`,462,252,20,700,'#a3410f','right');
    }
  }

  const modus = proef ? 'Constante snelheid' : type ? (f.fuelKW > 0 ? 'Brandstofmotor actief' : 'Brandstofmotor uit') : f.modus;
  balk(c,36,31,276,43,'#fff','#b9ccdb',9);
  tekst(c,modus,52,60,23,700);
  tekst(c,`${Math.round(f.snelheid)} km/h`,854,61,28,700,inkt,'right');
}

export function pakketBeeld(canvas, p, uit, klok, accent) {
  const c = tekenvlak(canvas,900,475);
  c.fillStyle='#eef5fb';
  c.fillRect(0,0,900,475);
  const groepen = p.serie <= 5 ? Array.from({length:p.serie},(_,i)=>i+1) : [1,2,3,0,p.serie];
  const rijen = p.parallel <= 4 ? Array.from({length:p.parallel},(_,i)=>i+1) : [1,2,0,p.parallel];
  const breedte = Math.min(196, 706/groepen.length);
  const links = (900 - breedte*groepen.length)/2;
  balk(c,61,96,778,272,'#e3edf5','#889fb4',15);
  tekst(c,`${p.serie}S × ${p.parallel}P`,68,61,31);
  tekst(c,`${p.serie*p.parallel} cellen`,834,61,27,700,inkt,'right');
  groepen.forEach((g, index) => {
    const x = links+index*breedte;
    if (!g) {
      c.setLineDash([8,7]);
      balk(c,x+12,112,breedte-24,235,'#edf4fa','#8faac0');
      c.setLineDash([]);
      tekst(c,'…',x+breedte/2,232,34,700,inkt,'center');
      return;
    }
    const l=x+19, rr=x+breedte-19;
    balk(c,x+7,110,breedte-14,240,accent===0?'#fff5dc':'#f9fcff','#9bb2c5',9);
    tekst(c,`Groep ${g}`,x+breedte/2,139,22,700,inkt,'center');
    pad(c,`M ${l} 164 V 326 M ${rr} 164 V 326`,null,'#4e738f',4);
    rijen.forEach((rij, i) => {
      const y=164+i*(146/Math.max(1,rijen.length-1))+(rijen.length===1?73:0);
      if(!rij) {
        tekst(c,'···',x+breedte/2,y+7,29,700,inkt,'center');
        return;
      }
      stroompad(c,[[l,y],[rr,y]],uit.celstroom,elektrisch,klok);
      balk(c,l+11,y-15,rr-l-23,30,'#bcdde9','#48758c',5);
      balk(c,rr-12,y-7,7,14,'#536f83',null,2);
      tekst(c,'−',l+17,y+7,21);
      tekst(c,'+',rr-28,y+7,21);
    });
    if(index) {
      const prev=x-19;
      stroompad(c,[[prev,326],[prev,356],[l,356],[l,326]],p.stroom,mechanisch,klok);
    }
  });
  const a=links+19, b=900-links-19;
  const last = p.stroom > 0 ? 'Belasting' : 'Open kring';
  pad(c,`M ${a} 326 V 409 H 360 M 540 409 H ${b} V 326`,null,'#4e738f',3);
  if(p.stroom>0) {
    stroompad(c,[[360,409],[a,409],[a,326]],p.stroom,elektrisch,klok);
    stroompad(c,[[b,326],[b,409],[540,409]],p.stroom,elektrisch,klok);
  }
  balk(c,360,387,180,44,'#fff','#7997ad',8);
  tekst(c,last,450,417,23,700,inkt,'center');
  tekst(c,'−',a-25,418,26);
  tekst(c,'+',b+13,418,26);
}

export function bmsBeeld(canvas, f, klok) {
  const c = tekenvlak(canvas,900,475);
  c.fillStyle='#eef5fb';
  c.fillRect(0,0,900,475);
  balk(c,324,31,252,61,'#ded8ee','#715e90',10);
  tekst(c,'BMS · meet en beveiligt',450,70,25,700,inkt,'center');
  const begin=100, stap=117;
  f.cellen.forEach((cel,i) => {
    const x=begin+i*stap;
    const px=x+53;
    const kleur=cel.bleed ? '#f0d7b4' : '#d9e9f4';
    const y=112+i*7;
    stroompad(c,[[px,211],[px,y],[353+i*39,y],[353+i*39,92]],1,regeling,klok);
    balk(c,x,207,106,132,'#f5fafc','#53758e',7);
    balk(c,px-13,199,26,8,'#6b879b',null,3);
    balk(c,x+7,215,92,115,'#eaf1f7',null,5);
    balk(c,x+7,330-cel.soc*115,92,cel.soc*115,kleur,null,5);
    tekst(c,`G${i+1}`,px,241,24,700,inkt,'center');
    tekst(c,`${cel.v.toFixed(2).replace('.',',')} V`,px,276,23,700,inkt,'center');
    tekst(c,`${Math.round(cel.soc*100)}%`,px,307,23,700,inkt,'center');
    if(cel.bleed) {
      pad(c,`M${x+24} 317 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7`,null,mechanisch,3);
    }
    // Laden (positief): de stroom loopt van plus rechts door de groepen naar min links.
    if(i>0) stroompad(c,[[x,318],[x-11,318]],f.stroom,elektrisch,klok);
  });
  pad(c,'M 100 318 H 67 V 406 H 388 M 510 406 H 827 V 318 H 791',null,'#54768f',3);
  const toestand=f.fout?'Relais open':'Relais dicht';
  stroompad(c,[[100,318],[67,318],[67,406],[388,406],[510,406],[827,406],[827,318],[791,318]],f.stroom,elektrisch,klok);
  tekst(c,'−',76,304,28,700,inkt,'center');
  tekst(c,'+',812,304,28,700,inkt,'center');
  balk(c,391,377,115,55,'#fff','#7390a9',8);
  pad(c,`M 408 406 H 426 L 472 ${f.fout?385:406} M 472 406 H 490`,null,f.fout?rem:groen,4);
  tekst(c,toestand,450,461,25,700,f.fout?rem:groen,'center');
}

const grafiekKleuren = [elektrisch,mechanisch,rem,regeling,groen];
export function grafiek(canvas, data, tijd, config) {
  const w=Math.max(300,Math.round(canvas.clientWidth));
  const h=184;
  const c=tekenvlak(canvas,w,h);
  const x0=48,x1=w-18,y0=23,y1=h-38;
  const {reeks, eenheid, as, min = 0, max} = config;
  const begin = data[0].t;
  const einde = data.at(-1).t;
  const waarden = data.flatMap(f=>reeks.map(r=>r.meet(f)));
  const onder = Math.min(min,...waarden);
  const boven = max ?? Math.max(onder + 0.05, 0.05, ...waarden);
  const xd = t => x0+(x1-x0)*(t-begin)/(einde-begin || 1);
  const yd = y => y1-(y1-y0)*(y-onder)/(boven-onder || 1);
  for(let i=0;i<=4;i++) {
    const y=onder+i*(boven-onder)/4;
    pad(c,`M${x0} ${yd(y)} H${x1}`,null,i?'#d8e4ed':'#8fa5b7',1);
    tekst(c,y.toLocaleString('nl-NL',{maximumFractionDigits:2}),x0-6,yd(y)+4,12,400,inkt,'right');
    tekst(c,(begin+(einde-begin)*i/4).toLocaleString('nl-NL',{maximumFractionDigits:0}),xd(begin+(einde-begin)*i/4),y1+16,12,400,inkt,'center');
  }
  tekst(c,eenheid,x1,12,12,700,inkt,'right');
  tekst(c,as,(x0+x1)/2,h-7,12,400,inkt,'center');
  reeks.forEach((r,i)=>{
    const kleur=grafiekKleuren[i];
    c.beginPath();
    data.forEach((f,j)=>c[j?'lineTo':'moveTo'](xd(f.t),yd(r.meet(f))));
    c.lineWidth=i===0?2.8:2;
    c.strokeStyle=kleur;
    if(i>0) c.setLineDash([i===1?6:3,4+i]);
    c.stroke();
    c.setLineDash([]);
    const frame=data.reduce((best,f) => Math.abs(f.t-tijd) < Math.abs(best.t-tijd) ? f : best);
    cirkel(c,xd(frame.t),yd(r.meet(frame)),3.2,kleur,'#fff',1.3);
  });
  pad(c,`M${xd(tijd)} ${y0} V${y1}`,null,'#324d63',1);
}

export function grafiekLegenda(config) {
  return config.reeks.map((r,i)=>`<span><i style="--serie:${grafiekKleuren[i]}" class="${i>0?'streep':''}" aria-hidden="true"></i>${r.naam}</span>`).join('');
}
