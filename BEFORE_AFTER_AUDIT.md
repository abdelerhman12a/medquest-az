# MedSim Quest — Clinical Audit: Before & After

**Repository:** https://github.com/abdelerhman12a/medsim-quest
**Instructions applied:** `MedSim_Quest_Clinical_Audit_Plan.pdf` ("instructions.md — Clinical Dependability, Pedagogical, and Governance Audit for MedSim Quest", guidelines current as of November 2026)
**"Before" verified against:** live repo on branch `main`, commit `d005df457423ddd5bfeed519a757b1699364430f` — every "before" item below was read directly from that code, not just copied from the audit PDF.
**"After" is:** branch `clinical-audit/before-after` — a pull request against `main`, prepared from the local working copy in `workspace/medsim-audit/src/` and pushed with the user's approval on 2026-11-25. Nothing was merged to `main`. Repository access was verified live against `main` @ `d005df4` before pushing.
**Honest status key:** ✅ Done in this PR · 🟡 Partially done · ⛔ Cannot be done by code alone — needs a human / external gate (named in §6)

> Educational boundary (audit §3, applied throughout): MedSim Quest is an educational bacteriology simulation using synthetic (fictional) patients only. It is not a medical device, not clinical decision support, and never for diagnosing, treating, or managing real patients. No real-patient input, no dosing calculator, no EHR integration, and no effectiveness claims were added — and none may be added under the audit's boundary rules.

---

## 1. Before — what the repo actually looked like

### 1.1 Roster and structure
| Fact | Before (verified) |
|---|---|
| Cases in `lib/cases.js` | **11** — staph-aureus-abscess, strep-pharyngitis, meningococcemia, diphtheria, tetanus, upec-pyelonephritis, typhoid, cholera, pseudomonas-burn, tuberculosis, ehec-hus (the last added via `CASES.push`) |
| README | Said **"10 clinical cases"** — out of date against its own code |
| `scripts/validate-case-exams.mjs` | **Hardcoded 10 everywhere** (`CASES.length == 10`, `CASE_EXAMS keys == 10`) — so the validator **failed on the real 11-case roster** instead of protecting it |
| `lib/caseExams.js` | **Corrupted:** `CASE_EXAMS['ehec-hus']` was not a case adapter — it was a nested object containing a second copy of all 11 cases. Plus the typo **`reports3 months`** in the tuberculosis cue |
| `lib/caseVisuals.js` | **Same corruption, not listed in the audit PDF** — found during this work: `CASE_VISUALS['ehec-hus']` also nested duplicate copies of all 11 cases |
| Citations | Every case had `contentStatus: 'book'` and cited **only** the undistributed Zagazig textbook in `source`. No structured `citations[]`, no `reviewMeta` on any case |
| Pearls | ehec-hus had **no `pearls` array** (the other 10 had exactly 3 each) |

### 1.2 Engine and monitor (verified in `lib/engine.js`, `components/`)
| Defect | Before |
|---|---|
| TD-01 vitals | `answer()` moved **every vital 50% toward recovered on every correct answer, at every stage** — a cholera patient's BP "improved" for naming TCBS agar |
| TD-06 spelling | `vitalStatus('spo2', …)` returned **`SEVERE HYPoxIA`** |
| TD-06 duplicate key | `publicCase()` contained `presentation: c.presentation \|\| null` **twice** |
| TD-06 trust comment | Header said **"No client trust"**, yet `GameClient.jsx` submits the mutable client-held session object to `/api/case/[id]/answer` |
| TD-06 duplication | `GameClient.jsx` carried its own duplicated `statusOf()` logic, plus unused `roomReady` state and an unused `loadProgress` import |
| TD-02 SpO2 | Every case defines `spo2` and the engine evaluates it, but **`VitalsMonitor.jsx` rendered only HR, BP, RR and Temp — SpO2 was never shown** |
| TD-05 accessibility | ECG canvas and 3D loops ran indefinitely with **no pause control, no `prefers-reduced-motion` handling, no aria label** on the ECG canvas |

### 1.3 The three P0 clinical cases (verified wording)
| Case | Before — the dangerous teaching |
|---|---|
| **FC-01 meningococcemia** | Stage 2 performed an immediate LP and taught CSF "cell count **over 20,000/mm3**"; Stage 3 taught to **"treat on the diagnostic smear"**; pearls repeated the 20,000 figure; presentation placed purpura on **hands and feet** (vignette: legs); prophylaxis was rifampin only, with "amoxicillin added for immunocompromised" |
| **FC-02 pseudomonas-burn** | Stage 4's *correct* answer was **"treat only after antibiotic susceptibility testing"**; a pearl read **"Never treat blindly — susceptibility testing first"** — in a febrile (39.4 °C), tachycardic burn patient |
| **FC-03 upec-pyelonephritis** | Stage 4 was "guided by in-vitro susceptibility testing" with **no mandate for immediate empiric therapy**; the outcome celebrated **"the follow-up culture is sterile"** (routine test-of-cure); family was the outdated **Enterobacteriaceae**; no pregnancy test; a distractor was "Cranberry juice and rest" |

### 1.4 P1/P2 case findings (verified counts in `lib/cases.js`)
diphtheria: antitoxin + "penicillin or erythromycin", no DAT dose, no sensitivity-testing policy · strep-pharyngitis: "**S. pyogenes until proven otherwise**", antibiotics claimed to prevent glomerulonephritis, school return only after the full course · tuberculosis: **streptomycin listed as first-line**, AFB smear as primary diagnosis, "non-infectious in 2–3 weeks" with no smear-clearance rule · typhoid: bone-marrow culture "**always positive**" (×2), Widal ≥1/160 taught as diagnostic, ciprofloxacin as universal drug of choice, rose spots on the upper arms · cholera: "tetracycline or ciprofloxacin", and "**tetracycline chemoprophylaxis for close contacts**" in the explain · tetanus: penicillin G co-equal first-line, no HTIG dose, "Anxiety attack" as a distractor · staph-aureus-abscess: mecA = resistance to "**ALL beta-lactams**", mandatory IV vancomycin for a stable localized abscess, "streptogramins" for VRSA · ehec-hus: unattributed "**12.9% in one series**", no pearls, no NSAID warning

---

## 2. After — what this PR changes, by audit ID

### P0 — Critical safety & structural integrity
| ID | After | Status |
|---|---|---|
| **FC-01 meningococcemia** | Stage 2 rewritten: blood cultures + whole-blood meningococcal PCR first, **empiric IV ceftriaxone within 1 hour**, LP explicitly deferred (purpura / shock / coagulopathy are contraindications). CSF teaching corrected to **>1,000 WBC/µL**, glucose <50% of serum, with the warning that early fulminant disease can show minimal pleocytosis. Explain/pearls add IV dexamethasone 10 mg q6h (stop if *N. meningitidis* confirmed), IV ampicillin for Listeria risk, droplet precautions, public-health notification, audiology within 4 weeks, and CDC 2024 contact prophylaxis (rifampin / IM ceftriaxone / azithromycin; ciprofloxacin-resistance threshold). Purpura signs moved to the **legs** | ✅ |
| **FC-02 pseudomonas-burn** | Stage 4 correct answer is now **immediate antibiogram-guided empiric IV antipseudomonal therapy** (cefepime / piperacillin-tazobactam / ceftazidime / meropenem, ± vancomycin for MRSA risk) **+ urgent excision/debridement**, de-escalated by AST. Workup teaches blood cultures + deep tissue biopsy over surface swabs. The "never treat blindly" pearl is replaced; prophylactic antibiotics for uninfected burns are explicitly warned against | ✅ |
| **FC-03 upec-pyelonephritis** | Stage 4 now requires β-hCG, urinalysis, pre-treatment urine + blood cultures, then **immediate empiric therapy** using the IDSA 2025 four-step cUTI approach, early IV-to-oral switch, 5–7 day fluoroquinolone-treated duration. "Cranberry juice" distractor replaced with the real dangerous error — **nitrofurantoin / oral fosfomycin, which must never be used for pyelonephritis**. "Follow-up culture is sterile" deleted; no routine test-of-cure. Family updated to **Enterobacterales** | ✅ |
| **TD-01 engine vitals** | `lib/engine.js`: correct answers in Stages 1–3 **no longer move vitals at all**. Vitals transition only after the treatment stage, with a `timeLabel` ("Illustrative teaching snapshot — 24–48h after starting effective treatment"). Verified by an automated test (§5) | ✅ |
| **TD-06 / VG-01 structure** | `caseExams.js` **and** `caseVisuals.js` flattened — 11 clean top-level entries each, no nested duplicates; `reports3 months` → `reports 3 months`; `SEVERE HYPOXIA` fixed; duplicate `presentation` key removed; engine trust comment rewritten to state the real model (answer keys server-side, session client-held and not tamper-proof); `GameClient.jsx` now delegates to the shared `vitalStatus()` (keeping its child HR/RR suppression), and its unused `roomReady` / `loadProgress` were removed. Validator repaired to derive counts from `CASES.length`, new `scripts/validate-cases.mjs` added, a CI workflow to run both on every PR was prepared locally (`.github/workflows/validate.yml`, content in the PR description) but could **not** be pushed by the GitHub integration (403 — it lacks workflow-file permission), so it must be added manually in one copy-paste | ✅ |

### P1 — Major guideline updates
| ID | After | Status |
|---|---|---|
| **FC-04 diphtheria** | Stage 4: **DAT 80,000 IU, single non-weight-based dose** (bull neck + ≥48 h), **14-day macrolide first-line** (azithromycin 10–12 mg/kg), WHO 2024 rule **against routine DAT sensitivity testing** (anaphylaxis readiness instead), non-cotton throat+nasal swabs, ECG monitoring, droplet precautions until 2 negative cultures ≥24 h apart, contact prophylaxis, convalescent toxoid | ✅ |
| **FC-05 strep-pharyngitis** | "Until proven otherwise" deleted. Teaching now: McIsaac/Centor scoring ≥3 y, **RADT with mandatory backup throat culture after a negative RADT in ages 3–18**, amoxicillin **50 mg/kg** ×10 d first-line, cephalexin for non-immediate allergy, macrolides/clindamycin only for anaphylactic allergy, antibiotics prevent **ARF — not PSGN**, school return once afebrile + **12–24 h** on antibiotics | ✅ |
| **FC-06 tuberculosis** | **Streptomycin removed** from first-line. Diagnosis leads with **Xpert MTB/RIF Ultra (mWRD)** + culture/DST + HIV testing; TST/IGRA reframed as contact screening. Regimens: daily **2HRZE/4HR** or eligible **4-month 2HPZM/2HPM**; de-isolation only after response **+ 3 negative AFB smears 8–24 h apart**; household contact screening + TPT | ✅ |
| **FC-07 typhoid** | "Always positive" corrected (bone marrow ≈80–96%, blood culture ≈50–66% per set). **Widal explicitly labelled unreliable / not recommended by WHO & CDC** with a "Textbook vs current guideline" note. Therapy stratified by resistance risk: ciprofloxacin only if susceptible, ceftriaxone / azithromycin by severity, **azithromycin or meropenem for XDR**; rose spots moved to trunk/abdomen | ✅ |
| **FC-08 cholera** | **WHO Plan C** specified (100 mL/kg Ringer's lactate: 30 mL/kg in 30 min, then 70 mL/kg over 2.5 h; D5W explicitly not a substitute), early ORS, zinc for under-5s, and **single-dose doxycycline** (azithromycin if resistant). **Household/mass chemoprophylaxis deleted and explicitly taught as not recommended** (GTFCC/WHO) | ✅ |
| **FC-09 tetanus** | **Metronidazole first-line** (penicillin G demoted with the GABA-A rationale), **HTIG 500 IU IM once**, IV benzodiazepines in a quiet dark ICU, open debridement, **separate-site toxoid vaccination**, autonomic-instability warning. "Anxiety attack" distractor replaced with a realistic triage error (panic attack / discharge) | ✅ |
| **FC-10 staph-aureus-abscess** | mecA corrected to "nearly all beta-lactams **except ceftaroline / ceftobiprole**" everywhere, including the diagnosis prompt and explain; VRSA options updated (linezolid / daptomycin, not streptogramins). Stage 4 is now **severity-stratified**: I&D primary, oral TMP-SMX / doxycycline / clindamycin for this moderate stable abscess (Talan 2016 / Daum 2017), IV vancomycin reserved for severe disease | ✅ |
| **TD-02 monitor** | **SpO2 is now a fifth tile** in `VitalsMonitor.jsx`, fed by the shared `vitalStatus()`; the monitor carries the label "Illustrative teaching snapshot — not a physiological model" | 🟡 SpO2 + shared helper done; the collapsible Fleming-centile / PALS / WHO IMCI-ETAT pediatric drawer is **not** built yet |
| **TD-03 pedagogy** | Scope/prebriefing wording added to `GameClient.jsx` (persistent educational-only notice); plausible clinical-trap distractors now in FC-03 and FC-09 | 🟡 Prebriefing card, structured debrief screen, differential-commitment step and ConsequencePanel branching on 5 more cases remain |
| **VG-02 review workflow** | Every case now has `reviewMeta` (`guideline-audited-pending-sme`, reviewedAt 2026-11-25, **review due 2028-11-25**) and `CLINICAL-REVIEW.md` defines the two-reviewer sign-off (physician + microbiologist/ID pharmacist) with a 12-item rubric. A `clinical-error-report.yml` issue template was added | 🟡 Framework done — **no case is clinician-reviewed** until real reviewers sign the log |
| **VG-03 citations** | Every case now has structured `citations[]` with primary guidelines first (WHO, CDC, IDSA, NICE, ISBI, GTFCC); textbook pages remain only as the `source` cross-reference, and in-case "Textbook vs current guideline" notes were added where they diverge (typhoid/Widal, cholera/prophylaxis) | 🟡 Citation URLs still need a human link-resolution check at SME review |

### P2 / P3
| ID | After | Status |
|---|---|---|
| **FC-11 ehec-hus** | Pearls added (≥3); **NSAID warning**, hyperkalemia / fluid-overload caution in oligoanuric HUS, blood-film / microangiopathic hemolysis and WBC >20,000/µL surveillance, public-health notification; the unattributed "12.9%" replaced with cited rates (~8% overall O157 per CDC; 15–20% in high-risk Stx2 young children) | ✅ |
| **TD-04 visual cues** | Meningococcemia purpura → legs, typhoid rose spots → trunk/abdomen in case text; caseExams/caseVisuals conflicts already documented per case | 🟡 Full 3D/2D screenshot review of all 11 cases still needs a clinician |
| **TD-05 accessibility** | "Pause animations" toggle added, initial state honours `prefers-reduced-motion`, ECG canvas got `role="img"` + a descriptive aria-label | 🟡 Still needs: aria-live feedback region, keyboard-trap audit, axe-core/Playwright run and a real screen-reader pass |
| **VG-04 mobile** | `docs/MOBILE-QA.md` created as a log/protocol (3-device pass, WebGL context-loss fallback check) | ⛔ Not executed — needs physical devices |
| **VG-05 assets** | `ASSET-LICENSES.md` register started, honestly marked "provenance to be confirmed" | 🟡 Maintainer must list every `.glb` in `public/` with its license |
| **VG-06 efficacy** | `docs/EVALUATION-PROTOCOL.md` outline added; README now makes **no** effectiveness claim ("designed using evidence-based virtual-patient principles") | ⛔ Needs an IRB/exempt pilot (n ≥ 30–50) — not a code task |
| **VG-07 localization** | Not started | ⛔ Future work: externalize UI/case strings into locale modules before any Arabic translation |

---

## 3. Files changed in this PR

**Code:** `lib/cases.js` (all FC-01–FC-11 content, `citations[]`, `reviewMeta`, Enterobacterales) · `lib/engine.js` (TD-01, TD-06) · `lib/caseExams.js`, `lib/caseVisuals.js` (flattened) · `components/VitalsMonitor.jsx` (SpO2, pause, aria) · `components/GameClient.jsx` (shared `vitalStatus`, SpO2 status, scope notice, dead code removed)
**Validation:** `scripts/validate-case-exams.mjs` (repaired, dynamic counts, visuals parity) · `scripts/validate-cases.mjs` (new) · `.github/workflows/validate.yml` (prepared, not pushed — GitHub integration lacks workflow permission; YAML is in the PR description)
**Governance/docs:** `BEFORE_AFTER_AUDIT.md` (this file) · `CLINICAL-REVIEW.md` · `CHANGELOG.md` · `ASSET-LICENSES.md` · `docs/MOBILE-QA.md` · `docs/EVALUATION-PROTOCOL.md` · `.github/ISSUE_TEMPLATE/clinical-error-report.yml` · `README.md` (11 cases, boundary wording, review status, primary-citation policy)

**Not changed:** API routes, 3D assets, experimental trial routes (`breathing-refinement`, `clinical-grab`, `motion-trial`) — the audit's TD-06 instruction to gate those behind `NODE_ENV !== 'production'` + `noindex` still needs doing, because those files were outside the verified set for this PR.

---

## 4. Boundary rules now enforced in copy (audit §3)

- Persistent scope notice in `GameClient.jsx` and README: *"Educational bacteriology simulation using synthetic (fictional) patients only. Not a medical device, not clinical decision support, and never for diagnosing, treating, or managing real patients."*
- Monitor labelled an illustrative teaching snapshot, not a physiological model.
- Every release PR should pass the audit's 5-item Regulatory Boundary Check: no real-patient inputs, no dosing calculators, no clinical-care claims, disclaimers intact on all routes, `reviewMeta` badges current. **The UI surfacing of `reviewMeta.status` per case is still to be built** — the data is now in `lib/cases.js`.

---

## 5. Verification performed on the "after" state

```
$ node scripts/validate-case-exams.mjs
PASS: 11 keyed adapters in CASE_EXAMS and CASE_VISUALS, 33 valid cues,
      66 initial vital values, 1 renderer; demographic/site safeguards.

$ node scripts/validate-cases.mjs
PASS: 11 cases — ID parity, 4 stages × ≥3 options × exactly 1 correct,
      pearls, outcomes, citations, reviewMeta, plausible vitals.

Engine test (TD-01, cholera case):
  Stages 1–3 correct answers → vitals deep-equal to baseline (no recovery)
  Treatment stage → state "won", vitals = vitalsRecovered,
                     timeLabel present and non-empty
  vitalStatus('spo2', 85).label === 'SEVERE HYPOXIA'
  publicCase() contains exactly one `presentation` key and no `correct` flags
```

Spot text checks (all pass): no CSF "20,000" teaching, no "Never treat blindly", no "follow-up culture is sterile", no "until proven otherwise", no "12.9%", no streptomycin in the TB first-line list, "80,000 IU" / "500 IU" / "RADT" / "Xpert" / "XDR" / "meropenem" / "ceftaroline" all present, Widal and bone-marrow claims correctly negated.

**Not verified:** a full `next build` was not run in this environment, and no clinician has reviewed the rewritten case text. Treat the clinical wording as guideline-audited draft pending the VG-02 sign-off — exactly what `reviewMeta` now says.

---

## 6. What still gates "clinically dependable" (audit §4B)

Content edits alone cannot close these — they are the reason the status is *pending SME*, not *reviewed*:

1. **Independent licensed clinician + microbiologist review** of every case (including a pediatrician for the 4-, 6- and 9-year-old cases) — `CLINICAL-REVIEW.md`.
2. **Anatomically validated 3D / pediatric models** — current meshes are disclosed surrogates.
3. **Empirical educational-outcome evidence** — no pre/post testing of MedSim Quest itself exists yet.
4. **Real-device mobile + accessibility verification** — no low-end phone or screen-reader testing has been performed.

Plus the evidence gaps the audit flags for debriefs (STEC fluids RCT NCT05219110 still running, DAT sensitivity-testing divergence WHO vs CDC, conditional/very-low-certainty GAS scoring recommendation, HTIG optimal-dose uncertainty) — case text now avoids overstating certainty in these areas, and full debrief callouts belong with the TD-03 debrief screen.

## 7. How this became a pull request (2026-11-25)

1. Repository access was verified live (GitHub connected as `abdelerhman12a`; `main` confirmed still at `d005df4` immediately before pushing).
2. The prepared files (a partial copy by design — only the files the audit touched, not `app/`, the remaining components, or `public/`) were pushed to branch `clinical-audit/before-after` with the user's approval, and a pull request was opened against `main`.
3. **Run `npm run build` before merging** — the validators pass, but a full Next.js build was not run on the edited files. Note a separate Vercel preview build failed this morning on branch `feat/case-specific-patient-view` (commit `8125dd5`), so build health on `main` should be confirmed, not assumed.
4. SME sign-off per `CLINICAL-REVIEW.md` before any case is described as clinician-reviewed.
