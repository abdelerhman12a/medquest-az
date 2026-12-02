# CC0 Fallback Plan (character bases)

Status: plan only. Nothing has been swapped. The public build uses the procedural body, which is drawn
from code and has no licensed mesh. The Mixamo characters (`public/mixamo/`) are private preview only,
are git-ignored, and are not redistributed until the Mixamo terms are confirmed (see the round-3 audit).

## Why this plan exists

1. Mixamo terms could not be read in full on 2026-12-02 (see `PLAN.md`). Until they are confirmed for
   this use (a public, free, educational web app), the Mixamo files cannot ship on GitHub Pages.
2. The "Shannon" character reads as male-ish on screen (checked 2026-12-02, `audit/shots-r3/shannon-ehec.png`).
   Material colour changes do not change face or shoulder geometry, so a material fix was not claimed.

## Current decision

- The default character stays Remy (male base). Shannon is shown only when the learner switches.
- Shannon's look is recorded as a known limitation in the round-3 audit. It is not fixed.

## Steps to swap to a CC0 female base

1. Choose a candidate whose page states CC0 (public domain dedication) in plain words. Save the page
   link and a screenshot of the licence line. Do not use "free for personal use" or "non-commercial" pages.
2. Record the source, author, date and licence in `ASSET-LICENSES.md` before any file is copied in.
3. Check the file: at most 50,000 triangles, textures at most 1024 px (see `docs/BUDGET.md`).
4. The rig must use the same bone names as the current character (`characterPose.js` reads spine,
   arm and head bones). If it does not, map the bones or do not use the candidate.
5. Put the file in `public/` (not in the repo) and point `CHARACTER_SOURCES.female` at it in
   `components/body/characterSource.js`.
6. Run `node /workspace/agent/medquest-az-work/audit/scripts/canvas-shot.cjs` against the rebuilt preview
   for EHEC with "Switch to Shannon" and look at the result. Keep it only if it reads as the intended
   character. The visual check is a judgement and needs the member or a reviewer to agree.
7. Run `npm test`. The character tests must stay green.

## What is not in this plan

- No new face modelling. Blender edits are only possible if the licence allows modification.
- No child-specific mesh. The child body is the adult mesh scaled by age (decided 2026-12-02 in `PLAN.md`).
- No public release of Mixamo-derived files.
