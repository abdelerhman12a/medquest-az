// EHEC case ported to the causal format. Content carried over from lib/cases.js
// (textbook pp. 57-60, Table 1.6; CDC STEC guidance). All rules are marked
// needs_clinician_review. No dose, probability or threshold is invented: risks
// are raised with no number, and the outcome is "not simulated" on those paths.
import { parseCase } from '../../engine/schema.js'

const SRC_TEXT = 'Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 57-60 (E. coli, diarrheagenic E. coli, Table 1.6)'
const SRC_CDC = 'CDC Shiga toxin-producing E. coli clinical guidance (2024), as cited in lib/cases.js'
const prov = (source, locator, grade = 'textbook_pointer') => ({ source, locator, grade, reviewStatus: 'needs_clinician_review' })
const notSourced = note => ({ value: null, status: 'not_sourced', note })

export const ehecHus = parseCase({
  id: 'ehec-hus',
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'vitals', status: 'illustrative_needs_review', note: 'Vital-sign values are illustrative teaching values with no cited source. A clinician must check them.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  title: 'Bloody Diarrhea After a Barbecue',
  vignette: 'A 4-year-old boy develops crampy abdominal pain and watery diarrhea 3 days after eating undercooked ground beef at a family barbecue. Over 48 hours the stools become grossly bloody. He has no high fever, is drinking poorly, and his mother notes he has passed little urine today.',
  organism: 'Enterohemorrhagic Escherichia coli (EHEC) O157:H7',
  reviewStatus: 'needs_clinician_review',
  references: [
    {
      "org": "IDSA",
      "title": "Infectious Diarrhea Guidelines",
      "year": 2017,
      "url": "https://www.idsociety.org/practice-guideline/infectious-diarrhea/"
    },
    {
      "org": "CDC",
      "title": "Shiga Toxin-Producing E. coli - Clinical Guidance",
      "year": 2024,
      "url": "https://www.cdc.gov/ecoli/hcp/guidance/"
    }
  ],
  variables: [
    { id: 'illness', label: 'Illness severity (drives vitals)', initial: 0.5, hidden: false },
  ],
  vitals: {
    initial: { hr: 128, bpSys: 95, bpDia: 60, rr: 24, temp: 37.4, spo2: 99 },
    recovered: { hr: 104, bpSys: 100, bpDia: 65, rr: 20, temp: 37.2, spo2: 99 },
    critical: { hr: 150, bpSys: 74, bpDia: 46, rr: 32, temp: 37.8, spo2: 97 },
  },
  signs: [
    {
      id: 'pale-tired', label: 'Pale and tired', region: 'general',
      ontology: { hpo: ['HP:0000980', 'HP:0012378'], match: 'direct', note: 'Pallor is the direct term. Fatigue is the related term.' },
      visibleWhen: { variable: 'illness', atLeast: 0.4, paramStatus: 'illustrative_needs_review' },
      text: 'Pale, tired child on examination.',
      provenance: prov(SRC_TEXT, 'pp. 57-60 (case presentation)'),
    },
    {
      id: 'holding-abdomen', label: 'Holding the abdomen', region: 'abdomen',
      ontology: { hpo: ['HP:0002027'], match: 'partial', note: 'Abdominal pain names the cause of the posture, not the posture itself.' },
      visibleWhen: { variable: 'illness', atLeast: 0.4, paramStatus: 'illustrative_needs_review' },
      text: 'Holds both hands over the abdomen.',
      provenance: prov(SRC_TEXT, 'pp. 57-60 (case presentation)'),
    },
    {
      id: 'dry-mucosa', label: 'Dry mucous membranes', region: 'face',
      ontology: { hpo: ['HP:0001944'], match: 'partial', note: 'Dehydration is the related term. HPO has no term for dry mucous membranes.' },
      visibleWhen: { variable: 'illness', atLeast: 0.4, paramStatus: 'illustrative_needs_review' },
      text: 'Dry mucous membranes on examination.',
      provenance: prov(SRC_TEXT, 'pp. 57-60 (case presentation)'),
    },
  ],
  actions: [
    {
      id: 'history-exposure', phase: 'history', label: 'Take the food and stool history',
      result: 'Undercooked ground beef at a family barbecue 3-4 days ago. Stools bloody for 48 hours. Little urine today. No high fever.',
      minutes: 5, effects: [], complications: [], commits: false,
      debrief: 'EHEC (verotoxin/Shiga-toxin producing E. coli such as O157:H7) causes hemorrhagic colitis and can be complicated by hemolytic uremic syndrome, which the textbook notes is potentially fatal (Table 1.6, pp. 57-60). Afebrile bloody diarrhea after a high-risk food is the classic STEC picture.',
      provenance: prov(SRC_TEXT, 'pp. 57-60, Table 1.6'),
    },
    {
      id: 'exam-hydration', phase: 'exam', label: 'Examine the child and check hydration',
      result: 'Pale, tired child holding his abdomen. Dry mucous membranes. No high fever.',
      minutes: 5, effects: [], complications: [], commits: false,
      debrief: 'Dehydration with no high fever fits STEC better than invasive dysentery, which usually brings fever and toxicity.',
      provenance: prov(SRC_TEXT, 'pp. 57-60'),
    },
    {
      id: 'order-stool-culture', phase: 'test', label: 'Send stool for culture and Shiga toxin assay',
      result: 'Stool culture on sorbitol-MacConkey agar and a Shiga toxin (stx) assay are sent. Sent to a public health lab for isolate work as CDC advises.',
      minutes: 30, effects: [], complications: [], commits: false,
      debrief: 'O157:H7 does not ferment sorbitol (pale colonies on sorbitol-MacConkey; sorbitol testing is CDC guidance, not in the textbook). The textbook lists ELISA for toxin and PCR for toxin genes for EHEC (p. 60). CDC advises culturing for O157 AND assaying Shiga toxin, and sending isolates to a public health lab.',
      provenance: prov(SRC_CDC, 'Clinical guidance, lab testing', 'guideline'),
    },
    {
      id: 'order-blood-culture', phase: 'test', label: 'Send blood culture',
      result: 'Blood culture sent.',
      minutes: 30, effects: [], complications: [], commits: false,
      debrief: 'EHEC is non-invasive; bacteremia is rare. The organism and its toxin are found in stool, so a blood culture does not answer the question.',
      provenance: prov(SRC_TEXT, 'pp. 57-60'),
    },
    {
      id: 'order-ova-parasites', phase: 'test', label: 'Send stool for ova and parasites',
      result: 'Stool ova and parasite examination sent.',
      minutes: 30, effects: [], complications: [], commits: false,
      debrief: 'Parasites do not explain acute afebrile bloody diarrhea after undercooked beef. The test that changes management is bacterial culture plus toxin detection.',
      provenance: prov(SRC_TEXT, 'pp. 57-60'),
    },
    {
      id: 'order-cbc-creatinine', phase: 'test', label: 'Order CBC, creatinine and electrolytes',
      result: 'Baseline CBC, creatinine and electrolytes sent.',
      minutes: 30, effects: [], complications: [], commits: false,
      debrief: 'CBC and creatinine watch for HUS: hemolysis, falling platelets, kidney injury. This is the baseline that later monitoring is compared against.',
      provenance: prov(SRC_CDC, 'Clinical guidance, HUS monitoring', 'guideline'),
    },
    {
      id: 'name-ehec-o157', phase: 'test', label: 'Name the organism: EHEC O157:H7',
      result: 'Pale non-sorbitol-fermenting colonies and a positive Shiga toxin 2 assay point to EHEC O157:H7.',
      minutes: 15, effects: [], complications: [], commits: false,
      debrief: 'Non-sorbitol-fermenting colonies plus Stx positivity identify EHEC O157:H7. The textbook names EHEC O157:H7 as the most common serotype and HUS as its complication (Table 1.6, p. 59). The toxin mechanism in kidney microvessels is not in the textbook excerpt and should be confirmed by a clinician.',
      provenance: prov(SRC_TEXT, 'pp. 57-60, Table 1.6'),
    },
    {
      id: 'name-shigella', phase: 'test', label: 'Name the organism: Shigella dysenteriae',
      result: 'You name Shigella dysenteriae as the cause.',
      minutes: 15, effects: [], complications: [], commits: false,
      debrief: 'Shigella dysenteriae also makes a Shiga toxin like the EHEC verotoxin, but it is a lactose non-fermenter with a different identification profile (textbook p. 70). Dysentery with high fever is the usual clinical picture (not stated in this textbook excerpt). The sorbitol-MacConkey screen and exposure fit EHEC O157:H7.',
      provenance: prov(SRC_TEXT, 'pp. 57-60'),
    },
    {
      id: 'name-salmonella', phase: 'test', label: 'Name the organism: Salmonella Enteritidis',
      result: 'You name Salmonella Enteritidis as the cause.',
      minutes: 15, effects: [], complications: [], commits: false,
      debrief: 'Salmonella enteritis causes nausea, vomiting, abdominal pain, severe diarrhea and mild fever, with no blood invasion, and recovers within about a week (textbook p. 69). It is not described as a Shiga-toxin producer.',
      provenance: prov(SRC_TEXT, 'pp. 57-60'),
    },
    {
      id: 'iv-fluids-monitor', phase: 'treatment', label: 'Start isotonic IV fluids and monitor closely',
      result: 'Isotonic IV rehydration starts. Urine output, CBC and creatinine are monitored and fluids adjusted to them. No antibiotics or antimotility drugs.',
      minutes: 60, effects: [], complications: [], commits: true,
      debrief: 'Supportive care is the treatment. Evidence in children with O157 infection suggests early IV fluids (within the first 4 days of diarrhea) may decrease the risk of renal failure - a risk reduction, not a guarantee. Fluid plans are individualized; this case deliberately prescribes no doses.',
      provenance: prov(SRC_CDC, 'Clinical guidance, supportive care', 'guideline'),
    },
    {
      id: 'give-antibiotics', phase: 'treatment', label: 'Give antibiotics',
      result: 'Antibiotics are given.',
      minutes: 60, effects: [], commits: true,
      complications: [{
        id: 'hus-risk-raised', label: 'Raised risk of HUS',
        probability: notSourced('Contested evidence. No clinician-reviewed number. Risk raised, outcome not simulated.'),
        delayMin: 0, effects: [],
        text: 'The antibiotic you chose may have raised his risk of HUS. The evidence on this is contested, so it is a risk, not a certainty.',
        provenance: prov(SRC_CDC, 'Clinical guidance, antimicrobial use in STEC', 'guideline'),
      }],
      debrief: 'In a syndrome suggesting STEC, antimicrobials - beta-lactams in particular - may INCREASE the risk of hemolytic uremic syndrome, so current guidance avoids them. This raises risk; it does not make HUS certain.',
      provenance: prov(SRC_CDC, 'Clinical guidance, antimicrobial use in STEC', 'guideline'),
    },
    {
      id: 'give-loperamide', phase: 'treatment', label: 'Give loperamide',
      result: 'Loperamide is given to stop the diarrhea.',
      minutes: 60, effects: [], commits: true,
      complications: [{
        id: 'megacolon-risk-raised', label: 'Raised risk of complications',
        probability: notSourced('No clinician-reviewed number. Risk raised, outcome not simulated.'),
        delayMin: 0, effects: [],
        text: 'The antimotility drug you chose (loperamide) is advised against in bloody diarrhea because it may raise the risk of complications, including toxic megacolon and HUS.',
        provenance: prov(SRC_CDC, 'Clinical guidance, antimotility agents', 'guideline'),
      }],
      debrief: 'Antimotility agents should be avoided in bloody diarrhea and suspected STEC: they may increase the risk of complications including toxic megacolon, HUS and neurologic complications.',
      provenance: prov(SRC_CDC, 'Clinical guidance, antimotility agents', 'guideline'),
    },
  ],
  preferredPath: ['history-exposure', 'exam-hydration', 'order-stool-culture', 'order-cbc-creatinine', 'name-ehec-o157', 'iv-fluids-monitor'],
  outcomes: {
    good: 'With early IV hydration and close monitoring of his platelet count and kidney function, he recovers over the following week without developing HUS. This is the likely course with good supportive care, especially in children, though not a certainty for every patient.',
    poor: 'Over the next days his platelets fall, his urine output drops and his creatinine climbs: hemolytic uremic syndrome, a possible (not inevitable) outcome that the avoidable choices made more likely.',
  },
  pearls: [
    'Afebrile bloody diarrhea 3-4 days after undercooked ground beef = suspect STEC/EHEC O157:H7; test stool by sorbitol-MacConkey culture PLUS Shiga toxin assay and notify public health (STEC and HUS are notifiable under CDC guidance, which is not in the textbook).',
    'Avoid antibiotics and antimotility drugs in suspected STEC: each may raise the risk of complications.',
    'Early isotonic IV fluids (first 4 days) may lower renal risk. Once oligoanuric HUS is established, unmeasured fluids cause overload and hyperkalemia: strict input/output, daily weights, and blood film for microangiopathic hemolysis.',
  ],
})
