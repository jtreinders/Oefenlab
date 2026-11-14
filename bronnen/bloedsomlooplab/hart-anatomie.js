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
 {van:'bovenste-holle-ader',naar:'rechterboezem',via:null,bloed:'zuurstofarm',kanaal:'bovenste-holle-ader-instroom',pijl:'stroom-bovenste-holle-ader'},
 {van:'onderste-holle-ader',naar:'rechterboezem',via:null,bloed:'zuurstofarm',kanaal:'onderste-holle-ader-instroom',pijl:'stroom-onderste-holle-ader'},
 {van:'rechterboezem',naar:'rechterkamer',via:'tricuspidalis',bloed:'zuurstofarm',kanaal:null,pijl:'stroom-tricuspidalis'},
 {van:'rechterkamer',naar:'longslagader',via:'pulmonalisklep',bloed:'zuurstofarm',kanaal:'rechterkamer-uitstroom',pijl:'stroom-pulmonalis'},
 {van:'longaders',naar:'linkerboezem',via:null,bloed:'zuurstofrijk',kanaal:'longaders-instroom',pijl:'stroom-longaders'},
 {van:'linkerboezem',naar:'linkerkamer',via:'mitralis',bloed:'zuurstofrijk',kanaal:null,pijl:'stroom-mitralis'},
 {van:'linkerkamer',naar:'aorta',via:'aortaklep',bloed:'zuurstofrijk',kanaal:'linkerkamer-uitstroom',pijl:'stroom-aorta'}
].map(x=>Object.freeze(x)));
function uitgangen(van){return edges.filter(e=>e.van===van)}
function ingangen(naar){return edges.filter(e=>e.naar===naar)}
return Object.freeze({edges,uitgangen,ingangen});
});
