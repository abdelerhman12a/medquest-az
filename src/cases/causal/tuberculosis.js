// Classic case "Three Months of Cough" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const tuberculosis = parseCase({
  "id": "tuberculosis",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'signs.*', status: 'illustrative_needs_review', note: 'Numbers in signs are illustrative. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "Three Months of Cough",
  "vignette": "A 45-year-old man presents with 3 months of persistent cough now producing blood-streaked sputum, drenching night sweats, evening fever and marked weight loss. He shares a small room with four family members.",
  "organism": "Mycobacterium tuberculosis",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "WHO",
      "title": "Consolidated Guidelines on Tuberculosis - Module 3: Diagnosis",
      "year": 2025,
      "url": "https://www.who.int/publications/i/item/9789240089488"
    },
    {
      "org": "ATS/CDC/ERS/IDSA",
      "title": "Treatment of Drug-Susceptible and Drug-Resistant Tuberculosis - Guideline Update",
      "year": 2025,
      "url": "https://www.idsociety.org/practice-guideline/treatment-of-drug-susceptible-tb/"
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
      "hr": 100,
      "bpSys": 110,
      "bpDia": 70,
      "rr": 22,
      "temp": 38.4,
      "spo2": 94
    },
    "recovered": {
      "hr": 76,
      "bpSys": 118,
      "bpDia": 76,
      "rr": 15,
      "temp": 36.9,
      "spo2": 98
    },
    "critical": {
      "hr": 118,
      "bpSys": 96,
      "bpDia": 60,
      "rr": 28,
      "temp": 39.4,
      "spo2": 89
    }
  },
  "signs": [
    {
      "id": "tuberculosis-sign-1",
      "ontology": { "hpo": ['HP:0001824'], "match": "direct", "note": "Weight loss is the direct term." },
      "label": "Marked weight loss",
      "region": "general",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Marked weight loss, with thin arms and narrow shoulders.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "presentation, inspection finding 1: Marked weight loss - thin arms and narrow shoulders",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "tuberculosis-sign-2",
      "ontology": { "hpo": ['HP:0000980', 'HP:0000975'], "match": "direct", "note": "Pallor is the pale skin. Hyperhidrosis is the forehead sweat." },
      "label": "Pale skin with forehead sweat",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Pale skin with sweat on the forehead.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "presentation, inspection finding 2: Pale skin with sweat on the forehead",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Pulmonary tuberculosis - transmitted by airborne droplet nuclei from a patient with open pulmonary TB.",
      "result": "Aerosol (airborne) infection from open pulmonary TB is the main route; his crowded room puts all four family members at risk.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Symptoms of TB disease: malaise, fatigue, night sweats, fever, persistent cough and possibly bloody sputum; reactivation favors the lung apex (p. 104).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Simple chronic bronchitis - no infection risk to anyone.",
      "result": "Hemoptysis, night sweats and weight loss are not simple bronchitis, and TB is infectious.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Hemoptysis, night sweats and weight loss are not simple bronchitis, and TB is infectious.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Lung cancer - order palliative care only.",
      "result": "Cancer is a differential, but the infectious picture must be worked up first - and it is treatable.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Cancer is a differential, but the infectious picture must be worked up first - and it is treatable.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Ziehl-Neelsen staining of a sputum smear: acid-fast bacilli appear pink in a blue background; auramine-rhodamine makes them fluoresce orange-yellow.",
      "result": "Their lipid-rich wall resists Gram stains but retains acid-fast dyes. GeneXpert MTB/RIF can detect TB DNA and rifampicin resistance the same day.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Sputum is liquefied (NALC), decontaminated (4% NaOH) and concentrated before smear and culture; fluid systems (MGIT, BACTEC) detect growth in 4-14 days (pp. 105-106).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Gram stain showing Gram-positive cocci in clusters.",
      "result": "Mycobacteria do not take up Gram stain usefully - acid-fast staining is the method.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Mycobacteria do not take up Gram stain usefully - acid-fast staining is the method.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Overnight culture on blood agar.",
      "result": "M. tuberculosis grows slowly (2-8 weeks) on Lowenstein-Jensen or Middlebrook media, not overnight on blood agar.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "M. tuberculosis grows slowly (2-8 weeks) on Lowenstein-Jensen or Middlebrook media, not overnight on blood agar.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Measure the diameter of INDURATION (not erythema); a positive test indicates previous infection but cannot by itself distinguish latent infection from active disease.",
      "result": "TST detects delayed hypersensitivity from prior exposure; thresholds vary by risk (≥5 mm in HIV/recent contacts, ≥10 mm in healthcare workers/diabetes, ≥15 mm in healthy people). Sputum smear and culture define the case.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Latent infection vs disease: both are tuberculin-positive, but only disease has symptoms and positive sputum smears/cultures - and only open disease is infectious (p. 104).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Measure the redness at 20 minutes; any red area means active TB.",
      "result": "The result is read at 48-72 h by palpating induration, and positivity does not equal active disease.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The result is read at 48-72 h by palpating induration, and positivity does not equal active disease.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "A negative test in a sick patient rules out TB completely.",
      "result": "False negatives occur with anergy (severe TB, HIV) and in the first 4-6 weeks after infection.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "False negatives occur with anergy (severe TB, HIV) and in the first 4-6 weeks after infection.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Daily combination therapy of at least four first-line drugs for at least 6 months (isoniazid, rifampin, pyrazinamide, ethambutol, and streptomycin, p. 108), with directly observed support (DOTS, p. 108). The exact regimen, phases and any shorter rifapentine-moxifloxacin option come from TB programme guidance outside this textbook; clinician to confirm.",
      "result": "Correct: combination therapy for at least 6 months, with sputum becoming non-infectious within 2-3 weeks (p. 108). The textbook lists streptomycin among the first-line drugs (p. 108); current practice has moved away from it, which is outside this textbook. The regimen, daily dosing, the isolation-lifting rule (three negative smears) and contact preventive treatment come from guidance outside this textbook; clinician to confirm.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240089488"
          }
        }
      ],
      "commits": true,
      "debrief": "The textbook lists isoniazid, rifampin, pyrazinamide, ethambutol and streptomycin as first-line drugs, and second-line drugs only when resistance occurs (p. 108). It says the tuberculin test cannot tell latent infection from disease (p. 106) and that the GeneXpert test gives same-day DNA and rifampicin-resistance results (p. 105). The rapid-test sequence and the rule that skin and blood tests never rule out active TB are outside this textbook.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "A single antibiotic for 7 days.",
      "result": "Monotherapy for days breeds drug-resistant mutants - TB needs months of combination therapy.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "monotherapy-resistant-mutants",
          "label": "Drug-resistant mutants can emerge",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. Risk raised, outcome not simulated."
          },
          "delayMin": 0,
          "effects": [],
          "text": "A single drug for a short course lets drug-resistant mutants emerge. The textbook says combination therapy for at least 6 months is needed to prevent this (p. 108). The textbook gives no number for this risk.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
            "locator": "p. 108, treatment regimens: combination of 4 drugs or more for at least 6 months",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review"
          }
        }
      ],
      "commits": true,
      "debrief": "Monotherapy for days breeds drug-resistant mutants - TB needs months of combination therapy (p. 108: combination of 4 drugs or more for at least 6 months, to reduce toxicity and prevent drug-resistant mutants).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "No treatment while he feels stable.",
      "result": "Open pulmonary TB is infectious and progressive; delaying treatment harms him and his household.",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "Open pulmonary TB is infectious and progressive; delaying treatment harms him and his household.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240089488"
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
    "good": "On daily 4-drug therapy, he improves and airborne isolation is lifted only after clinical response and three consecutive negative AFB smears. His household contacts are screened for TB infection and offered preventive treatment once active disease is excluded.",
    "poor": "Untreated open TB progressed to bilateral lung destruction and spread to the meninges - while infecting his whole household."
  },
  "pearls": [
    "Night sweats + evening fever + bloody sputum + weight loss = pulmonary TB workup (p. 104).",
    "AFB: pink in blue on Ziehl-Neelsen; GeneXpert gives same-day DNA + rifampicin resistance (p. 105).",
    "At least four first-line drugs for at least 6 months, DOTS support (p. 108); first-line drugs include streptomycin (p. 108). Regimen details and isolation rules are outside this textbook."
  ]
})
