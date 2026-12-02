// Classic case "Fever After a Skin Abscess" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const staphAureusAbscess = parseCase({
  "id": "staph-aureus-abscess",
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
      "label": "Swelling on the forearm",
      "region": "arm",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Red, hot, fluctuant swelling on the left forearm with a pointing pus head.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "presentation, inspection finding 1: Red, hot, fluctuant swelling on the left forearm with a pointing pus head",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
      }
    },
    {
      "id": "staph-aureus-abscess-sign-2",
      "label": "Flushed, feverish face",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Flushed, feverish face.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "presentation, inspection finding 2: Flushed, feverish face",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
      "debrief": "S. aureus is pyogenic: neutrophils are killed and pus is formed. The cornerstone of treating a localized abscess is drainage, with targeted antibiotics guided by susceptibility testing (pp. 3-5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
      "debrief": "S. aureus is pyogenic: neutrophils are killed and pus is formed. The cornerstone of treating a localized abscess is drainage, with targeted antibiotics guided by susceptibility testing (pp. 3-5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
      "debrief": "S. aureus is pyogenic: neutrophils are killed and pus is formed. The cornerstone of treating a localized abscess is drainage, with targeted antibiotics guided by susceptibility testing (pp. 3-5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
      "debrief": "Lab identification: Gram-stained smear (clusters among pus cells), culture on blood/nutrient agar, positive catalase (vs streptococci) and positive coagulase & DNase (p. 5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
      "debrief": "Lab identification: Gram-stained smear (clusters among pus cells), culture on blood/nutrient agar, positive catalase (vs streptococci) and positive coagulase & DNase (p. 5).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Methicillin-resistant Staphylococcus aureus (MRSA) infection.",
      "result": "The mecA changes the PBP receptor (PBP2a) and confers resistance to nearly all beta-lactams - except the 5th-generation anti-MRSA cephalosporins ceftaroline and ceftobiprole - this is MRSA.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Textbook resistance patterns (p. 6): penicillinase (plasmid, ~90%) vs MRSA (mecA - resistance across nearly all beta-lactams except ceftaroline/ceftobiprole) vs VRSA (linezolid or daptomycin - streptogramins are outdated here). Severity-stratified therapy applies; see treatment stage.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Penicillinase-producing S. aureus treatable with cloxacillin.",
      "result": "Plasmid penicillinase (about 90% of S. aureus) is overcome by penicillinase-resistant penicillins - but mecA-mediated resistance covers nearly all beta-lactams (except ceftaroline/ceftobiprole).",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Textbook resistance patterns (p. 6): penicillinase (plasmid, ~90%) vs MRSA (mecA - resistance across nearly all beta-lactams except ceftaroline/ceftobiprole) vs VRSA (linezolid or daptomycin - streptogramins are outdated here). Severity-stratified therapy applies; see treatment stage.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
      "debrief": "Textbook resistance patterns (p. 6): penicillinase (plasmid, ~90%) vs MRSA (mecA - resistance across nearly all beta-lactams except ceftaroline/ceftobiprole) vs VRSA (linezolid or daptomycin - streptogramins are outdated here). Severity-stratified therapy applies; see treatment stage.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Incision and drainage (I&D) with pus culture - the primary treatment - plus, for this moderate, hemodynamically stable abscess with fever and prior MRSA failure, an oral anti-MRSA agent such as TMP-SMX (or doxycycline / clindamycin) for 5-10 days. Reserve IV vancomycin for severe disease: hypotension/sepsis, deep or necrotizing infection, failed oral therapy or severe immunocompromise.",
      "result": "Correct: Talan 2016 and Daum 2017 showed adjunctive oral TMP-SMX/clindamycin after I&D lowers failure and recurrence. IV vancomycin is severity-stratified, not automatic for a stable localized abscess. Textbook cross-reference (p. 6).",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention in hospitals: hand hygiene, contact precautions for MRSA patients, mupirocin or relocation for carrier healthcare workers; no vaccine exists yet (p. 6).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "High-dose oral amoxicillin for 5 days.",
      "result": "Amoxicillin is a beta-lactam; mecA-mediated MRSA is resistant to it (the only beta-lactam exceptions are ceftaroline and ceftobiprole).",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "Prevention in hospitals: hand hygiene, contact precautions for MRSA patients, mupirocin or relocation for carrier healthcare workers; no vaccine exists yet (p. 6).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "Topical mupirocin to the abscess alone.",
      "result": "Mupirocin ointment is used to decolonize nasal carriers, not to treat an established abscess with fever.",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "Prevention in hospitals: hand hygiene, contact precautions for MRSA patients, mupirocin or relocation for carrier healthcare workers; no vaccine exists yet (p. 6).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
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
    "poor": "The undrained abscess seeded the bloodstream. He progressed to invasive staphylococcal sepsis requiring ICU care."
  },
  "pearls": [
    "A pus collection must be drained - antibiotics alone are not enough (p. 5).",
    "Catalase test: staphylococci positive, streptococci negative (p. 5).",
    "mecA = altered PBP2a = resistance to nearly all beta-lactams EXCEPT ceftaroline/ceftobiprole. I&D is primary; antibiotic route follows severity."
  ]
})
