// Classic case "Fever After a Skin Abscess" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const staphAureusAbscess = parseCase({
  "id": "staph-aureus-abscess",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "Fever After a Skin Abscess",
  "vignette": "A 24-year-old man presents with a painful, red, fluctuant swelling on his forearm that has grown over 4 days, now with fever and chills. He is a known carrier with nasal colonization and had a similar abscess last year treated at another hospital with antibiotics that \"did not fully work\".",
  "organism": "Staphylococcus aureus",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "IDSA",
      "title": "Practice Guidelines for Skin and Soft Tissue Infections",
      "year": 2014,
      "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    },
    {
      "org": "NEJM",
      "title": "Trimethoprim-Sulfamethoxazole versus Placebo for Uncomplicated Skin Abscess (Talan)",
      "year": 2016,
      "url": "https://www.nejm.org/doi/full/10.1056/NEJMoa1507476"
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
      "hr": 108,
      "bpSys": 112,
      "bpDia": 72,
      "rr": 19,
      "temp": 38.9,
      "spo2": 98
    },
    "recovered": {
      "hr": 76,
      "bpSys": 118,
      "bpDia": 76,
      "rr": 15,
      "temp": 37,
      "spo2": 99
    },
    "critical": {
      "hr": 128,
      "bpSys": 90,
      "bpDia": 55,
      "rr": 26,
      "temp": 39.8,
      "spo2": 94
    }
  },
  "signs": [
    {
      "id": "staph-aureus-abscess-sign-1",
      "ontology": { "hpo": ['HP:0025615'], "match": "partial", "note": "Abscess names the finding behind the swelling. The pointing pus head has no separate term." },
      "label": "Swelling on the forearm",
      "region": "arm",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Red, hot, fluctuant swelling on the left forearm with a pointing pus head.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "presentation, inspection finding 1: Red, hot, fluctuant swelling on the left forearm with a pointing pus head",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "staph-aureus-abscess-sign-2",
      "ontology": { "hpo": ['HP:0001041', 'HP:0001945'], "match": "direct", "note": "Facial erythema is the flushed face. Fever is the related term." },
      "label": "Flushed, feverish face",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Flushed, feverish face.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "presentation, inspection finding 2: Flushed, feverish face",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Assess the lesion and plan surgical evacuation (drainage) of the pus collection, sending pus for culture.",
      "result": "Any pus collection, e.g. an abscess, has to be surgically evacuated - and pus is the right specimen for culture.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "S. aureus is pyogenic: neutrophils are killed and pus is formed. The cornerstone of treating a localized abscess is drainage, with targeted antibiotics guided by susceptibility testing (pp. 2-5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Start oral antibiotics alone and review him in two weeks.",
      "result": "Antibiotics without draining a formed abscess leave the pus collection in place and the fever persists.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Antibiotics without draining a formed abscess leave the pus collection in place and the fever persists.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Apply ice and a tight bandage to limit the spread.",
      "result": "Compression does not treat a pus collection; it delays definitive management.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Compression does not treat a pus collection; it delays definitive management.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Gram-positive cocci in clusters between pus cells, catalase-positive, coagulase-positive.",
      "result": "Clusters of Gram-positive cocci plus a positive catalase test separate staphylococci from streptococci (catalase-negative); coagulase positivity identifies S. aureus.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Lab identification: Gram-stained smear (clusters among pus cells), culture on blood/nutrient agar, positive catalase (vs streptococci) and positive coagulase & DNase (p. 5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Gram-positive cocci in chains, catalase-negative, bacitracin-sensitive.",
      "result": "Chains with negative catalase and bacitracin sensitivity describe Streptococcus pyogenes, not staphylococci.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Chains with negative catalase and bacitracin sensitivity describe Streptococcus pyogenes, not staphylococci.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Gram-negative diplococci inside pus cells, oxidase-positive.",
      "result": "That describes Neisseria. The smear here shows Gram-positive cocci.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "That describes Neisseria. The smear here shows Gram-positive cocci.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Methicillin-resistant Staphylococcus aureus (MRSA) infection.",
      "result": "A mecA gene changes the penicillin-binding protein receptor and confers resistance to all beta-lactam antimicrobials, so this is MRSA (textbook p. 6). The ceftaroline and ceftobiprole exceptions are outside the textbook; clinician to confirm.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Textbook resistance patterns (p. 6): penicillinase (plasmid, about 90% of S. aureus) vs MRSA (mecA, resistance to all beta-lactams; drug of choice vancomycin) vs VRSA (drug of choice linezolid or streptogramins). The textbook names vancomycin as the drug of choice for MRSA; oral options come from guidance outside the book (clinician to confirm).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Penicillinase-producing S. aureus treatable with cloxacillin.",
      "result": "Plasmid penicillinase (about 90% of S. aureus) is overcome by penicillinase-resistant penicillins such as methicillin, nafcillin and cloxacillin (textbook p. 6). mecA-mediated resistance covers all beta-lactams, so this route fails for MRSA.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Plasmid penicillinase (about 90% of S. aureus) is overcome by penicillinase-resistant penicillins such as methicillin, nafcillin and cloxacillin (textbook p. 6). mecA-mediated resistance covers all beta-lactams, so this route fails for MRSA.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "Vancomycin-resistant S. aureus (VRSA).",
      "result": "VRSA requires documented vancomycin resistance, which is not shown here.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "VRSA requires documented vancomycin resistance, which is not shown here.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Incision and drainage (I&D) with pus culture - the primary treatment - plus an oral anti-MRSA agent such as TMP-SMX for 5-10 days, given this moderate, hemodynamically stable abscess with fever and prior failure.",
      "result": "Drainage is correct (textbook p. 5). The oral TMP-SMX option comes from trials and guidance outside this textbook (clinician to confirm). The textbook names vancomycin as the drug of choice for MRSA (p. 6), so this choice differs from the book and needs clinician review.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention in hospitals: hand hygiene, contact precautions for MRSA patients, mupirocin or relocation for carrier healthcare workers; no vaccine is available yet (p. 6).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "High-dose oral amoxicillin for 5 days.",
      "result": "Amoxicillin is a beta-lactam, and MRSA is resistant to all beta-lactams (textbook p. 6). Amoxicillin does not treat an MRSA abscess.",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "Amoxicillin is a beta-lactam, and MRSA is resistant to all beta-lactams (textbook p. 6). Amoxicillin does not treat an MRSA abscess.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "Topical mupirocin to the abscess alone.",
      "result": "Mupirocin ointment is used to decolonize nasal carriers, not to treat an established abscess with fever.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "mupirocin-abscess-persists",
          "label": "Abscess is not drained",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. Risk raised, outcome not simulated."
          },
          "delayMin": 0,
          "effects": [],
          "text": "The pus collection stays in place because it was never drained. The textbook says any pus collection has to be surgically evacuated (p. 5). The textbook gives no number for how often this fails.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
            "locator": "p. 5, treatment: any pus collection has to be surgically evacuated",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review"
          }
        }
      ],
      "commits": true,
      "debrief": "Mupirocin ointment is used to decolonize nasal carriers, not to treat an established abscess with fever. The textbook says any pus collection has to be surgically evacuated (p. 5), so without drainage the abscess stays in place.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pathogenesis, diagnosis, resistance, treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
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
    "good": "After drainage and targeted antibiotics, the fever settles over the following days and the wound granulates. He is educated about nasal carriage and hygiene to prevent recurrence.",
    "poor": "The undrained abscess seeded the bloodstream. He progressed to invasive staphylococcal sepsis requiring ICU care. (Spread through the blood is textbook p. 2; the ICU course is a clinical illustration not in the book.)"
  },
  "pearls": [
    "Any pus collection, e.g. an abscess, has to be surgically evacuated; antibiotics follow susceptibility testing (p. 5).",
    "Catalase test: staphylococci are positive, streptococci and enterococci are negative (p. 5).",
    "mecA changes the penicillin-binding protein and gives resistance to all beta-lactams; the textbook names vancomycin as the drug of choice for MRSA (p. 6). I&D is primary (p. 5)."
  ]
})
