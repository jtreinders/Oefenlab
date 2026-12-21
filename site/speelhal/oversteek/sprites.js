/* Sprite artwork is used only in Modern. Transparent cutouts leave the
   collision strip, lights and safe lanes drawn by the game. */
(() => {
  const keys=['car','van','truck','bus','boat','log','train','tree','stone'];
  const images=Object.fromEntries(keys.map(key=>{
    const im=new Image();
    im.decoding='async';
    im.src='asset/modern/'+key+'.webp';
    return [key,im];
  }));
  function paint(g,key,ax,ay,w,h,direction=1,hue=0,sloped=false){
    const im=images[key];
    if(!im?.complete||!im.naturalWidth)return false;
    g.save();
    g.translate(ax,ay);
    // Flip in a straightened lane, then restore the lane’s tilt.
    // A plain horizontal flip would make traffic point across the road.
    if(direction<0){
      const k=sloped?.235:0;
      g.transform(-1,-2*k,0,1,0,0);
    }
    if(hue)g.filter='hue-rotate('+hue+'deg)';
    const drawnH=Math.min(h,w*im.naturalHeight/im.naturalWidth);
    g.drawImage(im,-w/2,-drawnH,w,drawnH);
    g.restore();
    return true;
  }
  window.OversteekSprites=Object.freeze({ paint });
})();
