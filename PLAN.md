# MedQuest (MedSim Quest) - A-Z plan

Status: **Stage 0 (recon) done. Nothing changed in the game code. Waiting for the owner's go-ahead before Stage 1.**

This repo is the home for the A-Z work. The game code is still in `abdelerhman12a/medsim-quest` (private). Recon was read-only on that repo's `main` at commit `d005df4`, checked on 2026-12-02.

## Stage 0 - recon results

Checked on `medsim-quest` `main` @ `d005df4`:

- Install and production build: `npm ci` and `next build` both pass (Next 15, React 19, Three.js 0.187).
- `scripts/validate-case-patients.mjs`: passes (11 cases).
- `scripts/validate-case-exams.mjs`: **fails**. It hardcodes 10 cases, but the roster has 11 (EHEC was added). The fix is on branch `clinical-audit/before-after` (PR #7, open, not merged).
- There is no test runner, no `test` script and no schema validation (no Zod) in `package.json`.
- The repo README says 10 cases and "original primitives only". Both are out of date (see the licence item below).

Known issues from the brief:

| # | Issue | Status |
|---|---|---|
| a | Correct answers move vitals toward recovery | **Confirmed.** `lib/engine.js` `answer()`: every correct choice moves all vitals 50% toward `vitalsRecovered`, including diagnosis questions, before any treatment. |
| b | SpO2 computed but not shown | **Confirmed in the game.** `components/VitalsMonitor.jsx` and `components/GameClient.jsx` have no SpO2. Only the static case pages show it. |
| c | Loss text can name drugs never given | Not checked yet (`outcomeLost` strings in `lib/cases.js`). Stage 1. |
| d | Next question before the explanation finishes | Not checked yet. Needs a browser check. Stage 1. |
| e | No fallback when 3D fails | **Confirmed.** No error boundary around the Three.js `Canvas` components. The Suspense fallback is `null`. |
| f | Symptom source split across places | Not checked yet. Stage 3. |
| g | Case checks from the GPT review | The review file is not in the repo. Not checked. Stage 1. |
| h | Not all signs render on the body | Not checked yet. Stage 3. |

Other findings:

- Open PRs on `medsim-quest`: #5 (safe branch explorer, open), #7 (clinical audit, open), #8 (sign overlays, open). #6 is closed. The brief named #6 and #7.
- Files named in the brief that are **not** on `main`: `MedSim-GPT-review.txt`, `instructions.md`, the Blender child model, the Muse prompt, and the review files `MedQuest-*-take.txt`. The clinical audit is on branch `clinical-audit/before-after` as `BEFORE_AFTER_AUDIT.md`, `CLINICAL-REVIEW.md` and `ASSET-LICENSES.md`.
- **Licence flag.** `public/` holds `.glb` models and textures (`public/trial/Superhero_Male_*`, `public/candidate7/*.glb`, `public/patient_refined.glb`). Nothing on `main` records their licence. The audit branch's `ASSET-LICENSES.md` says the maintainer still has to confirm each file. This must be resolved before anything is published.

## Owner questions

1. **Go-ahead for Stage 1?** Start `feat/explore-engine` from `main` of `medsim-quest`, or from the PR #7 branch (which already fixes the validator)?
2. **Which repo holds the work?** Copy the game code into this repo, or keep this repo as the plan and docs and keep coding in `medsim-quest`?
3. **Licences.** For each `.glb` and texture in `public/`, is it your own work, CC0, or something else? Give the source if you have it.

## Plan (one stage per branch, in order)

1. `feat/explore-engine` - Fix confirmed bugs a-g with unit tests. Before and after shown. Use the built-in Node test runner (no new dependency).
2. Causal engine, case schema and validator (Zod, approved first), EHEC ported to it. Decision log, rewind, comparison with one preferred path.
3. Sign system: one source of truth, signs rendered on the patient, SpO2 shown, no-3D fallback that is always on.
4. Adult bodies only (MPFB2 or CC0 assets), licences recorded, mobile budget met. The child model is cut from v0.1: a 2D portrait with sign overlays, flagged as a limitation.
5. Port the remaining cases, each with signs, exam interaction, complications, references and review status.
6. Mobile QA on a throttled mobile viewport, accessibility, Arabic labels only if the owner asks.
7. Docs: README, `instructions.md`, licences file, clinician review checklist.
8. Release candidate: preview or build only. **Ask before merge or deploy.**

## Rules for every stage

- Work on a branch. Nothing is merged to `main`, published or deployed without the owner's explicit go-ahead.
- No secrets, no real patient data, no brand marks or logos. Every asset licence is recorded.
- Medical content: every claim has a source or is tagged "needs clinician review". No invented doses, thresholds, probabilities or citations.
- The app says it is an educational simulation, not clinical decision support.
- Each stage reports: changed files, test output, screenshots or video, open questions, and the "needs clinician review" list.
- A stage is done only when the build passes, the tests pass, there are no console errors, the mobile viewport was checked, the no-3D fallback was checked, and nothing was published.
