// Classic case "The Bull-Neck Child" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const diphtheria = parseCase({
  "id": "diphtheria",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "The Bull-Neck Child",
  "vignette": "A 6-year-old child with incomplete vaccination is brought in with a 3-day sore throat and low-grade fever. He looks severely toxic. His neck is markedly swollen, and there is a grey, tough membrane over both tonsils that bleeds when the intern tries to swab it.",
  "organism": "Corynebacterium diphtheriae",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "WHO",
      "title": "Clinical Management of Diphtheria Guideline",
      "year": 2024,
      "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
    },
    {
      "org": "CDC",
      "title": "Clinical Guidance for Diphtheria",
      "year": 2024,
      "url": "https://www.cdc.gov/diphtheria/hcp/clinical-guidance/index.html"
    }
  ],
  "variables": [
    {
      "id": "illness",
      "label": "Illness severity (drives vitals)",
      "initial": 0.5,
      "hidden": false
    }
  ],
  "vitals": {
    "initial": {
      "hr": 118,
      "bpSys": 104,
      "bpDia": 66,
      "rr": 24,
      "temp": 38.2,
      "spo2": 95
    },
    "recovered": {
      "hr": 88,
      "bpSys": 108,
      "bpDia": 70,
      "rr": 18,
      "temp": 37,
      "spo2": 99
    },
    "critical": {
      "hr": 132,
      "bpSys": 88,
      "bpDia": 52,
      "rr": 32,
      "temp": 38.9,
      "spo2": 89
    }
  },
  "signs": [
    {
      "id": "diphtheria-sign-1",
      "label": "Toxic, dusky-looking child",
      "region": "general",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Severely toxic, dusky-looking child.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "presentation, inspection finding 1: Severely toxic, dusky-looking child",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "diphtheria-sign-2",
      "label": "Swollen neck",
      "region": "neck",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Markedly swollen neck (bull neck).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "presentation, inspection finding 2: Markedly swollen neck (bull neck)",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "diphtheria-sign-3",
      "label": "Grey membrane in the throat",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "With the mouth held open, a grey membrane covers both tonsils.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "presentation, inspection finding 3: Mouth held open for inspection - scenario finding, not rendered anatomically: a grey pharyngeal membrane over both tonsils",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Pharyngeal (tonsillar) diphtheria.",
      "result": "Pseudomembrane that bleeds on removal, bull neck and a severely toxic child with only low-grade fever is the classic diphtheria picture.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Local multiplication causes necrosis; fibrinous exudate with necrotic cells forms a tough adherent pseudomembrane that bleeds on removal and may block the airway (p. 34).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Streptococcal follicular tonsillitis.",
      "result": "Streptococcal exudate is whitish-grey and wipes off; it does not form a tough bleeding pseudomembrane with bull neck.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Local multiplication causes necrosis; fibrinous exudate with necrotic cells forms a tough adherent pseudomembrane that bleeds on removal and may block the airway (p. 34).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Infectious mononucleosis.",
      "result": "Mononucleosis can mimic the exudate but not the bleeding pseudomembrane, toxemia and bull neck.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Local multiplication causes necrosis; fibrinous exudate with necrotic cells forms a tough adherent pseudomembrane that bleeds on removal and may block the airway (p. 34).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Because the exotoxin causes irreversible damage - antitoxin must be given immediately to any suspected case.",
      "result": "The textbook is explicit: antitoxin is given immediately to any suspected case without waiting for lab diagnosis, to avoid irreversible toxin damage.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diagnosis is mainly clinical; confirmation by culture (Loeffler serum, blood tellurite), PCR for the tox gene, and Elek toxigenicity testing (p. 35).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Because lab diagnosis of diphtheria does not exist.",
      "result": "Lab confirmation exists (culture on Loeffler serum and blood tellurite, PCR for the tox gene, Elek toxigenicity test) - but treatment never waits for it.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diagnosis is mainly clinical; confirmation by culture (Loeffler serum, blood tellurite), PCR for the tox gene, and Elek toxigenicity testing (p. 35).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Because antibiotics reverse the toxin effect instantly.",
      "result": "Antibiotics stop the organism, but only antitoxin neutralizes circulating toxin - and neither reverses damage already done.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diagnosis is mainly clinical; confirmation by culture (Loeffler serum, blood tellurite), PCR for the tox gene, and Elek toxigenicity testing (p. 35).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "The exotoxin diffuses into the blood (toxemia) affecting cardiac cells and nerves, while the organism itself is NOT invasive - no bacteremia occurs.",
      "result": "The toxin - produced only by strains lysogenized by phage carrying the tox gene - inhibits protein synthesis causing cell necrosis, myocarditis and neuropathy.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diphtheria toxin (A-B exotoxin from phage-lysogenized strains) inhibits protein synthesis; a toxoid is made with 0.3% formalin for vaccination (p. 33).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Massive bacteremia seeds the heart and nerves directly.",
      "result": "C. diphtheriae is non-invasive; the systemic effects are toxemia, not bacteremia.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diphtheria toxin (A-B exotoxin from phage-lysogenized strains) inhibits protein synthesis; a toxoid is made with 0.3% formalin for vaccination (p. 33).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "The pseudomembrane releases spores into the circulation.",
      "result": "C. diphtheriae is a non-spore-forming bacillus.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diphtheria toxin (A-B exotoxin from phage-lysogenized strains) inhibits protein synthesis; a toxoid is made with 0.3% formalin for vaccination (p. 33).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Give diphtheria antitoxin (DAT) immediately, IV or IM, at the dose set by the clinician (the textbook gives no dose), with an antibiotic: penicillin or erythromycin. Get anaphylaxis readiness (epinephrine, corticosteroids and antihistamines), support the airway, and do not wait for laboratory confirmation.",
      "result": "Correct: the textbook names antitoxin the cornerstone of treatment, given immediately without waiting for lab diagnosis, with penicillin or erythromycin and airway support (p. 36). It also lists a sensitivity test and anaphylaxis precautions before the dose (p. 36). The fixed dose, the choice of a macrolide over penicillin, the advice against routine sensitivity testing (WHO, Feb 2024) and ECG monitoring come from guidance outside this textbook; clinician to confirm.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "treatment-a-response",
          "label": "Starts to respond",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. The size of the effect is illustrative only."
          },
          "delayMin": 60,
          "effects": [
            {
              "variable": "illness",
              "delta": -0.15,
              "paramStatus": "illustrative_needs_review"
            }
          ],
          "text": "The patient starts to respond to this treatment. The size of the change is illustrative, not a measured rate.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
          }
        }
      ],
      "commits": true,
      "debrief": "Death comes from airway obstruction, nerve paralysis (swallowing, speech) and myocarditis with heart failure - all toxin effects (p. 34). Antitoxin neutralizes the free toxin and is the cornerstone of treatment (p. 36).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Start IV ceftriaxone alone and review in one week.",
      "result": "Without antitoxin the circulating toxin continues to damage heart and nerves.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "treatment-b-worsens",
          "label": "Condition worsens",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. The size of the effect is illustrative only."
          },
          "delayMin": 60,
          "effects": [
            {
              "variable": "illness",
              "delta": 0.15,
              "paramStatus": "illustrative_needs_review"
            }
          ],
          "text": "Without the right treatment the condition worsens. The size of the change is illustrative, not a measured rate.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
            "locator": "stage \"treatment\", option b",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
          }
        }
      ],
      "commits": true,
      "debrief": "Death comes from airway obstruction, nerve paralysis (swallowing, speech) and myocarditis with heart failure - all toxin effects (p. 34).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "Surgical excision of the pseudomembrane under general anesthesia as first step.",
      "result": "Forcible removal bleeds and risks the airway; antitoxin and antibiotics come first, with airway support if obstruction threatens.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "treatment-c-worsens",
          "label": "Condition worsens",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. The size of the effect is illustrative only."
          },
          "delayMin": 60,
          "effects": [
            {
              "variable": "illness",
              "delta": 0.15,
              "paramStatus": "illustrative_needs_review"
            }
          ],
          "text": "Without the right treatment the condition worsens. The size of the change is illustrative, not a measured rate.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
            "locator": "stage \"treatment\", option c",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
          }
        }
      ],
      "commits": true,
      "debrief": "Death comes from airway obstruction, nerve paralysis (swallowing, speech) and myocarditis with heart failure - all toxin effects (p. 34).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content"
      }
    }
  ],
  "preferredPath": [
    "assessment-a",
    "investigations-a",
    "diagnosis-a",
    "treatment-a"
  ],
  "outcomes": {
    "good": "Antitoxin (80,000 IU) given on clinical suspicion neutralized the circulating toxin. With penicillin or erythromycin (p. 36) the membrane cleared over days, with monitoring for myocarditis (p. 34). Contacts were traced and vaccination with toxoid was given (p. 33); isolation rules and contact prophylaxis timings come from guidance outside this textbook; clinician to confirm.",
    "poor": "Without antitoxin the toxin fixed to tissues: progressive myocarditis and neuropathy, and the extending pseudomembrane obstructed the airway."
  },
  "pearls": [
    "Pseudomembrane that bleeds on removal + bull neck + low-grade fever = diphtheria (p. 34).",
    "Suspect diphtheria = give antitoxin NOW; confirmation (Elek test, PCR for tox gene) later (p. 35).",
    "Toxemia without bacteremia: the toxin travels, the organism stays (p. 34)."
  ]
})
