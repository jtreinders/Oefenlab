# Optional immutable scenery, runtime contract (scenery-v1)

This source-only runtime PR changes the shared app.js, beeld.js, gebouwen.js and adds scenery.js. It includes the backwards-compatible V2 roof-only renderer and V3 garden materials from #2797/#2800; no card binaries, marker, atlas, deployment workflow, credentials, or live map edits. The existing city-patch publication for Parkweg/randblokken (#2799) must finish and be verified on its existing runtime fingerprint before releasing this runtime. Separate guarded scenery publication has its own source/artifact PR.

## Marker and pin
For only the three predefined cities, fetch exactly once per document session:
`/voorrang-in-de-stad/scenery/<slug>/actief.json`, with cache no-store, same origin, no redirects, 5s deadline, ≤16KiB. Exact JSON keys:
- schema: `oefenlab-scenery-actief-v1`; compat: `scenery-v1`; slug: exact allowlisted city.
- status: `actief` or `basis`.
- release_id: lowercase 64-hex digest in active, null in basis.
- parent_marker_sha256: null or lowercase 64-hex digest.
- basis_net_sha256 and basis_wegdek_sha256: lowercase 64-hex actual compressed base-file digests in active, null in basis.
- assets: empty for basis; exact per-city mapping for active, no extra/missing keys. Each asset has exactly release_id (lowercase 64-hex, may be immutable earlier release in cumulative mapping), sha256 (lowercase 64-hex), bytes (positive safe integer, per-key limit).
- Groningen requires `gebouwen.bin` (8MiB limit) and `gebouwen/magnusstraat-dakatlas.webp` (2MiB). Amsterdam exactly `kaart/2_3.bin` (32MiB), Utrecht exactly `kaart/1_2.bin` (32MiB). Total ≤40MiB. Supporting a known key in the reader **does not authorize any publisher profile or activation**. New asset classes/keys must be added explicitly; no generic URL/path parameter.

All asset URLs are computed from the trusted game module root, known city/key, and hex release ID: `scenery/<slug>/releases/<asset-release-id>/<key>`. Content-length/stream bytes bounded, exact decompressed HTTP asset bytes SHA-256 verified with WebCrypto, 20 s deadline each. App reads compressed legacy net/wegdek only once for a candidate, checks both actual digests before fetching any overlay, and pins those exact compressed bytes to the chosen city when active. The rest of the map base remains untouched. Full overlay prefetched and validated before the first tile load. Whole four-member 1km package is selected before the existing native member splitter; exact members, offsets, gzip and picture headers validated. Only one version per city session, including failures; an updated marker is seen after reload. Only selected city's data requested. No marker, old browser, wrong renderer generation, old base mismatch, timeout, malformed marker, any missing/malformed/hash-mismatching asset → full legacy basis, no partial overlay, no retry/poll midride.

## Runtime compatibility, atlas, LOD
New app checks the actual loaded Beeld and transitive Gebouwen class compat getters. Old cached app or either old renderer uses fully legacy data; no import of a new named export from old renderer files. The new scenery module must be available before app bytes are deployed. Normal publication uploads dependencies before entrypoint, and must verify exact runtime fingerprint. Old clients never receive modified legacy assets.

Groningen optional buildings are parsed with bounded gzip and validated shape/draw buffers and atlas association. Atlas verified bytes decoded before activation, served to TextureLoader only from local Blob URL. No root atlas second fetch. Blob URL pinned for document (38.5 KiB current); shared atlas material/texture loaded once per active LOD, disposed when last group unloads; may reload from pinned Blob. Invisible original roof triangles remain in terrain-ray checks, original façades untouched. Legacy building masks retained. Each Beeld city change gets new tile map/cache; late previous generation cannot dispose/delete a new tile and stale image textures are freed. City load generation prevents old A→B→A responses overwriting current city.

## Tests and limits
```sh
node --test bronnen/voorrang-in-de-stad/runtime/scenery.test.mjs
```
46 unit cases plus exact off-line real candidate asset checks. Independent Chromium WebGL integration, actual user entry, real native route/pin/game rendering (local secure simulated origin, no production requests). Current legacy Groningen net 1aefe… and planned guarded #2799 exact after-net 65a… tested; runtime does not activate against an unapproved mismatched compressed base. Native 390/1280 switch route + marker changes while driving and rapid multiple city switches; exact 4/4 members for Utrecht/Amsterdam, no legacy overridden bundle fetch; atlas actual shared Blob, 7 V3 LOD groups dispose/reload. Old app/renderer/mixed caches and failing atlas/pack/basis/marker fall all the way to legacy. No physical device/FPS/memory performance claim. Additional detailed full route comparisons recorded separately. Test markers use dummy repeated-hex release IDs in fixture only, NOT production release IDs; never publish them.

Source PR is not release approval. A scenery deployment must publish immutable bytes, verify exact approved hashes & runtime, then atomically replace a guarded marker as last operation, preserving rollback. Data asset prerequisites and profile authorization in separate publication workstream. No existing root data or #2799 guard bypass. Source attributions for approved assets (3DBAG CC BY4, PDOK/Beeldmateriaal CC BY4, BGT/AHN CC0, municipal data) remain required.
