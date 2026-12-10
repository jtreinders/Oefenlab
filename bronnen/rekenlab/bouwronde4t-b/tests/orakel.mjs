function prisma(vraag) {
  const { model } = vraag.visual;
  const [voor, achter] = model.vlakken;
  const contour = voor.map(i => model.punten[i]);
  let dubbel = 0;
  for (let i = 0; i < contour.length; i++) {
    const [x,,z] = contour[i];
    const [u,,w] = contour[(i + 1) % contour.length];
    dubbel += x*w - u*z;
  }
  const doorsnede = Math.abs(dubbel)/2;
  const diepte = model.punten[achter[0]][1] - contour[0][1];
  const heeftVoorwaarde = vraag.velden.some(v => v.id === 'voorwaarde');
  return {doorsnede, inhoud: doorsnede*diepte, ...(heeftVoorwaarde ? {voorwaarde: 'De dwarsdoorsnede blijft onderweg gelijk.'} : {})};
}

function samengesteld({visual, prompt}) {
  function tel(model) {
    const [x,y,z] = [0,1,2].map(i => Math.max(...model.punten.map(p => p[i])));
    return Array.from({length:z}, () => Array.from({length:y}, () => x).reduce((a,b) => a+b,0)).reduce((a,b) => a+b,0);
  }
  const [a,b] = visual.modellen.map(tel);
  const plus = /staat op/.test(prompt);
  return {bewerking: plus ? 'Tel op' : 'Trek af', a, b, inhoud: plus ? a+b : a-b};
}

function aanzicht({visual: {stapels, kant, opties}}) {
  const voxels = stapels.flatMap((rij,i) => rij.flatMap((h,j) => Array.from({length:h}, (_,z) => [i,j,z])));
  const geldig = opties.filter(({matrix}) => {
    if (kant === 'boven') return matrix.every((rij,i) => rij.every((cel,j) =>
      cel === Number(voxels.some(([r,k]) => r === i && k === j))));
    const positie = kant === 'voor' ? 1 : 0;
    return matrix[0].every((hoogte,index) => !voxels.some(v => v[positie] === index && v[2] >= hoogte)
      && (hoogte === 0 || voxels.some(v => v[positie] === index && v[2] === hoogte-1)));
  });
  if (geldig.length !== 1) throw Error('Verwacht precies één passend aanzicht');
  return {aanzicht: geldig[0].id};
}

function lijn({visual: {stapels, kolom, zichtHoogte, vanAchter}}) {
  const snede = stapels.map((rij,i) => ({i: i+1, onderLijn: rij[kolom] < zichtHoogte}));
  const geraakt = snede.filter(cel => !cel.onderLijn);
  const eerste = vanAchter ? geraakt.at(-1) : geraakt[0];
  return {rij: eerste ? String(eerste.i) : 'Geen', verborgen: eerste ? geraakt.length - 1 : 0};
}

function schaal({visual: v, velden,prompt:vraagPrompt}) {
  const xstap = (v.x.at(-1) - v.x[0])/(v.x.length-1);
  if (!v.y) {
    const opties = velden.find(v => v.id === 'ystap').options.map(x => Number(x.replace(',','.')));
    const passend = Math.min(...opties.filter(getal => v.basis + getal * (v.lengte - 1) >= v.minimum));
    return { xstap, ystap: String(passend).replace('.',','), ymax: v.basis + passend*(v.lengte-1) };
  }
  if(v.meetgrafiek){
    const axes = [
      ['kraan',['tijd','s','hoeveelheid water','mL']],
      ['fietser',['afstand','m','tijd','s']],
      ['water is',['tijd','min','temperatuur','°C']],
    ];
    const [, [xgrootheid,xeenheid,ygrootheid,yeenheid]] = axes.find(([text])=>vraagPrompt.includes(text));
    const ystap = v.y[1]-v.y[0];
    const ypunt = v.y[0]+v.punt[1]*ystap;
    const yB = v.meetgrafiek.yRuim;
    return {
      xgrootheid,xeenheid,ygrootheid,yeenheid,xstap,ystap,ypunt,
      ypuntB:yB[0]+v.punt[1]/2*(yB[1]-yB[0]),
      effect:'P staat lager in het rooster. De gemeten waarde blijft gelijk.',
      ...(velden.some(veld=>veld.id==='xmin')?{xmin:v.x[0]}:{}),
    };
  }
  const [xp,yp] = v.punt;
  return {
    xstap, ystap: v.y[1]-v.y[0], xpunt: v.x[0] + xstap*xp, ypunt: v.y[yp],
    ...(v.leeg >= 0 ? {xlabel: v.x[0] + xstap*v.leeg} : {}),
    ...(velden.some(v => v.id === 'xmin') ? {xmin: v.x[0]} : {}),
  };
}

function kans({visual: {uitkomsten}, prompt, velden, variant}) {
  const losseKleur = prompt.match(/een (groen|blauw) kaartje\?$/);
  let regel;
  if (/\b(?:on)?even is/.test(prompt)) regel = x => x[0] % 2 === Number(prompt.includes('oneven is'));
  else if (/som precies (\d+)/.test(prompt)) regel = x => x[0] + x[1] === Number(prompt.match(/som precies (\d+)/)[1]);
  else if (losseKleur) regel = x => x[1] === losseKleur[1];
  else {
    const grens = Number(prompt.match(/(?:dan|boven) (\d+)/)[1]);
    regel = x => x[0] > grens && (!prompt.includes('blauw kaartje') || x[1] === 'blauw');
  }
  const gunstig = uitkomsten.reduce((a,x) => a+Number(regel(x)), 0);
  return {gunstig, totaal: uitkomsten.length, kans: `${gunstig}/${uitkomsten.length}`,
    ...(velden.some(v => v.id === 'gelijkkansig') ? {
      gelijkkansig: variant === 'kaartjes' ? 'Elk kaartje heeft bij blind trekken evenveel kans.'
        : 'De dobbelsteen is eerlijk. Bij twee dobbelstenen zijn de worpen onafhankelijk.',
    } : {}),
  };
}

export function orakel(vraag) {
  switch (vraag.variant) {
    case 'prisma': return prisma(vraag);
    case 'samengesteld': return samengesteld(vraag);
    case 'aanzicht': return aanzicht(vraag);
    case 'kijklijn': return lijn(vraag);
    case 'as-lezen': case 'as-kiezen': return schaal(vraag);
    case 'dobbelsteen': case 'kaartjes': return kans(vraag);
    default: throw Error('Onbekende vorm ' + vraag.variant);
  }
}
