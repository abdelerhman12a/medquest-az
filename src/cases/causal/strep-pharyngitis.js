// Classic case "Sore Throat With a White Exudate" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const strepPharyngitis = parseCase({
  "id": "strep-pharyngitis",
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
      "label": "Flushed cheeks",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Child with flushed cheeks.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "presentation, inspection finding 1: Child with flushed cheeks",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
      }
    },
    {
      "id": "strep-pharyngitis-sign-2",
      "label": "Tender neck lymph nodes",
      "region": "neck",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Tender, enlarged lumps on both sides of the neck (cervical lymph nodes).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "presentation, inspection finding 2: Tender enlarged lumps on both sides of the neck (cervical lymph nodes)",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
      "debrief": "S. pyogenes colonizes pharyngeal mucosa and spreads by droplets or contact; localized pyogenic infection of the tonsils is its hallmark (pp. 9, 12).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
      "debrief": "S. pyogenes colonizes pharyngeal mucosa and spreads by droplets or contact; localized pyogenic infection of the tonsils is its hallmark (pp. 9, 12).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
      "debrief": "Identification: beta-hemolytic colonies, catalase negative (vs staphylococci), bacitracin sensitive (vs group B) (pp. 13-14).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Blood agar showing greenish alpha-hemolysis with optochin sensitivity.",
      "result": "Alpha-hemolysis points to pneumococci or viridans streptococci, not Group A.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "Identification: beta-hemolytic colonies, catalase negative (vs staphylococci), bacitracin sensitive (vs group B) (pp. 13-14).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
      "debrief": "Identification: beta-hemolytic colonies, catalase negative (vs staphylococci), bacitracin sensitive (vs group B) (pp. 13-14).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
      "debrief": "Poststreptococcal diseases are non-suppurative inflammations occurring after recovery from the initial infection (p. 14).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
      "debrief": "Poststreptococcal diseases are non-suppurative inflammations occurring after recovery from the initial infection (p. 14).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Oral amoxicillin 50 mg/kg once daily (max 1,000 mg) for 10 days, or penicillin V for 10 days. For non-immediate penicillin allergy use cephalexin; reserve clindamycin, clarithromycin or azithromycin for immediate/anaphylactic allergy.",
      "result": "Correct: no GAS isolate has ever been penicillin-resistant. First-generation cephalosporins are preferred over macrolides for non-anaphylactic allergy because macrolide resistance varies (about 5-20%).",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
          }
        }
      ],
      "commits": true,
      "debrief": "IDSA 2025 / CDC: confirm with RADT, with backup throat culture after a negative RADT in ages 3-18. First-line amoxicillin or penicillin V x10 days; cephalexin for non-immediate allergy; macrolides/clindamycin only for immediate allergy.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "Vancomycin as first line for all children.",
      "result": "Vancomycin is reserved for problems like MRSA - a needless escalation here.",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "IDSA 2025 / CDC: confirm with RADT, with backup throat culture after a negative RADT in ages 3-18. First-line amoxicillin or penicillin V x10 days; cephalexin for non-immediate allergy; macrolides/clindamycin only for immediate allergy.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "No antibiotics - streptococcal pharyngitis never needs treatment.",
      "result": "Treatment shortens illness and protects against post-streptococcal sequelae.",
      "minutes": 60,
      "effects": [],
      "complications": [],
      "commits": true,
      "debrief": "IDSA 2025 / CDC: confirm with RADT, with backup throat culture after a negative RADT in ages 3-18. First-line amoxicillin or penicillin V x10 days; cephalexin for non-immediate allergy; macrolides/clindamycin only for immediate allergy.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/"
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
    "good": "On amoxicillin the fever and exudate settle over the following days, and he returns to school once afebrile and at least 12-24 hours after starting antibiotics - not only after completing the full course.",
    "poor": "Untreated, the infection smoldered; weeks later a non-suppurative post-streptococcal complication developed."
  },
  "pearls": [
    "Tonsillar exudate alone does not prove GAS - viruses cause most pharyngitis. Use a McIsaac/Centor score in children aged 3+, test with RADT (or NAAT), and back up a negative RADT with a throat culture in children and adolescents.",
    "Catalase negative + bacitracin sensitive + beta hemolysis = Group A streptococcus (p. 14).",
    "Treat confirmed GAS to shorten symptoms, reduce transmission and prevent acute rheumatic fever and suppurative complications - antibiotics have NOT been shown to prevent post-streptococcal glomerulonephritis."
  ]
})
