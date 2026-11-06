// Afzonderlijk onderwijsmodel: één dag, mm water per m² modelgebied.
// Geen lokale voorspelling, geen koppeling met de regenschaduwkern.
import {sneeuwdeel} from './sneeuw.mjs';
export const VOORRADEN=Object.freeze(['oppervlak','bodem','grondwater','sneeuw']);
export const GRENZEN=Object.freeze({neerslag:[0,100],potentieel:[0,15],vegetatie:[0,1],doorlatendheid:[0,100],temperatuur:[-50,45],wateraandeel:[0,1],capaciteit:[1,500],afvoerfractie:[0,1],grondfractie:[0,1]});
export const PARAMETERS=Object.freeze({neerslag:0,potentieel:4,vegetatie:.5,doorlatendheid:15,temperatuur:20,wateraandeel:.05,capaciteit:150,afvoerfractie:.8,grondfractie:.03});
const som=o=>VOORRADEN.reduce((s,k)=>s+o[k],0);
const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
export function valideerParameters(invoer={}){
 if(!object(invoer))throw new TypeError('Parameters moeten een object zijn');
 for(const k of Object.keys(invoer))if(!Object.hasOwn(GRENZEN,k))throw new RangeError('Onbekende parameter: '+k);
 const p={...PARAMETERS,...invoer};
 for(const [k,[a,b]] of Object.entries(GRENZEN))if(typeof p[k]!=='number'||!Number.isFinite(p[k])||p[k]<a||p[k]>b)throw new RangeError('Ongeldige parameter: '+k);
 return p;
}
export function valideerVoorraad(invoer,capaciteit=150){
 if(!object(invoer))throw new TypeError('Voorraad moet een object zijn');
 if(Object.keys(invoer).some(k=>!VOORRADEN.includes(k)))throw new RangeError('Onbekende voorraad');
 for(const k of VOORRADEN)if(typeof invoer[k]!=='number'||!Number.isFinite(invoer[k])||invoer[k]<0||invoer[k]>100000)throw new RangeError('Ongeldige voorraad: '+k);
 if(invoer.bodem>capaciteit)throw new RangeError('Bodemvoorraad groter dan capaciteit');
 return {...invoer};
}
export function waterDag(voorraad,invoer={}){
 const p=valideerParameters(invoer),begin=valideerVoorraad(voorraad,p.capaciteit),eind={...begin};
 const sneeuwval=p.neerslag*sneeuwdeel(p.temperatuur),regen=p.neerslag-sneeuwval;
 eind.sneeuw+=sneeuwval;
 const smelt=Math.min(eind.sneeuw,3*Math.max(0,p.temperatuur));eind.sneeuw-=smelt;
 eind.oppervlak+=regen+smelt;
 const waterverdamping=Math.min(eind.oppervlak,p.potentieel*p.wateraandeel);eind.oppervlak-=waterverdamping;
 const infiltratie=Math.min(eind.oppervlak,p.doorlatendheid,p.capaciteit-eind.bodem);eind.oppervlak-=infiltratie;eind.bodem+=infiltratie;
 // Onderwijsschematisering naar het idee van gescheiden bodem-/plantvraag
 // en vochtstress (FAO 56, hoofdstukken 7–8); geen FAO-gewas-/regiokalibratie.
 // Kale bodem: vaste vraagfactor .35; bedekte bodem: plantvraagfactor 1.
 const landvraag=p.potentieel*(1-p.wateraandeel);
 const bodemvraag=landvraag*.35*(1-p.vegetatie),plantvraag=landvraag*p.vegetatie;
 const vochtfactor=Math.min(1,eind.bodem/(.4*p.capaciteit));
 const werkelijkeBodemvraag=(bodemvraag+plantvraag)*vochtfactor;
 const actueel=Math.min(eind.bodem,werkelijkeBodemvraag),vraag=bodemvraag+plantvraag;
 // Zelfde aanbodfactor voor beide verliezen; nooit méér water dan beschikbaar.
 const aandeel=vraag>0?actueel/vraag:0;
 const transpiratie=plantvraag*aandeel,bodemverdamping=bodemvraag*aandeel;eind.bodem-=actueel;
 const percolatie=Math.max(0,eind.bodem-.6*p.capaciteit)*.2;eind.bodem-=percolatie;eind.grondwater+=percolatie;
 const afstroming=eind.oppervlak*p.afvoerfractie;eind.oppervlak-=afstroming;
 const grondwaterstroming=eind.grondwater*p.grondfractie;eind.grondwater-=grondwaterstroming;
 const verdamping=waterverdamping+bodemverdamping+transpiratie,afvoer=afstroming+grondwaterstroming,opslag=som(eind)-som(begin);
 return {begin,eind,parameters:p,flux:{potentieel:p.potentieel,verdampingsvraag:p.potentieel*p.wateraandeel+vraag,neerslag:p.neerslag,regen,sneeuwval,smelt,waterverdamping,bodemverdamping,transpiratie,infiltratie,percolatie,afstroming,grondwaterstroming,verdamping,afvoer},balans:{neerslag:p.neerslag,verdamping,afvoer,opslag,residu:p.neerslag-verdamping-afvoer-opslag}};
}
// Een expliciete rij dagparameters geeft de voorraad zonder reset door.
// Geen afleiding van seizoenen of weer uit klimaatgemiddelden.
export function waterTraject(voorraad,dagparameters){
 if(!Array.isArray(dagparameters)||dagparameters.length<1||dagparameters.length>366)throw new RangeError('Dagparameters: 1–366 dagen');
 let stand=voorraad;const reeks=[];
 for(const parameters of dagparameters){if(!object(parameters))throw new TypeError('Elke dag vereist een expliciet parameterobject');const stap=waterDag(stand,parameters);reeks.push(stap);stand=stap.eind;}
 const totaal=Object.fromEntries(Object.keys(reeks[0].flux).map(k=>[k,reeks.reduce((s,r)=>s+r.flux[k],0)]));
 const opslag=som(stand)-som(reeks[0].begin);
 return {dagen:reeks,begin:reeks[0].begin,eind:stand,totaal,balans:{neerslag:totaal.neerslag,verdamping:totaal.verdamping,afvoer:totaal.afvoer,opslag,residu:totaal.neerslag-totaal.verdamping-totaal.afvoer-opslag}};
}
export function waterReeks(voorraad,parameters={},dagen=30){
 if(!Number.isInteger(dagen)||dagen<1||dagen>366)throw new RangeError('Aantal dagen: 1–366');
 return waterTraject(voorraad,Array.from({length:dagen},()=>parameters));
}
