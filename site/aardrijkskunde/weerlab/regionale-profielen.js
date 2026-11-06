// Expliciete onderwijskeuzes voor een denkbeeldige periode van 30 dagen.
// Geen meetreeks, geen afleiding van atlas-jaargemiddelden, geen kalibratie.
const vries=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(vries);Object.freeze(o);}return o;};
export const WATERPROFIELEN=vries({
 amazone:{naam:'Amazone',seizoenen:{standaard:{naam:'Natte voorbeeldperiode',parameters:{neerslag:8,potentieel:4,vegetatie:.9,doorlatendheid:25,wateraandeel:.12,temperatuur:27},voorraad:{oppervlak:8,bodem:110,grondwater:45,sneeuw:0}}}},
 sahara:{naam:'Sahara',seizoenen:{standaard:{naam:'Droge voorbeeldperiode',parameters:{neerslag:0,potentieel:7,vegetatie:.03,doorlatendheid:8,wateraandeel:0,temperatuur:32},voorraad:{oppervlak:0,bodem:2,grondwater:0,sneeuw:0}}}},
 griekenland:{naam:'Griekenland',seizoenen:{
 zomer:{naam:'Droge mediterrane zomer (onderwijskeuze)',parameters:{neerslag:.5,potentieel:5,vegetatie:.45,doorlatendheid:12,wateraandeel:.03,temperatuur:27},voorraad:{oppervlak:1,bodem:25,grondwater:20,sneeuw:0}},
 winter:{naam:'Natte mediterrane winter (onderwijskeuze)',parameters:{neerslag:4,potentieel:1.5,vegetatie:.55,doorlatendheid:12,wateraandeel:.03,temperatuur:10},voorraad:{oppervlak:3,bodem:90,grondwater:35,sneeuw:0}}}},
 canada:{naam:'Canada',seizoenen:{
 zomer:{naam:'Canadese zomer (onderwijskeuze)',parameters:{neerslag:3,potentieel:2.5,vegetatie:.75,doorlatendheid:12,wateraandeel:.15,temperatuur:15},voorraad:{oppervlak:8,bodem:85,grondwater:35,sneeuw:0}},
 winter:{naam:'Canadese winter (onderwijskeuze)',parameters:{neerslag:1,potentieel:.1,vegetatie:.75,doorlatendheid:12,wateraandeel:.15,temperatuur:-18},voorraad:{oppervlak:0,bodem:60,grondwater:20,sneeuw:100}}}},
 groenland:{naam:'Groenland · binnenland ijskap',seizoenen:{
 zomer:{naam:'Koude zomer op de ijskap (onderwijskeuze)',parameters:{neerslag:.5,potentieel:.3,vegetatie:0,doorlatendheid:0,wateraandeel:.05,temperatuur:-5},voorraad:{oppervlak:0,bodem:0,grondwater:0,sneeuw:200}},
 winter:{naam:'Poolwinter op de ijskap (onderwijskeuze)',parameters:{neerslag:1,potentieel:.1,vegetatie:0,doorlatendheid:0,wateraandeel:.05,temperatuur:-25},voorraad:{oppervlak:0,bodem:0,grondwater:0,sneeuw:300}}}}
});
export function waterProfiel(id,seizoen){
 const seizoenen=WATERPROFIELEN[id]?.seizoenen;
 const p=seizoenen?.[seizoen??Object.keys(seizoenen||{})[0]];
 if(!p)throw new RangeError('Geen waterprofiel voor deze regio of dit seizoen');
 return p;
}
