// Machineleesbare actuele contracten; optioneel vanuit een andere checkout.
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const root=path.resolve(process.argv[2]||'.');
const {catalog,styles,catalogCollections}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenhuis/config.mjs')));
const {outdoorProjects}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenhuis/estate-config.mjs')));
console.log(JSON.stringify({styles,collections:catalogCollections,items:[...catalog,...outdoorProjects]},null,2));
