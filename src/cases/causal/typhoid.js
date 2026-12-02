// Classic case "A Week of Rising Fever" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const typhoid = parseCase({
  "id": "typhoid",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "A Week of Rising Fever",
  "vignette": "A 19-year-old student returns from a village trip with 6 days of fever climbing higher each evening, headache, malaise, a tender abdomen and constipation. His pulse is slower than expected for the fever. The spleen is palpable, and faint rose-colored spots appear on his abdomen.",
  "organism": "Salmonella enterica serovar Typhi",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "WHO",
      "title": "AWaRe Antibiotic Book",
      "year": 2022,
      "url": "https://www.who.int/publications/i/item/9789240062382"
    },
    {
      "org": "CDC",
      "title": "Typhoid and Paratyphoid Fever - Yellow Book / HAN 00439 (XDR Typhi)",
      "year": 2024,
      "url": "https://www.cdc.gov/typhoid-fever/index.html"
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
      "hr": 88,
      "bpSys": 106,
      "bpDia": 68,
      "rr": 18,
      "temp": 40,
      "spo2": 98
    },
    "recovered": {
      "hr": 76,
      "bpSys": 116,
      "bpDia": 74,
      "rr": 15,
      "temp": 37,
      "spo2": 99
    },
    "critical": {
      "hr": 120,
      "bpSys": 86,
      "bpDia": 50,
      "rr": 26,
      "temp": 40.5,
      "spo2": 94
    }
  },
  "signs": [
    {
      "id": "typhoid-sign-1",
      "label": "Rose spots on the trunk",
      "region": "abdomen",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Faint rose-coloured spots (rose spots) on the trunk, the classic site.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "presentation, inspection finding 1: Faint rose-colored spots (rose spots) on the trunk / abdomen - the classic site",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Enteric (typhoid) fever - a generalized infection of the reticuloendothelial system and intestinal lymphoid tissue with bacteremia.",
      "result": "Enteric fever is endemic in Egypt and caused by S. Typhi and S. Paratyphi A/B/C; typhoid is commoner and more severe.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Transmission is faeco-oral via contaminated food or drinks; humans are the only reservoir - cases or carriers excreting the organism in feces or urine (pp. 64-65).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Simple food poisoning that will pass in 24 hours.",
      "result": "A week of sustained fever with rose spots and splenomegaly is not self-limited food poisoning.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Transmission is faeco-oral via contaminated food or drinks; humans are the only reservoir - cases or carriers excreting the organism in feces or urine (pp. 64-65).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Acute appendicitis.",
      "result": "Appendicitis localizes to the right iliac fossa and does not cause rose spots or splenomegaly.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Transmission is faeco-oral via contaminated food or drinks; humans are the only reservoir - cases or carriers excreting the organism in feces or urine (pp. 64-65).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Blood culture before antibiotics (at least 2 sets / larger volume) - bone marrow culture is the most sensitive test, and the textbook calls it always positive (p. 66), but it is invasive and not for routine use.",
      "result": "During the first week, blood culture is the diagnostic mainstay and is essential for susceptibility testing. Stool culture is not useful until the second week (p. 66).",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "First week: blood culture, bone marrow culture, clot culture. Second week onwards: stool and urine culture plus serology (p. 66).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Stool culture.",
      "result": "Stool culture becomes useful from the second week onwards, when the organism re-enters the intestine from the gall bladder.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "First week: blood culture, bone marrow culture, clot culture. Second week onwards: stool and urine culture plus serology (p. 66).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Widal serology today, read as a single result.",
      "result": "A single early titer can be falsely negative (tested very early in week 1, or after early antibiotics). In Egypt the textbook reads an O or H titer of 1/160 or more as recent infection and 1/80 or less as not significant; a 4-fold rise over one week is the stronger proof (p. 67).",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "First week: blood culture, bone marrow culture, clot culture. Second week onwards: stool and urine culture plus serology (p. 66).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Salmonella Typhi - lactose non-fermenter, H2S producer (black colonies on SS agar, blackening on TSI), confirmed by slide agglutination with specific antisera.",
      "result": "Pale colonies on MacConkey/DCA, H2S production, and agglutination with specific antisera clinch it; S. Typhi produces acid only (no gas) from glucose.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Salmonella: pale LNF colonies on MacConkey/DCA; SS agar detects H2S producers (black colonies); selenite/tetrathionate broth enrich stool isolates (p. 63).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Escherichia coli.",
      "result": "E. coli gives rose-pink lactose-FERMENTING colonies - the opposite picture.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Salmonella: pale LNF colonies on MacConkey/DCA; SS agar detects H2S producers (black colonies); selenite/tetrathionate broth enrich stool isolates (p. 63).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "Vibrio cholerae.",
      "result": "Vibrio is a curved oxidase-positive bacillus growing yellow on TCBS - and causes profuse watery diarrhea, not this picture.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Salmonella: pale LNF colonies on MacConkey/DCA; SS agar detects H2S producers (black colonies); selenite/tetrathionate broth enrich stool isolates (p. 63).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Stratify by severity and resistance risk, then tailor by susceptibility: ciprofloxacin ONLY if fluoroquinolone resistance risk is low or susceptibility is confirmed; IV ceftriaxone if severe/hospitalized, oral azithromycin if uncomplicated in high-resistance settings; for suspected XDR S. Typhi (e.g. travel to Pakistan/Iraq or ceftriaxone failure) use azithromycin (uncomplicated) or IV meropenem (severe). Warn about intestinal hemorrhage and perforation in weeks 2-3.",
      "result": "Correct: XDR S. Typhi (resistant to ampicillin, chloramphenicol, TMP-SMX, ciprofloxacin AND ceftriaxone) has spread since 2016, so empiric ciprofloxacin is no longer universal. Notify public health and discuss typhoid conjugate vaccine for prevention.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240062382"
          }
        }
      ],
      "commits": true,
      "debrief": "Textbook (p. 67): a single O/H titer of 1/160 or more suggests recent infection in an endemic area such as Egypt, and a 4-fold rise over a week is the stronger proof. Current WHO and CDC guidance, which is not in this textbook, advises against relying on Widal because of poor specificity and cross-reaction; base diagnosis on blood culture and susceptibility testing. Clinician to confirm.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Oral rehydration alone - antibiotics are never needed in typhoid.",
      "result": "Typhoid is a bacteremic systemic infection; without antibiotics it risks hemorrhage and perforation.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
            "locator": "stage \"treatment\", option b",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240062382"
          }
        }
      ],
      "commits": true,
      "debrief": "Textbook (p. 67): a single O/H titer of 1/160 or more suggests recent infection in an endemic area such as Egypt, and a 4-fold rise over a week is the stronger proof. Current WHO and CDC guidance, which is not in this textbook, advises against relying on Widal because of poor specificity and cross-reaction; base diagnosis on blood culture and susceptibility testing. Clinician to confirm.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "Vancomycin.",
      "result": "Vancomycin covers Gram-positives; Salmonella is a Gram-negative bacillus.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
            "locator": "stage \"treatment\", option c",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240062382"
          }
        }
      ],
      "commits": true,
      "debrief": "Textbook (p. 67): a single O/H titer of 1/160 or more suggests recent infection in an endemic area such as Egypt, and a 4-fold rise over a week is the stronger proof. Current WHO and CDC guidance, which is not in this textbook, advises against relying on Widal because of poor specificity and cross-reaction; base diagnosis on blood culture and susceptibility testing. Clinician to confirm.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 62-68 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240062382"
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
    "good": "On ceftriaxone the step-ladder fever gradually breaks over the following days. He completes treatment, avoids complications, and is told how carriers spread the disease through food handling.",
    "poor": "Without antibiotics the third week brought intestinal hemorrhage and perforation - the classic fatal complications of enteric fever."
  },
  "pearls": [
    "Week 1 = blood culture; week 2+ = stool/urine culture and Widal serology (p. 66).",
    "Widal: the textbook reads a single O/H titer of 1/160 or more as recent infection in Egypt (p. 67), but current WHO/CDC guidance (external, not in the textbook) advises against relying on it. Confirm by culture.",
    "Textbook drug of choice: a fluoroquinolone (ciprofloxacin) or a 3rd-generation cephalosporin (ceftriaxone) (p. 68). Resistance now means choosing by severity and susceptibility: ceftriaxone, azithromycin or meropenem for XDR (external guidance)."
  ]
})
