// Classic case "Fever, Rigors and Flank Pain" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const upecPyelonephritis = parseCase({
  "id": "upec-pyelonephritis",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'signs.*', status: 'illustrative_needs_review', note: 'Numbers in signs are illustrative. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "Fever, Rigors and Flank Pain",
  "vignette": "A 22-year-old woman presents with 2 days of severe burning urination, urinary frequency and urgency, now with high fever, rigors and marked right costovertebral angle tenderness.",
  "organism": "Uropathogenic Escherichia coli (UPEC)",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "IDSA",
      "title": "Guidelines on Management and Treatment of Complicated Urinary Tract Infections",
      "year": 2025,
      "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
    },
    {
      "org": "IDSA",
      "title": "Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections",
      "year": 2024,
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/"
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
      "hr": 114,
      "bpSys": 110,
      "bpDia": 70,
      "rr": 20,
      "temp": 39.2,
      "spo2": 98
    },
    "recovered": {
      "hr": 78,
      "bpSys": 118,
      "bpDia": 76,
      "rr": 16,
      "temp": 37.1,
      "spo2": 99
    },
    "critical": {
      "hr": 132,
      "bpSys": 88,
      "bpDia": 54,
      "rr": 28,
      "temp": 40.1,
      "spo2": 93
    }
  },
  "signs": [
    {
      "id": "upec-pyelonephritis-sign-1",
      "ontology": { "hpo": ['HP:0025145'], "match": "direct", "note": "Rigors are the shivering attacks." },
      "label": "Shivering with rigors",
      "region": "general",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Shivering with rigors.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "presentation, inspection finding 1: Shivering with rigors",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "upec-pyelonephritis-sign-2",
      "ontology": { "hpo": ['HP:0030157'], "match": "partial", "note": "Flank pain is the cause. Guarding is the behaviour and has no HPO term." },
      "label": "Guarding the right flank",
      "region": "flank",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Guarding her right flank with her hand.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "presentation, inspection finding 2: Guarding her right flank with her hand",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "upec-pyelonephritis-sign-3",
      "ontology": { "hpo": ['HP:0001041', 'HP:0001945'], "match": "direct", "note": "Facial erythema is the flushed face. Fever is the related term." },
      "label": "Flushed and feverish",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Flushed and feverish.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "presentation, inspection finding 3: Flushed and feverish",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "High fever with rigors plus flank pain and costovertebral angle tenderness.",
      "result": "Fever and rigors with CVA tenderness point to the kidney rather than the bladder. This localization is clinical reasoning outside this textbook; clinician to confirm.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Textbook (p. 58): E. coli causing UTI usually comes from the patient's own colonic flora colonizing the urogenital area. The rest of this bedside reasoning is outside the textbook.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "The burning sensation during urination.",
      "result": "Dysuria occurs in cystitis too; it does not localize to the kidney.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Dysuria occurs in cystitis too; it does not localize to the kidney.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "The patient's age and gender.",
      "result": "Young women are at risk for UTI generally, but localization comes from the clinical signs.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Young women are at risk for UTI generally, but localization comes from the clinical signs.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Urine culture on MacConkey and blood agar, with colony morphology, Gram stain, biochemical reactions and susceptibility testing.",
      "result": "Culture identifies the growth after 24 h by morphology, Gram stain and biochemical reactions - and susceptibility testing is essential because resistant (including ESBL) strains are widespread.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Lab diagnosis: specimen urine; culture on MacConkey and blood agar at 37°C; identification after 24 h (p. 60).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Blood culture alone, no urine testing.",
      "result": "The textbook lists urine as the specimen for E. coli urinary infection (p. 60). A blood culture is a separate test and does not replace the urine culture.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The textbook lists urine as the specimen for E. coli urinary infection (p. 60). A blood culture is a separate test and does not replace the urine culture.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Gram stain of the urine as the final answer.",
      "result": "Gram-stained smears are useful only in specimens normally devoid of flora, such as CSF (p. 60). Urine is cultured instead.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Gram-stained smears are useful only in specimens normally devoid of flora, such as CSF (p. 60). Urine is cultured instead.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Escherichia coli - a lactose fermenter with the classic IMViC ++-- pattern.",
      "result": "Rose-pink (lactose-fermenting) colonies plus IMViC ++-- identify E. coli (p. 57). The textbook links its fimbrial adhesins, K antigen and haemolysins to pyelonephritis and kidney damage (p. 58).",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Textbook: E. coli is a lactose fermenter with rose-pink colonies and IMViC ++-- (p. 57). Its uropathogenic factors are fimbrial adhesins that bind urinary epithelium, K antigen that interferes with phagocytosis, and haemolysins linked to kidney damage (p. 58). Pseudomonas and Salmonella are pale lactose non-fermenters (pp. 63, 87-88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Pseudomonas aeruginosa.",
      "result": "Pseudomonas is a non-fermenter with pale colonies on MacConkey and is oxidase-positive (pp. 87-88) - a different profile.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Pseudomonas is a non-fermenter with pale colonies on MacConkey and is oxidase-positive (pp. 87-88) - a different profile.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "Salmonella Typhi.",
      "result": "Salmonella is a lactose NON-fermenter producing pale colonies on MacConkey (p. 63).",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Salmonella is a lactose NON-fermenter producing pale colonies on MacConkey (p. 63).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Take a urine pregnancy test (beta-hCG), urinalysis, pre-treatment urine culture and blood cultures, then start empiric therapy immediately - never wait 24-48h for susceptibility results. Use the IDSA 2025 four-step approach (severity, resistance/ESBL risk, patient factors, local antibiogram): e.g. IV ceftriaxone, stepping down early to an AST-active oral agent, typically 5-7 days total for fluoroquinolone-treated cUTI.",
      "result": "Correct in the IDSA 2025 approach, which is outside this textbook: febrile pyelonephritis is a complicated UTI, empiric therapy starts after specimens are taken and is tailored by susceptibility, and nitrofurantoin or oral fosfomycin are not used. The textbook says E. coli antibiotic therapy should be guided by in vitro susceptibility testing because ESBL strains are widespread (p. 60). Clinician to confirm.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
          }
        }
      ],
      "commits": true,
      "debrief": "IDSA 2025 cUTI: start empiric therapy immediately after cultures, guided by severity, ESBL risk, patient factors and the local antibiogram, then tailor by susceptibility and switch IV-to-oral early. Textbook cross-reference (p. 60) on ESBL prevalence.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Any antibiotic blindly - all E. coli are uniformly sensitive.",
      "result": "Textbook (p. 60): resistant strains, especially ESBL producers, are widespread, so therapy should be guided by susceptibility testing rather than assumed sensitivity.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "blind-antibiotic-may-fail",
          "label": "Infection may not respond",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. The consequence is an inference from the textbook's point on resistance, not a stated outcome. Outcome not simulated."
          },
          "delayMin": 0,
          "effects": [],
          "text": "Resistant E. coli, especially ESBL producers, are widespread (textbook p. 60), so a blind choice may not clear the kidney infection. The textbook gives no number for this.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
            "locator": "p. 60, treatment: therapy guided by susceptibility testing, not assumed sensitivity",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review"
          }
        }
      ],
      "commits": true,
      "debrief": "Textbook (p. 60): resistant strains, especially ESBL producers, are widespread, so therapy should be guided by susceptibility testing rather than assumed sensitivity. That the infection may then not respond is an inference from this point, not a stated outcome in the book.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "Nitrofurantoin or oral fosfomycin and rest, no other antibiotics.",
      "result": "Dangerous error for pyelonephritis: nitrofurantoin and oral fosfomycin do not reach adequate renal or blood concentrations (IDSA 2025, outside this textbook; clinician to confirm).",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "Dangerous error for pyelonephritis: nitrofurantoin and oral fosfomycin do not reach adequate renal or blood concentrations (IDSA 2025, outside this textbook; clinician to confirm).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"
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
    "good": "On immediate empiric therapy, later tailored by susceptibility, her fever settles over the next days and she completes an early oral step-down course. No routine follow-up test-of-cure culture is needed while she is clinically improving and non-pregnant.",
    "poor": "Untreated, the infection progressed to septicemia with endotoxic shock - the textbook lists these as possible complications of E. coli infections (p. 58)."
  },
  "pearls": [
    "Textbook (p. 58): uropathogenic E. coli with K antigen and haemolysins can cause pyelonephritis. Fever, rigors and CVA tenderness pointing to the kidney are clinical reasoning outside this textbook.",
    "E. coli: rose-pink lactose-fermenting colonies, IMViC ++-- (pp. 57-58).",
    "Textbook (p. 60): ESBL strains are widespread, so therapy should be guided by susceptibility testing. Immediate empiric therapy and avoiding nitrofurantoin or fosfomycin for pyelonephritis are IDSA guidance outside this textbook."
  ]
})
