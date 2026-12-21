/* Original low-poly stockcar for the Canyon comparison. No external assets. */
(function (scope) {
  'use strict';
  function detailCar(T, car, primary, secondary, number) {
    var body = car && car.userData.body;
    if (!body || body.userData.canyonStockcar || body.children.length !== 11) return car;
    var pos=[], col=[], decalPos=[], uv=[];
    var p=new T.Color(primary), s=new T.Color(secondary), black=new T.Color(0x171b26),
      silver = new T.Color(0xa6b8bf), cream=new T.Color(0xffefd7);
    function tone(c,k){return c.clone().multiplyScalar(k);}
    function tint(c,d,k){return c.clone().lerp(d,k);}
    function vertex(a,c){pos.push(a[0],a[1],a[2]);col.push(c.r,c.g,c.b);}
    function quad(a,b,c,d,k,l){
      var cols=[k,k,l||k,l||k], vs=[a,b,c,d];
      [0,1,2,0,2,3].forEach(function(i){vertex(vs[i],cols[i]);});
    }
    function plane(v,color){quad(v[0],v[1],v[2],v[3],color);}
    function patch(v, a,b,c,d){
      var out=[];
      [[a,b],[c,b],[c,d],[a,d]].forEach(function(uv){
        var u=uv[0], w=uv[1];
        out.push([0,1,2].map(function(i){return (v[0][i]*(1-u)+v[1][i]*u)*(1-w)+(v[3][i]*(1-u)+v[2][i]*u)*w;}));
      });
      return out;
    }
    function lift(v,x,y,z){return v.map(function(a){return [a[0]+x,a[1]+y,a[2]+z];});}
    function paint(v,section){
      var lo=section===0?.025:.525, hi=section===0?.475:.975;
      var coords=[[lo,.035],[hi,.035],[hi,.965],[lo,.965]];
      [0,1,2,0,2,3].forEach(function(i){decalPos.push.apply(decalPos,v[i]);uv.push.apply(uv,coords[i]);});
    }
    function box(x0,y0,z0,x1,y1,z1,c) {
      quad([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],tone(c,.85),c);
      quad([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],tone(c,.80),tone(c,.9));
      quad([x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],tone(c,.80),tone(c,.9));
      quad([x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],tone(c,.85),c);
      quad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],tint(c,cream,.10));
    }
    // Closed octagonal cross-sections, slightly narrower at the nose and tail.
    var sections=[
      [-2.49,.89,.76,.87,.79],[-2.25,.94,.87,.94,.87],[-1.58,.99,.87,.96,.89],
      [-.93,.89,.83,.94,.84],[.88,.84,.83,.94,.84],[1.56,.81,.88,.96,.89],
      [2.26,.72,.84,.91,.85],[2.46,.63,.77,.83,.77]
    ].map(function(a){
      var z=a[0], y=a[1], roof=a[2], max=a[3], low=a[4];
      return [[-low,.23,z],[-max,.45,z],[-max,y-.13,z],[-roof,y,z],
              [roof,y,z],[max,y-.13,z],[max,.45,z],[low,.23,z]];
    });
    for(var i=1;i<sections.length;i++) {
      var a=sections[i-1], b=sections[i];
      for(var j=0;j<8;j++){
        var j1=(j+1)%8, k=j===3?1.06:(j===2||j===4)?.93:(j===1||j===5)?.75:.54;
        quad(a[j],a[j1],b[j1],b[j],tone(p,k));
      }
    }
    function close(a){ for(var j=1;j<7;j++) {vertex(a[0],tone(p,.83));vertex(a[j],tone(p,.83));vertex(a[j+1],tone(p,.83));} }
    close(sections[0]);close(sections[7]);
    // Separation between colour blocks follows the actual side panels.
    [-1,1].forEach(function(sign){
      var a=sign>0?[6,5]:[1,2];
      for(var i=1;i<sections.length;i++){
        var q=lift([sections[i-1][a[0]],sections[i][a[0]],sections[i][a[1]],sections[i-1][a[1]]],.005*sign,0,0);
        plane(patch(q,0,.06,1,.40),tone(s,.93));
        plane(patch(q,0,.44,1,.50),tone(s,1.3));
      }
      var z1=sign===1?.59:-.69,z2=sign===1?-.69:.59;
      paint([[sign*.948,.48,z1],[sign*.948,.48,z2],[sign*.948,.76,z2],[sign*.948,.76,z1]],0);
    });
    // Painted hood stripe and sloped body-colour trunk detailing.
    [[5,6],[6,7],[0,1],[1,2]].forEach(function(ids){
      var a=sections[ids[0]],b=sections[ids[1]];
      var q=lift([a[3],a[4],b[4],b[3]],0,.007,0);
      plane(patch(q,.28,0,.55,1),tone(s,.99));
      plane(patch(q,.60,0,.64,1),tone(s,1.25));
    });
    // Sloping greenhouse, tinted panes, and painted steel pillars.
    var y0=.96, y1=1.36, fw=.73, rw=.65;
    var roof=[[-rw,y1,-.82],[rw,y1,-.82],[rw,y1,.34],[-rw,y1,.34]];
    plane(roof,tone(p,1.10));
    function glass(q,offset,side){
      var dark=new T.Color(0x203b53), light=new T.Color(0x9cc4d5);
      plane(q,tone(p,.84));
      var v=lift(patch(q,.065,.09,.935,.91),offset[0],offset[1],offset[2]);
      quad(v[0],v[1],v[2],v[3],dark,tint(dark,light,.72));
      if(side){
        plane(lift(patch(v,.54,0,.605,1),offset[0],offset[1],offset[2]),tone(p,.72));
      }else{
        [.25,.72].forEach(function(i){
          plane(lift(patch(v,i,0,i+.034,1),offset[0],offset[1],offset[2]),tint(dark,silver,.84));
        });
      }
      plane(lift(patch(v,.04,.48,.95,.56),offset[0],offset[1],offset[2]),tint(dark,light,.62));
    }
    glass([[-fw,y0,-1.62],[fw,y0,-1.62],roof[1],roof[0]],[0,.008,-.006],false);
    glass([[fw,.85,1.03],[-fw,.85,1.03],roof[3],roof[2]],[0,.009,.006],false);
    glass([[fw,y0,-1.62],[fw,.85,1.03],roof[2],roof[1]],[.009,0,0],true);
    glass([[-fw,.85,1.03],[-fw,y0,-1.62],roof[0],roof[3]],[-.009,0,0],true);
    paint([[.46,y1+.007,-.73],[-.46,y1+.007,-.73],[-.46,y1+.007,.28],[.46,y1+.007,.28]],0);
    // Flat sheet-metal bumper, deep valance, separate tail-lamp clusters.
    box(-.84,.255,-2.53,.84,.40,-2.39,silver);
    box(-.78,.40,-2.515,.78,.62,-2.48,black);
    box(-.74,.65,-2.517,.74,.80,-2.48,tone(s,.67));
    [-1,1].forEach(function(sign){
      var f=Math.min(sign*.52,sign*.77), h=Math.max(sign*.52,sign*.77);
      box(f,.445,-2.54,h,.584,-2.51,new T.Color(0x992d21));
      box(f+.023,.515,-2.548,h-.023,.554,-2.536,new T.Color(0xff5338));
      box(f+.030,.47,-2.547,h-.030,.485,-2.534,new T.Color(0xffa45a));
      box(sign*.58-.04,.91,-2.39,sign*.58+.04,1.06,-2.26,tone(s,.77));
    });
    box(-.88,1.045,-2.47,.88,1.095,-2.25,s);
    box(-.87,1.088,-2.45,.87,1.105,-2.35,tone(s,1.25));
    paint([[.46,.65,-2.529],[-.46,.65,-2.529],[-.46,.80,-2.529],[.46,.80,-2.529]],1);
    // A restrained front grille visible in replay/other cameras.
    box(-.67,.43,2.447,.67,.54,2.477,black);
    for(var i=-2;i<=2;i++)box(i*.19-.041,.46,2.477,i*.19+.041,.477,2.482,tone(silver,.5));
    [-1,1].forEach(function(sign){box(sign*.69-.10,.54,2.446,sign*.69+.10,.60,2.473,cream);});

    function geometry(positions,attribute,values,size){
      var geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setAttribute(attribute,new T.Float32BufferAttribute(values,size));
      geo.computeVertexNormals();
      return geo;
    }
    var c=document.createElement('canvas');c.width=256;c.height=128;
    var ctx=c.getContext('2d');
    ctx.fillStyle='#ffdd72';ctx.fillRect(7,8,114,112);
    ctx.strokeStyle='#1a1b28';ctx.lineWidth=7;ctx.strokeRect(12,13,104,102);
    ctx.fillStyle='#191d2c';ctx.font='italic 900 79px system-ui, sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(number),63,65,90);
    ctx.fillStyle='#fff0c1';ctx.font='italic 900 39px system-ui, sans-serif';
    ctx.fillText('CANYON',192,50,118);
    ctx.fillStyle='#f0bd63';ctx.font='bold 14px system-ui, sans-serif';ctx.fillText('MOTOR TEAM',192,83,113);
    var texture=new T.CanvasTexture(c);
    // Two batches replace seven original body meshes. Original wheels and ground shadow stay.
    var painted=new T.Mesh(geometry(pos,'color',col,3),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
    var numbers=new T.Mesh(geometry(decalPos,'uv',uv,2),new T.MeshBasicMaterial({map:texture,alphaTest:.42,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));
    var source=body.children.slice();
    [0,1,2,3,4,9,10].forEach(function(i){body.remove(source[i]);});
    body.add(painted,numbers); body.userData.canyonStockcar=true;
    return car;
  }
  scope.CanyonArt=scope.CanyonArt||{};
  scope.CanyonArt.detailCar=detailCar;
})(typeof globalThis !== 'undefined' ? globalThis : this);
