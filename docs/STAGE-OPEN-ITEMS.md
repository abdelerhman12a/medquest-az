# Stage open items: case-sign visuals

Stage: quality audit of the finished case-sign visuals (base commit fcd5fe8 on origin/main).
Rule: at most two audit-and-fix rounds per stage. Everything still open after round two is listed here.
The next stage does not start until this list is agreed.

## Audit result

- Round one: the 12 cases passed the presentation audit at 360x640 (12/12, four panels each). One run at 390x844 failed for every case because the Mixamo character files were not in the audit checkout (the Shannon switch only appears when the character file loads). With the files linked in, both sizes pass.
- Round one fixes (clear defects, seen at full zoom):
  1. Cholera, sunken eyes: the dark hollow sat across the eyes. Moved it to just under each eye and made it smaller.
  2. Tetanus, fixed grin: the grin was a round dark disc over the chin, reading as a mask. It is now a thin dark mouth line with a band of pale teeth.
- Round two: npm test 167/167; validate-cases, validate-case-exams, validate-case-patients and validate-numbers pass; presentation audit 12/12 at 390x844 and 12/12 at 360x640.
- Only the cholera and tetanus sheets changed. The other ten sheets are the same as in the committed audit.

## Needs a decision or a person

1. Doctor review of the clinical content. The audit checks pictures against the case data; it does not check the medicine. Owner: the case reviewer.
2. Real-phone test. The audit ran in headless Chromium, not on a phone with a real graphics card. Check the 3D figure, the cues and the legend on at least one Android and one iPhone at the two sizes used.
3. Mixamo licence. The two character files used for Remy and Shannon are local only (not in git). Their licence must be confirmed before they are shown to members.
4. Bull neck (diphtheria). The cue is drawn as a reddish patch at the base of the neck and upper chest, not as a thicker neck. The legend says "thickened neck". Decide: change the drawing (shape work) or change the legend wording.
5. Sweat beads (tuberculosis, cholera). The white beads on the forehead can read as a light stain at phone size. Decide whether to make them smaller or dimmer.
6. Skin finish. The skin keeps a light clear-coat from before this stage. It is matte enough in the audit, but a real-phone look is needed to call it not plastic.
7. Forearm abscess. The sign is marked "draft" and the sign text does not say pus, but the picture shows a pale centre on the swelling. Confirm the case wording before the pale centre is shown as a fact.
8. Tuberculosis weight loss. The legend says it is not drawn. Decide whether to leave it out of the picture (current) or draw it.
9. Typhoid rose spots. The spots are fairly strong in colour for a sign described as faint. Check on a phone and decide.
10. Cholera sunken eyes. Now under the eyes, but still a little to the side of the eye line. Check on a phone.

## Not changed in this stage

- No clinical wording, case data or exam text was changed.
- No artifacts or GitHub Pages were published.
