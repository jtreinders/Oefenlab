// Illustratief Michaelis-Menten-model, alleen voor stationaire beginsnelheid.
export function beginsnelheid({substraat,enzym,km=2,kcat=5}){
 for(const [naam,v] of Object.entries({substraat,enzym,km,kcat}))if(!Number.isFinite(v)||v<0||(naam==='km'&&v===0))throw RangeError(naam);
 const vmax=kcat*enzym;
 return {v:vmax*substraat/(km+substraat),vmax,km,fractie:substraat/(km+substraat)};
}
export function curve(enzym,km=2,kcat=5,maxS=20){if(!(maxS>0))throw RangeError('maxS');return Array.from({length:101},(_,i)=>{const s=maxS*i/100;return {s,...beginsnelheid({substraat:s,enzym,km,kcat})}})}
