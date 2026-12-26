const mix = (a,b,f) => ({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f});
const svgPoint = ({x,y})=>`${x.toFixed(2)} ${y.toFixed(2)}`;

export function connectionGeometry(a,b,nodes) {
  const others=nodes.filter(node=>node!==a&&node!==b);
  const mid=mix(a,b,.5);
  const distance=Math.hypot(b.x-a.x,b.y-a.y);
  const normal={x:(a.y-b.y)/distance,y:(b.x-a.x)/distance};
  function pathAt(control,f) {
    return mix(mix(a,control,f),mix(control,b,f),f);
  }
  let best=mid,bestScore=-Infinity;
  for (const bend of [0,76,-76,126,-126,178,-178]) {
    const control={x:mid.x+bend*normal.x,y:mid.y+bend*normal.y};
    const clearance=Array.from({length:31},(_,i)=>pathAt(control,(i+1)/32)).reduce((min,point)=>{
      const border=Math.min(point.x-16,624-point.x,point.y-27,309-point.y);
      return Math.min(min,border,...others.map(node=>Math.hypot(point.x-node.x,point.y-node.y)-29));
    },Infinity);
    if (clearance>=0) {best=control;break;}
    if (clearance>bestScore) {bestScore=clearance;best=control;}
  }
  const segment=(start,end,fraction)=>`M${svgPoint(start)} Q${svgPoint(mix(start,best,fraction))} ${svgPoint(
    mix(mix(start,best,fraction),mix(best,end,fraction),fraction))}`;
  return {path:segment(a,b,1),flowPath:reverse=>reverse?segment(b,a,.73):segment(a,b,.73),mid:pathAt(best,.5)};
}
