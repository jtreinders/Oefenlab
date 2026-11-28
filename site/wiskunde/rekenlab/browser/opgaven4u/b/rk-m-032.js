// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const neg = v => v.map(n => -n);
const gelijk = (a,b) => a.every((n,i) => n === b[i]);
const buren = [
  [1,0, ({u,v,n}) => ({u:neg(n),v,n:u})],
  [-1,0, ({u,v,n}) => ({u:n,v,n:neg(u)})],
  [0,1, ({u,v,n}) => ({u,v:neg(n),n:v})],
  [0,-1, ({u,v,n}) => ({u,v:n,n:neg(v)})],
];

export function kubusnet(cellen) {
  const ids = new Set(cellen.map(p=>p.join(',')));
  if (ids.size !== 6 || cellen.length !== 6) return false;
  const start = cellen[0];
  const standen = new Map([[start.join(','),{u:[1,0,0],v:[0,1,0],n:[0,0,1]}]]);
  const open = [start];
  for (let i=0; i<open.length; i++) {
    const [x,y] = open[i];
    const hier = standen.get(`${x},${y}`);
    for (const [dx,dy,om] of buren) {
      const buur = [x+dx,y+dy];
      const sleutel = buur.join(',');
      if (!ids.has(sleutel)) continue;
      const volgend = om(hier);
      const oud = standen.get(sleutel);
      if (oud && !['u','v','n'].every(r => gelijk(oud[r], volgend[r]))) return false;
      if (!oud) {
        standen.set(sleutel,volgend);
        open.push(buur);
      }
    }
  }
  return standen.size === 6 && new Set([...standen.values()].map(ori => ori.n.join(','))).size === 6;
}

const vorm = (...rijen) => rijen.flatMap((rij,y) => [...rij].flatMap((cel,x) => cel === '#' ? [[x,y]] : []));
const geldige = [
  vorm('.#..','####','.#..'),
  vorm('#...','####','..#.'),
  vorm('.#..','####','...#'),
  vorm('###.','..##','...#'),
  vorm('.##.','##..','.##.'),
].filter(kubusnet);
const ongeldige = [
  vorm('###','###'),
  vorm('######'),
  vorm('#...','####','#...'),
  vorm('##..','.##.','..##'),
  vorm('###','..#','..#','..#'),
].filter(net => !kubusnet(net));

function draai(net, kwart, spiegel) {
  const assen = net.map(([x,y]) => {
    const heen = spiegel ? -x : x;
    return [[heen,y],[-y,heen],[-heen,-y],[y,-heen]][kwart];
  });
  const links = Math.min(...assen.map(p=>p[0]));
  const boven = Math.min(...assen.map(p=>p[1]));
  return assen.map(([x,y])=>[x-links,y-boven]);
}

function uitslag(tier,trek) {
  const geldigeNet = geldige[trek(0,geldige.length-1)];
  const basis = shuffle(ongeldige.slice(0,tier<3?2:ongeldige.length),trek);
  const opties = shuffle([geldigeNet,...basis.slice(0,tier>=4?3:2)],trek).map((net,i)=>({
    id:String.fromCharCode(65+i), cellen:draai(net,tier===1?0:trek(0,3),tier>=3&&trek(0,1)===1),
  }));
  const passend = opties.find(o => kubusnet(o.cellen));
  return {
    prompt: 'Welke uitslag vouwt tot een kubus? Alle vakjes stellen gelijke vierkanten voor.',
    visual: {soort:'netten',opties},
    velden:[keuze('net','Passende uitslag','Elke zijde van een kubus moet precies één eigen vlak krijgen.',opties.map(o=>o.id))],
    oplossingen:{net:passend.id},
    signalen:['passende-uitslag'],
    hints:[
      'Kies één vakje als ondervlak. Vouw de aangrenzende vierkanten omhoog.',
      'Ga ook bij de andere vakjes na naar welke kant ze scharnieren. Twee vakjes mogen niet overlappen.',
      `Uitslag ${passend.id} geeft zes verschillende zijden.`,
    ],
    uitleg:`Uitslag ${passend.id} past. De zes vierkanten krijgen verschillende zijden van de kubus.`,
  };
}

function blokkenbouw(tier,trek) {
  const breed = tier < 3 ? 2 : 3;
  const diep = tier === 1 ? 1 : tier < 4 ? 2 : 3;
  const max = tier <= 2 ? 2 : tier < 5 ? 3 : 4;
  const plan = Array.from({length:diep},()=>Array.from({length:breed},()=>trek(0,max)));
  const velden = plan.flatMap((rij,i)=>rij.map((_,j)=>{
    const id=`r${i+1}k${j+1}`;
    return getal(id,`Rij ${i+1}, kolom ${j+1}`,'Bouw op deze plek het aantal blokjes dat in het plan staat.',{notation:'integer'});
  }));
  return {
    prompt:'Bouw de stapeling volgens het plan. Een 0 betekent dat de plek leeg blijft. Stel iedere stapel in.',
    visual:{soort:'blokkenbouw',plan,breed,diep,max},
    velden,
    oplossingen:Object.fromEntries(velden.map((v,i)=>[v.id,plan.flat()[i]])),
    signalen:['blokken-bouwen'],
    hints:[
      'Begin in rij 1, aan de voorkant.',
      'Werk per vakje. Eén getal betekent het aantal blokjes boven elkaar.',
      'Controleer alle lege plekken én volle stapels rij voor rij.',
    ],
    uitleg:'Elke kolom van blokjes moet precies de hoogte uit het bouwplan hebben.',
  };
}

export const uitslagenEnBouwen = kandidaat('rk.m.032',['uitslag','blokkenbouw'],
  (tier,variant,trek)=>variant==='uitslag'?uitslag(tier,trek):blokkenbouw(tier,trek));
