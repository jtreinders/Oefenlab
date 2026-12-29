// Een foute speler bij "Wie is vrij aanspeelbaar?" krijgt een reden uit hetzelfde model als het goede antwoord (#1508).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {passReden} from '../../../site/lo/sportbord.js';

const naam = id => `${id[0] === 'A' ? 'blauw' : 'oranje'} ${id.slice(1)}`;
for (const sport of ['voetbal', 'basketbal', 'handbal', 'hockey', 'korfbal']) {
  test(`${sport}: de reden noemt een tegenstander die de passlijn echt dichtzet`, async () => {
    const {vragen} = await import(`../../../site/lo/${sport}/inhoud.mjs`);
    const {bordVoor} = await import(`../../../site/lo/${sport}/bord.mjs`);
    let fouten = 0;
    for (const q of Object.values(vragen).flat().filter(q => q.type === 'speler' && q.toonLijnen)) {
      const actors = bordVoor(q.bord), van = q.toonLijnen, goed = q.goed(actors);
      for (const id of Object.keys(actors).filter(k => k !== 'bal' && k[0] === van[0] && k !== van && !goed.includes(k))) {
        const reden = passReden(actors, van, id, naam), t = 'B' + reden.match(/^oranje (\d+)/)[1];
        const alleen = {[van]: actors[van], [id]: actors[id], bal: actors.bal, [t]: actors[t]};
        assert.ok(!q.goed(alleen).includes(id), `${q.vraag} ${id}: ${reden}`);
        fouten++;
      }
      assert.match(passReden(actors, van, van, naam), /heeft zelf de bal/);
    }
    assert.ok(fouten > 0, 'er is minstens één foute keuze getest');
  });
}
