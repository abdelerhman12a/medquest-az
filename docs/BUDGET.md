# 3D Budget (round 6)

Status: engineering targets chosen by the builder, measured on 2026-12-02. These are not a published
standard and not a phone result. The real-device check (Android and iPhone, on mobile data) is still
open and is logged in `docs/MOBILE-QA.md` when it is done.

## Targets used

| Item | Target | Why |
|---|---|---|
| Triangles per visible figure | at most 50,000 | Keeps one patient inside a phone GPU frame budget in a browser |
| Texture size | at most 1024 px per side | Larger images cost memory on low-end phones |
| Characters in memory | one at a time | `loadCharacter(sex)` loads only the chosen sex; the other is not fetched |
| File size per character | at most about 2.5 MB | Keeps the first load acceptable on mobile data |
| Draw calls | noted, no hard target | Checked on the phone run, not here |

## Measured

Measured with `audit/scripts/glb-budget.mjs` (GLB files) and `audit/scripts/procedural-budget.mjs`
(the procedural body that the public build ships). Both are one-off measurement scripts outside the repo.

| Asset | Triangles | Vertices | Meshes or primitives | Textures | File size | Result |
|---|---|---|---|---|---|---|
| Mixamo male (`public/mixamo/male.glb`, private preview only) | 35,194 | 21,459 | 7 primitives, 7 skins | 12 JPEG, 512 x 512 | 2.01 MB | Under all targets |
| Mixamo female (`public/mixamo/female.glb`, private preview only) | 48,140 | 29,384 | 7 primitives, 7 skins | 4 JPEG, 512 x 512 | 1.96 MB | Under 50,000, close to the limit |
| Procedural body, adult (public build) | 36,886 | 22,445 | 101 meshes, 84 geometries | skin canvas texture 256 x 256 | not a file | Under all targets |
| Procedural body, child (age 4 scale) | 36,886 | 22,445 | 101 meshes, 84 geometries | same | not a file | Same geometry; scaled in code |
| Procedural body, seated on the couch (round 6) | 37,294 | 23,781 | 117 meshes, 100 geometries | same | not a file | Standing body plus the exam couch (408 triangles: padded mattress, steel base and rails, legs, paper sheet, pillow, contact shadow) |
| Mixamo female, seated on the couch (round 6, estimate) | 48,548 | not measured | 7 primitives plus couch | 4 JPEG, 512 x 512 | not a file | 48,140 file plus the 408 couch triangles; under 50,000 |

Round 6 re-measure (2026-12-04), one-off script run from the repo root with `buildFigure({}, { seated })`:

- Standing: 36,886 triangles, 22,445 vertices, 101 meshes, 84 geometries (unchanged; the couch is only added when seated).
- Seated: 37,294 triangles, 23,781 vertices, 117 meshes, 100 geometries.

Round 5 had the seated figure at 36,886 because the couch did not exist yet. The couch uses a rounded
box for the mattress and pillow (1 segment), so it adds few triangles. A first version with 3 segments gave
38,926 seated, which would have pushed the female past 50,000; the segments were cut before this round shipped.

Mixamo knee depth, read from each rig's skeleton (round 5, `prepareCharacter()` reads it into `userData.kneeZ`):

| Rig | Knee depth when seated (scene units) | Thigh length | Hip z offset |
|---|---|---|---|
| Mixamo male | 0.824 | 0.854 | -0.030 |
| Mixamo female | 0.694 | 0.759 | -0.065 |

The female knee sits 0.13 shallower than the male. A single fixed knee depth put her shin into the couch front,
so each rig now uses its own measured knee depth (`seatedHolderZ(heightScale, kneeZ)`).

## What this means

- The public GitHub Pages build uses the procedural body only. Its triangle count is under the target.
- The Mixamo characters are in the private preview only. The female is the closest to the limit
  (48,140 of 50,000 standing; about 48,548 seated with the couch). If a future female base goes over, the fix is a decimated mesh, not a new target.
- Draw calls: the procedural body has 101 meshes. This is the main open risk for low-end phones. It is
  not measured on a phone yet. A merge of static parts (skin, clothing, hair) is the first thing to try
  if the phone run is slow. No merge has been done, so no claim is made about it.

## Not done

- No optimisation was needed for the triangle target. The round-6 couch was kept under budget by using fewer segments.
- No phone measurement. The throttled headless run in `docs/MOBILE-QA.md` is the only timing data.
- Real-device fps, memory and battery are still open. See the round-3 audit for the exact steps.
