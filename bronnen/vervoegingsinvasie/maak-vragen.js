// Maakt site/speelhal/vervoegingsinvasie/vragen.js (herkansingsvragen) met bronnen/speelhal/vragen-maken.js.
// Per bank apart, zodat elke vraag weet bij welke taal hij hoort (veld b). Gebruik: node bronnen/vervoegingsinvasie/maak-vragen.js
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), BANKEN = { frans: 'frans-grammatica', duits: 'duits-grammatica', engels: 'engels-grammatica' };
const uit = [];
for (const [taal, bank] of Object.entries(BANKEN)) {
  const tmp = path.join(os.tmpdir(), 'vi-' + bank + '.js');
  execFileSync('node', [path.join(ROOT, 'bronnen/speelhal/vragen-maken.js'), path.join(ROOT, 'site/toetslab/banken'), tmp, 'VI_TMP', bank], { stdio: 'inherit' });
  const lijst = JSON.parse(fs.readFileSync(tmp, 'utf8').replace(/^[\s\S]*?window\.VI_TMP = /, '').replace(/;\s*$/, ''));
  lijst.forEach(v => uit.push(Object.assign({ b: taal }, v)));
  fs.unlinkSync(tmp);
}
fs.writeFileSync(path.join(ROOT, 'site/speelhal/vervoegingsinvasie/vragen.js'),
  `/* Gemaakt met bronnen/vervoegingsinvasie/maak-vragen.js (via bronnen/speelhal/vragen-maken.js) uit de Oefentoetsen-banken (${Object.values(BANKEN).join(', ')}). Veld b = taal. Niet met de hand aanpassen. */\nwindow.VI_VRAGEN = ` + JSON.stringify(uit) + ';\n');
console.log(uit.length, 'vragen in totaal');
