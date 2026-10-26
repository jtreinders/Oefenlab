import {compareStorage} from "./energie-vergelijken.mjs";
export const APPLICATIONS=Object.freeze([
 {id:"light",title:"Draagbare toepassing",question:"Welke opslagvariant geeft bij gelijke behoefte aan teruggeleverde energie de kleinste benodigde massa?",metric:"specificMJkg",best:"b",explanation:"Vergelijk MJ/kg: opslag B levert de meeste bruikbare energie per kilogram."},
 {id:"volume",title:"Beperkte inbouwruimte",question:"Welke opslagvariant vraagt bij gelijke behoefte aan teruggeleverde energie het kleinste volume?",metric:"volumetricMJL",best:"c",explanation:"Vergelijk MJ/L: opslag C levert de meeste bruikbare energie per liter."},
 {id:"loss",title:"Minimale omzettingsverliezen",question:"Welke opslagvariant geeft bij dezelfde ingevoerde 10 MJ de meeste energie terug?",metric:"efficiencyPercent",best:"a",explanation:"Vergelijk rendement: opslag A geeft 80% van de toegevoerde energie terug."}
]);
export function assessApplication(id,selection){
 const task=APPLICATIONS.find(x=>x.id===id);if(!task)throw new RangeError("Onbekende keuzeopdracht.");
 const ranked=compareStorage().slice().sort((a,b)=>b[task.metric]-a[task.metric]);
 const best=ranked[0]; const correct=selection===best.id;
 return {correct,feedback:correct?task.explanation:"Controleer welke grootheid in de vraag centraal staat. "+task.explanation,best:best.id};
}
