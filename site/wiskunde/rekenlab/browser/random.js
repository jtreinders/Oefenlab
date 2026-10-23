// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Bestaande deterministische seedgenerator, gedeeld zonder registry-afhankelijkheid.
export function random(seed){let s=seed>>>0;return (a,b)=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return a+Math.floor(s/4294967296*(b-a+1));};}
