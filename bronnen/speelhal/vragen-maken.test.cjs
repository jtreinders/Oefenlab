const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const script = path.join(__dirname, 'vragen-maken.js');
const banken = path.resolve(__dirname, '../../site/toetslab/banken');

test('CLI vindt bronbanken en gebruikt de bestandsnaam als sleutel', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'speelhal-vragen-'));
  try {
    function maak(...ids) {
      const uitvoer = path.join(temp, 'vragen.js');
      execFileSync(process.execPath, [script, banken, uitvoer, 'VRAGEN', ...ids]);
      const venster = {};
      vm.runInNewContext(fs.readFileSync(uitvoer, 'utf8'), { window: venster });
      assert.ok(venster.VRAGEN.length > 0, ids.join(', '));
      return JSON.parse(JSON.stringify(venster.VRAGEN));
    }
    const scheiden = maak('vmbo-scheidingslab');
    const stoffen = maak('stoffenlab');
    assert.deepEqual(maak('vmbo-scheidingslab', 'stoffenlab'), [...scheiden, ...stoffen]);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
