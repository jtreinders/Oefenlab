const colors = ['#7bd5ff','#ffbf80','#a8f0b2','#e1b5ff'];
const ink = '#233653';

function setup(canvas) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const dpr = Math.min(2,devicePixelRatio || 1);
  if (!w || !h) return null;
  if (canvas.width!==Math.round(w*dpr) || canvas.height!==Math.round(h*dpr)) {
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
  }
  const ctx=canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  ctx.font='13px system-ui, sans-serif';
  return {ctx,w,h};
}

function line(ctx,points,color,width=1,dash=[]) {
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.setLineDash(dash);
  ctx.beginPath();
  points.forEach(([x,y],i)=>i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
  ctx.stroke();
  ctx.setLineDash([]);
}
function label(ctx,text,x,y,color=ink,align='left') {
  ctx.fillStyle=color; ctx.textAlign=align;
  ctx.fillText(text,x,y);
}

function projection(w,h,angle,view,scale) {
  const theta=angle*Math.PI/180, ca=Math.cos(theta), sa=Math.sin(theta);
  const tilt=view==='boven' ? 0 : view==='zij' ? Math.PI/2 : .67;
  const ct=Math.cos(tilt), st=Math.sin(tilt);
  return ([x,y,z]) => [w/2+scale*(x*ca-y*sa),h/2-scale*((x*sa+y*ca)*ct+z*st)];
}

function dot(ctx,x,y,r,color) {
  ctx.beginPath(); ctx.arc(x,y,r,0,2*Math.PI);
  ctx.fillStyle=color; ctx.fill();
}

export function tekenBanen(canvas,{primary,comparison,frame,angle,view,getijden,names}) {
  const plot=setup(canvas);
  if (!plot) return;
  const {ctx,w,h}=plot;
  ctx.fillStyle='#101927'; ctx.fillRect(0,0,w,h);
  const limit=getijden ? 225 : 900;
  const scale=Math.min(w,h)*.47/limit;
  const project=projection(w,h,angle,view,scale);
  const sample=primary.frames[frame];
  const grid=getijden?40:200;
  for (let k=-4;k<=4;k++) {
    line(ctx,[project([-4*grid,k*grid,0]),project([4*grid,k*grid,0])],'#26384d');
    line(ctx,[project([k*grid,-4*grid,0]),project([k*grid,4*grid,0])],'#26384d');
  }
  if (getijden) {
    for (let i=0;i<sample.stars.length;i+=3) {
      const [x,y]=project(sample.stars.subarray(i,i+3));
      const first=i<primary.n*3;
      ctx.fillStyle=first ? '#7bd5ffb0' : '#ffbf80b0';
      const size=i%19===0 ? 2 : 1.4;
      ctx.fillRect(x,y,size,size);
    }
  } else {
    if (comparison) {
      for (let j=0;j<2;j++) {
        const points=comparison.frames.map(s=>project(s.positions[j]));
        line(ctx,points,'#99a5b1',1.25,[4,5]);
        const [x,y]=project(comparison.frames[frame].positions[j]);
        ctx.strokeStyle='#c2cfdd'; ctx.strokeRect(x-4,y-4,8,8);
      }
    }
    for (let j=0;j<sample.positions.length;j++) {
      const path=primary.frames.map(s=>project(s.positions[j]));
      line(ctx,path,colors[j]+'56',1);
      line(ctx,path.slice(0,frame+1),colors[j],2);
      const [x,y]=path[frame];
      const speed=sample.speeds[j];
      const arrow=sample.positions[j].map((p,i)=>p+speed[i]*.42);
      const [ax,ay]=project(arrow);
      line(ctx,[[x,y],[ax,ay]],colors[j],1.2);
      if (Math.hypot(ax-x,ay-y)>4) {
        const bearing=Math.atan2(ay-y,ax-x), L=6;
        line(ctx,[[ax-L*Math.cos(bearing-.48),ay-L*Math.sin(bearing-.48)],[ax,ay],[ax-L*Math.cos(bearing+.48),ay-L*Math.sin(bearing+.48)]],colors[j],1.2);
      }
      dot(ctx,x,y,j<2?5:3.5,colors[j]);
    }
    const labelBounds=[];
    sample.positions.forEach((point,i)=>{
      const [x,y]=project(point);
      const text=names[i], hw=ctx.measureText(text).width/2;
      if (x<4 || x>w-4 || y<4 || y>h-4) return;
      const tx=Math.max(hw+5,Math.min(w-hw-5,x));
      let ty;
      for (const offset of [-11,21,-29,39,-47]) {
        const at=y+offset;
        if (at<16 || at>h-31) continue;
        if (labelBounds.every(b=>Math.abs(b.x-tx)>hw+b.hw+3 || Math.abs(b.y-at)>15)) {
          ty=at;
          break;
        }
      }
      if (ty===undefined) return;
      labelBounds.push({x:tx,y:ty,hw});
      ctx.fillStyle='#101927e8'; ctx.fillRect(tx-hw-3,ty-12,2*hw+6,16);
      label(ctx,text,tx,ty,colors[i],'center');
    });
  }
  const bar=getijden ? 40 : 300;
  const height=h-20, width=bar*scale;
  line(ctx,[[13,height-5],[13,height],[13+width,height],[13+width,height-5]],'#dbe7f3',1.4);
  label(ctx,bar+' kpc',19+width,height,'#dbe7f3');
}

export function grafiek(canvas,{series,marker,xMax,yMax,xLabel,yLabel,xTick,yTick}) {
  const plot=setup(canvas);
  if (!plot) return;
  const {ctx,w,h}=plot;
  const l=53,r=w-16,t=30,b=h-42;
  const map=([x,y])=>[l+(r-l)*x/xMax,b-(b-t)*y/yMax];
  for (let i=0;i<=4;i++) {
    const x=(r-l)*i/4+l, y=b-(b-t)*i/4;
    line(ctx,[[x,t],[x,b]],'#e4e9f1');
    line(ctx,[[l,y],[r,y]],'#e4e9f1');
    label(ctx,xTick(xMax*i/4),x,b+17,ink,'center');
    label(ctx,yTick(yMax*i/4),l-7,y+4,ink,'right');
  }
  line(ctx,[[l,t],[l,b],[r,b]],ink);
  label(ctx,yLabel,l,19);
  label(ctx,xLabel,(l+r)/2,h-6,ink,'center');
  ctx.save();
  ctx.beginPath(); ctx.rect(l,t,r-l,b-t); ctx.clip();
  for (const s of series) line(ctx,s.points.map(map),s.color,2.4,s.dash);
  ctx.restore();
  if (marker) {
    const [x,y]=map(marker);
    line(ctx,[[x,t],[x,b]],'#78440c',1,[2,4]);
    dot(ctx,x,y,4.2,'#9b3414');
  }
}

export function spectrum(canvas,a) {
  const pane=setup(canvas);
  if (!pane) return;
  const {ctx,w,h}=pane;
  for (const [j,period] of [1,1/a].entries()) {
    // At very high redshift less than one received wave fits in the same window.
    const spacing=26*period, middle=h*(.28+.45*j);
    const points=Array.from({length:Math.floor(w)+1},(_,x)=>[x,middle-10*Math.sin(x*2*Math.PI/spacing)]);
    line(ctx,points,j?'#a23a22':'#2657a7',2);
  }
}
