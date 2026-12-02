// Classic case "The Rusty Nail" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const tetanus = parseCase({
  "id": "tetanus",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'signs.*', status: 'illustrative_needs_review', note: 'Numbers in signs are illustrative. A clinician must check them.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "The Rusty Nail",
  "vignette": "A 35-year-old farmer stepped on a rusty nail in the field 8 days ago and never sought care. He now cannot open his mouth fully, his back arches in painful spasms when the curtain light touches his face, and his reflexes are strikingly exaggerated. Vaccination status unknown.",
  "organism": "Clostridium tetani",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "CDC",
      "title": "Clinical Care of Tetanus",
      "year": 2024,
      "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
    },
    {
      "org": "CDC",
      "title": "Wound Management to Prevent Tetanus",
      "year": 2025,
      "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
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
      "hr": 112,
      "bpSys": 128,
      "bpDia": 84,
      "rr": 22,
      "temp": 38,
      "spo2": 95
    },
    "recovered": {
      "hr": 78,
      "bpSys": 118,
      "bpDia": 76,
      "rr": 15,
      "temp": 36.9,
      "spo2": 99
    },
    "critical": {
      "hr": 130,
      "bpSys": 95,
      "bpDia": 58,
      "rr": 30,
      "temp": 39,
      "spo2": 88
    }
  },
  "signs": [
    {
      "id": "tetanus-sign-1",
      "label": "Jaw locked in a grin",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Jaw clenched in a fixed, drawn-back grin.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "presentation, inspection finding 1: Jaw clenched in a fixed, drawn-back grin",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "tetanus-sign-2",
      "label": "Back arches in spasms",
      "region": "back",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Back arches in painful spasms.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "presentation, inspection finding 2: Back arches in painful spasms",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "tetanus-sign-3",
      "label": "Sweating during spasms",
      "region": "skin",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Sweating during the spasms.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "presentation, inspection finding 3: Sweating during the spasms",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Tetanus - a clinical diagnosis; do not wait for laboratory confirmation.",
      "result": "Tetanus is diagnosed clinically, and prompt antitoxin treatment is crucial as a life-saving measure without waiting for lab diagnosis.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores enter through deep penetrating trauma; after germination the toxin travels by retrograde axonal spread to the CNS - the organism stays at the wound, no bacteremia (p. 45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Meningitis - perform a lumbar puncture before any treatment.",
      "result": "No headache, photophobia or projectile vomiting; the picture is spastic paralysis, not meningism.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores enter through deep penetrating trauma; after germination the toxin travels by retrograde axonal spread to the CNS - the organism stays at the wound, no bacteremia (p. 45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Panic attack with hyperventilation - reassure and discharge.",
      "result": "Trismus and opisthotonus with a contaminated wound are not a panic attack - this distractor tests a real triage error: discharging early tetanus.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores enter through deep penetrating trauma; after germination the toxin travels by retrograde axonal spread to the CNS - the organism stays at the wound, no bacteremia (p. 45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "It blocks release of the inhibitory neurotransmitters glycine and GABA at spinal synapses, leaving excitatory signals unopposed.",
      "result": "Unopposed excitation produces painful spastic paralysis and hyperreflexia, descending from the masseter to back and limbs; death follows diaphragm spasm.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores have a drum-stick appearance; the plasmid-mediated A-B toxin acts centrally; natural infection gives too little toxin to protect against a second attack (pp. 44-45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "It activates adenylate cyclase, raising cAMP in muscle cells.",
      "result": "That is the cholera toxin mechanism in intestinal epithelium - a different A-B toxin.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores have a drum-stick appearance; the plasmid-mediated A-B toxin acts centrally; natural infection gives too little toxin to protect against a second attack (pp. 44-45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "It directly destroys muscle fibers with a protease.",
      "result": "Tetanospasmin acts on spinal synapses, not on muscle tissue.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores have a drum-stick appearance; the plasmid-mediated A-B toxin acts centrally; natural infection gives too little toxin to protect against a second attack (pp. 44-45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Deep penetrating wounds create anaerobic conditions where spores germinate; the toxin then ascends by retrograde axonal spread - so the wound needs surgical debridement.",
      "result": "C. tetani is a strict anaerobe; deep contaminated punctures are the classic source. Debridement removes the source of further toxin.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores are widespread in soil (especially agricultural soil with farm animals; horses are the main reservoir) and enter via deep penetrating trauma (p. 45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "The wound is irrelevant - the toxin came from food.",
      "result": "Tetanus follows traumatic spore introduction; foodborne botulism is a different disease.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores are widespread in soil (especially agricultural soil with farm animals; horses are the main reservoir) and enter via deep penetrating trauma (p. 45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "Only large open fractures can produce tetanus.",
      "result": "Even a small rusty-nail puncture is enough - depth and anaerobiasis matter, not size.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Spores are widespread in soil (especially agricultural soil with farm animals; horses are the main reservoir) and enter via deep penetrating trauma (p. 45).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Respiratory support and a quiet, low-stimulus setting (p. 46); muscle relaxants for spasms (the drug and dose are for the clinician; the textbook names no drug); large-dose IM human tetanus immunoglobulin (HTIG), preferred to horse serum (p. 46); an antibiotic, penicillin G or metronidazole (p. 47); surgical wound debridement (p. 46); and active tetanus toxoid vaccination at a SEPARATE site with a separate syringe once stabilized (p. 47).",
      "result": "Correct: the textbook gives large IM doses of HTIG, preferred to horse serum (p. 46), debridement and respiratory support (p. 46), and penicillin G or metronidazole (p. 47). It says natural infection gives too little toxin to protect against a second attack (p. 45), so full vaccination is needed (pp. 46-47). The 500 IU figure, benzodiazepine use, the claim to avoid penicillin G, and the watch for autonomic instability and laryngospasm come from guidance outside this textbook; clinician to confirm.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention: toxoid at 2, 4, 6 and 18 months with boosters (every 10 years, in pregnancy, for the wounded) - tetanus is completely preventable (pp. 46-47).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Tetanus toxoid vaccine alone as the acute treatment.",
      "result": "The toxoid prevents future disease but acts too slowly to neutralize toxin already circulating.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
            "locator": "stage \"treatment\", option b",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention: toxoid at 2, 4, 6 and 18 months with boosters (every 10 years, in pregnancy, for the wounded) - tetanus is completely preventable (pp. 46-47).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "High-dose IV steroids to suppress the immune system.",
      "result": "The problem is a neurotoxin, not inflammation; steroids do nothing and delay real treatment.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
            "locator": "stage \"treatment\", option c",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention: toxoid at 2, 4, 6 and 18 months with boosters (every 10 years, in pregnancy, for the wounded) - tetanus is completely preventable (pp. 46-47).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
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
    "good": "With HTIG, debridement, metronidazole and ICU support, the spasms gradually subside over the following weeks. He survives and is started on active immunization - natural infection does not protect him next time.",
    "poor": "Spasm reached the diaphragm. Without early antitoxin and respiratory support, he died of respiratory paralysis."
  },
  "pearls": [
    "Tetanus is a clinical diagnosis - treat first, confirm later (p. 46).",
    "Tetanospasmin blocks glycine/GABA: unopposed excitation, descending spasms (p. 45).",
    "large-dose IM HTIG (p. 46) + penicillin G or metronidazole (p. 47) + debridement (p. 46) + separate-site toxoid vaccination (p. 47)."
  ]
})
