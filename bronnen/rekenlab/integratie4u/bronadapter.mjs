import { kandidaten as pakketA } from '../bouwronde4u-a/index.mjs';
import { kandidaten as pakketB } from '../bouwronde4u-b/index.mjs';

const makers = new Map([...pakketA,...pakketB].map(k=>[k.id,k]));
const regels = {
  'rk.g.019': {'eerste-bewerking':[1,0], 'haakjes-vergelijken':[1,1]},
  'rk.g.020': {'situatie-naar-bewerking':[1,0], 'bewerking-naar-situatie':[1,1]},
  'rk.v.022': {'recept-schalen':[1,0], 'deel-deel-mengen':[1,1]},
  'rk.b.001': {opzoeken:[1,0], terugzoeken:[1,1], 'eenheid-uit-kop':[1,0]},
  'rk.m.032': {'passende-uitslag':[1,0], 'blokken-bouwen':[1,1]},
  'rk.b.032': {'verwacht-aantal':[1,0], 'kansgewogen-opbrengst':[1,1], 'verwachting-duiden':[1,0]},
  'rk.b.039': {'tellen-in-context':[1,0], 'conclusie-beoordelen':[1,1]},
};

export const ontwerpen = [...makers].map(([id,k])=>({
  id, varianten:k.vormen,
  signalen:Object.fromEntries(Object.entries(regels[id]).map(([naam,[tier,variant]])=>[
    naam,{tier,minTier:tier,variant:k.vormen[variant]},
  ])),
}));

function canoniekeUitslag(cellen) {
  const varianten = [];
  for (const spiegel of [-1,1]) {
    for (let kwart=0;kwart<4;kwart++) {
      const rij = cellen.map(([x,y])=>{
        const sx=spiegel*x;
        return [[sx,y],[-y,sx],[-sx,-y],[y,-sx]][kwart];
      });
      const min = i=>Math.min(...rij.map(p=>p[i]));
      const [links,boven] = [min(0),min(1)];
      varianten.push(rij.map(([x,y])=>`${x-links},${y-boven}`).sort().join('|'));
    }
  }
  return varianten.sort()[0];
}

function inhoud(vraag) {
  const {visual:v} = vraag;
  if (v.soort==='netten') return v.opties.map(o=>canoniekeUitslag(o.cellen)).sort();
  if (v.soort==='contextsom') return [vraag.prompt,...vraag.velden[0].options.slice().sort()];
  return v;
}

export function maakBronvraag(id,tier,variant,trek) {
  const {vraag,oplossingen,fouten,signalen,hints,uitleg} = makers.get(id).make(tier,variant,trek);
  const {velden,...weergave} = vraag;
  return {
    prompt:vraag.prompt,
    data:{
      round4u:weergave,
      fields:velden.map(({id,label,options,notation})=>({
        id,label,options,notation,
        kind:variant==='bewerking-naar-situatie'&&id==='model'?'radiokeuze':options?'keuze':'decimaal',
      })),
    },
    answer:{kind:'round4s-fields',hints,explanation:uitleg,oplossingen,fouten,velden},
    features:{
      contentKey:JSON.stringify([variant,inhoud(vraag)]),coverageKey:variant,coverageSignals:signalen,
      operations:signalen,primaryEvidenceEligible:true,
    },
  };
}
