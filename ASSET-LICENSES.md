# Asset Licenses & Anatomical Validation (VG-05)

Status: **register started, provenance to be confirmed by the maintainer.**
Do not remove a surrogate disclaimer from any case until a clinician has
signed off the replacement mesh in CLINICAL-REVIEW.md.

| Asset area | Provenance / license | Anatomical validation |
|---|---|---|
| All 3D geometry (per README) | Original primitives, no external or paid assets - maintainer to confirm per `.glb` file in `public/` | Not validated |
| Adult-male patient mesh | Project-authored surrogate | Surrogate for the 22-year-old female pyelonephritis patient and for child cases - disclosed in UI |
| Child proportions | Scaled via WHO 2006/2007 median heights (`lib/heightForAge.js`) | Approximate only; not a validated pediatric model |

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

Owner action needed: for each row, confirm the source and licence (CC0, or a
licence that allows redistribution with attribution), or replace it with
project-authored or CC0 geometry. The `Superhero` and `Hair` names suggest a
third-party character kit; treat them as not cleared until checked.
