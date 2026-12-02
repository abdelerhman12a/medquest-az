# Clinical Review - SME Sign-Off Workflow (VG-02)

No case in MedSim Quest is `clinician-reviewed` until this file records, for that
case, sign-off from **both**:

1. A licensed physician (infectious disease, internal medicine, emergency
   medicine, or pediatrics for child cases), and
2. A clinical microbiologist or infectious-diseases pharmacist (lab
   identification, AST and dosing).

Until then every case carries `reviewMeta.status: 'guideline-audited-pending-sme'`
in `lib/cases.js`, and the UI / README must not describe it as clinician-reviewed.

## 12-item rubric (per case)

- [ ] Vignette, vitals and danger signs are internally consistent
- [ ] Empiric therapy is never delayed for a test in a time-critical case
- [ ] Investigations match current primary guidelines (not textbook alone)
- [ ] Diagnosis criteria and thresholds are numerically accurate
- [ ] Drug, dose, route, duration and pediatric weight-based dosing are correct
- [ ] Resistance / local-antibiogram stratification is taught where relevant
- [ ] Dangerous errors are named as distractors with corrective feedback
- [ ] Infection-control, notification and contact management are included
- [ ] Presentation / 3D cues match the vignette (site, inspection vs examination)
- [ ] Citations resolve and support each diagnostic / therapeutic claim
- [ ] Textbook-vs-guideline divergences are shown explicitly to the learner
- [ ] Educational-only boundary wording is intact (no real-patient use)

## Sign-off log

| Case | Physician (name, credential, date) | Microbiologist / ID pharmacist (name, credential, date) | Guideline versions checked | Review due |
|---|---|---|---|---|
| _all 11 cases_ | _pending_ | _pending_ | Clinical Audit Plan, Nov 2026 | 2028-11-25 |

Review expiry is 24 months from `reviewMeta.reviewedAt`, or sooner when a cited
guideline is superseded.
