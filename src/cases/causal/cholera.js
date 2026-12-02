// Classic case "Rice-Water in the Camp" ported to the causal format in stage 5. Source and locator
// come from lib/cases.js. Effect sizes are illustrative_needs_review. Clinician review pending.
import { parseCase } from '../../engine/schema.js'

export const cholera = parseCase({
  "id": "cholera",
  numberTags: [
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'signs.*', status: 'illustrative_needs_review', note: 'Numbers in signs are illustrative. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  "title": "Rice-Water in the Camp",
  "vignette": "In a crowded displacement camp after flooding, a man is carried in after hours of abrupt vomiting and massive watery diarrhea resembling rice water with flecks of mucus. His eyes are sunken, his skin tents, and you cannot feel his radial pulse.",
  "organism": "Vibrio cholerae O1",
  "reviewStatus": "needs_clinician_review",
  "references": [
    {
      "org": "GTFCC / WHO",
      "title": "Cholera Outbreak Response Field Manual",
      "year": 2024,
      "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
    },
    {
      "org": "GTFCC",
      "title": "Technical Note on the Use of Antibiotics for Cholera",
      "year": 2022,
      "url": "https://www.gtfcc.org/"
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
      "hr": 135,
      "bpSys": 84,
      "bpDia": 50,
      "rr": 26,
      "temp": 36.4,
      "spo2": 95
    },
    "recovered": {
      "hr": 84,
      "bpSys": 116,
      "bpDia": 74,
      "rr": 16,
      "temp": 36.9,
      "spo2": 99
    },
    "critical": {
      "hr": 148,
      "bpSys": 70,
      "bpDia": 40,
      "rr": 32,
      "temp": 36,
      "spo2": 91
    }
  },
  "signs": [
    {
      "id": "cholera-sign-1",
      "label": "Sunken eyes",
      "region": "face",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Sunken eyes with dark shadows.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "presentation, inspection finding 1: Sunken eyes with dark shadows",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "cholera-sign-2",
      "label": "Skin stays tented on the forearm",
      "region": "arm",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Pinched skin on the forearm stays tented (poor turgor).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "presentation, inspection finding 2: Pinched skin on the forearm stays tented (poor turgor)",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "cholera-sign-3",
      "label": "Pale, ashen skin",
      "region": "skin",
      "visibleWhen": {
        "variable": "illness",
        "atLeast": 0.4,
        "paramStatus": "illustrative_needs_review"
      },
      "text": "Pale, ashen skin.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "presentation, inspection finding 3: Pale, ashen skin",
        "grade": "not_sourced",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    }
  ],
  "actions": [
    {
      "id": "assessment-a",
      "phase": "exam",
      "label": "Hypovolemic shock from massive fluid and electrolyte loss - start aggressive fluid and electrolyte replacement immediately.",
      "result": "Treatment of cholera consists essentially of replacing fluid and electrolytes, intravenously or orally. Rehydration is the life-saving step.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The cholera toxin (5 B subunits + active A subunit) activates adenylate cyclase, raising cAMP and driving massive secretion of water and electrolytes into the lumen (p. 79).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"assessment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "assessment-b",
      "phase": "exam",
      "label": "Toxin invasion of the blood - give an antitoxin first.",
      "result": "There is no cholera antitoxin; the toxin acts locally on intestinal epithelium and the killer is dehydration.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The cholera toxin (5 B subunits + active A subunit) activates adenylate cyclase, raising cAMP and driving massive secretion of water and electrolytes into the lumen (p. 79).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"assessment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "assessment-c",
      "phase": "exam",
      "label": "Bowel obstruction - prepare for emergency surgery.",
      "result": "Profuse painless watery diarrhea is not obstruction.",
      "minutes": 5,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "The cholera toxin (5 B subunits + active A subunit) activates adenylate cyclase, raising cAMP and driving massive secretion of water and electrolytes into the lumen (p. 79).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"assessment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "investigations-a",
      "phase": "test",
      "label": "Enrich in alkaline peptone water (surface pellicle after 6-8 h), subculture on TCBS agar where V. cholerae gives yellow sucrose-fermenting colonies.",
      "result": "Alkaline peptone water enrichment then TCBS (yellow colonies), confirmed by slide agglutination with anti-O1 and anti-O139 antisera.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "In an epidemic, a wet mount showing darting motility that is stopped by specific antibody can confirm secondary cases quickly (pp. 80-81).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"investigations\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "investigations-b",
      "phase": "test",
      "label": "Plate on blood agar and look for beta-hemolytic colonies.",
      "result": "Blood agar is not the selective path for vibrios; alkaline enrichment plus TCBS is.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "In an epidemic, a wet mount showing darting motility that is stopped by specific antibody can confirm secondary cases quickly (pp. 80-81).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"investigations\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "investigations-c",
      "phase": "test",
      "label": "Acidify the sample to pH 4 to select the organism.",
      "result": "Vibrios are destroyed by low pH and tolerate alkaline conditions - the opposite approach.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "In an epidemic, a wet mount showing darting motility that is stopped by specific antibody can confirm secondary cases quickly (pp. 80-81).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"investigations\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "diagnosis-a",
      "phase": "test",
      "label": "Vibrio cholerae - serogroups O1 and O139 cause epidemic cholera.",
      "result": "Curved oxidase-positive bacilli, string-test positive (vs Aeromonas), yellow on TCBS; O1/O139 cause epidemics, confirmed by anti-O1/O139 agglutination.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "O1 splits into serotypes (Ogawa, Inaba, Hikojima) and biotypes (classical vs El Tor); El Tor can produce a chronic carrier state (pp. 78, 80).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "diagnosis-b",
      "phase": "test",
      "label": "Shigella dysenteriae.",
      "result": "Shigella is a non-motile Enterobacterium causing bloody dysentery, not rice-water stools.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "O1 splits into serotypes (Ogawa, Inaba, Hikojima) and biotypes (classical vs El Tor); El Tor can produce a chronic carrier state (pp. 78, 80).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "diagnosis-c",
      "phase": "test",
      "label": "Pseudomonas aeruginosa.",
      "result": "Pseudomonas is a non-fermenter of moist environments producing green pigment - not a cause of rice-water diarrhea.",
      "minutes": 20,
      "effects": [],
      "complications": [],
      "commits": false,
      "debrief": "O1 splits into serotypes (Ogawa, Inaba, Hikojima) and biotypes (classical vs El Tor); El Tor can produce a chronic carrier state (pp. 78, 80).",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"diagnosis\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "treatment-a",
      "phase": "treatment",
      "label": "Rehydration first, IV Ringer lactate (the textbook says replacing fluid and electrolytes is the treatment, p. 81; the WHO Plan C volumes are outside this textbook and need clinician confirmation), plus - once vomiting stops - an antibiotic such as tetracycline or ciprofloxacin (p. 81), dose set by the clinician (the single-dose doxycycline 300 mg and azithromycin options come from WHO guidance outside this textbook). Antibiotics are adjuncts, never replacements for fluids.",
      "result": "Correct: the textbook says cholera is treated by replacing fluid and electrolytes, IV or oral (p. 81). Oral ORS, monitoring for hypoglycemia, hypokalemia and pulmonary edema, and zinc for children are outside this textbook; clinician to confirm.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
            "locator": "stage \"treatment\", option a",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention: sanitation, safe water and household WASH. The textbook says tetracycline may be given to close contacts but cannot stop an epidemic (p. 81); WHO/GTFCC advise against mass or household antibiotic chemoprophylaxis, an outside-book position for clinician review.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"treatment\", option a",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "treatment-b",
      "phase": "treatment",
      "label": "An anti-motility drug to stop the diarrhea.",
      "result": "Stopping motility does not replace lost fluid and is not the textbook treatment - fluids are.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
            "locator": "stage \"treatment\", option b",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention: sanitation, safe water and household WASH. The textbook says tetracycline may be given to close contacts but cannot stop an epidemic (p. 81); WHO/GTFCC advise against mass or household antibiotic chemoprophylaxis, an outside-book position for clinician review.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"treatment\", option b",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
      }
    },
    {
      "id": "treatment-c",
      "phase": "treatment",
      "label": "Cholera vaccination as acute treatment.",
      "result": "Vaccines (killed IM, live-attenuated oral, whole-cell/B-subunit oral) are prevention, not treatment of established disease.",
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
            "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
            "locator": "stage \"treatment\", option c",
            "grade": "textbook_pointer",
            "reviewStatus": "needs_clinician_review",
            "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
          }
        }
      ],
      "commits": true,
      "debrief": "Prevention: sanitation, safe water and household WASH. The textbook says tetracycline may be given to close contacts but cannot stop an epidemic (p. 81); WHO/GTFCC advise against mass or household antibiotic chemoprophylaxis, an outside-book position for clinician review.",
      "provenance": {
        "source": "Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).",
        "locator": "stage \"treatment\", option c",
        "grade": "textbook_pointer",
        "reviewStatus": "needs_clinician_review",
        "url": "https://www.who.int/news-room/fact-sheets/detail/cholera"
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
    "good": "WHO Plan C IV Ringer lactate and early ORS reversed the shock. With a single dose of an antibiotic such as tetracycline once vomiting stopped (p. 81), the diarrhea slowed, and camp water sanitation was escalated as a notified outbreak - with contacts not given mass antibiotic prophylaxis (WHO advice, outside this textbook; the textbook allows tetracycline for close contacts, p. 81).",
    "poor": "Without rapid rehydration, hypovolemic shock progressed to irreversible organ failure - death from liters of fluid lost in hours."
  },
  "pearls": [
    "Cholera kills by dehydration - fluid and electrolyte replacement IS the treatment (p. 81).",
    "Alkaline peptone water -> TCBS (yellow colonies) -> anti-O1/O139 agglutination (p. 80).",
    "Cholera toxin: A subunit raises cAMP -> massive intestinal secretion (p. 79)."
  ]
})
