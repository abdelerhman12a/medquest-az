// Classic case "The Green Burn Wound" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const pseudomonasBurn = parseCase({
  "id": "pseudomonas-burn",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'signs.*', status: 'illustrative_needs_review', note: 'Numbers in signs are illustrative. A clinician must check them.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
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
        "grade": "not_sourced",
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
      "label": "Stabilize him and start intravenous antipseudomonal therapy, combined in serious infection (an anti-pseudomonal beta-lactam such as piperacillin plus an aminoglycoside such as gentamicin, p. 89), guided by susceptibility testing, which the textbook says is needed because P. aeruginosa resists many antibiotics (p. 89). Surgical excision of infected eschar is for the surgeon (the textbook does not cover burn surgery).",
      "result": "Correct: the textbook says P. aeruginosa resists many antibiotics, so susceptibility testing is needed, and combined anti-pseudomonal treatment is usually indicated in serious infections (p. 89). The named drug list, the urgent start before results, blood cultures, tissue biopsy versus swabs, and eschar excision come from clinical guidance outside this textbook; clinician to confirm.",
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
    "P. aeruginosa resists many antibiotics, so susceptibility testing is needed; combined anti-pseudomonal treatment is usually indicated in serious infections, e.g. a beta-lactam plus gentamicin (p. 89). Empiric timing, drug choice and the rule on prophylaxis for uninfected burns are outside this textbook; clinician to confirm."
  ]
})
