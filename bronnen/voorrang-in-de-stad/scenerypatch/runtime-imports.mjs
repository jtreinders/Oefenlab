// Parseer uitsluitend broncode als ES-module. Geen link/evaluatie/import van die code.
import { readFileSync } from 'node:fs';
import { SourceTextModule } from 'node:vm';
const bronnen=JSON.parse(readFileSync(0,'utf8'));
const imports={};
for(const [naam,bron] of Object.entries(bronnen)){
  // Dynamische imports vallen buiten de vaste, statische URL-closure. Ook
  // verdachte tokens in strings/commentaar blokkeren conservatief een nieuwe vrijgave.
  if(/\bimport(?:[\s\uFEFF]|\/\*[\s\S]*?\*\/|\/\/[^\r\n\u2028\u2029]*(?:\r\n|[\r\n\u2028\u2029]))*\(/u.test(bron))
    throw new Error('Dynamische runtime-import niet beoordeeld: '+naam);
  const module=new SourceTextModule(bron,{identifier:naam});
  imports[naam]=module.moduleRequests.map(r=>{
    if(r.phase!=='evaluation'||Object.keys(r.attributes).length!==0)
      throw new Error('Onbeoordeelde runtime-importsoort: '+naam);
    return r.specifier;
  });
}
process.stdout.write(JSON.stringify(imports));
