# Clinician Review Sheet (round 3)

For a physician, and where possible a clinical microbiologist or infectious-disease pharmacist.
Each row says what to check and where the current source is. Fill the "Your answer" column and return
the sheet with the page numbers you used. Nothing in this app is clinician-reviewed yet.

How to read the lists:

- **Unsourced complication probabilities** (25 rows): the app raises the risk of a complication but
  does not give a number, because no clinician-reviewed source supports one. Question for the reviewer:
  is a number needed for teaching, and if so which source and page gives it? If none, the risk should stay
  unnumbered.
- **Unsourced sign or action sources** (13 rows): a bedside sign or action has no textbook or guideline
  locator yet. Question: is this sign or action correct, and which page or guideline supports it?
- **Number labels**: every number in the vignette, vitals, starting variables, outcome text and teaching
  points is labelled "illustrative, needs review" in the case file (`numberTags`). The label means the
  number is not yet checked. Check each one against the cited source, or mark it as an illustrative
  teaching value.

Time needed: about 20 minutes per case for a focused check. Start with the cases in the first table.

## 1. Unsourced complication probabilities (25)

Each row: case, path in the case file, and the current note.

| # | Case | Path | Current note | Your answer (keep / give number with source / remove) |
|---|---|---|---|---|
| 1 | ehec-hus | actions.10.complications.0.probability | Contested evidence. Risk raised, outcome not simulated | |
| 2 | ehec-hus | actions.11.complications.0.probability | Risk raised, outcome not simulated | |
| 3 | forearm-abscess | actions.4.complications.0.probability | Draft, no sources yet | |
| 4 | staph-aureus-abscess | actions.9.complications.0.probability | Effect size illustrative only | |
| 5 | strep-pharyngitis | actions.9.complications.0.probability | Effect size illustrative only | |
| 6 | meningococcemia | actions.9.complications.0.probability | Effect size illustrative only | |
| 7 | meningococcemia | actions.10.complications.0.probability | Effect size illustrative only | |
| 8 | meningococcemia | actions.11.complications.0.probability | Effect size illustrative only | |
| 9 | diphtheria | actions.9.complications.0.probability | Effect size illustrative only | |
| 10 | diphtheria | actions.10.complications.0.probability | Effect size illustrative only | |
| 11 | diphtheria | actions.11.complications.0.probability | Effect size illustrative only | |
| 12 | tetanus | actions.9.complications.0.probability | Effect size illustrative only | |
| 13 | tetanus | actions.10.complications.0.probability | Effect size illustrative only | |
| 14 | tetanus | actions.11.complications.0.probability | Effect size illustrative only | |
| 15 | upec-pyelonephritis | actions.9.complications.0.probability | Effect size illustrative only | |
| 16 | typhoid | actions.9.complications.0.probability | Effect size illustrative only | |
| 17 | typhoid | actions.10.complications.0.probability | Effect size illustrative only | |
| 18 | typhoid | actions.11.complications.0.probability | Effect size illustrative only | |
| 19 | cholera | actions.9.complications.0.probability | Effect size illustrative only | |
| 20 | cholera | actions.10.complications.0.probability | Effect size illustrative only | |
| 21 | cholera | actions.11.complications.0.probability | Effect size illustrative only | |
| 22 | pseudomonas-burn | actions.9.complications.0.probability | Effect size illustrative only | |
| 23 | pseudomonas-burn | actions.10.complications.0.probability | Effect size illustrative only | |
| 24 | pseudomonas-burn | actions.11.complications.0.probability | Effect size illustrative only | |
| 25 | tuberculosis | actions.9.complications.0.probability | Effect size illustrative only | |

## 2. Unsourced signs and actions (13)

| # | Case | Path | What it is | Your answer (correct / change / source page) |
|---|---|---|---|---|
| 1 | forearm-abscess | signs.0 | Forearm swelling | |
| 2 | forearm-abscess | actions.0 | Ask history | |
| 3 | forearm-abscess | actions.1 | Examine the swelling | |
| 4 | meningococcemia | signs.0 | Dusky, mottled skin | |
| 5 | tetanus | signs.2 | Sweating during the spasms | |
| 6 | upec-pyelonephritis | signs.0 | Shivering with rigors | |
| 7 | upec-pyelonephritis | signs.1 | Guarding the right flank | |
| 8 | upec-pyelonephritis | signs.2 | Flushed and feverish | |
| 9 | cholera | signs.0 | Sunken eyes with dark shadows | |
| 10 | cholera | signs.1 | Skin tent on the forearm (poor turgor) | |
| 11 | cholera | signs.2 | Pale, ashen skin | |
| 12 | pseudomonas-burn | signs.1 | Flushed with spiking fever | |
| 13 | tuberculosis | signs.1 | Pale skin with sweat on the forehead | |

## 3. Number labels by case

Each case has a `numberTags` block. The labels are coarse: one label covers a whole block. Check every
number in these blocks against the cited source page.

| Case | Labelled blocks |
|---|---|
| ehec-hus | vignette, variables, vitals, pearls |
| forearm-abscess | vignette, variables, signs, actions, outcomes, pearls |
| staph-aureus-abscess | vignette, variables, vitals, outcomes, pearls |
| strep-pharyngitis | vignette, variables, vitals, outcomes, pearls |
| meningococcemia | vignette, variables, vitals, signs, outcomes, pearls |
| diphtheria | vignette, variables, vitals, outcomes, pearls |
| tetanus | vignette, variables, vitals, signs, pearls |
| upec-pyelonephritis | vignette, variables, vitals, signs, outcomes, pearls |
| typhoid | vignette, variables, vitals, pearls |
| cholera | variables, vitals, signs, outcomes, pearls |
| pseudomonas-burn | vignette, variables, vitals, signs, pearls |
| tuberculosis | vignette, variables, vitals, signs, outcomes, pearls |

Total: 62 labels. Running `node scripts/validate-numbers.mjs` confirms every number has a label. It does
not confirm any number is right.

## 4. Questions the review must answer, not only the rows

- Are the vital-sign values for each case (initial, recovered, critical) plausible for the age in the vignette?
- Is any step in the preferred path dangerous to skip, or is any wrong choice dangerous to allow?
- Do the red flags shown on the body match the vignette?
- Are the drug choices and durations in the teaching points correct for the cited guideline year?
- Does any teaching point depend on weight? Child cases use the adult placeholder body; flag any dose that depends on weight.

## 5. Return

Send the completed sheet and the source pages you used to the member. Do not change the case files
yourself. The member or the developer makes the change and re-runs the checks.
