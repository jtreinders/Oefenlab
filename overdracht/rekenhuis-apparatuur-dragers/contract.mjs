// Onderzoekscontract, wordt nergens door de site geïmporteerd.
import {importGame,exportGame} from '../../site/wiskunde/rekenhuis/storage.mjs';
export function migrate(raw){
 const data=typeof raw==='string'?JSON.parse(raw):structuredClone(raw);
 const proposal=data.supportVersion===1?{supportVersion:1,game:importGame(JSON.stringify(data.game)),supports:data.supports}:{supportVersion:1,game:importGame(JSON.stringify(data)),supports:[]};
 validate(proposal);return proposal;
}
export function validate(p){
 importGame(exportGame(p.game));if(p.supportVersion!==1||!Array.isArray(p.supports))throw Error('Versie of relaties ongeldig.');
 const inventory=new Map();for(const i of p.game.inventory){if(inventory.has(i.id))throw Error('Dubbel bezit-ID.');inventory.set(i.id,i);}
 const children=new Set(),slots=new Set();
 for(const link of p.supports){const child=inventory.get(link.childId),parent=inventory.get(link.parentId),slot=link.parentId+':'+child?.catalogId;
  if(!child||!parent||parent.catalogId!=='gaming-desk'||!parent.placement||child.placement||!['gaming-monitors','gaming-headset'].includes(child.catalogId)||children.has(link.childId)||slots.has(slot)||!Number.isInteger(link.rotation)||link.rotation<0||link.rotation>3)throw Error('Relatie ongeldig.');
  children.add(link.childId);slots.add(slot);
 }
 return p;
}
