export const orakels = {
 'rk.g.051': ({prompt,variant})=>{
  const aanpak=prompt.includes('vlak onder')?'Hoofdrekenen'
   : prompt.includes('tussenstappen op papier')?'Schriftelijk rekenen':'Rekenmachine';
  if(variant==='aanpak-kiezen')return {aanpak};
  const [,a,bewerking,b]=prompt.match(/bij (\d+) (\+|×) (\d+)\?/);
  return {aanpak,waarde:bewerking==='+'?Number(a)+Number(b):Number(a)*Number(b)};
 },
 'rk.g.052': ({prompt,variant})=>{
  if(variant==='invoer-kiezen'){
   const [,boven,onder]=prompt.match(/staat ([\d +]+)\. Onder de streep staat ([\d +]+)\./);
   return {invoer:boven.includes('+')?`(${boven}) ÷ ${onder}`:`${boven} ÷ (${onder})`};
  }
  const [,a,b,c,getoond]=prompt.match(/meldt dat \(?(\d+) [+÷] \(?(\d+)\)? [+÷] (\d+)\)? = (\d+)/)
   .map(Number);
  const waarde=prompt.includes('meldt dat (')?(a+b)/c:a/(b+c);
  return {klopt:waarde===getoond?'Ja':'Nee',waarde};
 },
 'rk.g.053': ({prompt,variant})=>{
  const [getal]=prompt.match(/\d+,\d+/);
  const [geheel,decimalen]=getal.split(',');
  if(variant==='veiligheidsgrens')return {waarde:geheel};
  const plaatsen=prompt.includes('op decimeters')?1:2;
  const start=Number(geheel+decimalen.slice(0,plaatsen));
  const eind=start+(Number(decimalen[plaatsen])>=5?1:0);
  return {waarde:(eind/(10**plaatsen)).toFixed(plaatsen)};
 },
};
