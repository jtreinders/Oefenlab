const bins = 32;

// Twee ongemengde stromen. Elke strook behoudt haar massadebiet.
export function crossflow(hot, cold, hotC, coldC, ua) {
  const count = 16;
  const hc = hotC / count, cc = coldC / count;
  const g = ua / count ** 2;
  const transfer = -Math.expm1(-g*(1/hc+1/cc)) / (1/hc+1/cc);
  const h = Array.from({length:count},()=>[hot]);
  const c = Array.from({length:count},()=>[cold]);
  let heat = 0;
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      const q = transfer * (h[row][col] - c[col][row]);
      h[row].push(h[row][col] - q/hc);
      c[col].push(c[col][row] + q/cc);
      heat += q;
    }
  }
  const average = (lines,i) => lines.reduce((sum,line)=>sum+line[i],0)/count;
  const profile = h[0].map((_,i)=>({hot:average(h,i),cold:average(c,i)}));
  const distinct = [2,6,9,13];
  return {heat, profile, streamProfiles:[...distinct.map(i=>h[i]),...distinct.map(i=>c[i])]};
}

// Eén gemengde manteldoorsnede per cel. Twee buispassen met een gesloten
// keerkamer links. De uitgaande warmte van de mantel voedt beide buispassen.
export function shellTube(hot,cold,hotC,coldC,ua) {
  const g = ua / (2*bins);
  const coupled = g*coldC/(g+coldC);
  const intoTube = g/(g+coldC);
  const shell = Array(bins+1).fill(hot);
  const first = Array(bins+1).fill(cold);
  const second = Array(bins+1).fill(cold);
  let progress = Infinity;
  for (let loop = 0; loop < 200 && progress > 1e-10; loop++) {
    progress = 0;
    second[0] = first[0];
    for (let i=0;i<bins;i++) {
      shell[i+1] = (hotC*shell[i]+coupled*(first[i+1]+second[i]))/(hotC+2*coupled);
      second[i+1] = second[i]+intoTube*(shell[i+1]-second[i]);
    }
    for (let i=bins-1;i>=0;i--) {
      const updated = first[i+1]+intoTube*(shell[i+1]-first[i+1]);
      progress = Math.max(progress,Math.abs(updated-first[i]));
      first[i] = updated;
    }
  }
  const heat = hotC*(hot-shell[bins]);
  const profile = shell.map((t,i)=>({hot:t,cold:first[i],return:second[i]}));
  return {heat, profile, streamProfiles:[shell,first.toReversed(),second]};
}

export function logarithmicMean(a,b) {
  if (!a || !b || Math.sign(a) !== Math.sign(b)) return 0;
  return Math.abs(a-b)<1e-8 ? (a+b)/2 : (a-b)/Math.log(a/b);
}
