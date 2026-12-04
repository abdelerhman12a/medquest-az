# Demo readiness plan: MedSim Quest

Date: 2026-12-04. Owner: the member. Written by the Hyv worker from the repo docs (README, PLAN.md, CLINICAL-REVIEW.md, ASSET-LICENSES.md, docs/*.md).

Goal: a convincing 5-minute demo for a university dean or vice-dean, ending with a clear, small ask (a pilot, a reviewer, a slot in teaching). Not a contract, not a funding claim.

Hard limits, stated up front: no case is clinician-reviewed, no real phone has been tested, and no student has used the game in a study. Nothing in this plan is a result. Educational only. Fictional patients. Not medical advice.

---

## 1. What the university official needs to see

### 1.1 Story (one paragraph)

Bacteriology is usually learned from text. Students rarely practise the order of clinical decisions (history, examination, tests, treatment) or see what each choice changes. MedSim Quest is a free browser game where each case is a fictional patient with a bacterial infection. The student makes choices in order, the patient's state changes, "Undo to here" lets them try another path, and the debrief shows the preferred steps they missed with teaching points tied to the textbook.

Four proof points the official should see:

1. It runs in a phone browser, with no install and no paid service.
2. There are 12 case files, all bacterial infections, each with a real playable path.
3. The debrief names the steps taken and missed, and the case data cites textbook pages.
4. The status is honest: every case is marked as a draft until a clinician signs it off.

### 1.2 Five-minute demo (outline; full words in `docs/DEMO-SCRIPT-5MIN.md`)

| Time | What the official sees | Why |
|---|---|---|
| 0:00-0:30 | One sentence on purpose and scope: educational, fictional patients | Sets the boundary first |
| 0:30-1:00 | Phone: open the link, accept the educational notice, open the case list | Shows it is a phone product |
| 1:00-2:50 | Play the EHEC case (`ehec-hus`, "Bloody Diarrhea After a Barbecue"): history, examination, tests, and fluids. Tap "Give antibiotics" once to see the risk warning | Shows choices and consequences |
| 2:50-3:20 | "Undo to here", then take the other path | Shows the rewind and comparison |
| 3:20-4:20 | "Finish and see the debrief": steps missed, teaching points, the 3D body with signs | Shows the learning content |
| 4:20-5:00 | Back to the list: review status shown on each case, then the one-line ask | Honest close |

### 1.3 What to show on a phone

- Open the same link on an Android phone (Chrome) and an iPhone (Safari). Neither has been tested on a real device yet (see gap 2).
- Use a private browser window so the first-visit notice appears. Progress is kept in the browser only, so a new window starts a clean run.
- Show the portrait layout (the QA size is 390 x 844 px), the 3D body, and the flat-figure fallback if 3D fails.
- Point at the draft banner on the case: "Draft, not yet reviewed by a clinician."
- Do not present any hidden or debug values as evidence of anything. Do not show the classic mode or any Mixamo file (see section 1.4).

### 1.4 Honest limits to say out loud

- No case is clinician-reviewed. The automated check has 252 rows: 49 match the cited textbook pages by text, and 203 still need a doctor. A text match is not a clinical check.
- 38 items have no clinician-checked source: 25 complication risk numbers and 13 signs or actions (`docs/CLINICIAN-REVIEW-SHEET.md`). Risks are shown as "raised" without a number.
- The forearm abscess case is a draft with no sources. `PLAN.md` says it is not for players, but the case list shows it. Hide it or label it before the demo (decision for the member).
- The cases are written for medical students. "All undergraduate levels" is not built yet: there are no level tags.
- The interface is English only. Arabic is not started.
- The demo case `ehec-hus` is a child patient ("Examine the child"). Child figures are the adult body scaled down. No paediatric body is validated. Say so if the dean asks about the figure, or choose an adult case for the demo.
- Some 3D character files are not cleared for public use. The public build uses only the code-drawn body.
- No student data exists. Do not claim that the game improves learning. The evaluation design is an outline and has not been run.

---

## 2. Gap list (ranked by impact on the official's decision)

| Rank | Gap | Evidence in the repo | Impact | What closes it | Part |
|---|---|---|---|---|---|
| 1 | No clinician review | 0 of 12 cases signed off (`CLINICAL-REVIEW.md` log is "pending"); 203 of 252 review rows need a doctor | Very high. A dean will ask first | Named physician and microbiologist or ID pharmacist sign each case | P5 |
| 2 | No real-phone test | `docs/MOBILE-QA.md`: real Android and iPhone runs "NOT yet executed"; only headless 390 x 844 and 4x CPU-throttled runs | High. The demo is a phone demo | Real-device pass logged in `docs/MOBILE-QA.md` | P2 |
| 3 | Licences and public link | Mixamo terms "not confirmed"; `public/` binaries unlicensed; Pages preview live and labelled private preview; keep-or-remove decision open (`PLAN.md`) | High. Blocks showing a public link | Written Mixamo answer or CC0 swap; member decides which link to show | P7 |
| 4 | No learning outcomes or assessment | No learning outcomes in the repo; no scoring (the external 4-week plan's scoring item was "not started") | High for a curriculum decision | Outcome list mapped to case IDs and textbook sections | P3 |
| 5 | No evidence of learning | `docs/EVALUATION-PROTOCOL.md` is an outline; nothing run | High for investment. Only the claim "designed using evidence-based virtual-patient principles" is allowed | Pilot with a feedback survey and ethics or exemption check | P4 |
| 6 | Fit to "all levels" and the curriculum | Cases say "for medical students"; all 12 are bacterial infections; no level tags | Medium to high | Level tags and a mapping of the 12 cases to the textbook | P3 |
| 7 | Case list shows a draft | `forearm-abscess` is listed in the case index with no sources | Medium | Hide it, or present it as a draft (member decision; a code change needs the owner) | P2 |
| 8 | No budget or funding case | Stack is free today (GitHub Pages, MIT). No costs or funding figures exist in the repo | Medium | Budget table with links and dates; no invented prices | P6 |
| 9 | No usage or feedback method | Progress stays in the browser; no accounts, no analytics, no server scores | Medium. Limits what can be measured | A short feedback survey in the pilot (no tracking added) | P4 |
| 10 | No maintenance or owner plan | No support or maintenance plan in the docs; one repo owner | Medium for an investor | Named owner, update and review schedule | P6 |
| 11 | Arabic and right-to-left layout | `app/layout.jsx` sets `lang="en"`; `PLAN.md` says the Arabic decision is open | Low for this demo; medium later | Decision and roadmap | P8 |

---

## 3. The plan: 8 parts

Order of work: P7 decisions and P5 requests first (they take the longest and need other people). P2 rehearsal after the phone pass. P1 and P2 before any meeting. P6 and P3 run alongside.

### P1. Pitch one-pager
- Owner: worker (drafted); member checks every fact and fills the placeholders.
- Deliverable: `docs/PITCH-ONE-PAGER.md`.
- Done when: one page; every fact traces to a repo doc; name, contact and the ask are filled in by the member; no result is claimed.
- Status: drafted.

### P2. Demo script, phone rehearsal and phone pass
- Owner: worker wrote the script (`docs/DEMO-SCRIPT-5MIN.md`); member runs it on a real Android phone and a real iPhone.
- Deliverable: a timed run under 5 minutes on both phones; a screen recording made on the same phone as a backup; decision on the forearm draft.
- Done when: both phones logged in `docs/MOBILE-QA.md` (model, OS, browser, load time, any errors); three timed runs under 5 minutes; no console or page errors seen by the member.
- Status: script drafted; phone pass not started.

### P3. Learning outcomes and curriculum mapping
- Owner: member with an outside AI assistant (Claude suggested). Worker checks the table format and adds it to the repo.
- Deliverable: 8 to 12 learning outcomes. Each one lists the case IDs that practise it, the textbook section heading it comes from, and the step in the game (history, examination, tests, treatment).
- Done when: every outcome has a case and a textbook heading the member has opened; outcomes no case covers are listed as gaps; a course teacher agrees the list.
- Status: not started. The textbook is cited in the cases as "Infection and Immunity (S5) Theoretical, Section 1: Bacteriology".

### P4. Student feedback pilot survey
- Owner: member with an outside AI assistant (Gemini suggested).
- Deliverable: a short survey (8 to 10 questions, anonymous, no names or student numbers), a consent line, and a one-page pilot plan with group size and timing chosen by the member.
- Done when: a staff member at the university has approved the survey; the member knows whether an ethics review or exemption is needed; the plan states that no result is claimed before data is collected. `docs/EVALUATION-PROTOCOL.md` suggests 30 to 50 students for a full study; that number is the member's choice.
- Status: not started.

### P5. Clinical review process
- Owner: member (finding and asking reviewers is a person-to-person ask). Worker keeps the review sheets and the sign-off log up to date when replies arrive.
- Deliverable: one named physician and one named clinical microbiologist or ID pharmacist; the filled-in `docs/CLINICIAN-REVIEW-SHEET.md` for the cases in the pilot; the sign-off table in `CLINICAL-REVIEW.md` filled in.
- Done when: a case is called "reviewed" only after both signatures are in the log. Until then every case stays a draft. The review sheet says about 20 minutes per case for a focused check.
- Status: sheet written; reviewers not asked.

### P6. Cost, sponsorship and budget
- Owner: member with an outside AI assistant that can search the web (ChatGPT suggested).
- Deliverable: a budget table with one row per item: current cost (zero today), possible future cost, source link, and the date checked. Possible items: domain name, test phones (if none are available), clinician time, translation, paediatric or licensed 3D models.
- Done when: every price has a link and date; unknown prices say "get a quote"; the ask to the university is written as a choice (for example, a room, a pilot slot, a reviewer, or money). No number is invented.
- Status: not started. Current stack costs nothing (`docs/BUDGET.md` covers 3D targets only).

### P7. Risks and licences
- Owner: worker keeps the risk register (section 7 of this file) and `ASSET-LICENSES.md` current. Member gets the written Mixamo answer (or chooses a CC0 swap) and decides the public link. A lawyer or the university IP office, not an AI, gives the final legal view.
- Deliverable: written Mixamo decision; a list of files cleared for public use; a decision on the public preview link.
- Done when: the public build ships only cleared files; the risk register has an owner for each item; no legal claim is made without a written answer.
- Status: the register is in section 7. Mixamo terms are recorded as not confirmed in `ASSET-LICENSES.md`.

### P8. Arabic localisation roadmap
- Owner: worker writes the roadmap steps (below). Member with an outside AI assistant (Claude suggested) for Arabic layout questions. A native Arabic speaker with medical training checks terms.
- Deliverable: the decision (English only for the demo, Arabic next, or both); the list of UI strings to move into translation files; a sample Arabic screen checked on a phone.
- Done when: the decision is recorded in `PLAN.md`; no Arabic text goes public before a native speaker checks it; right-to-left layout tested on a phone.
- Roadmap steps: (1) move UI text out of the code into one language file; (2) set `lang` and `dir` per language; (3) load an Arabic-capable font; (4) translate the UI first, then the cases in a separate review; (5) phone test in both languages.

---

## 4. Ready-to-paste prompts (one per part, free tools only)

How to use: copy one prompt into the free version of Gemini, ChatGPT or Claude. Replace the bracketed text. Do not paste passwords, tokens, personal data or student names. Ask the assistant to say when it is not sure. Check every fact against the repo or the source before it goes to anyone.

Shared context (already inside each prompt below): MedSim Quest is a free browser-based educational simulation for medical students about bacterial infections. It has 12 fictional patient cases. Each case has steps (history, examination, tests, treatment), a 3D body drawn in code, "undo to here", and a debrief that cites the textbook "Infection and Immunity", Section 1: Bacteriology. No case is clinician-reviewed. No student has used it in a study. It costs nothing to run. The aim is a demo for a university dean.

### P1 prompt (ChatGPT or Claude): one-pager polish
```
I am a medical student building MedSim Quest, a free browser-based educational simulation for medical students about bacterial infections. It has 12 fictional cases, no case is clinician-reviewed yet, and no student has used it in a study. I want a one-page summary for a university dean.

Task: make the summary clearer and more persuasive in plain English, on one page. Keep every fact exactly as written. Do not add numbers, results, names or claims. Keep the "not done yet" section. Mark anything unclear with [TO CONFIRM]. Return the text only.

Text to improve:
[PASTE THE FULL TEXT OF docs/PITCH-ONE-PAGER.md HERE]
```

### P2 prompt (Gemini): hard questions and phone rehearsal
```
Act as a sceptical university dean (vice-dean for teaching) hearing a 5-minute demo of MedSim Quest, a free browser game for medical students about bacterial infections. Facts you may use: 12 fictional cases; every case is a draft and none is reviewed by a clinician; 203 of 252 automated review rows still need a doctor; the game has not been tested on a real Android or iPhone yet; there is no student data; it has no Arabic yet; it costs nothing to run.

Task 1: write 10 hard questions a dean would ask. For each, give a short honest answer that uses only the facts above. If the facts do not answer it, write "We do not know yet" and say what would answer it.
Task 2: write a phone rehearsal checklist for a 5-minute demo (devices, private window, battery, backup recording, what to say if the 3D body fails).

Do not invent numbers, results, or sources.
```

### P3 prompt (Claude): learning outcomes mapping
```
I am building learning outcomes for a free educational game for medical students about bacterial infections. The game has 12 cases. Each case has four steps: history, examination, tests and treatment.

Case list (ID, title):
- ehec-hus: Bloody Diarrhea After a Barbecue
- staph-aureus-abscess: Fever After a Skin Abscess
- strep-pharyngitis: Sore Throat With a White Exudate
- meningococcemia: Sudden Headache and Neck Rigidity
- diphtheria: The Bull-Neck Child
- tetanus: The Rusty Nail
- upec-pyelonephritis: Fever, Rigors and Flank Pain
- typhoid: A Week of Rising Fever
- cholera: Rice-Water in the Camp
- pseudomonas-burn: The Green Burn Wound
- tuberculosis: Three Months of Cough
- forearm-abscess: Painful Swelling After a Scratch (draft, no sources; leave out unless marked)

The textbook source is "Infection and Immunity (S5) Theoretical, Section 1: Bacteriology". The only textbook headings I can give you are below. Use only these; do not invent page numbers or textbook content.
[PASTE THE CHAPTER AND SECTION HEADINGS YOU HAVE]

Task: propose 8 to 12 learning outcomes a medical student should reach. For each: the outcome in one sentence; the case IDs that practise it; the textbook heading it comes from; the game step it maps to. List outcomes that no case covers. Mark anything you are unsure of with [TO CONFIRM].
```

### P4 prompt (Gemini): pilot feedback survey
```
Draft a short anonymous feedback survey for undergraduate medical students after they play one case of a free educational game about bacterial infections. The game is a browser simulation: the student takes history, examines, orders tests and chooses treatment, then reads a debrief.

Requirements:
- 8 to 10 questions. Include a consent line, a note that the survey is anonymous, and no fields for names or student numbers.
- Use a 5-point agreement scale for: clarity, realism, usefulness for learning, confidence in the order of decisions, and whether they would use it again.
- Include time taken to finish one case and one open question about what to change.
- Keep the wording plain English, short sentences.

Then list the questions a university ethics committee would likely ask about a pilot survey, and say that the local rules must be checked with the university. Do not claim any results. Give the English version only; no translation yet.
```

### P5 prompt (Claude): reviewer request email
```
I am a medical student. I want to ask a physician (and separately a clinical microbiologist or infectious-disease pharmacist) to review one or two cases of a free educational simulation. Write two short, polite emails (about 150 words each, plain English).

Facts to include:
- It is an educational simulation for medical students about bacterial infections. Patients are fictional. It is not for real patients.
- No case has been reviewed yet. I am asking for a focused check, about 20 minutes per case.
- The review sheet lists the items to check: numbers, drug choices, the order of decisions, and the textbook page each claim comes from. I will send the sheet.
- The reviewer can say agree, change or comment on each row. Nothing is published as "reviewed" until they sign.
- There is no obligation. Payment: [MEMBER TO DECIDE: none offered / state the agreed fee].

Do not say the app is reviewed or proven to help learning. Return only the two emails.
```

### P6 prompt (ChatGPT with web search): funding and costs
```
I need a budget and funding check for a free educational web app for medical students. Today it costs nothing to run: it is hosted free on GitHub Pages and the code is MIT-licensed. I am a student at [UNIVERSITY NAME, CITY, COUNTRY]. I want to know what future costs might come up and what free or low-cost support exists.

Task 1: list the possible future cost items (for example: domain name, test phones, clinician time, translation, licensed 3D models). For each, say whether it is needed now or later, and give an official source link for any price. If there is no official price, write "get a quote" and do not invent a number.
Task 2: list funding or support routes that a university in this country offers for student teaching projects (internal teaching grants, innovation offices, e-learning units). For each: name, official link, what it covers, and the date you checked it. If you cannot find an official page, write "not found".
Task 3: list the three questions I should ask the university before asking for money.

Mark anything you cannot verify with [NOT VERIFIED]. Return a table.
```

### P7 prompt (Claude): licence reading
```
I have a rigged 3D character from Adobe Mixamo in a free educational web app for medical students. The app is public, free and non-commercial, and it does not sell anything. I want to understand whether the Mixamo terms allow the character file to be served from a public web page.

Below is the text of the Mixamo Additional Terms that I copied:
[PASTE THE TERMS TEXT HERE, OR SAY IF YOU CANNOT PASTE IT]

Task 1: quote the exact clauses that answer the question. Say what is unclear.
Task 2: list 5 questions to ask the university's IP or legal office. Do not give legal advice.
Task 3: list three public-domain (CC0) 3D human character sources, each with the licence line quoted and its page link, and tell me to verify each one myself.

Mark anything you cannot verify with [NOT VERIFIED].
```

### P8 prompt (Claude): Arabic and right-to-left plan
```
I have an English web app built with Next.js and React. It is an educational game for medical students. I want to add Arabic later, keeping English as the default. Give me a plan, not code.

Task 1: list the steps to move all interface text into translation files, switch the page direction (left-to-right and right-to-left) by language, load an Arabic-capable font, and test on phone screens.
Task 2: say which steps the developer must do and which a native Arabic speaker with medical training must check (medical terms, numbers, tone).
Task 3: list 10 risks in translating medical teaching content into Arabic.
Task 4: suggest an order that would let a first Arabic version go out with the interface only, before any case text.

Do not estimate hours unless you explain how you estimated. Mark anything uncertain with [TO CONFIRM].
```

---

## 5. Fast-track items the worker has done or will do

Done in this commit:
- `docs/DEMO-READINESS-PLAN.md` (this file).
- `docs/PITCH-ONE-PAGER.md`: the one-page summary for P1, with placeholders for the member.
- `docs/DEMO-SCRIPT-5MIN.md`: the full 5-minute script, the phone rehearsal checklist, and likely questions.

Can be done once the member answers (docs only, no change to the app):
- Update the sign-off log and review sheet when reviewers reply (P5).
- Add phone results to `docs/MOBILE-QA.md` after the real-device pass (P2).
- Update `ASSET-LICENSES.md` with a written Mixamo answer or a CC0 swap record (P7).
- Add the learning-outcome table to the repo when it is checked (P3).

Needs the owner of the app code (not done here, because `components/`, `src/` and `scripts/` are being edited):
- Hide or label the `forearm-abscess` case in the case index.
- Set the page language and direction per language (P8).
- Add level tags to the cases (P3).
- Build a fresh single-file preview with `node scripts/preview/build.mjs` before the demo, and check it on a phone. The preview file already in `published/` may be out of date.

## 6. Decisions only the member can make (hand back)

1. Which link to show the dean: the live Pages preview (labelled "private preview") or a fresh single-file preview.
2. Whether to show the forearm-abscess draft.
3. Which physician and which microbiologist or ID pharmacist to ask (names and the ask itself).
4. The pilot: group size, timing, and whether to ask for a room, a reviewer, a teaching slot or money.
5. English only for the first demo, or Arabic next.
6. Mixamo: confirm the terms in writing, or replace the female and male characters with a CC0 set.

## 7. Risk register (short)

| Risk | Likelihood to matter | Mitigation | Owner |
|---|---|---|---|
| Dean reads "draft" as "unsafe" and stops | Medium | Lead with the review plan and the boundary, not the features | Member |
| A clinician finds a wrong number or drug in a case | Medium to high (203 rows open) | Demo only the reviewed-status wording; do not show risk numbers as facts | Member and worker |
| 3D fails on the dean's device | Medium | Flat figure fallback; rehearsed backup recording | Worker and member |
| Mixamo files appear on a public link | Low if the public build is checked | Public build uses code-drawn body only; check before any share | Worker |
| Someone reuses the MIT code without the review | Medium | Clear draft labels; the review status stays in the case data | Member |
| Claim of learning benefit with no data | High if not controlled | Use only the allowed wording: "designed using evidence-based virtual-patient principles" | Member |
