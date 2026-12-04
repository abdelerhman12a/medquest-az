# Asset Licences & Anatomical Validation (VG-05)

Last reviewed: 2026-12-02 (Week 1 safety and licence review).

Status in one line: **the code, the libraries and the public preview use only project-made code or MIT/Apache-2.0 libraries. Every 3D file under `public/` is still unresolved, is not in git, and is not in the public preview or the GitHub Pages build.**

Do not remove a surrogate disclaimer from any case until a clinician has signed off the replacement mesh in CLINICAL-REVIEW.md.

## 1. Tracked in git (code, libraries, images)

| Item | Where | Source / author | Licence | Status |
|---|---|---|---|---|
| Project code, case data, engine, UI | `src/`, `lib/`, `app/`, `components/`, `tests/`, `scripts/` | Project-authored | MIT (root `LICENSE`, Copyright 2026 abdelerhman12a) | Cleared |
| Educational notice (dialog and footer) | `components/EducationalNotice.jsx`, `lib/disclaimer.js`, CSS in `app/globals.css` | Project-authored, 2026-12-02 | MIT | Cleared |
| Procedural 3D body | `src/engine/body.js`, `components/CausalBody3D.jsx` | Built in code from primitives (sphere, cylinder, box, capsule). No model or texture file. | MIT | Cleared. Schematic only, not a validated anatomical model. |
| Flat body figure | `components/CausalCase.jsx` (BodyFigure) | SVG drawn in code | MIT | Cleared. Schematic only. |
| `next` 15.5.29 | `package.json` (dependency) | Vercel, npm | MIT | Cleared (runtime) |
| `react` 19.3.1, `react-dom` 19.3.1 | `package.json` (dependency) | Meta / React team, npm | MIT | Cleared (runtime) |
| `three` 0.187.0 | `package.json` (dependency) | three.js authors, npm | MIT | Cleared (runtime) |
| `@react-three/fiber` 9.8.2 | `package.json` (dependency) | Poimandres, npm | MIT | Cleared (runtime) |
| `@react-three/drei` 10.7.9 | `package.json` (dependency) | Poimandres, npm | MIT | Cleared (runtime) |
| `framer-motion` 14.10.0 | `package.json` (dependency) | Framer, npm | MIT | Cleared (runtime) |
| `zod` 4.6.7 | `package.json` (dependency) | Colin McDonnell, npm | MIT | Cleared (runtime) |
| `puppeteer-core` 25.16.0 | `package.json` (devDependency) | Google Chrome team, npm | Apache-2.0 | Cleared. Used only for browser checks; not shipped in the app. |
| Licence texts of the libraries above | `node_modules/<name>/package.json` (`license` field) | Read on 2026-12-02 | As listed | Cleared. See unresolved item 8 about notices in the preview. |
| Fonts | none shipped | Page uses the system font stack (`"Segoe UI", system-ui`). No `@font-face`, no web-font request. | n/a | Cleared |
| Icon | `app/icon.svg` | Project-made (earlier record; not re-checked) | MIT | Cleared |
| Documentation screenshots | `docs/evidence/stage-1/*.png` (6 PNG) | Taken from this project's own build during QA | MIT | Cleared. Not clinical images. |
| Case text and references | `src/cases/causal/*.js`, `lib/cases.js` | Written for the project; cite textbook pages by number and copy links from the audit list | MIT for the wording | Cleared for the repo. No images copied. Wording was not checked line by line for copied text in this pass. |

## 2. Optional Mixamo characters (not in git, not in public builds)

| Asset | File | Source | Licence / terms | Where it may go | Status |
|---|---|---|---|---|---|
| Male character "Remy" (for male patients) | `public/mixamo/male.glb` (2.0 MB) | Adobe Mixamo character, converted to GLB (file says `THREE.GLTFExporter r187`). Arms-down pose. | Adobe Mixamo terms. Maintainer note: allowed in the maintainer's own projects, **not** redistributable as standalone files. | Used in the app and in the private Mixamo preview only. Not in git, not on GitHub Pages, not in the public preview. | Allowed for own app use per maintainer note. **Not confirmed (2026-12-02).** The Adobe general terms page (published 3 Oct 2025) does not mention Mixamo. The Mixamo Additional Terms PDF (dated 23 June 2021) could not be read here, and the help-centre FAQ returned 403. Forum posts say the raw character files may not be redistributed. Until the member checks the Additional Terms and confirms in writing, keep the Mixamo files private, or replace them with a CC0 set. |
| Female character "Shannon" (for female patients) | `public/mixamo/female.glb` (1.9 MB) | As above | As above | As above | As above |
| Mixamo private preview | `published/medquest-preview-mixamo.html` (outside the repo) | Build script `scripts/preview/build-mixamo.mjs` inlines both characters as base64 | As above | **Share only with the maintainer / member.** This file is a standalone copy of the characters. | Private only |

The public GitHub Pages build intentionally has no Mixamo files. The public preview (`node scripts/preview/build.mjs`) refuses to include any `public/` binary and has no Mixamo.

## 3. Register of the `public/` 3D files (all unresolved)

`/public/` is git-ignored (see `.gitignore`), so none of these files are published by git. They are needed only by the 3D pages on the working copy. Evidence below comes from each file's own header metadata and from a search of the code for references (`app/`, `components/`, `lib/`, `src/`, `scripts/`).

| File | Size | Used by | What the file itself says | Licence status | Recommended action |
|---|---|---|---|---|---|
| `public/candidate7/grab-lite.glb` | 6.3 MB | Default patient mesh (`CaseAdaptedPatient`, neck signs in `CaseNeckSigns`, clinical pages) | Metadata: `license: CC0-1.0`, `source: grab3d.com` | **Likely CC0.** grab3d's site FAQ states CC0 1.0 (checked 2026-12-02). The specific model page was not checked. | Save the model page link and its licence line. Keep as is until then. |
| `public/candidate7/grab.glb` | 11.4 MB | Full-detail patient option (`/clinical-grab`, when not `?lite`) | Same as grab-lite | Likely CC0, same check | Same as grab-lite |
| `public/candidate7/sam.glb` | 21.1 MB | Alternative mesh, selectable by name (`which === 'sam'`); no default use found | Top-level copyright: "Authored by Innerscene Corp ... CC0 1.0". Clothing, hair, skin, eyes and shoes come from MakeHuman / MPFB assets whose authors are recorded as "unknown". | **Partly clear.** The character is claimed CC0; the MakeHuman sub-assets have no known licence. | Confirm the licence of each MakeHuman asset, or drop the file. Not used by default. |
| `public/trial/candidate.gltf` + `public/trial/Superhero_Male_FullBody.bin` | 24 KB + 0.7 MB | Rig and motion trial pages (`app/motion-trial`, `RefinedRigTrial`, `SkinRigTrial`, `ResearchRigTrial`, `ClinicalRigTrial`, `BreathingRigTrial`) | Blender 4.3 export. No author or licence field. | **Unknown.** Texture names ("T_Superhero_Male_...") suggest a third-party character kit, not confirmed. | Identify the source. If it cannot be cleared, replace or remove the trial pages from any published build. |
| `public/trial/T_Superhero_Male_Normal.png` (4.3 MB), `T_Superhero_Male_Dark.png` (1.4 MB), `T_Superhero_Male_Roughness.png` (3.2 MB) | 8.9 MB | Textures for `candidate.gltf` | No licence in file | **Unknown** (same kit as above) | As above |
| `public/trial/T_Hair_1_BaseColor.png` (1.6 MB), `T_Hair_1_Normal_png.png` (3.8 MB), `T_Eye_Brown.png` (36 KB), `T_Eye_Normal_png.png` (15 KB) | 5.4 MB | Textures for `candidate.gltf` | No licence in file | **Unknown** | As above |
| `public/trial/animation.glb` | 7.6 MB | Motion and rig trial pages (same as above) | Blender 4.5 export, 43 animations, no author or licence field | **Unknown.** Source of the animations not recorded. | Identify the source or replace. |
| `public/patient_refined.glb` | 2.3 MB | No code reference found | trimesh export, no licence field | **Unknown.** Probably unused. | Maintainer to confirm it is unused; then delete it from the working copy. Not deleted in this review. |

## 4. Anatomical validation (unchanged from the earlier record)

| Item | Status |
|---|---|
| Causal-mode 3D body and flat figure | Schematic only. Not a validated anatomical model. |
| Adult-male patient mesh in classic mode (from `public/`) | Surrogate for the 22-year-old female pyelonephritis patient and for child cases. Disclosed in the UI. Not confirmed as project-authored. |
| Child proportions (classic mode) | Scaled via WHO 2006/2007 median heights (`lib/heightForAge.js`). Approximate only. Causal child cases use the Mixamo body scaled by age (see the Mixamo row below). |
| Mixamo characters | Visual characters only. Not validated anatomical models. **Decision (member, 2026-12-02): child cases keep the scaled Mixamo body** (about 0.68 for a 9-year-old, about 0.88 for a 13-year-old, scaled about the feet). This is a choice on the model only: the child is not a validated paediatric body, and the UI must say so. The procedural body stays the fallback when a file is missing. |

## 5. Recommended free CC0 fallbacks (not downloaded)

Nothing was downloaded in this review. Names below come from a web search on 2026-12-02; check each pack's page before use.

- **Quaternius, Universal Base Characters** (CC0; glTF, OBJ, FBX): https://quaternius.com/packs/universalbasecharacters.html . Candidate replacement for the male and female characters. The code expects Mixamo bone names (`mixamorig...`, see `components/body/characterPose.js`), so a bone-name map or a small code change is needed.
- **Kenney, Character Assets** (CC0; rigged low-poly characters): https://kenney.itch.io/kenney-character-assets . Same bone-name caveat.
- **Open Source Avatars:** suggested in the brief, not checked in this review. Check its licence page before use.
- The procedural body in code (section 1) remains the fallback if no character file is loaded.

## 6. Unresolved items (for the maintainer)

1. **Mixamo terms (Remy and Shannon).** Confirm the current official Adobe Mixamo terms, including any additional terms. Until then: no public use and no file sharing. Decide whether to replace them with a CC0 pack before a wider release.
   - Member statement (2026-12-03): the member reviewed the Mixamo terms and considers them suitable for this use. The assistant did not verify this independently (no official Adobe page was reached on 2026-12-02), so the item stays open until the official terms are checked.
2. **Mixamo private preview.** `published/medquest-preview-mixamo.html` contains both characters. Share only with the member.
3. **grab-lite.glb and grab.glb (default patient mesh).** Confirm the CC0 licence on the specific grab3d model page and save the link. This affects the live patient visual.
4. **sam.glb.** Confirm the licences of the MakeHuman clothing, hair, skin and shoe assets, or remove the file.
5. **Trial pack (candidate.gltf, the Superhero binary and textures, hair and eye textures).** Identify the source and licence. Otherwise replace them or remove the trial routes from any published build.
6. **animation.glb (43 animations).** Identify the source and licence.
7. **patient_refined.glb.** Identify it or confirm it is unused, then delete it from the working copy (maintainer decision).
8. **Notices for MIT libraries in the single-file preview.** The preview bundles minified library code with `legalComments: 'none'` in `scripts/preview/build.mjs`. MIT asks that the copyright notice and licence text go with copies of the software. Recommended fix: add a third-party notices block to the preview build. Not changed in this review.
9. **Clinical review of the bodies.** The procedural body, the flat figure and the classic surrogate mesh are schematic. Clinician sign-off is still needed (see CLINICAL-REVIEW.md).
10. **Publishing.** The maintainer publishes to GitHub Pages and the app artifact. Those builds must not include anything in section 3, and must not include the Mixamo files in section 2.

## 7. How this review was done

- `package.json` and the `license` field of each installed package in `node_modules/`.
- File headers of each `public/` GLB and glTF (generator, copyright, extras), read without changing the files.
- A search of `app/`, `components/`, `lib/`, `src/`, `scripts/` and `tests/` for each file name and for the `/public/` paths.
- Web checks on 2026-12-02: the Mixamo terms (forum posts only, no official page reached), the Quaternius and Kenney CC0 pages, and the grab3d home page (CC0 1.0 in its FAQ).

## 8. Ontology sources for the causal-case cross-check

Used only to check the wording of signs (each sign in `src/cases/causal/*.js` carries an optional `ontology` note with its Human Phenotype Ontology (HPO) term ids and a match level). No ontology file is shipped in the app or the public preview; the working copies sit in `refs/clinical-ontologies/` outside the repo.

- **Human Phenotype Ontology (hp.obo, release 2026-09-01)**: licence and terms at https://hpo.jax.org/app/license. Cite as the HPO project.
- **HPO disease annotations (phenotype.hpoa, version 2026-09-02)**: HPO annotations drawn from OMIM, DECIPHER and Orphanet. Their own database licences apply; the HPO licence page above governs the file as distributed.
- **Disease Ontology (doid.obo)**: CC0 1.0 Universal, https://creativecommons.org/publicdomain/zero/1.0/
- **DisMech disease descriptions (dismech/*.yaml)**: the copy in `refs/` states no licence. Check the upstream project before any public use of its text.
