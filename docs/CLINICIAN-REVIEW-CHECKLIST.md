# Clinician Review Checklist (MedSim Quest, v0.1)

Purpose: a reviewer (physician, plus clinical microbiologist or ID pharmacist)
checks each case before it is described as reviewed. Nothing in this repo is
clinician-reviewed yet. Use this with the 12-item rubric in `CLINICAL-REVIEW.md`.

Scope to confirm first: all cases are fictional, educational, and not for
real patients.

## 1. Before you start

- [ ] Read the educational-only boundary wording in `README.md`.
- [ ] Open the preview (or run `npm run dev`) and play each case once as a
      learner, choosing the wrong answers on purpose.
- [ ] Note the case `id` and the `reviewStatus` in `src/cases/causal/<id>.js`.

## 2. Per case: sources and numbers

For each case, check every provenance entry (`source`, `locator`, `grade`):

- [ ] The source names a real guideline or textbook section, and the locator
      points to the right part.
- [ ] `grade: textbook_pointer` means the textbook only. Replace it with a
      current guideline where one exists (see the references list below).
- [ ] Every number (dose, duration, threshold, timing) matches the cited source.
- [ ] Every item marked `status: 'not_sourced'` is either sourced now or kept
      as illustrative with a clear note. Do not remove the note without a source.

## 3. Per case: references (links)

- [ ] Each `references` entry opens and the title and year match.
- [ ] Each claim the learner sees for diagnosis or treatment is supported by
      at least one reference.
- [ ] Note any reference that is superseded, and the newer version.

## 4. Per case: clinical content

- [ ] Vignette, vitals and danger signs are consistent with each other.
- [ ] Empiric therapy is not delayed for a test in a time-critical case.
- [ ] Diagnostic criteria and thresholds are numerically correct.
- [ ] Drug, dose, route, duration and paediatric weight-based dosing are correct
      (child cases use the adult placeholder body; flag any dose that depends
      on weight).
- [ ] Resistance and local antibiogram teaching is included where relevant.
- [ ] Dangerous errors are shown as wrong choices with corrective feedback.
- [ ] Infection control, notification and contact management are covered.
- [ ] Body markers and wording match the vignette (site, inspection vs
      examination).
- [ ] Textbook-vs-guideline differences are shown to the learner.

## 5. Items that need a clinician decision now

These are the `not_sourced` items in the current build (25 in total, from the
case files as of this commit). Each has a note in the file.

| Case | Item (path in case file) | Current status |
|---|---|---|
| ehec-hus | actions.10 complication probability | Contested evidence; risk raised, outcome not simulated |
| ehec-hus | actions.11 complication probability | Risk raised, outcome not simulated |
| forearm-abscess | actions.4 complication probability | Draft; no sources yet, all items not_sourced |
| staph-aureus-abscess | actions.9 complication probability | Illustrative size of effect |
| strep-pharyngitis | actions.9 complication probability | Illustrative size of effect |
| meningococcemia | actions.9, 10, 11 complication probabilities | Illustrative size of effect |
| diphtheria | actions.9, 10, 11 complication probabilities | Illustrative size of effect |
| tetanus | actions.9, 10, 11 complication probabilities | Illustrative size of effect |
| upec-pyelonephritis | actions.9 complication probability | Illustrative size of effect |
| typhoid | actions.9, 10, 11 complication probabilities | Illustrative size of effect |
| cholera | actions.9, 10, 11 complication probabilities | Illustrative size of effect |
| pseudomonas-burn | actions.9, 10, 11 complication probabilities | Illustrative size of effect |
| tuberculosis | actions.9 complication probability | Illustrative size of effect |

Counts per case are from a scan of the case files. The forearm-abscess draft
has 8 not_sourced items in total, including its provenance.

## 6. Reference links to check

Each classic-port case has 2 references copied from the audit list, and
meningococcaemia has 3. The EHEC case has 2. The forearm draft has none. Check
each URL, year and title. Record the result in the sign-off log below.

## 7. Sign-off log

| Case | Physician (name, credential, date) | Microbiologist / ID pharmacist (name, credential, date) | Guideline versions checked | Notes |
|---|---|---|---|---|
| ehec-hus | pending | pending | pending | |
| forearm-abscess | pending (draft, not for players) | pending | none yet | |
| staph-aureus-abscess | pending | pending | pending | |
| strep-pharyngitis | pending | pending | pending | |
| meningococcemia | pending | pending | pending | |
| diphtheria | pending | pending | pending | |
| tetanus | pending | pending | pending | |
| upec-pyelonephritis | pending | pending | pending | |
| typhoid | pending | pending | pending | |
| cholera | pending | pending | pending | |
| pseudomonas-burn | pending | pending | pending | |
| tuberculosis | pending | pending | pending | |

Review expiry: 24 months from the sign-off date, or sooner if a cited guideline
is superseded. Record the sign-off in `CLINICAL-REVIEW.md` as well.
