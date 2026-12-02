# Asset Licenses & Anatomical Validation (VG-05)

Status: **register started, provenance to be confirmed by the maintainer.**
Do not remove a surrogate disclaimer from any case until a clinician has
signed off the replacement mesh in CLINICAL-REVIEW.md.

| Asset area | Provenance / license | Anatomical validation |
|---|---|---|
| All 3D geometry (per README) | Original primitives, no external or paid assets - maintainer to confirm per `.glb` file in `public/` | Not validated |
| Adult-male patient mesh | Project-authored surrogate | Surrogate for the 22-year-old female pyelonephritis patient and for child cases - disclosed in UI |
| Child proportions | Scaled via WHO 2006/2007 median heights (`lib/heightForAge.js`) | Approximate only; not a validated pediatric model |

TODO (maintainer): list every `.glb` in `public/` individually with its
source file, author, license (e.g. CC0 / project-original) and reviewer.
