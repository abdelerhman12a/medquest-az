// Classic case "The Green Burn Wound" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const pseudomonasBurn = parseCase({
  "id": "pseudomonas-burn",
  "title": "The Green Burn Wound",
  "vignette": "A 40-year-old man is on the burns unit 5 days after a house fire. His burn wound now shows a blue-green discharge with a sweet grape-like odor, and he has spiking fevers with chills.",
  "organism": "Pseudomonas aeruginosa",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "ISBI",
      "title": "Practice Guidelines for Burn Care",
      "year": 2016,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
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
      "hr": 118,
      "bpSys": 104,
      "bpDia": 64,
      "rr": 22,
      "temp": 39.4,
      "spo2": 96
    },
    "recovered": {
      "hr": 80,
      "bpSys": 118,
      "bpDia": 76,
      "rr": 16,
      "temp": 37,
      "spo2": 99
    },
    "critical": {
      "hr": 134,
      "bpSys": 84,
      "bpDia": 50,
      "rr": 28,
      "temp": 40,
      "spo2": 92
    }
  },
  "signs": [
    {
      "id": "pseudomonas-burn-sign-1",
      "label": "Burn with blue-green discharge",
      "region": "arm",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Burn wound on the right forearm with blue-green discharge.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "presentation, inspection finding 1: Burn wound on the right forearm with blue-green discharge",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "pseudomonas-burn-sign-2",
      "label": "Flushed, spiking fever",
      "region": "general",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Flushed, with spiking fever.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "presentation, inspection finding 2: Flushed with spiking fever",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Pseudomonas aeruginosa - the classic colonizer of burns that produces green diffusible exopigments.",
      "result": "Green exopigment and grape-like (fruity) odor on a burn are near-pathognomonic for P. aeruginosa, which persists in hospitals and resists disinfectants.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "P. aeruginosa prefers moist environments, grows even in tap water with trace nutrients, and resists disinfectants - favoring persistence in the hospital environment (p. 87).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Staphylococcus aureus.",
      "result": "Staph wound infections produce pus without green pigment or fruity odor.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "P. aeruginosa prefers moist environments, grows even in tap water with trace nutrients, and resists disinfectants - favoring persistence in the hospital environment (p. 87).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Clostridium perfringens.",
      "result": "Gas gangrene brings crepitus and tissue gas - not a green, fruity-smelling discharge.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "P. aeruginosa prefers moist environments, grows even in tap water with trace nutrients, and resists disinfectants - favoring persistence in the hospital environment (p. 87).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Green pigment on nutrient agar, pale lactose-NON-fermenting colonies on MacConkey, oxidase positive, alkaline/alkaline (red/red) TSI, grape-like odor.",
      "result": "This is the textbook identification: pigment, non-fermenter pale colonies, oxidase positive, red/red TSI - plus complete hemolysis on blood agar.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Specimen is pus (possibly greenish-blue); colonies are identified by pigment production, Gram stain and biochemical reactions (pp. 87-88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Rose-pink lactose-fermenting colonies on MacConkey with IMViC ++--.",
      "result": "That is E. coli - a fermenter, the opposite biochemical behavior.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Specimen is pus (possibly greenish-blue); colonies are identified by pigment production, Gram stain and biochemical reactions (pp. 87-88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Yellow sucrose-fermenting colonies on TCBS agar.",
      "result": "TCBS with yellow colonies points to Vibrio cholerae.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Specimen is pus (possibly greenish-blue); colonies are identified by pigment production, Gram stain and biochemical reactions (pp. 87-88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Biofilm formation that shields it from antibodies and phagocytes, plus intrinsic resistance to many antibiotics and disinfectants.",
      "result": "Biofilm lets the organism live away from antibodies and phagocytes; combined with broad antibiotic resistance, eradication is difficult.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Other virulence factors: pili, exotoxin A (acts like diphtheria toxin), proteases and elastases, and endotoxin (p. 88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Spore formation that survives boiling.",
      "result": "Pseudomonas does not form spores; its persistence comes from biofilm and resistance.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Other virulence factors: pili, exotoxin A (acts like diphtheria toxin), proteases and elastases, and endotoxin (p. 88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "It is an obligate intracellular organism invisible to immunity.",
      "result": "P. aeruginosa is an extracellular aerobe; its defenses are biofilm, toxins and enzymes.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Other virulence factors: pili, exotoxin A (acts like diphtheria toxin), proteases and elastases, and endotoxin (p. 88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Stabilize him and start empiric intravenous antipseudomonal therapy NOW, guided by the burn unit antibiogram (e.g. cefepime, piperacillin-tazobactam, ceftazidime or meropenem, plus vancomycin if MRSA risk is high), with urgent surgical excision/debridement of infected eschar - then de-escalate once susceptibility results return.",
      "result": "Correct: in febrile, tachycardic burn-wound sepsis, waiting for susceptibility results can be lethal. Take blood cultures and a deep wound tissue biopsy (surface swabs over-detect colonization), start empiric therapy, excise infected eschar, and tailor by AST.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
          }
        }
      ],
      "commits": true,
      "debrief": "Other diseases: UTI, respiratory infections (intubation, cystic fibrosis), wound infections especially burns, swimmer's ear, contact-lens eye infections (p. 88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Any first-generation cephalosporin will do.",
      "result": "Pseudomonas is intrinsically resistant to many common antibiotics - guessing wastes critical time.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
            "locator": "stage \"treatment\", option b",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
          }
        }
      ],
      "commits": true,
      "debrief": "Other diseases: UTI, respiratory infections (intubation, cystic fibrosis), wound infections especially burns, swimmer's ear, contact-lens eye infections (p. 88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "No antibiotics - the green pigment is harmless.",
      "result": "Burn wound sepsis with spiking fevers is dangerous; the pigment marks real invasive infection.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
            "locator": "stage \"treatment\", option c",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
          }
        }
      ],
      "commits": true,
      "debrief": "Other diseases: UTI, respiratory infections (intubation, cystic fibrosis), wound infections especially burns, swimmer's ear, contact-lens eye infections (p. 88).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/"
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
    "good": "With immediate empiric antipseudomonal antibiotics, surgical excision and later susceptibility-guided tailoring the fevers settle and the graft takes. The unit reviews its water and disinfectant protocols.",
    "poor": "The untreated burn sepsis escalated to septic shock - a lethal turn for a colonizer that resists casual antibiotics."
  },
  "pearls": [
    "Green exopigment + grape-like odor + burn wound = Pseudomonas (p. 87).",
    "Non-fermenter: pale colonies on MacConkey, red/red TSI, oxidase positive (p. 87).",
    "Never delay empiric IV antipseudomonal therapy awaiting susceptibility testing in burn-wound sepsis - start antibiogram-guided empiric therapy, excise infected eschar, then de-escalate by AST. Do not give prophylactic systemic antibiotics to uninfected burns."
  ]
})
