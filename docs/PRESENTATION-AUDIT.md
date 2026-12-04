# Presentation audit

Run on 2026-12-04 at 390x844 and 360x640. Command: `npm run presentation-audit` (with `AUDIT_VIEWPORT=360x640` for the second). The auditor is `scripts/presentation-audit.mjs`, the pure checks are in `scripts/presentation/checks.mjs`.

## What is checked

For each of the causal cases, as Remy and as Shannon, at the default step and after three actions:

- The signs on the figure are the signs the case shows at that step (replayed from the case data).
- Every marker is in the picture and not hidden behind the body.
- The numbered list under the figure and the numbered badges on the figure match the markers.
- The figure fills at least 60% of the frame height.
- The posture (arched back, leaning forward, hand on the flank, hands on the belly, shaking) matches the wording of the signs, both ways.
- The body cues on the figure are the ones the case signs give.
- For each sign with a body cue, the picture changes in a 120px square around its marker when the cue is on (cues on against cues off; at least 40 pixels change by more than 18 in one colour channel).

Contact sheets, left to right: Remy default, Remy later, Shannon default, Shannon later.

## Results at 390x844

| Case | Remy default | Remy later | Shannon default | Shannon later | Case result | Sheet |
|---|---|---|---|---|---|---|
| ehec-hus | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/ehec-hus.png |
| forearm-abscess | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/forearm-abscess.png |
| staph-aureus-abscess | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/staph-aureus-abscess.png |
| strep-pharyngitis | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/strep-pharyngitis.png |
| meningococcemia | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/meningococcemia.png |
| diphtheria | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/diphtheria.png |
| tetanus | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/tetanus.png |
| upec-pyelonephritis | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/upec-pyelonephritis.png |
| typhoid | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/typhoid.png |
| cholera | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/cholera.png |
| pseudomonas-burn | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/pseudomonas-burn.png |
| tuberculosis | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/tuberculosis.png |


## Results at 360x640

| Case | Remy default | Remy later | Shannon default | Shannon later | Case result | Sheet |
|---|---|---|---|---|---|---|
| ehec-hus | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/ehec-hus.png |
| forearm-abscess | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/forearm-abscess.png |
| staph-aureus-abscess | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/360x640/staph-aureus-abscess.png |
| strep-pharyngitis | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/strep-pharyngitis.png |
| meningococcemia | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/meningococcemia.png |
| diphtheria | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/diphtheria.png |
| tetanus | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/tetanus.png |
| upec-pyelonephritis | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/upec-pyelonephritis.png |
| typhoid | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/typhoid.png |
| cholera | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/cholera.png |
| pseudomonas-burn | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/pseudomonas-burn.png |
| tuberculosis | PASS | PASS | PASS | PASS | PASS | docs/evidence/presentation/360x640/tuberculosis.png |


## Reasons for each FAIL

No check fails in the final runs. Two cases (strep-pharyngitis at 390x844 and staph-aureus-abscess at 360x640) first failed the Shannon steps with "Shannon is not offered on this page". The cause was a timing race in the auditor: it read the switch button before the page had rendered it. The auditor now waits for the button. Each of those two cases was rerun on its own and passes; the sheets below are from the rerun.

## Signs without a body cue

These signs have no change on the body, so they are checked by their marker only (on the figure, not hidden, in the list and badge).

- default: sign 3 (Dry mucous membranes) has no body cue, so it is checked by its marker only
- later: sign 3 (Dry mucous membranes) has no body cue, so it is checked by its marker only
- default: sign 1 (Swollen, red forearm) has no body cue, so it is checked by its marker only
- later: sign 1 (Swollen, red forearm) has no body cue, so it is checked by its marker only
- default: sign 1 (Swelling on the forearm) has no body cue, so it is checked by its marker only
- later: sign 1 (Swelling on the forearm) has no body cue, so it is checked by its marker only
- default: sign 3 (Grey membrane in the throat) has no body cue, so it is checked by its marker only
- later: sign 3 (Grey membrane in the throat) has no body cue, so it is checked by its marker only
- default: sign 2 (Back arches in spasms) has no body cue, so it is checked by its marker only
- later: sign 2 (Back arches in spasms) has no body cue, so it is checked by its marker only
- default: sign 2 (Guarding the right flank) has no body cue, so it is checked by its marker only
- later: sign 2 (Guarding the right flank) has no body cue, so it is checked by its marker only
- default: sign 1 (Marked weight loss) has no body cue, so it is checked by its marker only
- later: sign 1 (Marked weight loss) has no body cue, so it is checked by its marker only
