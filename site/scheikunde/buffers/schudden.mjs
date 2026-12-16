// Antwoorden bij meerkeuze in willekeurige volgorde zetten. In de vragenbanken staat het goede antwoord
// vooraan; zonder schudden zou het in beeld altijd de bovenste knop zijn.
export function volgorde(n,rng=Math.random){
 const v=Array.from({length:n},(_,i)=>i);
 for(let i=n-1;i>0;i--){const j=Math.min(i,Math.floor(rng()*(i+1)));[v[i],v[j]]=[v[j],v[i]];}
 return v;
}
