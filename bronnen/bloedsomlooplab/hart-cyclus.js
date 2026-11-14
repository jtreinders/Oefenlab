/* Schematisch hartslagmodel voor prototype, niet klinisch gevalideerd.
 * Tijd in ms, cyclus 800 ms. Eén bron voor klepstanden, fase en elektrische signalen.
 */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.HartCyclus=api;
})(typeof globalThis!=='undefined'?globalThis:null,function(){
'use strict';
const PERIOD=800;
function toestand(input){
  const t=((Number(input)%PERIOD)+PERIOD)%PERIOD;
  if(!Number.isFinite(t))throw new TypeError('Tijd moet eindig zijn');
  const boezemcontractie=t>=130&&t<300;
  const kamercontractie=t>=300&&t<585;
  const isovolumetrischContractie=t>=300&&t<385;
  const uitdrijving=t>=385&&t<585;
  const isovolumetrischRelaxatie=t>=585&&t<685;
  const avOpen=t<300||t>=685;
  const slagaderOpen=uitdrijving;
  const fase=t<130?'Algemene diastole':t<300?'Boezemsystole':t<385?'Isovolumetrische kamercontractie':t<585?'Kameruitdrijving':t<685?'Isovolumetrische kamerrelaxatie':'Algemene diastole';
  const elektrisch=t>=60&&t<130?'P-top: elektrische activatie boezems':t>=295&&t<380?'QRS: elektrische activatie kamers':t>=590&&t<710?'T-top: elektrische repolarisatie kamers':'Geen gemarkeerde elektrische gebeurtenis';
  return Object.freeze({t,fase,elektrisch,boezemcontractie,kamercontractie,isovolumetrischContractie,uitdrijving,isovolumetrischRelaxatie,avOpen,slagaderOpen});
}
return Object.freeze({PERIOD,toestand});
});
