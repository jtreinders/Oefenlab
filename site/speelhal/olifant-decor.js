/* Static arcade mascot art for named Sports venues and Outlabrun; no game state. */
(function(scope){
'use strict';
const cache={};
const kleuren={paraboolpunt:'#ff9954',korfkoorts:'#57efc3',cirkelduik:'#87c5ff'};
function olifant(g,x,y,w,h,accent){
 g.save();g.translate(x,y);g.scale(w/166,h/120);
 g.fillStyle='#fff4de';g.strokeStyle='#14223e';g.lineWidth=7;g.lineJoin='round';g.lineCap='round';
 g.beginPath();g.moveTo(20,110);g.quadraticCurveTo(13,93,22,69);
 g.bezierCurveTo(28,52,47,45,65,48);g.bezierCurveTo(68,31,86,24,101,29);
 g.quadraticCurveTo(114,32,118,46);g.bezierCurveTo(123,59,135,58,139,49);
 g.quadraticCurveTo(142,43,139,35);g.lineTo(150,33);
 g.quadraticCurveTo(155,57,139,68);g.quadraticCurveTo(129,75,117,72);
 g.quadraticCurveTo(109,79,99,77);g.quadraticCurveTo(96,90,100,95);
 g.quadraticCurveTo(110,100,113,113);g.lineTo(95,115);g.lineTo(87,101);g.lineTo(79,98);
 g.lineTo(74,114);g.lineTo(60,114);g.lineTo(65,99);g.quadraticCurveTo(47,104,39,100);g.lineTo(32,114);
 g.lineTo(20,114);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(21,77);g.quadraticCurveTo(17,92,8,98);g.stroke();
 g.fillStyle='#70dacf';g.beginPath();g.moveTo(91,49);
 g.bezierCurveTo(79,32,63,38,64,55);g.bezierCurveTo(64,68,76,80,85,76);
 g.quadraticCurveTo(93,72,92,63);g.fill();g.stroke();
 g.fillStyle='#14223e';g.beginPath();g.arc(104,48,3.8,0,Math.PI*2);g.fill();
 g.lineWidth=3.7;g.beginPath();g.moveTo(113,69);g.quadraticCurveTo(116,72,122,73);g.stroke();
 g.fillStyle=accent;g.fillRect(126,19,7,7);g.fillRect(139,12,8,8);g.fillRect(151,21,6,6);
 g.restore();
}
function beeld(key,w,h,draw){
 if(cache[key])return cache[key];
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');draw(g,w,h);return (cache[key]=c);
}
function bord(g,sport,x,y,w,h){
 const accent=kleuren[sport];if(!accent)return;
 const c=beeld(sport,360,104,(b,sw,sh)=>{
  b.fillStyle='#11162f';b.fillRect(0,0,sw,sh);
  b.fillStyle=accent;b.fillRect(0,0,sw,5);b.fillRect(0,sh-5,sw,5);
  b.fillStyle='#ffffff0f';for(let i=0;i<5;i++){
   const k=118+i*36;b.beginPath();b.moveTo(k,5);b.lineTo(k+14,5);b.lineTo(k-17,99);b.lineTo(k-31,99);b.fill();
  }
  olifant(b,11,0,111,90,accent);
  b.fillStyle='#fff5e3';b.font='italic 900 39px system-ui, sans-serif';b.textAlign='left';b.textBaseline='middle';
  b.fillText('OEFENLAB',126,43,220);
  b.fillStyle=accent;b.font='800 24px system-ui, sans-serif';b.fillText('jtreinders.nl',128,76,216);
 });
 g.drawImage(c,x,y,w,h);
}
function standbeeld(begin){
 const key=begin?'startbeeld':'controlebeeld';
 const c=beeld(key,330,300,(b,w,h)=>{
  const accent=begin?'#ffca55':'#5cf5df';
  b.fillStyle='#10203966';b.beginPath();b.ellipse(167,284,138,15,0,0,Math.PI*2);b.fill();
  b.fillStyle='#263552';b.fillRect(44,249,245,40);
  b.fillStyle='#465782';b.fillRect(38,246,256,11);
  b.fillStyle=accent;b.fillRect(48,283,237,5);
  for(let i=0;i<11;i++){b.fillStyle=i%2?'#203354':accent;b.fillRect(52+i*22,259,16,5);}
  olifant(b,8,-2,315,264,accent);
 });
 return {c,wereldH:3200,wereldB:3520}; // exact dezelfde hoogte als de gewone Outlabrun-boom
}
scope.SpeelhalOlifant={bord,standbeeld};
})(window);
