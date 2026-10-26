// Illustratief omgevingsmodel: geen universele enzymwet of denaturatiekinetiek.
// Temperatuur en pH beïnvloeden de relatieve actieve fractie onafhankelijk.
// Bij voorkeurtemperatuur en -pH is de factor 1.
export function activiteitsfactor({temperatuur,ph,optimumT=37,optimumPh=7,breedteT=16,breedtePh=1.5}){
 for(const [k,v] of Object.entries({temperatuur,ph,optimumT,optimumPh,breedteT,breedtePh}))if(!Number.isFinite(v))throw RangeError(k);
 if(temperatuur<0||temperatuur>100||ph<0||ph>14||breedteT<=0||breedtePh<=0||optimumT<0||optimumT>100||optimumPh<0||optimumPh>14)throw RangeError('bereik');
 const t=Math.exp(-Math.pow((temperatuur-optimumT)/breedteT,2));
 const p=Math.exp(-Math.pow((ph-optimumPh)/breedtePh,2));
 return {temperatuurFactor:t,phFactor:p,relatief:t*p};
}
