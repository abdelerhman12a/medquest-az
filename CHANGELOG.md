# Changelog

## Unreleased - Clinical Audit (Nov 2026)

Source: `MedSim_Quest_Clinical_Audit_Plan.pdf` (instructions.md). Full
before/after detail: `BEFORE_AFTER_AUDIT.md`.

- P0: FC-01 meningococcemia, FC-02 pseudomonas-burn and FC-03
  upec-pyelonephritis rewritten so correct answers start empiric IV therapy
  immediately instead of waiting for LP / smear / susceptibility results.
- P0: TD-01 - vitals no longer recover 50% during assessment, investigations
  or diagnosis; they transition only after the treatment stage, with an
  explicit illustrative time label.
- P0: TD-06 / VG-01 - flattened the corrupted nested duplicate objects in
  `lib/caseExams.js` and (found during this audit) `lib/caseVisuals.js`;
  fixed `reports3 months`, `SEVERE HYPoxIA` and the duplicate
  `presentation` key; repaired `scripts/validate-case-exams.mjs` (it
  hardcoded 10 against an 11-case roster) and added
  `scripts/validate-cases.mjs` + CI.
- P1: FC-04 to FC-10 guideline updates (diphtheria, GAS pharyngitis, TB,
  typhoid, cholera, tetanus, MRSA abscess); FC-11 ehec-hus pearls, NSAID
  warning and verified HUS rates.
- P1: VG-02 / VG-03 - every case now carries structured `citations[]`
  (primary guidelines first; textbook pages stay as a cross-reference in
  `source`) and `reviewMeta` with a 24-month review expiry. Status is
  `guideline-audited-pending-sme` - NOT clinician-reviewed.
- P1/P2: TD-02 SpO2 tile on the vitals monitor; TD-05 pause-animations
  control honouring `prefers-reduced-motion`, ECG aria label; TD-06
  GameClient now uses the shared `vitalStatus()` from `lib/engine.js`.
