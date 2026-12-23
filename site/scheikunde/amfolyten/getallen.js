// Getallen netjes in het Nederlands: komma en machten van tien.
export const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
export const SUB=['₀','₁','₂','₃','₄'];
// 10^(−pKz) als tekst; bij een negatieve pKz verdwijnt het dubbele minteken.
export const tienMin=p=>`10^(${p<0?'':'−'}${komma(Math.abs(p))})`;
export const macht=e=>'10'+String(e).split('').map(c=>SUP[c]).join('');
// Halven naar boven (3,945 → 3,95), ook als de computer 3,94499… opslaat.
export function komma(x,d=2){return (x+Math.sign(x)*1e-9).toFixed(d).replace('.',',').replace('-','−')}
export function wet(x,sig=3){
 if(x===0)return '0';
 const [m,ex]=x.toExponential(sig-1).split('e'),e=Number(ex);
 if(e>=-2&&e<=3)return komma(x,Math.max(0,sig-1-e));
 return m.replace('.',',').replace('-','−')+' × '+macht(e);
}
export const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
