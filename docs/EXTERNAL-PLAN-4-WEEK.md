# External Review Plan: 4 Weeks (input to round 3)

Source: an outside AI review of the project, received in the earlier session. It is kept here as input,
not as a decision. Each item is marked below with what the round-3 work did about it.

**Copy note.** The copy kept here is recovered from the session transcript. The original reply file was
gone when round 3 started. The transcript copy stops in the middle of section 4 ("Score by competency"),
so the last part of section 4 is not recoverable and is not reconstructed. Raw text:
`audit/gemini-src/gemini-plan-raw.txt` (outside the repo).

---

You already have a strong core: a deterministic causal engine, decision rewind, and a zero-cost stack
(Next.js 15, React 19, Three.js / React Three Fiber, GitHub Pages) with no paid services. Because this
is a medical-education simulator with unreviewed drafts and uncertain 3D asset rights, medical safety,
asset licensing, and mobile performance come ahead of visual polish or new content.

### 1. Prioritised 4-Week Plan (biggest problem first)

**Week 1: Safety, licensing, and mobile baseline**

- Medical disclaimer and scope lock: add a prominent educational-only disclaimer and prevent unverified
  causal branches from presenting unsafe clinical guidance as settled fact.
  - Round 3: the educational-only notice was already in place (commit `fe0d09d`). Unverified branches
    are marked draft or needs-review in the case files. Partly done.
- Audit 3D asset rights: quarantine or remove legacy .glb files with unclear provenance. Check Mixamo
  terms for the specific use, and prepare clean fallback options if redistribution is restricted.
  - Round 3: Mixamo files stay private and git-ignored. Terms still not confirmed. Fallback plan in
    `docs/CC0-FALLBACK-PLAN.md`. Open, needs the member.
- Test on real phones: run on actual low-to-mid-tier iOS and Android browsers over mobile data. Measure
  frame rate, memory, touch target sizes, and single-file / GitHub Pages loading.
  - Round 3: not done. Headless throttled runs only (`docs/MOBILE-QA.md`). Open, needs a real device.

**Week 2: Clinical sourcing and case verification**

- Triage the 25 unsourced items: separate core clinical facts from simulation flavour.
  - Round 3: the count is now 38 `not_sourced` items: 25 complication probabilities with no number and
    13 sign or action records with no source. Listed in `docs/CLINICIAN-REVIEW-SHEET.md`. Needs a clinician.
- Attach primary sources: link every clinical claim and sign trigger to standard references.
  - Round 3: partly done (textbook pages on most records). Guideline links still open.
- Recruit clinician reviewers: share a structured review sheet for a focused subset of cases.
  - Round 3: the sheet is written. Recruiting a reviewer is for the member.

**Week 3: Phone-friendly 3D patient and core animations**

- Fix the posture and idle loop: replace the static pose with a seated exam-bed pose and a subtle
  breathing or idle loop.
  - Round 3: breathing already exists (driven by respiratory rate, `characterPose.js`). The seated
    exam-bed pose is not done. See the round-3 audit.
- Optimise for mobile GPUs: compress textures, limit draw calls and bone or mesh complexity, and keep
  the procedural fallback lightweight.
  - Round 3: budgets measured and written to `docs/BUDGET.md`. Within the targets. Draw calls (101 on
    the procedural body) not yet measured on a phone.
- Refine character representation: address the "Shannon" appearance and expand character variety using
  clean, properly licensed assets or morph and material adjustments.
  - Round 3: checked on screen. Materials cannot change the face shape, so no fix was claimed. Default
    stays Remy. CC0 plan in `docs/CC0-FALLBACK-PLAN.md`.

**Week 4: Scoring, feedback, and bilingual architecture**

- Implement structured scoring and feedback: score clinical reasoning, critical actions, and avoided
  pitfalls, paired with decision-log explanations tied to rewind points.
  - Round 3: not started. The debrief already lists missed preferred steps and risks raised. No
    competency score exists.
- Set up i18n scaffolding (English and Arabic): externalise UI strings, add RTL layout and Arabic font
  loading, and decide whether to translate all cases or ship a core bilingual set first.
  - Round 3: not started. Open decision for the member (`PLAN.md`: Arabic UI undecided).
- Release candidate check: verify build output, GitHub Pages deployment, mobile performance budgets, and
  clinical disclaimers.
  - Round 3: build and test run on the release candidate; publishing not done (member publishes).

### 2. Professional 3D patients on a phone at zero cost

- Animations and seated exam-bed pose: an exam-bed seated idle loop (gentle chest breathing, subtle head
  or hand micro-motion) and a few physical states (guarding, calm rest). Avoid per-frame vertex updates on
  mobile. Scaling adult rigs down for children can distort proportions, so use age-appropriate proportions
  or separate child and adult base meshes.
  - Round 3: the child body is the adult mesh scaled by age (decided 2026-12-02). Seated pose not done.
- Face and skin: keep face mesh density moderate, bake skin maps, and show sign tints (pallor, cyanosis,
  sweating) through material colour and roughness rather than heavy shaders.
  - Round 3: sign tints and markers exist. No baked maps.
- Shannon and character variety: if "Shannon" looks too masculine, adjust proportions in Blender if the
  licence allows it, or swap in a distinct female or non-binary base with varied hair, clothing and skin
  tones. Keep raw Mixamo source files out of the public repo, and verify the terms before any
  redistribution. If terms conflict, switch to CC0 or open-licensed characters.
  - Round 3: Mixamo files kept out of the public build. CC0 path documented. Swap not done.

### 3. Clinician review and sourcing

- Make review low-friction: export each case as a readable brief (presentation, decision points, expected
  choices, red flags, why each outcome happens).
  - Round 3: the review sheet is a readable table. A per-case brief export is not built.
- Target specific gaps: focus reviewers on the unsourced items, dangerous omissions (missed red flags), and
  whether causal links make physiological sense.
  - Round 3: done in the review sheet.
- Source systematically: cite textbooks, clinical pathways or open educational resources for every sign,
  lab or exam finding and management step, and tag each case with its review status (Draft, Sourced,
  Clinician-Reviewed).
  - Round 3: status tags exist (draft, needs clinician review). Every case is still not clinician-reviewed.

### 4. Plan for Arabic and English, scoring, and learning feedback

**Bilingual support (English and Arabic)**

- Separate content from code: move UI labels, menus and case text into locale files. Never hard-code
  strings in 3D or simulation logic.
- Support RTL properly: `dir="ltr"` for English and `dir="rtl"` for Arabic at the document or container
  level, logical CSS properties, and test Arabic typography (shaping, line height, mixed medical terms and
  numbers) on phone screens.
- Phase the rollout: launch UI and a flagship subset of cases in both languages first, rather than
  blocking release on translating every classic case.

**Scoring and learning feedback**

- Score by competency, not just final outcome: break scoring into dimensions such as information gathering,
  prioritisation and safety, diagnostic reasoning and management, while p

*[Transcript copy ends here. The rest of section 4 is not recoverable.]*
