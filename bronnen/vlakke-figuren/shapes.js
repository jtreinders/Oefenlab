/* ================= figuren maken ================= */
function rf(a,b){return a+Math.random()*(b-a)}
var DRIE=['gewone driehoek','rechthoekige driehoek','gelijkbenige driehoek','gelijkzijdige driehoek','gelijkbenige rechthoekige driehoek'];
var VIER=['vierkant','rechthoek','parallellogram','ruit','vlieger','gelijkbenig trapezium','trapezium','rechthoekig trapezium','gewone vierhoek'];
var VEEL=['vijfhoek','zeshoek','zevenhoek','achthoek'];
function baseShape(name){
  var a,b,h,s,d,t;
  switch(name){
    case 'gelijkzijdige driehoek': s=rf(3,4);return [P(0,0),P(s,0),P(s/2,s*Math.sqrt(3)/2)];
    case 'gelijkbenige driehoek': b=rf(2.6,4);h=pick([rf(1.3,1.6),rf(2.6,4.2)]);return [P(0,0),P(b,0),P(b/2,h)];
    case 'rechthoekige driehoek': a=rf(3,4.4);b=a*pick([rf(0.5,0.8),rf(1.2,1.4)]);return [P(0,0),P(a,0),P(0,b)];
    case 'gelijkbenige rechthoekige driehoek': a=rf(2.8,3.8);return [P(0,0),P(a,0),P(0,a)];
    case 'gewone driehoek': b=rf(3.5,4.5);return [P(0,0),P(b,0),P(b*rf(0.62,0.85),rf(1.8,2.8))];
    case 'vierkant': s=rf(2.6,3.4);return [P(0,0),P(s,0),P(s,s),P(0,s)];
    case 'rechthoek': a=rf(3.6,4.6);b=rf(1.8,2.6);return [P(0,0),P(a,0),P(a,b),P(0,b)];
    case 'parallellogram': a=rf(3.4,4.2);d=rf(1,1.6);h=rf(1.6,2.2);return [P(0,0),P(a,0),P(a+d,h),P(d,h)];
    case 'ruit': s=rf(2.6,3.2);t=rf(50,68)*Math.PI/180;return [P(0,0),P(s,0),P(s+s*Math.cos(t),s*Math.sin(t)),P(s*Math.cos(t),s*Math.sin(t))];
    case 'vlieger': a=rf(4,5);b=rf(1.2,1.5);d=a*rf(0.24,0.32);return [P(0,0),P(d,-b),P(a,0),P(d,b)];
    case 'gelijkbenig trapezium': a=rf(4,4.8);d=rf(0.8,1.3);h=rf(1.7,2.3);return [P(0,0),P(a,0),P(a-d,h),P(d,h)];
    case 'trapezium': a=rf(4.2,5);h=rf(1.7,2.3);return [P(0,0),P(a,0),P(a-rf(0.4,0.8),h),P(rf(1.3,1.9),h)];
    case 'rechthoekig trapezium': a=rf(3.8,4.6);h=rf(1.8,2.4);return [P(0,0),P(a,0),P(a*rf(0.55,0.72),h),P(0,h)];
    case 'gewone vierhoek': return [P(0,0),P(rf(3.8,4.6),rf(-0.4,0.3)),P(rf(3.2,4),rf(2.2,2.8)),P(rf(0.4,1),rf(1.4,1.9))];
    default:
      var n=VEEL.indexOf(name)+5, ps=[], r=2.2, reg=Math.random()<0.5;
      for(var i=0;i<n;i++){var w=(i+rf(-0.15,0.15)*(reg?0:1))/n*2*Math.PI+Math.PI/2, rr=r*(reg?1:rf(0.82,1.12));ps.push(P(rr*Math.cos(w),rr*Math.sin(w)))}
      return ps;
  }
}
function place(ps,o){o=o||{};var ang=o.rot===undefined?rf(-35,35):o.rot, c=centroid(ps);
  var q=ps.map(function(p){return rot(p,ang,c)}); if(o.flip&&Math.random()<0.5)q=q.map(function(p){return P(-p.x,p.y)}).reverse(); return q}
function makeShape(name,o){
  for(var k=0;k<200;k++){var ps=place(baseShape(name),o);if(VEEL.indexOf(name)>=0)return ps;var an=analyse(ps,{ta:6,tl:0.1});if(name.indexOf('gewone')===0&&(an.right.some(Boolean)||an.grp.some(Boolean)||an.pars.length))continue;an=analyse(ps,{ta:3,tl:0.06});if(an.name===name&&!an.cross)return ps}
  throw new Error('vorm '+name);
}
function shapeSVG(name,o){
  o=o||{}; var d=document.createElement('div');d.style.width=(o.w||300)+'px';document.body.appendChild(d);
  var ps,F;
  if(name==='cirkel'||name==='ellips'){
    F=Fig(d,{x0:-3,x1:3,y0:-2.2,y1:2.2,maxW:o.w||300,pad:6,title:name});
    var rx=2.4,ry=name==='cirkel'?2.4:rf(1.2,1.6), e=F.el('ellipse',{cx:F.X(0),cy:F.Y(0),rx:rx*F.sx*(name==='cirkel'?0.8:1),ry:ry*F.sx*0.8,'class':'fp s1'});
    if(name==='ellips'){var r=rf(-25,25);e.setAttribute('transform','rotate('+r+' '+F.X(0)+' '+F.Y(0)+')')}
    else F.dot(P(0,0),'pt',3.5);
  } else {
    ps=o.ps||makeShape(name,o); var fr=frameFor(ps,o.margin||0.8);
    F=Fig(d,Object.assign(fr,{maxW:o.w||300,pad:6,title:o.title||'Figuur'}));
    F.poly(ps,'s1');
    if(o.marks!==false){var an=analyse(ps,{ta:3,tl:0.06});F.marks(ps,an,{par:!(an.right.filter(Boolean).length===4||an.grp.every(function(g){return g&&g===an.grp[0]})),ticks:o.ticks!==false})}
    if(o.letters) o.letters.forEach(function(t,i){F.label(ps,i,t)});
  }
  var h=$('svg',d).outerHTML; d.remove(); return h;
}
