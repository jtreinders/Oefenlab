export function point(ctx,[x,y],radius,fill,line='#fff') {
  ctx.beginPath();
  ctx.arc(x,y,radius,0,Math.PI*2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = line;
  ctx.stroke();
}

export function text(ctx, label, x, y, {size=22,color='#203443', align='left', halo=true}={}) {
  ctx.font = `700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  ctx.textAlign = align;
  ctx.lineJoin = 'round';
  if (halo) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.strokeText(label,x,y);
  }
  ctx.fillStyle = color;
  ctx.fillText(label,x,y);
}

export function trace(ctx, points) {
  points.forEach(([x,y],index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
}

export function path(ctx, points, {color='#17656b',width=4,dash=[],closed=false,fill}={}) {
  ctx.beginPath();
  trace(ctx,points);
  if (closed) ctx.closePath();
  if (fill) { ctx.fillStyle=fill; ctx.fill(); }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.stroke();
  ctx.setLineDash([]);
}
