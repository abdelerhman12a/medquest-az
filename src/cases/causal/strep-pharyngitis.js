// Classic case "Sore Throat With a White Exudate" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const strepPharyngitis = parseCase({
  "id": "strep-pharyngitis",
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "Sore Throat With a White Exudate",
  "vignette": "A 9-year-old child is brought in with a painful sore throat and fever for 2 days. Examination shows enlarged tonsils covered by a whitish-grey exudate and tender enlarged cervical lymph nodes.",
  "organism": "Streptococcus pyogenes (Group A)",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "IDSA",
      "title": "Clinical Practice Guideline Update on Group A Streptococcal Pharyngitis",
      "year": 2025,
      "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
    },
    {
      "org": "CDC",
      "title": "Clinical Guidance for Group A Streptococcal Pharyngitis",
      "year": 2024,
      "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"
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
      "hr": 110,
      "bpSys": 105,
      "bpDia": 68,
      "rr": 20,
      "temp": 38.7,
      "spo2": 99
    },
    "recovered": {
      "hr": 84,
      "bpSys": 108,
      "bpDia": 70,
      "rr": 16,
      "temp": 36.9,
      "spo2": 99
    },
    "critical": {
      "hr": 126,
      "bpSys": 92,
      "bpDia": 58,
      "rr": 26,
      "temp": 39.7,
      "spo2": 95
    }
  },
  "signs": [
    {
      "id": "strep-pharyngitis-sign-1",
      "ontology": { "hpo": ['HP:0001041'], "match": "direct", "note": "Facial erythema is the flushed cheek." },
      "label": "Flushed cheeks",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Child with flushed cheeks.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "presentation, inspection finding 1: Child with flushed cheeks - the textbook gives scarlet fever as an erythematous skin rash from erythrogenic toxin (p. 12); the flushed-cheek detail itself is not described in the book",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "strep-pharyngitis-sign-2",
      "ontology": { "hpo": ['HP:0025289'], "match": "direct", "note": "Cervical lymphadenopathy is the tender neck nodes." },
      "label": "Tender neck lymph nodes",
      "region": "neck",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Tender, enlarged lumps on both sides of the neck (cervical lymph nodes).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "presentation, inspection finding 2: Tender enlarged lumps on both sides of the neck (cervical lymph nodes)",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Streptococcus pyogenes (Group A beta-hemolytic streptococcus).",
      "result": "Acute follicular tonsillitis with whitish-grey tonsillar exudate, fever and cervical lymphadenopathy is the commonest S. pyogenes infection.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "S. pyogenes colonizes pharyngeal mucosa and spreads by droplets or contact; localized pyogenic infection of the tonsils is its hallmark (pp. 9, 12).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Corynebacterium diphtheriae.",
      "result": "Diphtheria forms a tough adherent pseudomembrane that bleeds on removal, with a severely toxic child and bull neck - a different picture.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diphtheria forms a tough adherent pseudomembrane that bleeds on removal, with a severely toxic child and bull neck - a different picture.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Staphylococcus aureus.",
      "result": "S. aureus causes pyogenic skin and invasive infections, not exudative follicular tonsillitis.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "S. aureus causes pyogenic skin and invasive infections, not exudative follicular tonsillitis.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Throat swab cultured on blood agar: beta-hemolytic colonies, Gram-positive cocci in chains, catalase-negative, bacitracin-sensitive.",
      "result": "This is the classic identification chain for S. pyogenes; group A antigen can also be detected by latex agglutination.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Identification: beta-hemolytic colonies, catalase negative (vs staphylococci), bacitracin sensitive (vs group B) (p. 13).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Blood agar showing greenish alpha-hemolysis with optochin sensitivity.",
      "result": "Alpha-hemolysis points to pneumococci or viridans streptococci, not Group A (textbook p. 8).",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Alpha-hemolysis points to pneumococci or viridans streptococci, not Group A (textbook p. 8).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Stool culture on MacConkey agar.",
      "result": "The infection is pharyngeal; the specimen is a throat (pharyngeal) swab.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The infection is pharyngeal; the specimen is a throat (pharyngeal) swab.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "To prevent post-streptococcal non-suppurative sequelae that can follow recovery from the initial infection.",
      "result": "Poststreptococcal diseases (non-suppurative inflammations such as rheumatic fever and glomerulonephritis) may occur after recovery - timely treatment is protective.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Poststreptococcal diseases are non-suppurative inflammations occurring after recovery from the initial infection (p. 14).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Because untreated pharyngitis always progresses to diphtheria.",
      "result": "Diphtheria is a different organism; this is not a progression pathway.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Diphtheria is a different organism; this is not a progression pathway.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "Because the exudate will calcify and obstruct the airway within hours.",
      "result": "The tonsillar exudate of streptococcal pharyngitis does not behave like a diphtheritic pseudomembrane.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The tonsillar exudate of streptococcal pharyngitis does not behave like a diphtheritic pseudomembrane.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Oral amoxicillin 50 mg/kg once daily (max 1,000 mg) for 10 days, or penicillin V for 10 days. For non-immediate penicillin allergy use cephalexin; reserve clindamycin, clarithromycin or azithromycin for immediate/anaphylactic allergy.",
      "result": "Penicillin is the textbook choice: S. pyogenes is susceptible to penicillin (p. 13). The book gives erythromycin or azithromycin for penicillin-hypersensitive patients (p. 13). Cephalexin for non-immediate allergy, the dose, and the claim about macrolide resistance rates are outside this textbook; clinician to confirm.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review"
          }
        }
      ],
      "commits": true,
      "debrief": "The textbook says S. pyogenes is susceptible to penicillin, and penicillin-hypersensitive patients get erythromycin or azithromycin (p. 13). The choice between amoxicillin, penicillin V and cephalexin, the dose, the 10-day course and the rapid-test rules come from outside guidance (IDSA and CDC), not this textbook; clinician to confirm.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Vancomycin as first line for all children.",
      "result": "The textbook names vancomycin for MRSA (p. 6), not for streptococci, and says S. pyogenes is penicillin-susceptible (p. 13). Escalation is not needed here.",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "The textbook names vancomycin for MRSA (p. 6), not for streptococci, and says S. pyogenes is penicillin-susceptible (p. 13). Escalation is not needed here.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "No antibiotics - streptococcal pharyngitis never needs treatment.",
      "result": "The textbook says early treatment of streptococcal pharyngitis helps prevent rheumatic fever (pp. 14-15). Shortening the illness is outside this textbook.",
      "minutes": 60,
      "effects": [],
      "complications": [
        {
          "id": "untreated-strep-rheumatic-fever-raised",
          "label": "Raised risk of rheumatic fever",
          "probability": {
            "value": null,
            "status": "not_sourced",
            "note": "No clinician-reviewed number. Risk raised, outcome not simulated."
          },
          "delayMin": 0,
          "effects": [],
          "text": "Without early antibiotic treatment the strep infection is not prevented from causing rheumatic fever later. The textbook says early treatment of streptococcal pharyngitis helps prevent it (pp. 14-15). The textbook gives no number for this risk.",
          "provenance": {
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
            "locator": "pp. 14-15, rheumatic fever: prevention by early treatment of streptococcal pharyngitis",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review"
          }
        }
      ],
      "commits": true,
      "debrief": "The textbook says early treatment of streptococcal pharyngitis helps prevent rheumatic fever (pp. 14-15). Shortening the illness is outside this textbook.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-15 (S. pyogenes infections, diagnosis, post-streptococcal diseases).",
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
    "good": "On amoxicillin the fever and exudate settle over the following days, and he returns to school once afebrile and at least 12-24 hours after starting antibiotics - not only after completing the full course (return-to-school timing is outside the textbook; clinician to confirm).",
    "poor": "Untreated, the infection smoldered; weeks later a non-suppurative post-streptococcal complication developed."
  },
  "pearls": [
    "Tonsillar exudate alone does not prove GAS: acute follicular tonsillitis is a pyogenic infection with whitish exudate and fever, and the lab confirms group A by culture, catalase, bacitracin or latex agglutination (textbook pp. 12-13). Scoring tools, rapid-test and back-up culture rules are outside this textbook (clinician to confirm).",
    "Catalase negative + bacitracin sensitive + beta hemolysis = Group A streptococcus (p. 13).",
    "Early treatment of streptococcal pharyngitis helps prevent acute rheumatic fever (pp. 14-15). Antibiotics do not prevent acute glomerulonephritis (Table 1.2, p. 15)."
  ]
})
