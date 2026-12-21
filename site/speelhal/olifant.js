/* Gedeelde, decoratieve Speelhal-mascotte. Silhouet uit Daytona Modern. */
(() => {
'use strict';
function olifant(g, x, y, grootte) {
 // Cream silhouette, turquoise ear, and the upward curling trunk from the Oefenlab mascot.
 g.save();
 g.translate(x, y);
 g.scale(grootte / 160, grootte / 160);
 g.translate(-80, -70);
 g.lineCap = 'round'; g.lineJoin = 'round';
 g.fillStyle='#fff5e3';g.strokeStyle='#16253f';g.lineWidth=7;
 g.beginPath();
 g.moveTo(20,110);g.quadraticCurveTo(13,93,22,69);
 g.bezierCurveTo(28,52,47,45,65,48);
 g.bezierCurveTo(68,31,86,24,101,29);
 g.quadraticCurveTo(114,32,118,46);
 g.bezierCurveTo(123,59,135,58,139,49);
 g.quadraticCurveTo(142,43,139,35);
 g.lineTo(150,33);
 g.quadraticCurveTo(155,57,139,68);
 g.quadraticCurveTo(129,75,117,72);
 g.quadraticCurveTo(109,79,99,77);
 g.quadraticCurveTo(96,90,100,95);
 g.quadraticCurveTo(110,100,113,113);
 g.lineTo(95,115);g.lineTo(87,101);g.lineTo(79,98);
 g.lineTo(74,114);g.lineTo(60,114);g.lineTo(65,99);
 g.quadraticCurveTo(47,104,39,100);g.lineTo(32,114);
 g.lineTo(20,114);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(21,77);g.quadraticCurveTo(17,92,8,98);g.stroke();
 g.fillStyle='#70dacf';
 g.beginPath();g.moveTo(91,49);
 g.bezierCurveTo(79,32,63,38,64,55);
 g.bezierCurveTo(64,68,76,80,85,76);
 g.quadraticCurveTo(93,72,92,63);g.fill();g.stroke();
 g.fillStyle='#16253f';g.beginPath();g.arc(104,48,3.8,0,Math.PI*2);g.fill();
 g.lineWidth=3.7;g.beginPath();g.moveTo(113,69);g.quadraticCurveTo(116,72,122,73);g.stroke();
 // The ring supplies each sponsor's color; matching pixels make a little arcade trumpet.
 g.fillStyle='#ffe18a';g.fillRect(126,19,7,7);g.fillRect(139,12,8,8);g.fillRect(151,21,6,6);
 g.restore();
}
window.SpeelhalOlifant = olifant;
})();
