# MedSim Quest (MedQuest-AZ) - plan and status

Status: **v0.1 release candidate in progress (stage 8). Not published. Not clinician-reviewed.**
Last updated at stage 7 (docs). Repo: `abdelerhman12a/medquest-az` (public). The GitHub Pages preview (`index.html` on `gh-pages`) is live at the Pages URL and labelled "private preview"; treat it as a draft, not a release.

## Stages

| Stage | What | Where | State |
|---|---|---|---|
| 0 | Recon of the existing game, A-Z plan | `eb77dc0` | done |
| 1 | Classic game fixes: vitals rule, loss text, 3D fallback, SpO2 in monitor, tests | `b8b49b4` | done |
| 2 | Causal engine, Zod case schema, EHEC ported, forearm draft | `2c1f3ba` | done |
| 3 | One sign source for causal cases; causal player and `/causal` routes | `e90b609`, `9e9fd32` | done |
| preview | Single-file preview build: 12 px font floor, hash router guard, no-3D shim, meta tags | `2595e46` | done |
| 4 | Procedural 3D body from primitives, markers for every visible sign, breathing from respiratory rate, WebGL check, flat fallback | `08d099f` | done |
| 5 | Ten classic cases ported to causal format; references added; textbook-only grades relabelled | `516d929`, `4cae684` | done (sourcing partial) |
| 6 | Mobile QA at 390x844, 44 px tap targets, visible focus, reduced motion, no console errors | `98dcf27` | done |
| 7 | Docs: README, ASSET-LICENSES, clinician checklist, this plan | `docs/handover` | in progress |
| 8 | Release candidate branch: build and test only | `release/v0.1-rc` | to do |

Each stage ran on its own branch, with tests and a build, and was merged to `main` with `--no-ff` after they passed. No history was rewritten and no branch was deleted.

## Known issues (from the stage 0 list)

| # | Issue | State now |
|---|---|---|
| a | Correct answers moved vitals toward recovery before treatment | Fixed in stage 1 and the clinical audit changes. Vitals move only after the treatment stage. |
| b | SpO2 computed but not shown in the game | Fixed in stage 1. SpO2 is shown in the vitals monitor. |
| c | Loss text can name drugs never given | Not re-checked in a dedicated pass. Needs clinician review. |
| d | Next question shown before the explanation finishes | Checked in the stage 1 browser check only. Not separately re-verified. |
| e | No fallback when 3D fails | Fixed. Classic mode has an error boundary (stage 1). Causal mode falls back to the flat figure when WebGL is missing or fails (stage 4). |
| f | Symptom source split across places | Fixed for causal cases (stage 3, one sign source). Classic mode not re-checked. |
| g | Case checks from the external GPT review | Open. The review file is not in the repo. Needs the owner to supply it. |
| h | Not all signs render on the body | Fixed for causal cases (stage 4, a marker for every visible sign). Classic body not re-checked. |

## Open items

- **Clinician review.** None of the 12 causal cases is reviewed. 25 `not_sourced` numbers are illustrative. Checklist: `docs/CLINICIAN-REVIEW-CHECKLIST.md`.
- **Child cases.** The child body model was cut from v0.1. Child cases use the adult placeholder body. No paediatric body is validated.
- **Forearm abscess.** Draft only. No sources, not for players.
- **Classic-port references.** Copied from the audit list. Not all URLs or years have been re-checked.
- **Licences.** The `public/` binaries (classic trial and patient models, textures) are unlicensed, not in git, and blocked from the preview. See `ASSET-LICENSES.md`.
- **Arabic UI.** The app is in English. Not decided whether to localise.
- **Mobile on real devices.** The stage 6 QA ran in a headless browser at 390x844. A real Android and iPhone pass is still to be logged in `docs/MOBILE-QA.md`.

## Decisions needed from the owner

1. **Keep the preview live or take it down.** The Pages preview is already reachable. A real release needs the licence step and clinician sign-off first.
2. **Clinician reviewers.** Names for a physician and a microbiologist or ID pharmacist per case.
3. **Child body.** Keep the adult placeholder for child cases in v0.1, or fund a paediatric model later.
4. **Language.** English only for v0.1, or add Arabic UI.
5. **Licences for `public/` binaries.** Confirm source and licence for each file, or replace them with project-made or CC0 models.
6. **GPT review file.** Provide it so item g can be checked.

## Not done on purpose

- No payments, bookings or paid assets.
- No new deployment. The Pages preview was refreshed only for internal review, with the same single-file build.
- No change to `main` beyond the reviewed stage merges.
