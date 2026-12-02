// Classic case "Sudden Headache and Neck Rigidity" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const meningococcemia = parseCase({
  "id": "meningococcemia",
  "title": "Sudden Headache and Neck Rigidity",
  "vignette": "An 18-year-old university student living in a crowded dormitory is rushed in with sudden severe headache, photophobia, projectile vomiting and high fever. His neck is rigid. While you examine him, a purpuric rash begins to appear on his legs.",
  "organism": "Neisseria meningitidis",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "WHO",
      "title": "Guidelines on Meningitis Diagnosis, Treatment and Care",
      "year": 2025,
      "url": "https://www.who.int/publications/i/item/9789240108042"
    },
    {
      "org": "NICE",
      "title": "NG240 Meningitis (bacterial) and meningococcal disease",
      "year": 2024,
      "url": "https://www.nice.org.uk/guidance/ng240"
    },
    {
      "org": "CDC",
      "title": "Selection of Antibiotics as Prophylaxis for Close Contacts of Patients with Meningococcal Disease",
      "year": 2024,
      "url": "https://www.cdc.gov/mmwr/volumes/73/wr/mm7305a2.htm"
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
      "hr": 124,
      "bpSys": 100,
      "bpDia": 62,
      "rr": 24,
      "temp": 39.6,
      "spo2": 96
    },
    "recovered": {
      "hr": 82,
      "bpSys": 118,
      "bpDia": 74,
      "rr": 16,
      "temp": 37,
      "spo2": 99
    },
    "critical": {
      "hr": 140,
      "bpSys": 82,
      "bpDia": 48,
      "rr": 30,
      "temp": 40.2,
      "spo2": 91
    }
  },
  "signs": [
    {
      "id": "meningococcemia-sign-1",
      "label": "Mottled, dusky skin",
      "region": "skin",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Dusky, mottled skin.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "presentation, inspection finding 1: Dusky, mottled skin",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "meningococcemia-sign-2",
      "label": "Purple spots on the legs",
      "region": "leg",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Dark purplish-red spots and patches (purpuric rash) spreading over the legs.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "presentation, inspection finding 2: Dark purplish-red spots and patches (purpuric rash) spreading over the legs",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Suspected acute cerebrospinal meningitis with early meningococcemia - a medical emergency requiring immediate action.",
      "result": "The textbook is explicit: this condition is a MEDICAL EMERGENCY. Meningococcemia adds endotoxic shock, purpura and disseminated coagulopathy.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Meningitis: sudden severe headache, photophobia, neck and back rigidity, projectile vomiting, high fever proceeding to coma. Meningococcemia: shock, skin rash, multiorgan failure (p. 28).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "A routine viral illness - send him home with antipyretics.",
      "result": "Neck rigidity, projectile vomiting and a purpuric rash are red flags no clinician can send home.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Meningitis: sudden severe headache, photophobia, neck and back rigidity, projectile vomiting, high fever proceeding to coma. Meningococcemia: shock, skin rash, multiorgan failure (p. 28).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Tension headache - book an outpatient MRI next week.",
      "result": "High fever with meningeal signs is never tension headache.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Meningitis: sudden severe headache, photophobia, neck and back rigidity, projectile vomiting, high fever proceeding to coma. Meningococcemia: shock, skin rash, multiorgan failure (p. 28).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Blood cultures and whole-blood meningococcal PCR first, then empiric IV ceftriaxone within 1 hour of arrival - never delay antibiotics for lumbar puncture, imaging or a CSF Gram stain, and defer LP while purpura, shock or coagulopathy make it unsafe.",
      "result": "Correct: empiric IV antibiotics within 1 hour (the golden hour) come first. When CSF is later obtained safely, typical bacterial meningitis shows >1,000 WBC/uL (mainly neutrophils), glucose <50% of serum and high protein - and early fulminant meningococcal disease can have minimal pleocytosis, so a low count never rules it out.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "WHO 2025 / NICE NG240: give empiric IV ceftriaxone (2 g IV q12h) or cefotaxime within 1 hour; extensive purpura, shock and coagulopathy contraindicate immediate LP. Add IV dexamethasone 10 mg q6h with or just before the first dose for undifferentiated bacterial meningitis (stop if N. meningitidis is confirmed), use IV ampicillin (not oral amoxicillin) for Listeria risk groups, start droplet precautions, notify public health, and arrange audiology screening within 4 weeks of discharge.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Clear CSF, 2-5 cells/mm3, normal glucose and protein.",
      "result": "That is a normal CSF profile - incompatible with this clinical picture.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "WHO 2025 / NICE NG240: give empiric IV ceftriaxone (2 g IV q12h) or cefotaxime within 1 hour; extensive purpura, shock and coagulopathy contraindicate immediate LP. Add IV dexamethasone 10 mg q6h with or just before the first dose for undifferentiated bacterial meningitis (stop if N. meningitidis is confirmed), use IV ampicillin (not oral amoxicillin) for Listeria risk groups, start droplet precautions, notify public health, and arrange audiology screening within 4 weeks of discharge.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Bloody CSF with red cells predominating and xanthochromia only.",
      "result": "That pattern suggests hemorrhage, not the purulent CSF of meningococcal meningitis.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "WHO 2025 / NICE NG240: give empiric IV ceftriaxone (2 g IV q12h) or cefotaxime within 1 hour; extensive purpura, shock and coagulopathy contraindicate immediate LP. Add IV dexamethasone 10 mg q6h with or just before the first dose for undifferentiated bacterial meningitis (stop if N. meningitidis is confirmed), use IV ampicillin (not oral amoxicillin) for Listeria risk groups, start droplet precautions, notify public health, and arrange audiology screening within 4 weeks of discharge.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "This picture is DIAGNOSTIC of meningococci - start immediate empirical IV antibiotics without waiting for culture results.",
      "result": "The textbook stresses: the physician must start immediate empirical antibiotics without waiting for culture and susceptibility results.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The textbook states verbatim: \"This picture is DIAGNOSTIC and physician must start immediate empirical antibiotics without waiting for the results of culture and antibiotic susceptibility\" (p. 28). Latex agglutination can detect the capsular polysaccharide (pp. 26, 28-29). No test in this case delays the antibiotic.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Suggestive only - withhold all treatment until the 48-hour culture report.",
      "result": "Waiting is how meningococcemia kills. The smear picture is diagnostic and mandates immediate treatment.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The textbook states verbatim: \"This picture is DIAGNOSTIC and physician must start immediate empirical antibiotics without waiting for the results of culture and antibiotic susceptibility\" (p. 28). Latex agglutination can detect the capsular polysaccharide (pp. 26, 28-29). No test in this case delays the antibiotic.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "It indicates contamination - repeat the lumbar puncture tomorrow.",
      "result": "Intracellular Gram-negative diplococci in turbid CSF are not contamination.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The textbook states verbatim: \"This picture is DIAGNOSTIC and physician must start immediate empirical antibiotics without waiting for the results of culture and antibiotic susceptibility\" (p. 28). Latex agglutination can detect the capsular polysaccharide (pp. 26, 28-29). No test in this case delays the antibiotic.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "IV third-generation cephalosporin (ceftriaxone or cefotaxime) now; chemoprophylaxis with oral rifampin for household and close contacts.",
      "result": "Empiric IV ceftriaxone/cefotaxime is started immediately and adjusted later by susceptibility; rifampin reaches good salivary concentrations and is given to household contacts and healthcare workers.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240108042"
          }
        }
      ],
      "commits": true,
      "debrief": "Treatment: immediate empiric IV ceftriaxone/cefotaxime (plus IV ampicillin for Listeria risk groups). Prophylaxis for close contacts: rifampin, IM ceftriaxone or azithromycin per CDC 2024 ciprofloxacin-resistance guidance; droplet precautions until 24h of effective therapy.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Oral paracetamol and observation for 72 hours before deciding on antibiotics.",
      "result": "Observation without antibiotics in meningococcemia is fatal delay.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
            "locator": "stage \"treatment\", option b",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240108042"
          }
        }
      ],
      "commits": true,
      "debrief": "Treatment: immediate empiric IV ceftriaxone/cefotaxime (plus IV ampicillin for Listeria risk groups). Prophylaxis for close contacts: rifampin, IM ceftriaxone or azithromycin per CDC 2024 ciprofloxacin-resistance guidance; droplet precautions until 24h of effective therapy.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "IV antibiotics for the patient, and no action needed for contacts.",
      "result": "Close contacts need chemoprophylaxis - serogroup A in particular spreads rapidly by droplets.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
            "locator": "stage \"treatment\", option c",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/publications/i/item/9789240108042"
          }
        }
      ],
      "commits": true,
      "debrief": "Treatment: immediate empiric IV ceftriaxone/cefotaxime (plus IV ampicillin for Listeria risk groups). Prophylaxis for close contacts: rifampin, IM ceftriaxone or azithromycin per CDC 2024 ciprofloxacin-resistance guidance; droplet precautions until 24h of effective therapy.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/publications/i/item/9789240108042"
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
    "good": "Immediate IV ceftriaxone halted the bacteremia. The rash fades, the fever settles, and he recovers without neurological deficit. His dormitory contacts receive rifampin prophylaxis.",
    "poor": "The delay allowed fulminant meningococcemia: endotoxic shock, disseminated coagulopathy and multiorgan failure."
  },
  "pearls": [
    "Meningococcal meningitis is a medical emergency - empiric IV antibiotics within 1 hour, never delayed for LP, imaging or a diagnostic smear.",
    "CSF (when LP is safe): typically >1,000 WBC/uL, mainly neutrophils, low glucose, high protein - but early fulminant disease may show minimal pleocytosis.",
    "Protect close contacts promptly (ideally within 24h): rifampin, single-dose IM ceftriaxone, or single-dose azithromycin - CDC 2024 advises against ciprofloxacin where ciprofloxacin-resistant meningococci meet the resistance threshold."
  ]
})
