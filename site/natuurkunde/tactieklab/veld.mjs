import {canvas, line, text} from '../../lo/sportbeeld.mjs';

export function makeField() {
  const stage = canvas('Speelveld met genummerde spelers, bal en getekende routes', 800, 475);
  const {ctx, width, height, view} = stage;
  let rectangle;

  function draw(sport, id, actors, routes, selected, editing, pass) {
    const scale = Math.min((width - 72) / sport.length, (height - 75) / sport.width);
    const left = (width - sport.length * scale) / 2;
    const top = (height - sport.width * scale) / 2;
    const from = ({x, y}) => [left + x * scale, top + y * scale];
    rectangle = {left, top, scale};
    const warm = ['basketbal','handbal'].includes(id);
    const field = warm ? '#eccb9c' : id === 'volleybal' ? '#e7aa8d' : '#2f725b';
    const mark = warm || id === 'volleybal' ? '#395169' : '#e5f7ed';
    const {length: l, width: w} = sport;
    const mx = l / 2, my = w / 2;
    const stroke = (points, color = mark, size = 2, dash = []) => line(ctx, points.map(([x, y]) => from({x, y})), color, size, dash);
    const box = (x, y, a, b) => stroke([[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]]);
    const arc = (x, y, r, a = 0, b = 2 * Math.PI, dash = []) => {
      ctx.beginPath();
      ctx.arc(...from({x,y}), r * scale, a, b);
      ctx.strokeStyle = mark;
      ctx.lineWidth = 2.2;
      ctx.setLineDash(dash);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    ctx.fillStyle = warm ? '#f3e5d1' : id === 'volleybal' ? '#e3ecf1' : '#dceae6';
    ctx.fillRect(0,0,width,height);
    ctx.fillStyle = field;
    ctx.fillRect(left,top,l * scale,w * scale);
    for (let strip = 0; strip < 10; strip++) {
      ctx.fillStyle = strip % 2 ? '#ffffff0d' : '#102b4408';
      ctx.fillRect(left + strip * l * scale / 10,top,l * scale / 10,w * scale);
    }
    if (warm) {
      for (let y = .4; y < w; y += .42) stroke([[0,y],[l,y]], '#512d1a13', .8);
    }
    box(0,0,l,w);
    if (id === 'volleybal') {
      stroke([[mx-3,0],[mx-3,w]]);
      stroke([[mx+3,0],[mx+3,w]]);
      stroke([[mx,-.65],[mx,w+.65]], '#233551', 5);
      stroke([[mx,-.58],[mx,w+.58]], '#e6f4ff', 1.5, [3,4]);
      for (const y of [-.65,w+.65]) text(ctx, '●', ...from({x:mx,y:y+.13}), '#233551', 15,'center');
      [[.14,.81],[.41,.81],[.41,.5],[.41,.19],[.14,.19],[.14,.5]].forEach(([x,y], i) => {
        for (const [px,py] of [[x,y],[1-x,1-y]]) text(ctx, String(i+1), ...from({x:px*l,y:py*w+.56}), '#39455a', 14,'center');
      });
    } else {
      stroke([[mx,0],[mx,w]]);
      arc(mx,my,id === 'voetbal' ? 9.15 : id === 'hockey' ? .4 : 1.8);
      for (const sign of [1,-1]) {
        const gx = sign === 1 ? 0 : l;
        const x = delta => gx + delta * sign;
        if (id === 'voetbal') {
          box(gx,my-20.16,16.5*sign,40.32);
          box(gx,my-9.16,5.5*sign,18.32);
          box(gx,my-3.66,-2*sign,7.32);
          const angle = Math.acos(5.5 / 9.15);
          arc(x(11),my,.3);
          arc(x(11),my,9.15,sign === 1 ? -angle : Math.PI-angle,sign === 1 ? angle : Math.PI+angle);
        }
        if (id === 'hockey' || id === 'handbal') {
          const half = id === 'hockey' ? 1.83 : 1.5;
          const radius = id === 'hockey' ? 14.63 : 6;
          const end = sign === 1 ? 0 : Math.PI;
          if (sign === 1) {
            arc(gx,my-half,radius,-Math.PI/2,end);
            arc(gx,my+half,radius,end,Math.PI/2);
          } else {
            arc(gx,my-half,radius,end,3*Math.PI/2);
            arc(gx,my+half,radius,Math.PI/2,end);
          }
          stroke([[x(radius),my-half],[x(radius),my+half]]);
          box(gx,my-half,-.9*sign,2*half);
          if (id === 'hockey') stroke([[x(22.9),0],[x(22.9),w]]);
          else {
            const dash = [6, 5];
            const delta = Math.min(Math.PI / 2, Math.asin((my-half)/9));
            if (sign === 1) {
              arc(gx,my-half,9,-delta,0,dash);
              arc(gx,my+half,9,0,delta,dash);
            } else {
              arc(gx,my-half,9,Math.PI,Math.PI+delta,dash);
              arc(gx,my+half,9,Math.PI-delta,Math.PI,dash);
            }
            stroke([[x(9),my-half],[x(9),my+half]],mark,2,dash);
          }
        }
        if (id === 'basketbal') {
          box(gx,my-2.45,5.8*sign,4.9);
          arc(x(5.8),my,1.8,sign === 1 ? -Math.PI/2 : Math.PI/2,sign === 1 ? Math.PI/2 : 3*Math.PI/2);
          const angle = Math.asin(6.6 / 6.75);
          arc(x(1.575),my,6.75,sign === 1 ? -angle : Math.PI-angle,sign === 1 ? angle : Math.PI+angle);
          const join = 1.575 + Math.sqrt(6.75 ** 2 - 6.6 ** 2);
          for (const y of [my-6.6,my+6.6]) stroke([[gx,y],[x(join),y]]);
          stroke([[x(1.2),my-.9],[x(1.2),my+.9]], '#2b405b', 4);
          arc(x(1.575),my,.23);
        }
      }
    }
    text(ctx,'TEAM A',left,top-12,'#17436e',19);
    text(ctx,'TEAM B',left + l * scale,top-12,'#813806',19,'right');
    for (const [actor, route] of Object.entries(routes)) {
      if (route.length < 2) continue;
      const coords = route.map(from);
      const color = actor === 'bal' ? '#3f245d' : actor[0] === 'A' ? '#154f88' : '#822f19';
      line(ctx, coords, '#fff', 7);
      line(ctx, coords, color, 3.5, actor === 'bal' ? [6,4] : []);
      const [x,y] = coords.at(-1), [px,py] = coords.at(-2);
      const angle = Math.atan2(y-py,x-px);
      line(ctx, [[x-12*Math.cos(angle-.46),y-12*Math.sin(angle-.46)],[x,y],[x-12*Math.cos(angle+.46),y-12*Math.sin(angle+.46)]], color, 4);
    }
    if (pass) {
      line(ctx, pass.map(from), '#fff', 7);
      line(ctx, pass.map(from), '#49206a', 3, [3,5]);
    }
    const items = Object.entries(actors).sort(([a],[b]) => Number(a === selected) - Number(b === selected));
    for (const [actor, p] of items) {
      const [x,y] = from(p);
      if (actor === selected) {
        ctx.beginPath();
        ctx.arc(x,y,20,0,2*Math.PI);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.strokeStyle = '#172d44';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      if (actor === 'bal') {
        ctx.beginPath();
        ctx.arc(x,y,8,0,2*Math.PI);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#182a40';
        ctx.lineWidth = 2;
        ctx.stroke();
        text(ctx,'•',x,y+5,'#182a40',14,'center');
      } else {
        const outline = [[-7,-11],[-12,-10],[-18,-3],[-13,3],[-9,0],[-9,12],[9,12],[9,0],[13,3],[18,-3],[12,-10],[7,-11],[4,-7],[-4,-7]];
        ctx.beginPath();
        outline.forEach(([dx,dy], i) => i ? ctx.lineTo(x+dx,y+dy) : ctx.moveTo(x+dx,y+dy));
        ctx.closePath();
        ctx.fillStyle = actor[0] === 'A' ? '#164c84' : '#873b11';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        text(ctx,actor.slice(1),x,y+6,'#fff',14,'center');
      }
    }
    if (editing) text(ctx, 'Route tekenen', left, height - 11, '#16233b', 20);
  }

  return {...stage, draw, toField(event) {
    const rect = view.getBoundingClientRect();
    const {left, top, scale} = rectangle;
    return {x: ((event.clientX - rect.left) / rect.width * width - left) / scale,
      y: ((event.clientY - rect.top) / rect.height * height - top) / scale, hitRadius: 28 / scale};
  }};
}
