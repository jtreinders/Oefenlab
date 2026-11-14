/* Anatomische verbindingen voor de hartmodel-ontwerpstudie.
 * Expliciet model voor controles en toekomstige animatie.
 * De geometrie van de SVG moet onafhankelijk visueel worden gevalideerd.
 */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.HartAnatomie=api;
})(typeof globalThis!=='undefined'?globalThis:null,function(){
'use strict';
const edges=Object.freeze([
 {van:'bovenste-holle-ader',naar:'rechterboezem',via:null,bloed:'zuurstofarm'},
 {van:'onderste-holle-ader',naar:'rechterboezem',via:null,bloed:'zuurstofarm'},
 {van:'rechterboezem',naar:'rechterkamer',via:'tricuspidalis',bloed:'zuurstofarm'},
 {van:'rechterkamer',naar:'longslagader',via:'pulmonalisklep',bloed:'zuurstofarm'},
 {van:'longaders',naar:'linkerboezem',via:null,bloed:'zuurstofrijk'},
 {van:'linkerboezem',naar:'linkerkamer',via:'mitralis',bloed:'zuurstofrijk'},
 {van:'linkerkamer',naar:'aorta',via:'aortaklep',bloed:'zuurstofrijk'}
].map(x=>Object.freeze(x)));
function uitgangen(van){return edges.filter(e=>e.van===van)}
function ingangen(naar){return edges.filter(e=>e.naar===naar)}
return Object.freeze({edges,uitgangen,ingangen});
});
