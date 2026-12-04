# 5-minute demo script: MedSim Quest

Audience: university dean or vice-dean. Presenter: [MEMBER NAME].
Device: a real phone (Android or iPhone), with the demo link open in a private browser window. A laptop with the same link is the backup.
Case: `ehec-hus`, "Bloody Diarrhea After a Barbecue".

Rule for the whole demo: say what is draft and what is not reviewed, before the dean asks.

---

## Timeline

| Time | Stage | What you do | What you say (plain words) |
|---|---|---|---|
| 0:00-0:30 | Purpose | Show the title screen | "This is a free game that lets medical students practise the order of decisions in bacterial infections. The patients are fictional. It is for learning, not for real patients." |
| 0:30-1:00 | Phone and notice | Open the link on the phone. Read the notice, tap "I understand" | "It runs in any phone browser. Nothing to install, no account." |
| 1:00-1:30 | Case list | Scroll the list. Point to the review label on a case | "Every case is a draft until a clinician signs it off. None is signed yet. That is the next step." |
| 1:30-2:20 | Play: History and examination | Open `ehec-hus`. Take the exposure history. Examine hydration | "The student asks questions first, then examines, in the same order a doctor would." |
| 2:20-3:00 | Play: Tests and treatment | Order the stool culture and blood tests. Start IV fluids and monitoring. Tap "Give antibiotics" once | "Some choices change the risk. This one raises the risk of a serious complication. The game shows the warning." |
| 3:00-3:30 | Undo | Tap "Undo to here". Take a different path | "The student can go back and try another path. Nothing is lost." |
| 3:30-4:20 | Debrief and body | Tap "Finish and see the debrief". Show the steps missed, the teaching points, and the 3D body with the signs | "At the end the student sees the steps they missed and the textbook teaching point for each. The body shows each sign. If the 3D view does not load, there is a flat figure." |
| 4:20-4:50 | Scope | Go back to the case list. Show the forearm-abscess label only if the member has decided to show it (see the plan) | "The cases are fictional. The review status is shown on each case. Nothing is marked reviewed until a doctor signs." |
| 4:50-5:00 | Ask | Stop on the list | [ONE ASK, CHOSEN BY MEMBER. Example: "Could we run a small pilot with a group of students, with a short anonymous feedback survey?"] |

Total: 5:00. If you run over, cut the 4:20-4:50 scope stage to one sentence. Do not cut the review wording.

---

## Words to use and words to avoid

Use:
- "educational simulation", "fictional patients", "draft", "not yet reviewed by a clinician"
- "designed using evidence-based virtual-patient principles"
- "we are planning a pilot", "we have not tested this with students yet"

Avoid:
- "proven", "validated", "improves learning", "clinically approved", "safe for patients"
- any number of students, users or results (there are none)
- any price or cost figure (none is in the project)
- "reviewed" for any case before both signatures are logged

---

## Likely questions and short answers

1. **Is the medicine correct?** "Not yet. No case has been signed off by a clinician. A review is the next step. We show the review status on every case."
2. **How many students use it?** "None yet, in a study. We have not collected data."
3. **Does it work?** "We do not know yet. The pilot design is written, but it has not been run."
4. **Does it cost anything?** "Not to run today. Any future costs will come from a budget we will share once it is checked."
5. **Is it in Arabic?** "Not yet. English first. Arabic is planned after the pilot."
6. **Does it work on every phone?** "We have checked the layout on a simulated phone screen and on a slowed-down browser. We have not yet tested on real phones. That test is the next step." (Member: change this line after the real-device test is logged in `docs/MOBILE-QA.md`.)
7. **Who owns it?** "[MEMBER NAME]. The code is open under the MIT licence." (Member: add a named owner for the review.)
8. **Are the 3D figures licensed?** "The public preview uses a figure drawn in code. Some character files are still being checked for licence terms. They are not in the public preview." (Member: confirm this is still true on the day.)
9. **The main case is a child. Is the body right for a child?** "No. The child figure is the adult body made smaller. No child body has been checked. That is one reason for the review." (Member: if you prefer an adult case for the demo, replace `ehec-hus` in the timeline.)
10. **Can we see the medical sources?** "Each case cites the textbook section. The review report lists every item and whether it matches the book."
11. **What do you need from us?** [Read the ask from the last line of the timeline.]

---

## Rehearsal checklist

Run this at least three times before the meeting. Each full run must be under 5 minutes.

Before the day:
- [ ] Open the demo link on a real Android phone (Chrome) and a real iPhone (Safari). Log the model, OS, browser and any errors in `docs/MOBILE-QA.md`.
- [ ] Check the link loads in under [MEMBER TO SET TARGET] seconds on Wi-Fi and on mobile data.
- [ ] Check that the notice appears on first visit, and that "I understand" closes it.
- [ ] Play `ehec-hus` from start to debrief once. Note any step that fails or is unclear.
- [ ] Check that "Undo to here" and "Finish and see the debrief" work.
- [ ] Check the 3D body in portrait mode. Check the flat figure as a fallback (for example, with 3D turned off in the browser if the option exists).
- [ ] Check the case list shows the draft label on each case.
- [ ] Decide whether the forearm-abscess case is shown. If shown, say it is a draft with no sources yet.
- [ ] Make a screen recording of the full run on the phone, as a backup. Keep it private unless the member agrees to share.
- [ ] Remove any test notes, personal data or real student names from the phone and browser before the demo.

On the day:
- [ ] Phone fully charged, plus a charger in the bag.
- [ ] Laptop with the same link open in a second tab, as backup.
- [ ] Private browser window open, so the notice shows.
- [ ] Phone in portrait. Brightness up. Notifications off.
- [ ] Printed one-page summary (`docs/PITCH-ONE-PAGER.md`) with the placeholders filled.
- [ ] The ask written on the one-page summary before the meeting.

If something fails during the demo:
- If the link does not load: switch to the laptop tab, then to the screen recording. Say: "The live link is slow right now. Here is a recording from the same phone."
- If the 3D body does not appear: say: "This view is a flat figure. The 3D version needs a stronger device." Then show the flat figure.
- If a clinical detail is questioned: say: "That is exactly what the clinician review will check. I will note it." Do not argue the point.

## After the demo

- Write down the questions asked, word for word, in one list.
- Send the dean the one-page summary if they ask for it.
- Update `docs/DEMO-READINESS-PLAN.md` with what was asked and what was promised.
- Do not promise a date, a budget or a pilot until the member has agreed it with the university.
