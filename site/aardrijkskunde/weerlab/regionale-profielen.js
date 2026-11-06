// Expliciete onderwijskeuzes voor een denkbeeldige periode van 30 dagen.
// Geen meetreeks, geen afleiding van atlas-jaargemiddelden, geen kalibratie.
const vries=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(vries);Object.freeze(o);}return o;};
export const WATERPROFIELEN=vries({
 amazone:{naam:'Amazone',seizoenen:{standaard:{naam:'Natte voorbeeldperiode',parameters:{neerslag:8,potentieel:4,vegetatie:.9,doorlatendheid:25,wateraandeel:.12,temperatuur:27},voorraad:{oppervlak:8,bodem:110,grondwater:45,sneeuw:0}}}},
 sahara:{naam:'Sahara',seizoenen:{standaard:{naam:'Droge voorbeeldperiode',parameters:{neerslag:0,potentieel:7,vegetatie:.03,doorlatendheid:8,wateraandeel:0,temperatuur:32},voorraad:{oppervlak:0,bodem:2,grondwater:0,sneeuw:0}}}}
});
export function waterProfiel(id,seizoen='standaard'){
 const p=WATERPROFIELEN[id]?.seizoenen[seizoen];
 if(!p)throw new RangeError('Geen waterprofiel voor deze regio of dit seizoen');
 return p;
}
