# MedSim Quest (MedQuest-AZ)

An educational bacteriology simulation for medical students. Each case is a
fictional patient. The learner makes choices in order (assessment,
investigations, diagnosis, treatment), and the patient's state changes
depending on what they choose. The 3D body is drawn from simple shapes in code,
with a flat figure as fallback.

## Scope and boundaries

- Educational only. All patients are fictional. This is not a medical device,
  not clinical decision support, and must never be used to diagnose, treat or
  manage a real patient.
- Review status: every case is a draft until a physician and a clinical
  microbiologist or ID pharmacist sign it off. See
  `CLINICAL-REVIEW.md` and `docs/CLINICIAN-REVIEW-CHECKLIST.md`. Nothing here
  is described as clinician-reviewed.
- Numbers marked `not_sourced` (for example, the size of a complication risk)
  have no clinician-checked source. They are illustrative only.
- Cases cite sources in each provenance entry (`source`, `locator`, `grade`).
  The grade `textbook_pointer` means the case was checked against the textbook
  only, not against a current guideline. Reference links are in each case's
  `references` list. Links were copied from the audit list and have not all
  been re-checked.
- Vital-sign changes are a narrative mechanic, not a validated physiological
  model. Child cases use the Mixamo body scaled by age (decision of the member,
  2026-12-02, recorded in `ASSET-LICENSES.md`). No paediatric body is validated,
  so the child figure is a visual guide only.
- Progress is kept in the player's browser only. There are no accounts and no
  server-side scores.

## What is in the repo

- **Causal mode** (`src/cases/causal/`): 12 cases in a causal format, checked
  by a Zod schema (`src/engine/schema.js`). Each case has variables, actions,
  effects, probabilities, complications, signs, a preferred path, and
  provenance. The engine (`src/engine/run.js`) is pure JavaScript with no
  React, and it supports step, rewind and comparison with the preferred path.
  Treatment never changes the illness directly.
  - Cases: EHEC haemolytic uraemic syndrome, forearm abscess (draft, no
    sources yet), staphylococcal skin abscess, streptococcal pharyngitis,
    meningococcaemia, diphtheria, tetanus, pyelonephritis (UPEC), typhoid,
    cholera, Pseudomonas burn wound, tuberculosis.
- **Classic mode** (`lib/cases.js`, `components/`, `app/case/`): the original
  11 cases with the 3D exam room. The 10 classic cases ported to causal mode
  keep their classic data here.
- **Body** (`src/engine/body.js`, `components/CausalBody3D.jsx`): a procedural
  body built from primitives (sphere, cylinder, box, capsule). Signs are drawn
  as markers on it. Breathing speed follows the respiratory rate (clamped to
  4 to 60 per minute). If WebGL is missing or fails, the flat SVG figure is
  shown.
- **Accessibility**: 44 px minimum tap targets for navigation links, visible
  focus rings, reduced-motion support, and a 12 px minimum text size.

## Current state

Stage 8 (release candidate) is in progress. The build is a private preview:
not clinician-reviewed, not for patients, and not published as a release. The
open items and the decisions still needed are in `PLAN.md`. Step-by-step
instructions for running, testing, building and adding a case are in
`instructions.md`.

## Stages (how the build was made)

0. Recon of the existing game and the A-Z plan (`PLAN.md`).
1. Stage 1: fixes to the classic game (vitals rule, loss text, 3D fallback, tests).
2. Stage 2: causal engine, Zod case schema, EHEC ported, forearm draft.
3. Stage 3: one sign source for causal cases, causal case player and `/causal` routes.
4. Stage 4: procedural 3D body, markers for every visible sign, breathing from
   respiratory rate, WebGL check and flat fallback.
5. Stage 5: ten classic cases ported to the causal format, with sources where
   they could be found; references added and textbook-only grades relabelled.
6. Stage 6: mobile QA at 390x844, accessibility (tap targets, focus, reduced
   motion), no console errors.
7. Stage 7: this documentation pass.
8. Stage 8: release candidate branch (build and test only, not deployed).

## Run, test, build

```bash
npm install
npm run dev          # http://localhost:3100
npm test             # node --test tests/*.test.mjs
npm run build
node scripts/validate-cases.mjs
node scripts/validate-case-exams.mjs
node scripts/validate-numbers.mjs   # untagged or stale number labels in causal cases
```

The private preview is built with `node scripts/preview/build.mjs`. It
writes a single HTML file. The build refuses binaries under `public/`, uses a
hash router (any hash other than "/" is treated as "/"), and enforces the
12 px font floor.

Mobile checks use `puppeteer-core` with a local Chromium
(`/workspace/agent/medquest-az-work/qa/qa-mobile.cjs`, not in the repo). The
results log is in `docs/MOBILE-QA.md`.

## Adding a case

1. Copy an existing file in `src/cases/causal/` and change the `id`.
2. Fill in the variables, actions, signs and preferred path. Every number
   needs a provenance entry. If you have no source, use
   `status: 'not_sourced'` with `value: null` and a note, and set
   `reviewStatus: 'needs_clinician_review'`.
3. Add the references (`org`, `title`, `year`, `url`).
4. Register the case in `src/cases/causal/index.js`.
5. Run `npm test` and `npm run build`. The test suite checks the schema,
   the references and the not_sourced rule.

## Assets and licences

All geometry is project-authored primitives in code. No model or texture
files are in git. Some model and texture files in a local, git-ignored
`public/` folder are still unlicensed. They are not published. See
`ASSET-LICENSES.md`.

## Licence

MIT (see `LICENSE`). Project-authored content only. Third-party textbooks and
guidelines are cited, not distributed.

## Ontology cross-check

Each sign in the causal cases can carry a Human Phenotype Ontology (HPO) term id and a match level (direct, partial or none). It is a teaching cross-check of wording, not a clinical code. The `npm run review` report shows the result in its "HPO cross-check" column. Sources and licences are listed in `ASSET-LICENSES.md`, section 8.
