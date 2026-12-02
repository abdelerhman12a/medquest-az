# Instructions

This is the working guide for the MedQuest AZ repo. It covers running the app, testing, building the preview, and adding a causal case. Read `README.md` first for what the app is, and `PLAN.md` for the open items.

## Run it

1. Install dependencies: `npm install`.
2. Start the app: `npm run dev`, then open the local address it prints.
3. The causal cases are at routes like `#/causal/ehec-hus`. Each case has a notice that must be dismissed first.

## Test

- `npm test` runs all unit tests (`tests/*.test.mjs`). They must pass before a commit.
- Validators (run each one with `node`):
  - `scripts/validate-cases.mjs`: schema, options, citations, review status and plausible vitals.
  - `scripts/validate-case-exams.mjs`: the exam adapters and visual cues.
  - `scripts/validate-case-patients.mjs`: patient body regions and child heights.

## Build the previews

- Public preview (no Mixamo, safe to share in principle): `node scripts/preview/build.mjs`. It writes `published/medquest-preview.html`. The build fails if any text is under 12 px.
- Private Mixamo preview (for the maintainer only): `node scripts/preview/build-mixamo.mjs`. It writes `published/medquest-preview-mixamo.html`. Do not publish it. The Mixamo licence is not confirmed (see `ASSET-LICENSES.md`, section 2).

## Add a causal case

1. Create `src/cases/causal/<case-id>.js`. Copy the shape of `ehec-hus.js`: the stages, the signs, the options, the outcomes and the provenance.
2. Give every number a source (`source`, `locator`, `grade`). A number with no source must carry `needs_clinician_review`. This is a rule to follow by hand: the validators do not enforce it yet (open item in `PLAN.md`).
3. Each sign has a short label and wording. If the wording describes a posture (hands over the abdomen, bent forward, arched back, a hand on the flank), add a matching cue rule in `src/engine/body.js` and a test in `tests/sign-pose.test.mjs`.
4. Register the case in `src/cases/causal/index.js`.
5. Run `npm test` and the three validators. Then open the case at 390x844 and check the signs are drawn on the body.
6. Set the review status to `draft` until a clinician has checked it.

## Where things are

- Engine (run, signs, body cues, schema): `src/engine/`.
- 3D body and characters: `components/CausalBody3D.jsx`, `components/body/`.
- Case screen: `components/CausalCase.jsx`.
- Licences and asset decisions: `ASSET-LICENSES.md`.
- Mobile checks: `docs/MOBILE-QA.md`.
- Clinician review: `docs/CLINICIAN-REVIEW-CHECKLIST.md`.
