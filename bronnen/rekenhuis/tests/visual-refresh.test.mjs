import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { catalog, product } from '../../../site/wiskunde/rekenhuis/config.mjs';
import { fits, footprint, place } from '../../../site/wiskunde/rekenhuis/world.mjs';
import { resolveVisual } from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import { buy } from '../../../site/wiskunde/rekenhuis/shop.mjs';
import { exportGame, importGame, newGame } from '../../../site/wiskunde/rekenhuis/storage.mjs';

const root = new URL('../../../site/wiskunde/rekenhuis/', import.meta.url);
const updatedPrefix = 'assets/production-refresh/';
const catalogContract = {
  'cozy-nature': {
    chair: [5, 1, 1], desk: [12, 2, 1], plant: [4, 1, 1], bed: [15, 1, 2],
    cabinet: [9, 2, 1], lamp: [6, 1, 1], sofa: [18, 2, 1],
    rug: [7, 3, 2, 'floor'], 'side-table': [6, 1, 1], 'wall-art': [8, 2, 1, 'wall'],
  },
  'hardcore-gaming': {
    'gaming-desk': [18, 2, 1], 'gaming-chair': [14, 1, 1], 'gaming-pc': [19, 1, 1],
    'gaming-monitors': [20, 2, 1], 'gaming-headset': [8, 1, 1],
    'gaming-cabinet': [15, 2, 1], 'gaming-led': [9, 1, 1], 'gaming-rig': [24, 2, 2],
    'gaming-sofa': [18, 2, 1], 'gaming-wall-art': [10, 2, 1, 'wall'],
  },
};
const keepLegacy = new Set(['gaming-monitors', 'gaming-headset']);
const ids = Object.values(catalogContract).flatMap(Object.keys);
const refreshed = ids.filter(id => !keepLegacy.has(id));
const legacy = (item, r) => ({ href: item.visual.views[r], size: item.visual.size, anchor: item.visual.anchor });

test('all twenty original products retain their price, footprint, layer and legal rotations', () => {
  for (const [style, expected] of Object.entries(catalogContract)) {
    assert.deepEqual(catalog.filter(x => x.assetVersion === 2 && x.style === style).map(x => x.id).sort(), Object.keys(expected).sort(), style);
    for (const [id, [price, width, depth, layer = 'furniture']] of Object.entries(expected)) {
      const item = product(id);
      assert.deepEqual([item.price, item.width, item.depth, item.layer], [price, width, depth, layer], id);
      assert.deepEqual(item.rotations, layer === 'wall' ? [0, 3] : [0, 1, 2, 3], id);
      for (const r of item.rotations) {
        assert.deepEqual(footprint(item, r), r % 2 ? [depth, width] : [width, depth], `${id} rotation ${r}`);
      }
    }
  }
  assert.equal(product('gaming-bed'), undefined);
  assert.equal(product('gaming-rug'), undefined);
});

test('each legal rotation of the 18 refreshed products resolves to its own packaged WebP', () => {
  const count = { files: 0 };
  for (const id of refreshed) {
    const item = product(id);
    const paths = new Set();
    const images = new Set();
    for (const r of item.rotations) {
      const v = resolveVisual(item, r);
      assert.deepEqual(resolveVisual(item, r, 'standard'), v);
      assert.ok(v.href.startsWith(updatedPrefix), `${id} ${r}: ${v.href}`);
      assert.match(v.href, new RegExp(`-${r}\\.webp$`), id);
      assert.ok(Number.isFinite(v.size.width) && v.size.width > 0, id);
      assert.ok(Number.isFinite(v.size.height) && v.size.height > 0, id);
      assert.ok(Number.isFinite(v.anchor.x) && Number.isFinite(v.anchor.y), id);
      const data = readFileSync(new URL(v.href, root));
      assert.equal(data.subarray(0, 4).toString(), 'RIFF', v.href);
      assert.equal(data.subarray(8, 12).toString(), 'WEBP', v.href);
      paths.add(v.href);
      images.add(createHash('sha256').update(data).digest('hex'));
      count.files++;
    }
    assert.equal(paths.size, item.rotations.length, `${id} must use a separate path per rotation`);
    // Symmetric objects can render identically at opposite angles.
    if (item.width !== item.depth || item.layer === 'wall') {
      assert.ok(images.size >= 2, `${id} must not ship the same artwork at every angle`);
    }
  }
  assert.equal(count.files, 68);
});

test('explicit trials still take their old visual paths and unrelated products are unaffected', () => {
  for (const id of ids) {
    const item = product(id);
    for (const r of item.rotations) {
      if (item.style === 'cozy-nature') {
        assert.deepEqual(resolveVisual(item, r, 'cozy-trial'), {
          ...legacy(item, r), href: `assets/cozy-trial/${item.asset}-${r}.svg`,
        }, id);
      } else {
        assert.deepEqual(resolveVisual(item, r, 'gaming-trial'), legacy(item, r), id);
      }
    }
  }
  const gardenPath = product('garden-path');
  assert.equal(resolveVisual(gardenPath, 0, 'cozy-trial').href, 'assets/cozy-trial/cozy-garden-path-0.svg');
  for (const id of ['garden-bench', 'garden-tree']) {
    const item = product(id);
    for (const r of item.rotations) assert.deepEqual(resolveVisual(item, r, 'fallback'), legacy(item, r), id);
  }
});

test('monitors and headset stay independently purchasable; only the desk gets its refreshed asset', () => {
  const ids = ['gaming-desk', 'gaming-monitors', 'gaming-headset'];
  assert.equal(new Set(ids.map(id => product(id).id)).size, 3);
  const state = { coins: 46, spentCoins: 0, inventory: [] };
  for (const id of ids) buy(state, id, `owned-${id}`);
  assert.equal(state.coins, 0);
  assert.equal(state.spentCoins, 46);
  assert.deepEqual(state.inventory.map(x => x.catalogId), ids);
  assert.ok(resolveVisual(product(ids[0]), 0).href.startsWith(updatedPrefix));
  for (const id of ids.slice(1)) {
    const item = product(id);
    for (const r of item.rotations) {
      assert.deepEqual(resolveVisual(item, r), legacy(item, r), id);
    }
  }
});

test('a saved room resolves refreshed and unrefreshed inventory without rewriting placements', () => {
  const fromSave = JSON.parse(JSON.stringify({
    balance: 53,
    world: { rooms: [{ id: 'existing', x: 0, y: 0, width: 6, depth: 6 }], doors: [] },
    inventory: [
      { id: 'owned-bed', catalogId: 'bed', placement: { roomId: 'existing', x: 0, y: 1, rotation: 0 } },
      { id: 'owned-desk', catalogId: 'gaming-desk', placement: { roomId: 'existing', x: 3, y: 2, rotation: 1 } },
      { id: 'owned-art', catalogId: 'wall-art', placement: { roomId: 'existing', x: 0, y: 2, rotation: 3 } },
      { id: 'stored-headset', catalogId: 'gaming-headset', placement: null },
    ],
  }));
  const before = structuredClone(fromSave);
  for (const row of fromSave.inventory) {
    const item = product(row.catalogId);
    if (!row.placement) {
      assert.equal(resolveVisual(item).href, item.visual.views[0]);
      continue;
    }
    const { roomId, x, y, rotation } = row.placement;
    assert.ok(fits(fromSave, row, roomId, x, y, rotation));
    assert.ok(resolveVisual(item, rotation).href.startsWith(updatedPrefix));
  }
  assert.deepEqual(fromSave, before);
  place(fromSave, 'owned-desk', 'existing', 3, 2, 2);
  assert.ok(resolveVisual(product('gaming-desk'), fromSave.inventory[1].placement.rotation).href.endsWith('-2.webp'));
  assert.deepEqual(fromSave.inventory[3], before.inventory[3]);
  assert.equal(fromSave.balance, before.balance);
});

test('a schema-v1 export still migrates with original ownership, coins and rotation intact', () => {
  const { profile, startCoins, coins, spentCoins, earnedCoins, boosters, world, receipts, mastered, inventory } = newGame();
  const original = {
    schemaVersion: 1, profile, startCoins, coins, spentCoins, earnedCoins, boosters,
    world, receipts, mastered, inventory,
  };
  buy(original, 'bed', 'bed-from-v1');
  buy(original, 'gaming-headset', 'headset-from-v1');
  place(original, 'bed-from-v1', original.world.rooms[0].id, 1, 2, 1);
  const oldExport = JSON.stringify(original);
  const migrated = importGame(oldExport);
  assert.equal(migrated.schemaVersion, 6);
  assert.equal(migrated.coins, 2);
  assert.equal(migrated.spentCoins, 23);
  assert.deepEqual(migrated.inventory, original.inventory);
  const bed = migrated.inventory[0];
  const refreshedBed = resolveVisual(product(bed.catalogId), bed.placement.rotation);
  assert.ok(refreshedBed.href.startsWith(updatedPrefix));
  assert.ok(refreshedBed.href.endsWith('-1.webp'));
  assert.deepEqual(importGame(exportGame(migrated)).inventory, original.inventory);
});
