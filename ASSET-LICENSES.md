# Asset Licenses & Anatomical Validation (VG-05)

Status: **the causal build uses no third-party 3D files. The `public/` binaries
listed below are still unresolved and are not published.**
Do not remove a surrogate disclaimer from any case until a clinician has
signed off the replacement mesh in CLINICAL-REVIEW.md.

| Asset area | Provenance / license | Anatomical validation |
|---|---|---|
| Causal-mode 3D body (`src/engine/body.js`, `components/CausalBody3D.jsx`, stage 4) | Procedural body built in code from primitives (sphere, cylinder, box, capsule). No model, texture or font files. Project-authored, MIT with the repo. | Schematic only. Not a validated anatomical model. |
| Flat body figure (`components/CausalCase.jsx` BodyFigure) | SVG drawn in code, project-authored | Schematic only |
| Optional Mixamo characters (`public/mixamo/male.glb` and `female.glb`, loaded by `components/body/loadCharacter.js`) | Adobe Mixamo characters converted to GLB with an arms-down pose: male (Remy) for male patients, female (Shannon) for female patients. Mixamo terms allow use in own projects but not redistribution of the characters as files. **Not in git and not on gh-pages**; `/public/` is git-ignored. Used only in the private preview `medquest-preview-mixamo.html` for the member. Maintainer to confirm the terms before any wider use. | Visual characters only. Not validated anatomical models. Children use the same characters, scaled down by age about their feet (about 0.68 for a 9-year-old, about 0.88 for a 13-year-old). The procedural body stays the fallback when a file is missing. |
| Classic-mode 3D patient and trial models | Not in git. They come from the `public/` binaries in the register below, which are unlicensed until cleared. Do not publish them. | Not validated |
| Adult-male patient mesh (classic mode, from `public/`) | Described as a project-authored surrogate in earlier notes; not confirmed. Treat as unresolved. | Surrogate for the 22-year-old female pyelonephritis patient and for child cases - disclosed in UI |
| Child proportions (classic mode) | Scaled via WHO 2006/2007 median heights (`lib/heightForAge.js`) | Approximate only; not a validated pediatric model. Causal child cases use the adult placeholder body. |
| Documentation screenshots (`docs/evidence/stage-1/`, 6 PNG) | Taken from this project's own build during QA | Not clinical images |
| Fonts and icons | No font files in git. `app/icon.svg` is the only tracked image asset (project-made). | n/a |

## Per-file register of the `public/` binaries (status: UNRESOLVED)

These files are not in git. `/public/` is git-ignored (see `.gitignore`) so
nothing from them is published or deployed. They were found in the working copy
of the source repo and are needed only for the 3D preview. Licence, author and
reviewer are unknown for every row until the maintainer confirms them. Until
then, do not publish, deploy or redistribute them.

| File | Size | Used by | Licence / author | Reviewer | Status |
|---|---|---|---|---|---|
| `public/candidate7/grab.glb` | 11.4 MB | patient mesh, full-detail option (`/clinical-grab` page, when not `?lite`) | unknown | - | unresolved |
| `public/candidate7/grab-lite.glb` | 6.3 MB | default patient mesh (`CaseAdaptedPatient`, neck signs in `CaseNeckSigns`) | unknown | - | unresolved |
| `public/candidate7/sam.glb` | 21.1 MB | alternative mesh, selectable by name (`which === 'sam'`); no default use found | unknown | - | unresolved |
| `public/patient_refined.glb` | 2.3 MB | no code reference found by name; probably unused | unknown | - | unresolved |
| `public/trial/animation.glb` | 7.6 MB | motion and rig trial pages (`app/motion-trial`, `RefinedRigTrial`, `SkinRigTrial`, `ResearchRigTrial`) | unknown | - | unresolved |
| `public/trial/candidate.gltf` | 24 KB | same trial pages (text glTF; reads the buffer and textures below) | unknown | - | unresolved |
| `public/trial/Superhero_Male_FullBody.bin` | 0.7 MB | buffer referenced by `candidate.gltf` | unknown; name suggests a third-party character model | - | unresolved, likely a third-party asset |
| `public/trial/T_Superhero_Male_Normal.png` | 4.3 MB | texture referenced by `candidate.gltf` | unknown; name suggests a third-party character model | - | unresolved, likely a third-party asset |
| `public/trial/T_Superhero_Male_Dark.png` | 1.4 MB | texture (by name, likely referenced by `candidate.gltf`) | unknown; name suggests a third-party character model | - | unresolved, likely a third-party asset |
| `public/trial/T_Superhero_Male_Roughness.png` | 3.2 MB | texture (by name, likely referenced by `candidate.gltf`) | unknown; name suggests a third-party character model | - | unresolved, likely a third-party asset |
| `public/trial/T_Hair_1_BaseColor.png` | 1.6 MB | texture (by name, likely referenced by `candidate.gltf`) | unknown; name suggests a third-party character model | - | unresolved, likely a third-party asset |
| `public/trial/T_Hair_1_Normal_png.png` | 3.8 MB | texture (by name, likely referenced by `candidate.gltf`) | unknown; name suggests a third-party character model | - | unresolved, likely a third-party asset |
| `public/trial/T_Eye_Brown.png` | 36 KB | texture (by name, likely referenced by `candidate.gltf`) | unknown | - | unresolved |
| `public/trial/T_Eye_Normal_png.png` | 15 KB | texture (by name, likely referenced by `candidate.gltf`) | unknown | - | unresolved |

Stage 7 check: `git ls-files public` returns nothing, and `.gitignore` still
lists `/public/`. The preview build (`scripts/preview/build.mjs`) refuses to
include any file from `public/`, so the single-file preview has no binaries.

Owner action needed: for each row, confirm the source and licence (CC0, or a
licence that allows redistribution with attribution), or replace it with
project-authored or CC0 geometry. The `Superhero` and `Hair` names suggest a
third-party character kit; treat them as not cleared until checked.
