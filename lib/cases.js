// Case roster. All cases are original educational write-ups grounded in the reviewed textbook
// "Infection and Immunity (S5), Theoretical, Zagazig National University 2027" - Section 1: Bacteriology.
// `source` cites the printed page range for student review. The textbook PDF and its figures are never redistributed.
// Vitals are a game mechanic, not a validated physiological model.

export const SECTIONS = [
  { id: 'bacteriology-1', title: 'General Bacteriology I', subtitle: 'Gram-positive cocci, Gram-negative cocci, and Gram-positive bacilli. Textbook Section 1, printed pages 1-55.' },
  { id: 'bacteriology-2', title: 'General Bacteriology II', subtitle: 'Enterobacterales, curved Gram-negatives, non-fermenters and Mycobacteria. Textbook Section 1, printed pages 56-135.' },
]

const BOOK = 'Infection and Immunity (S5) Theoretical - Section 1: Bacteriology'


// VG-02 / VG-03: primary-guideline citations (textbook pages remain in `source`
// as an optional cross-reference only) and machine-readable review status.
// No case is 'clinician-reviewed' until CLINICAL-REVIEW.md records sign-off by
// (1) a licensed physician and (2) a clinical microbiologist / ID pharmacist.
// Citation URLs must be re-verified at each review (see CLINICAL-REVIEW.md).
export const REVIEW_META_DEFAULT = { status: 'guideline-audited-pending-sme', reviewers: [], reviewedAt: '2026-11-25', reviewDueAt: '2028-11-25' }
const C = (org, title, year, url) => ({ org, title, year, url })
export const CITATIONS_BY_CASE = {
  'staph-aureus-abscess': [C('IDSA', 'Practice Guidelines for Skin and Soft Tissue Infections', 2014, 'https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/'), C('NEJM', 'Trimethoprim-Sulfamethoxazole versus Placebo for Uncomplicated Skin Abscess (Talan)', 2016, 'https://www.nejm.org/doi/full/10.1056/NEJMoa1507476')],
  'strep-pharyngitis': [C('IDSA', 'Clinical Practice Guideline Update on Group A Streptococcal Pharyngitis', 2025, 'https://www.idsociety.org/practice-guideline/streptococcal-pharyngitis2/'), C('CDC', 'Clinical Guidance for Group A Streptococcal Pharyngitis', 2024, 'https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html')],
  'meningococcemia': [C('WHO', 'Guidelines on Meningitis Diagnosis, Treatment and Care', 2025, 'https://www.who.int/publications/i/item/9789240108042'), C('NICE', 'NG240 Meningitis (bacterial) and meningococcal disease', 2024, 'https://www.nice.org.uk/guidance/ng240'), C('CDC', 'Selection of Antibiotics as Prophylaxis for Close Contacts of Patients with Meningococcal Disease', 2024, 'https://www.cdc.gov/mmwr/volumes/73/wr/mm7305a2.htm')],
  'diphtheria': [C('WHO', 'Clinical Management of Diphtheria Guideline', 2024, 'https://iris.who.int/server/api/core/bitstreams/6f1840f0-056e-4823-991c-19fdae2d0-9d3/content'), C('CDC', 'Clinical Guidance for Diphtheria', 2024, 'https://www.cdc.gov/diphtheria/hcp/clinical-guidance/index.html')],
  'tetanus': [C('CDC', 'Clinical Care of Tetanus', 2024, 'https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html'), C('CDC', 'Wound Management to Prevent Tetanus', 2025, 'https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html')],
  'upec-pyelonephritis': [C('IDSA', 'Guidelines on Management and Treatment of Complicated Urinary Tract Infections', 2025, 'https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/'), C('IDSA', 'Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections', 2024, 'https://www.idsociety.org/practice-guideline/amr-guidance/')],
  'typhoid': [C('WHO', 'AWaRe Antibiotic Book', 2022, 'https://www.who.int/publications/i/item/9789240062382'), C('CDC', 'Typhoid and Paratyphoid Fever - Yellow Book / HAN 00439 (XDR Typhi)', 2024, 'https://www.cdc.gov/typhoid-fever/index.html')],
  'cholera': [C('GTFCC / WHO', 'Cholera Outbreak Response Field Manual', 2024, 'https://www.who.int/news-room/fact-sheets/detail/cholera'), C('GTFCC', 'Technical Note on the Use of Antibiotics for Cholera', 2022, 'https://www.gtfcc.org/')],
  'pseudomonas-burn': [C('ISBI', 'Practice Guidelines for Burn Care', 2016, 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12550937/'), C('IDSA', 'Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections', 2024, 'https://www.idsociety.org/practice-guideline/amr-guidance/')],
  'tuberculosis': [C('WHO', 'Consolidated Guidelines on Tuberculosis - Module 3: Diagnosis', 2025, 'https://www.who.int/publications/i/item/9789240089488'), C('ATS/CDC/ERS/IDSA', 'Treatment of Drug-Susceptible and Drug-Resistant Tuberculosis - Guideline Update', 2025, 'https://www.idsociety.org/practice-guideline/treatment-of-drug-susceptible-tb/')],
  'ehec-hus': [C('IDSA', 'Infectious Diarrhea Guidelines', 2017, 'https://www.idsociety.org/practice-guideline/infectious-diarrhea/'), C('CDC', 'Shiga Toxin-Producing E. coli - Clinical Guidance', 2024, 'https://www.cdc.gov/ecoli/hcp/guidance/')],
}

export const CASES = [
  {
    id: 'staph-aureus-abscess',
    presentation: {
      // Visible findings from the vignette: red fluctuant forearm swelling, fever.
      build: 'adult', ageYears: 24, skin: 'flushed',
      signs: [{ t: 'abscess', site: 'forearm-left' }],
      inspection: ['Red, hot, fluctuant swelling on the left forearm with a pointing pus head', 'Flushed, feverish face'],
      focus: [-0.22, 1.0, 0.30],
    },
    // Localized/chronic case: a wrong choice costs a heart but does not crash the patient.
    deterioratesOnError: false,
    sectionId: 'bacteriology-1',
    section: 'General Bacteriology I',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['staph-aureus-abscess'] || [],
    title: 'Fever After a Skin Abscess',
    organism: 'Staphylococcus aureus',
    family: 'Gram-Positive Cocci',
    vignette: 'A 24-year-old man presents with a painful, red, fluctuant swelling on his forearm that has grown over 4 days, now with fever and chills. He is a known carrier with nasal colonization and had a similar abscess last year treated at another hospital with antibiotics that "did not fully work".',
    source: `${BOOK}, printed pp. 3-6 (S. aureus diseases, diagnosis, MRSA).`,
    vitalsInitial: { hr: 108, bpSys: 112, bpDia: 72, rr: 19, temp: 38.9, spo2: 98 },
    vitalsRecovered: { hr: 76, bpSys: 118, bpDia: 76, rr: 15, temp: 37.0, spo2: 99 },
    vitalsCritical: { hr: 128, bpSys: 90, bpDia: 55, rr: 26, temp: 39.8, spo2: 94 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'The patient points to a fluctuant, pus-filled swelling on the forearm. What is the key first step in managing this abscess?',
        options: [
          { id: 'a', text: 'Assess the lesion and plan surgical evacuation (drainage) of the pus collection, sending pus for culture.', correct: true, feedback: 'Any pus collection, e.g. an abscess, has to be surgically evacuated - and pus is the right specimen for culture.' },
          { id: 'b', text: 'Start oral antibiotics alone and review him in two weeks.', feedback: 'Antibiotics without draining a formed abscess leave the pus collection in place and the fever persists.' },
          { id: 'c', text: 'Apply ice and a tight bandage to limit the spread.', feedback: 'Compression does not treat a pus collection; it delays definitive management.' },
        ],
        explain: 'S. aureus is pyogenic: neutrophils are killed and pus is formed. The cornerstone of treating a localized abscess is drainage, with targeted antibiotics guided by susceptibility testing (pp. 3-5).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Pus is sent to the lab. Which finding set identifies S. aureus and distinguishes it from streptococci?',
        options: [
          { id: 'a', text: 'Gram-positive cocci in clusters between pus cells, catalase-positive, coagulase-positive.', correct: true, feedback: 'Clusters of Gram-positive cocci plus a positive catalase test separate staphylococci from streptococci (catalase-negative); coagulase positivity identifies S. aureus.' },
          { id: 'b', text: 'Gram-positive cocci in chains, catalase-negative, bacitracin-sensitive.', feedback: 'Chains with negative catalase and bacitracin sensitivity describe Streptococcus pyogenes, not staphylococci.' },
          { id: 'c', text: 'Gram-negative diplococci inside pus cells, oxidase-positive.', feedback: 'That describes Neisseria. The smear here shows Gram-positive cocci.' },
        ],
        explain: 'Lab identification: Gram-stained smear (clusters among pus cells), culture on blood/nutrient agar, positive catalase (vs streptococci) and positive coagulase & DNase (p. 5).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'Culture grows S. aureus. Susceptibility testing shows resistance to nearly all beta-lactams (except ceftaroline/ceftobiprole), mediated by an altered penicillin-binding protein from the mecA gene. What is the diagnosis?',
        options: [
          { id: 'a', text: 'Methicillin-resistant Staphylococcus aureus (MRSA) infection.', correct: true, feedback: 'The mecA changes the PBP receptor (PBP2a) and confers resistance to nearly all beta-lactams - except the 5th-generation anti-MRSA cephalosporins ceftaroline and ceftobiprole - this is MRSA.' },
          { id: 'b', text: 'Penicillinase-producing S. aureus treatable with cloxacillin.', feedback: 'Plasmid penicillinase (about 90% of S. aureus) is overcome by penicillinase-resistant penicillins - but mecA-mediated resistance covers nearly all beta-lactams (except ceftaroline/ceftobiprole).' },
          { id: 'c', text: 'Vancomycin-resistant S. aureus (VRSA).', feedback: 'VRSA requires documented vancomycin resistance, which is not shown here.' },
        ],
        explain: 'Textbook resistance patterns (p. 6): penicillinase (plasmid, ~90%) vs MRSA (mecA - resistance across nearly all beta-lactams except ceftaroline/ceftobiprole) vs VRSA (linezolid or daptomycin - streptogramins are outdated here). Severity-stratified therapy applies; see treatment stage.',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the definitive treatment plan for this MRSA abscess with systemic signs?',
        options: [
          { id: 'a', text: 'Incision and drainage (I&D) with pus culture - the primary treatment - plus, for this moderate, hemodynamically stable abscess with fever and prior MRSA failure, an oral anti-MRSA agent such as TMP-SMX (or doxycycline / clindamycin) for 5-10 days. Reserve IV vancomycin for severe disease: hypotension/sepsis, deep or necrotizing infection, failed oral therapy or severe immunocompromise.', correct: true, feedback: 'Correct: Talan 2016 and Daum 2017 showed adjunctive oral TMP-SMX/clindamycin after I&D lowers failure and recurrence. IV vancomycin is severity-stratified, not automatic for a stable localized abscess. Textbook cross-reference (p. 6).' },
          { id: 'b', text: 'High-dose oral amoxicillin for 5 days.', feedback: 'Amoxicillin is a beta-lactam; mecA-mediated MRSA is resistant to it (the only beta-lactam exceptions are ceftaroline and ceftobiprole).' },
          { id: 'c', text: 'Topical mupirocin to the abscess alone.', feedback: 'Mupirocin ointment is used to decolonize nasal carriers, not to treat an established abscess with fever.' },
        ],
        explain: 'Prevention in hospitals: hand hygiene, contact precautions for MRSA patients, mupirocin or relocation for carrier healthcare workers; no vaccine exists yet (p. 6).',
      },
    ],
    pearls: [
      'A pus collection must be drained - antibiotics alone are not enough (p. 5).',
      'Catalase test: staphylococci positive, streptococci negative (p. 5).',
      'mecA = altered PBP2a = resistance to nearly all beta-lactams EXCEPT ceftaroline/ceftobiprole. I&D is primary; antibiotic route follows severity.',
    ],
    outcome: 'After drainage and targeted antibiotics, the fever settles over the following days and the wound granulates. He is educated about nasal carriage and hygiene to prevent recurrence.',
    outcomeLost: 'The undrained abscess seeded the bloodstream. He progressed to invasive staphylococcal sepsis requiring ICU care.',
  },

  {
    id: 'strep-pharyngitis',
    presentation: {
      // 9-year-old child: fever, tender enlarged cervical lymph nodes.
      build: 'child', ageYears: 9, skin: 'flushed',
      signs: [{ t: 'lymph-nodes' }],
      inspection: ['Child with flushed cheeks', 'Tender enlarged lumps on both sides of the neck (cervical lymph nodes)'],
      focus: [-0.54, 0.95, 0],
    },
    // Localized/chronic case: a wrong choice costs a heart but does not crash the patient.
    deterioratesOnError: false,
    sectionId: 'bacteriology-1',
    section: 'General Bacteriology I',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['strep-pharyngitis'] || [],
    title: 'Sore Throat With a White Exudate',
    organism: 'Streptococcus pyogenes (Group A)',
    family: 'Gram-Positive Cocci',
    vignette: 'A 9-year-old child is brought in with a painful sore throat and fever for 2 days. Examination shows enlarged tonsils covered by a whitish-grey exudate and tender enlarged cervical lymph nodes.',
    source: `${BOOK}, printed pp. 8-14 (Streptococcus pyogenes infections, diagnosis, treatment).`,
    vitalsInitial: { hr: 110, bpSys: 105, bpDia: 68, rr: 20, temp: 38.7, spo2: 99 },
    vitalsRecovered: { hr: 84, bpSys: 108, bpDia: 70, rr: 16, temp: 36.9, spo2: 99 },
    vitalsCritical: { hr: 126, bpSys: 92, bpDia: 58, rr: 26, temp: 39.7, spo2: 95 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'This picture - acute follicular tonsillitis - is the most common infection caused by which organism?',
        options: [
          { id: 'a', text: 'Streptococcus pyogenes (Group A beta-hemolytic streptococcus).', correct: true, feedback: 'Acute follicular tonsillitis with whitish-grey tonsillar exudate, fever and cervical lymphadenopathy is the commonest S. pyogenes infection.' },
          { id: 'b', text: 'Corynebacterium diphtheriae.', feedback: 'Diphtheria forms a tough adherent pseudomembrane that bleeds on removal, with a severely toxic child and bull neck - a different picture.' },
          { id: 'c', text: 'Staphylococcus aureus.', feedback: 'S. aureus causes pyogenic skin and invasive infections, not exudative follicular tonsillitis.' },
        ],
        explain: 'S. pyogenes colonizes pharyngeal mucosa and spreads by droplets or contact; localized pyogenic infection of the tonsils is its hallmark (pp. 9, 12).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Which investigation approach confirms the diagnosis?',
        options: [
          { id: 'a', text: 'Throat swab cultured on blood agar: beta-hemolytic colonies, Gram-positive cocci in chains, catalase-negative, bacitracin-sensitive.', correct: true, feedback: 'This is the classic identification chain for S. pyogenes; group A antigen can also be detected by latex agglutination.' },
          { id: 'b', text: 'Blood agar showing greenish alpha-hemolysis with optochin sensitivity.', feedback: 'Alpha-hemolysis points to pneumococci or viridans streptococci, not Group A.' },
          { id: 'c', text: 'Stool culture on MacConkey agar.', feedback: 'The infection is pharyngeal; the specimen is a throat (pharyngeal) swab.' },
        ],
        explain: 'Identification: beta-hemolytic colonies, catalase negative (vs staphylococci), bacitracin sensitive (vs group B) (pp. 13-14).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'The diagnosis is confirmed as Group A streptococcal pharyngitis. Why must this infection be treated promptly and completely, beyond relieving the sore throat?',
        options: [
          { id: 'a', text: 'To prevent post-streptococcal non-suppurative sequelae that can follow recovery from the initial infection.', correct: true, feedback: 'Poststreptococcal diseases (non-suppurative inflammations such as rheumatic fever and glomerulonephritis) may occur after recovery - timely treatment is protective.' },
          { id: 'b', text: 'Because untreated pharyngitis always progresses to diphtheria.', feedback: 'Diphtheria is a different organism; this is not a progression pathway.' },
          { id: 'c', text: 'Because the exudate will calcify and obstruct the airway within hours.', feedback: 'The tonsillar exudate of streptococcal pharyngitis does not behave like a diphtheritic pseudomembrane.' },
        ],
        explain: 'Poststreptococcal diseases are non-suppurative inflammations occurring after recovery from the initial infection (p. 14).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct antimicrobial plan?',
        options: [
          { id: 'a', text: 'Oral amoxicillin 50 mg/kg once daily (max 1,000 mg) for 10 days, or penicillin V for 10 days. For non-immediate penicillin allergy use cephalexin; reserve clindamycin, clarithromycin or azithromycin for immediate/anaphylactic allergy.', correct: true, feedback: 'Correct: no GAS isolate has ever been penicillin-resistant. First-generation cephalosporins are preferred over macrolides for non-anaphylactic allergy because macrolide resistance varies (about 5-20%).' },
          { id: 'b', text: 'Vancomycin as first line for all children.', feedback: 'Vancomycin is reserved for problems like MRSA - a needless escalation here.' },
          { id: 'c', text: 'No antibiotics - streptococcal pharyngitis never needs treatment.', feedback: 'Treatment shortens illness and protects against post-streptococcal sequelae.' },
        ],
        explain: 'IDSA 2025 / CDC: confirm with RADT, with backup throat culture after a negative RADT in ages 3-18. First-line amoxicillin or penicillin V x10 days; cephalexin for non-immediate allergy; macrolides/clindamycin only for immediate allergy.',
      },
    ],
    pearls: [
      'Tonsillar exudate alone does not prove GAS - viruses cause most pharyngitis. Use a McIsaac/Centor score in children aged 3+, test with RADT (or NAAT), and back up a negative RADT with a throat culture in children and adolescents.',
      'Catalase negative + bacitracin sensitive + beta hemolysis = Group A streptococcus (p. 14).',
      'Treat confirmed GAS to shorten symptoms, reduce transmission and prevent acute rheumatic fever and suppurative complications - antibiotics have NOT been shown to prevent post-streptococcal glomerulonephritis.',
    ],
    outcome: 'On amoxicillin the fever and exudate settle over the following days, and he returns to school once afebrile and at least 12-24 hours after starting antibiotics - not only after completing the full course.',
    outcomeLost: 'Untreated, the infection smoldered; weeks later a non-suppurative post-streptococcal complication developed.',
  },

  {
    id: 'meningococcemia',
    presentation: {
      // Dusky/mottled skin with a purpuric, non-blanching rash on the extremities.
      build: 'adult', ageYears: 18, skin: 'dusky',
      signs: [{ t: 'purpura', sites: ['leg-left', 'leg-right'] }],
      inspection: ['Dusky, mottled skin', 'Dark purplish-red spots and patches (purpuric rash) spreading over the legs'],
      focus: [0.71, 1.1, 0],
    },
    // Acute/time-critical case: delays and errors worsen the patient's condition (game mechanic).
    deterioratesOnError: true,
    sectionId: 'bacteriology-1',
    section: 'General Bacteriology I',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['meningococcemia'] || [],
    title: 'Sudden Headache and Neck Rigidity',
    organism: 'Neisseria meningitidis',
    family: 'Gram-Negative Cocci',
    vignette: 'An 18-year-old university student living in a crowded dormitory is rushed in with sudden severe headache, photophobia, projectile vomiting and high fever. His neck is rigid. While you examine him, a purpuric rash begins to appear on his legs.',
    source: `${BOOK}, printed pp. 26-30 (N. meningitidis, cerebrospinal meningitis, lab diagnosis, emergency treatment).`,
    vitalsInitial: { hr: 124, bpSys: 100, bpDia: 62, rr: 24, temp: 39.6, spo2: 96 },
    vitalsRecovered: { hr: 82, bpSys: 118, bpDia: 74, rr: 16, temp: 37.0, spo2: 99 },
    vitalsCritical: { hr: 140, bpSys: 82, bpDia: 48, rr: 30, temp: 40.2, spo2: 91 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'Headache, photophobia, neck rigidity, projectile vomiting, high fever - and now a purpuric rash. How do you classify this situation?',
        options: [
          { id: 'a', text: 'Suspected acute cerebrospinal meningitis with early meningococcemia - a medical emergency requiring immediate action.', correct: true, feedback: 'The textbook is explicit: this condition is a MEDICAL EMERGENCY. Meningococcemia adds endotoxic shock, purpura and disseminated coagulopathy.' },
          { id: 'b', text: 'A routine viral illness - send him home with antipyretics.', feedback: 'Neck rigidity, projectile vomiting and a purpuric rash are red flags no clinician can send home.' },
          { id: 'c', text: 'Tension headache - book an outpatient MRI next week.', feedback: 'High fever with meningeal signs is never tension headache.' },
        ],
        explain: 'Meningitis: sudden severe headache, photophobia, neck and back rigidity, projectile vomiting, high fever proceeding to coma. Meningococcemia: shock, skin rash, multiorgan failure (p. 28).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'He has extensive purpura, tachycardia and possible coagulopathy. What must happen FIRST - before any lumbar puncture?',
        options: [
          { id: 'a', text: 'Blood cultures and whole-blood meningococcal PCR first, then empiric IV ceftriaxone within 1 hour of arrival - never delay antibiotics for lumbar puncture, imaging or a CSF Gram stain, and defer LP while purpura, shock or coagulopathy make it unsafe.', correct: true, feedback: 'Correct: empiric IV antibiotics within 1 hour (the golden hour) come first. When CSF is later obtained safely, typical bacterial meningitis shows >1,000 WBC/uL (mainly neutrophils), glucose <50% of serum and high protein - and early fulminant meningococcal disease can have minimal pleocytosis, so a low count never rules it out.' },
          { id: 'b', text: 'Clear CSF, 2-5 cells/mm3, normal glucose and protein.', feedback: 'That is a normal CSF profile - incompatible with this clinical picture.' },
          { id: 'c', text: 'Bloody CSF with red cells predominating and xanthochromia only.', feedback: 'That pattern suggests hemorrhage, not the purulent CSF of meningococcal meningitis.' },
        ],
        explain: 'WHO 2025 / NICE NG240: give empiric IV ceftriaxone (2 g IV q12h) or cefotaxime within 1 hour; extensive purpura, shock and coagulopathy contraindicate immediate LP. Add IV dexamethasone 10 mg q6h with or just before the first dose for undifferentiated bacterial meningitis (stop if N. meningitidis is confirmed), use IV ampicillin (not oral amoxicillin) for Listeria risk groups, start droplet precautions, notify public health, and arrange audiology screening within 4 weeks of discharge.',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'The Gram-stained smear of the centrifuged CSF deposit shows Gram-negative diplococci inside and outside pus cells. What does this mean for your next action?',
        options: [
          { id: 'a', text: 'This picture is DIAGNOSTIC of meningococci - start immediate empirical IV antibiotics without waiting for culture results.', correct: true, feedback: 'The textbook stresses: the physician must start immediate empirical antibiotics without waiting for culture and susceptibility results.' },
          { id: 'b', text: 'Suggestive only - withhold all treatment until the 48-hour culture report.', feedback: 'Waiting is how meningococcemia kills. The smear picture is diagnostic and mandates immediate treatment.' },
          { id: 'c', text: 'It indicates contamination - repeat the lumbar puncture tomorrow.', feedback: 'Intracellular Gram-negative diplococci in turbid CSF are not contamination.' },
        ],
        explain: 'The textbook states verbatim: "This picture is DIAGNOSTIC and physician must start immediate empirical antibiotics without waiting for the results of culture and antibiotic susceptibility" (p. 28). Latex agglutination can detect the capsular polysaccharide (pp. 26, 28-29). No test in this case delays the antibiotic.',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct immediate treatment, and what must you arrange for his dormitory contacts?',
        options: [
          { id: 'a', text: 'IV third-generation cephalosporin (ceftriaxone or cefotaxime) now; chemoprophylaxis with oral rifampin for household and close contacts.', correct: true, feedback: 'Empiric IV ceftriaxone/cefotaxime is started immediately and adjusted later by susceptibility; rifampin reaches good salivary concentrations and is given to household contacts and healthcare workers.' },
          { id: 'b', text: 'Oral paracetamol and observation for 72 hours before deciding on antibiotics.', feedback: 'Observation without antibiotics in meningococcemia is fatal delay.' },
          { id: 'c', text: 'IV antibiotics for the patient, and no action needed for contacts.', feedback: 'Close contacts need chemoprophylaxis - serogroup A in particular spreads rapidly by droplets.' },
        ],
        explain: 'Treatment: immediate empiric IV ceftriaxone/cefotaxime (plus IV ampicillin for Listeria risk groups). Prophylaxis for close contacts: rifampin, IM ceftriaxone or azithromycin per CDC 2024 ciprofloxacin-resistance guidance; droplet precautions until 24h of effective therapy.',
      },
    ],
    pearls: [
      'Meningococcal meningitis is a medical emergency - empiric IV antibiotics within 1 hour, never delayed for LP, imaging or a diagnostic smear.',
      'CSF (when LP is safe): typically >1,000 WBC/uL, mainly neutrophils, low glucose, high protein - but early fulminant disease may show minimal pleocytosis.',
      'Protect close contacts promptly (ideally within 24h): rifampin, single-dose IM ceftriaxone, or single-dose azithromycin - CDC 2024 advises against ciprofloxacin where ciprofloxacin-resistant meningococci meet the resistance threshold.',
    ],
    outcome: 'Immediate IV ceftriaxone halted the bacteremia. The rash fades, the fever settles, and he recovers without neurological deficit. His dormitory contacts receive rifampin prophylaxis.',
    outcomeLost: 'The delay allowed fulminant meningococcemia: endotoxic shock, disseminated coagulopathy and multiorgan failure.',
  },

  {
    id: 'diphtheria',
    presentation: {
      // Severely toxic child: marked neck swelling (bull neck) and a grey
      // Mouth held open for inspection; the pharyngeal membrane is a textual
      // scenario finding only (not rendered anatomically on the low-poly model).
      build: 'child', ageYears: 6, skin: 'dusky', face: 'open-mouth-membrane',
      signs: [{ t: 'bull-neck' }],
      inspection: ['Severely toxic, dusky-looking child', 'Markedly swollen neck (bull neck)', 'Mouth held open for inspection - scenario finding, not rendered anatomically: a grey pharyngeal membrane over both tonsils'],
      focus: [-0.54, 0.95, 0],
    },
    // Acute/time-critical case: delays and errors worsen the patient's condition (game mechanic).
    deterioratesOnError: true,
    sectionId: 'bacteriology-1',
    section: 'General Bacteriology I',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['diphtheria'] || [],
    title: 'The Bull-Neck Child',
    organism: 'Corynebacterium diphtheriae',
    family: 'Non-Spore-Forming Gram-Positive Bacilli',
    vignette: 'A 6-year-old child with incomplete vaccination is brought in with a 3-day sore throat and low-grade fever. He looks severely toxic. His neck is markedly swollen, and there is a grey, tough membrane over both tonsils that bleeds when the intern tries to swab it.',
    source: `${BOOK}, printed pp. 32-36 (C. diphtheriae, diphtheria toxin, diagnosis and treatment).`,
    vitalsInitial: { hr: 118, bpSys: 104, bpDia: 66, rr: 24, temp: 38.2, spo2: 95 },
    vitalsRecovered: { hr: 88, bpSys: 108, bpDia: 70, rr: 18, temp: 37.0, spo2: 99 },
    vitalsCritical: { hr: 132, bpSys: 88, bpDia: 52, rr: 32, temp: 38.9, spo2: 89 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'A toxic child, low-grade fever, markedly enlarged cervical lymph nodes (bull neck), and a tough adherent pharyngeal pseudomembrane that bleeds on removal. What is the most likely diagnosis?',
        options: [
          { id: 'a', text: 'Pharyngeal (tonsillar) diphtheria.', correct: true, feedback: 'Pseudomembrane that bleeds on removal, bull neck and a severely toxic child with only low-grade fever is the classic diphtheria picture.' },
          { id: 'b', text: 'Streptococcal follicular tonsillitis.', feedback: 'Streptococcal exudate is whitish-grey and wipes off; it does not form a tough bleeding pseudomembrane with bull neck.' },
          { id: 'c', text: 'Infectious mononucleosis.', feedback: 'Mononucleosis can mimic the exudate but not the bleeding pseudomembrane, toxemia and bull neck.' },
        ],
        explain: 'Local multiplication causes necrosis; fibrinous exudate with necrotic cells forms a tough adherent pseudomembrane that bleeds on removal and may block the airway (p. 34).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Diphtheria is diagnosed mainly clinically. Why do you NOT wait for laboratory confirmation before treating?',
        options: [
          { id: 'a', text: 'Because the exotoxin causes irreversible damage - antitoxin must be given immediately to any suspected case.', correct: true, feedback: 'The textbook is explicit: antitoxin is given immediately to any suspected case without waiting for lab diagnosis, to avoid irreversible toxin damage.' },
          { id: 'b', text: 'Because lab diagnosis of diphtheria does not exist.', feedback: 'Lab confirmation exists (culture on Loeffler serum and blood tellurite, PCR for the tox gene, Elek toxigenicity test) - but treatment never waits for it.' },
          { id: 'c', text: 'Because antibiotics reverse the toxin effect instantly.', feedback: 'Antibiotics stop the organism, but only antitoxin neutralizes circulating toxin - and neither reverses damage already done.' },
        ],
        explain: 'Diagnosis is mainly clinical; confirmation by culture (Loeffler serum, blood tellurite), PCR for the tox gene, and Elek toxigenicity testing (p. 35).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'Which mechanism explains why this child has cardiac and neurological signs while blood cultures remain negative?',
        options: [
          { id: 'a', text: 'The exotoxin diffuses into the blood (toxemia) affecting cardiac cells and nerves, while the organism itself is NOT invasive - no bacteremia occurs.', correct: true, feedback: 'The toxin - produced only by strains lysogenized by phage carrying the tox gene - inhibits protein synthesis causing cell necrosis, myocarditis and neuropathy.' },
          { id: 'b', text: 'Massive bacteremia seeds the heart and nerves directly.', feedback: 'C. diphtheriae is non-invasive; the systemic effects are toxemia, not bacteremia.' },
          { id: 'c', text: 'The pseudomembrane releases spores into the circulation.', feedback: 'C. diphtheriae is a non-spore-forming bacillus.' },
        ],
        explain: 'Diphtheria toxin (A-B exotoxin from phage-lysogenized strains) inhibits protein synthesis; a toxoid is made with 0.3% formalin for vaccination (p. 33).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct immediate management?',
        options: [
          { id: 'a', text: 'Give diphtheria antitoxin (DAT) immediately - 80,000 IU as a single dose for this child (bull neck, illness >=48 hours; DAT dose is NOT weight-based and is never repeated) - plus a 14-day macrolide (azithromycin 10-12 mg/kg daily, max 500 mg, or erythromycin), with anaphylaxis readiness (epinephrine, oxygen, airway kit), airway watch and ECG monitoring. Do not wait for laboratory confirmation and do not do routine DAT sensitivity testing.', correct: true, feedback: 'Correct: WHO Feb 2024 strongly recommends macrolides over penicillin and recommends AGAINST routine DAT sensitivity testing - prepare for anaphylaxis instead of delaying for a test dose. Take throat and nasal swabs (never cotton) before antibiotics without delaying them.' },
          { id: 'b', text: 'Start IV ceftriaxone alone and review in one week.', feedback: 'Without antitoxin the circulating toxin continues to damage heart and nerves.' },
          { id: 'c', text: 'Surgical excision of the pseudomembrane under general anesthesia as first step.', feedback: 'Forcible removal bleeds and risks the airway; antitoxin and antibiotics come first, with airway support if obstruction threatens.' },
        ],
        explain: 'Death comes from airway obstruction, nerve paralysis (swallowing, speech) and myocarditis with heart failure - all toxin effects (p. 34).',
      },
    ],
    pearls: [
      'Pseudomembrane that bleeds on removal + bull neck + low-grade fever = diphtheria (p. 34).',
      'Suspect diphtheria = give antitoxin NOW; confirmation (Elek test, PCR for tox gene) later (p. 35).',
      'Toxemia without bacteremia: the toxin travels, the organism stays (p. 34).',
    ],
    outcome: 'Antitoxin (80,000 IU) given on clinical suspicion neutralized the circulating toxin. With a 14-day macrolide the membrane cleared over days, with serial ECG monitoring for myocarditis. Droplet precautions continued until antibiotics were complete and two consecutive cultures at least 24h apart were negative, contacts were traced and prophylaxed, and convalescent toxoid vaccination was given.',
    outcomeLost: 'Without antitoxin the toxin fixed to tissues: progressive myocarditis and neuropathy, and the extending pseudomembrane obstructed the airway.',
  },

  {
    id: 'tetanus',
    presentation: {
      // Trismus with a fixed drawn-back grin, painful arching spasms
      // and sweating during spasms (mirrors the stage-1 prompt vocabulary).
      build: 'adult', ageYears: 35, face: 'grin', posture: 'arched',
      signs: [{ t: 'sweat' }],
      inspection: ['Jaw clenched in a fixed, drawn-back grin', 'Back arches in painful spasms', 'Sweating during the spasms'],
      focus: [-0.83, 1.25, 0],
    },
    // Acute/time-critical case: delays and errors worsen the patient's condition (game mechanic).
    deterioratesOnError: true,
    sectionId: 'bacteriology-1',
    section: 'General Bacteriology I',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['tetanus'] || [],
    title: 'The Rusty Nail',
    organism: 'Clostridium tetani',
    family: 'Spore-Forming Gram-Positive Bacilli',
    vignette: 'A 35-year-old farmer stepped on a rusty nail in the field 8 days ago and never sought care. He now cannot open his mouth fully, his back arches in painful spasms when the curtain light touches his face, and his reflexes are strikingly exaggerated. Vaccination status unknown.',
    source: `${BOOK}, printed pp. 44-47 (C. tetani, tetanospasmin, clinical tetanus, treatment and prevention).`,
    vitalsInitial: { hr: 112, bpSys: 128, bpDia: 84, rr: 22, temp: 38.0, spo2: 95 },
    vitalsRecovered: { hr: 78, bpSys: 118, bpDia: 76, rr: 15, temp: 36.9, spo2: 99 },
    vitalsCritical: { hr: 130, bpSys: 95, bpDia: 58, rr: 30, temp: 39.0, spo2: 88 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'Trismus (lockjaw), painful descending muscle spasms, hyperreflexia triggered by light, after a deep penetrating wound. What is the diagnosis and how is it made?',
        options: [
          { id: 'a', text: 'Tetanus - a clinical diagnosis; do not wait for laboratory confirmation.', correct: true, feedback: 'Tetanus is diagnosed clinically, and prompt antitoxin treatment is crucial as a life-saving measure without waiting for lab diagnosis.' },
          { id: 'b', text: 'Meningitis - perform a lumbar puncture before any treatment.', feedback: 'No headache, photophobia or projectile vomiting; the picture is spastic paralysis, not meningism.' },
          { id: 'c', text: 'Panic attack with hyperventilation - reassure and discharge.', feedback: 'Trismus and opisthotonus with a contaminated wound are not a panic attack - this distractor tests a real triage error: discharging early tetanus.' },
        ],
        explain: 'Spores enter through deep penetrating trauma; after germination the toxin travels by retrograde axonal spread to the CNS - the organism stays at the wound, no bacteremia (p. 45).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Tetanospasmin causes this picture by which mechanism?',
        options: [
          { id: 'a', text: 'It blocks release of the inhibitory neurotransmitters glycine and GABA at spinal synapses, leaving excitatory signals unopposed.', correct: true, feedback: 'Unopposed excitation produces painful spastic paralysis and hyperreflexia, descending from the masseter to back and limbs; death follows diaphragm spasm.' },
          { id: 'b', text: 'It activates adenylate cyclase, raising cAMP in muscle cells.', feedback: 'That is the cholera toxin mechanism in intestinal epithelium - a different A-B toxin.' },
          { id: 'c', text: 'It directly destroys muscle fibers with a protease.', feedback: 'Tetanospasmin acts on spinal synapses, not on muscle tissue.' },
        ],
        explain: 'Spores have a drum-stick appearance; the plasmid-mediated A-B toxin acts centrally; natural infection gives too little toxin to protect against a second attack (pp. 44-45).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'He had a single small puncture wound that looked trivial. Why did the toxin still reach the CNS, and what does that tell you about the wound?',
        options: [
          { id: 'a', text: 'Deep penetrating wounds create anaerobic conditions where spores germinate; the toxin then ascends by retrograde axonal spread - so the wound needs surgical debridement.', correct: true, feedback: 'C. tetani is a strict anaerobe; deep contaminated punctures are the classic source. Debridement removes the source of further toxin.' },
          { id: 'b', text: 'The wound is irrelevant - the toxin came from food.', feedback: 'Tetanus follows traumatic spore introduction; foodborne botulism is a different disease.' },
          { id: 'c', text: 'Only large open fractures can produce tetanus.', feedback: 'Even a small rusty-nail puncture is enough - depth and anaerobiasis matter, not size.' },
        ],
        explain: 'Spores are widespread in soil (especially agricultural soil with farm animals; horses are the main reservoir) and enter via deep penetrating trauma (p. 45).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct treatment package?',
        options: [
          { id: 'a', text: 'Quiet, dark, low-stimulus ICU care with early airway protection; IV benzodiazepines (e.g. diazepam or midazolam) for spasms; a single 500 IU IM dose of human tetanus immunoglobulin (HTIG); IV metronidazole as the first-line antibiotic (avoid penicillin G - a GABA-A antagonist that may worsen spasms); surgical wound debridement leaving the wound open; and active tetanus toxoid vaccination at a SEPARATE site with a separate syringe once stabilized.', correct: true, feedback: 'Correct: CDC reaffirmed 500 IU IM HTIG and metronidazole first-line. Watch for autonomic instability (labile blood pressure, tachy/bradycardia, sweating) as well as laryngospasm - both kill in ICU. Natural infection gives no immunity, so a full vaccination series is needed.' },
          { id: 'b', text: 'Tetanus toxoid vaccine alone as the acute treatment.', feedback: 'The toxoid prevents future disease but acts too slowly to neutralize toxin already circulating.' },
          { id: 'c', text: 'High-dose IV steroids to suppress the immune system.', feedback: 'The problem is a neurotoxin, not inflammation; steroids do nothing and delay real treatment.' },
        ],
        explain: 'Prevention: toxoid at 2, 4, 6 and 18 months with boosters (every 10 years, in pregnancy, for the wounded) - tetanus is completely preventable (pp. 46-47).',
      },
    ],
    pearls: [
      'Tetanus is a clinical diagnosis - treat first, confirm later (p. 46).',
      'Tetanospasmin blocks glycine/GABA: unopposed excitation, descending spasms (p. 45).',
      'HTIG 500 IU IM once + metronidazole first-line (not penicillin G) + benzodiazepines + open debridement + separate-site toxoid vaccination.',
    ],
    outcome: 'With HTIG, debridement, metronidazole and ICU support, the spasms gradually subside over the following weeks. He survives and is started on active immunization - natural infection does not protect him next time.',
    outcomeLost: 'Spasm reached the diaphragm. Without early antitoxin and respiratory support, he died of respiratory paralysis.',
  }
]

CASES.push(
  {
    id: 'upec-pyelonephritis',
    presentation: {
      // High fever with rigors; the patient guards her tender right flank.
      build: 'adult', ageYears: 22, skin: 'flushed', shivering: true, posture: 'guarding-right-flank',
      signs: [],
      inspection: ['Shivering with rigors', 'Guarding her right flank with her hand', 'Flushed and feverish'],
      focus: [-0.02, 1.1, -0.2],
    },
    // Localized/chronic case: a wrong choice costs a heart but does not crash the patient.
    deterioratesOnError: false,
    sectionId: 'bacteriology-2',
    section: 'General Bacteriology II',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['upec-pyelonephritis'] || [],
    title: 'Fever, Rigors and Flank Pain',
    organism: 'Uropathogenic Escherichia coli (UPEC)',
    family: 'Enterobacterales',
    vignette: 'A 22-year-old woman presents with 2 days of severe burning urination, urinary frequency and urgency, now with high fever, rigors and marked right costovertebral angle tenderness.',
    source: `${BOOK}, printed pp. 56-60 (E. coli characters, UTI, lab diagnosis, treatment).`,
    vitalsInitial: { hr: 114, bpSys: 110, bpDia: 70, rr: 20, temp: 39.2, spo2: 98 },
    vitalsRecovered: { hr: 78, bpSys: 118, bpDia: 76, rr: 16, temp: 37.1, spo2: 99 },
    vitalsCritical: { hr: 132, bpSys: 88, bpDia: 54, rr: 28, temp: 40.1, spo2: 93 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'Dysuria and frequency suggest a urinary tract infection. What tells you this is upper tract (pyelonephritis) rather than simple cystitis?',
        options: [
          { id: 'a', text: 'High fever with rigors plus flank pain and costovertebral angle tenderness.', correct: true, feedback: 'Systemic signs (fever, rigors) with CVA tenderness localize the infection to the kidney - this changes management.' },
          { id: 'b', text: 'The burning sensation during urination.', feedback: 'Dysuria occurs in cystitis too; it does not localize to the kidney.' },
          { id: 'c', text: 'The patient\'s age and gender.', feedback: 'Young women are at risk for UTI generally, but localization comes from the clinical signs.' },
        ],
        explain: 'The source of E. coli causing UTI is the patient\'s own colonic flora colonizing the urogenital area (p. 58).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Which laboratory approach confirms the diagnosis and guides therapy?',
        options: [
          { id: 'a', text: 'Urine culture on MacConkey and blood agar, with colony morphology, Gram stain, biochemical reactions and susceptibility testing.', correct: true, feedback: 'Culture identifies the growth after 24 h by morphology, Gram stain and biochemical reactions - and susceptibility testing is essential because resistant (including ESBL) strains are widespread.' },
          { id: 'b', text: 'Blood culture alone, no urine testing.', feedback: 'Urine is the specimen for UTI; blood culture is for invasive disease.' },
          { id: 'c', text: 'Gram stain of the urine as the final answer.', feedback: 'Gram-stained smears are mainly useful in specimens normally devoid of flora such as CSF - culture is the key for urine.' },
        ],
        explain: 'Lab diagnosis: specimen urine; culture on MacConkey and blood agar at 37°C; identification after 24 h (p. 60).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'The culture grows rose-pink colonies on MacConkey. The isolate is indole-positive, methyl-red positive, VP-negative, citrate-negative (IMViC ++--). What is the organism?',
        options: [
          { id: 'a', text: 'Escherichia coli - a lactose fermenter with the classic IMViC ++-- pattern.', correct: true, feedback: 'Rose-pink (lactose-fermenting) colonies plus IMViC ++-- identifies E. coli; its fimbrial adhesins, K capsule and hemolysins drive pyelonephritis.' },
          { id: 'b', text: 'Pseudomonas aeruginosa.', feedback: 'Pseudomonas is a non-fermenter (pale colonies) and oxidase-positive - a different profile.' },
          { id: 'c', text: 'Salmonella Typhi.', feedback: 'Salmonella is a lactose NON-fermenter producing pale colonies on MacConkey.' },
        ],
        explain: 'UPEC virulence: fimbrial adhesins bind urinary epithelium, K antigen blocks phagocytosis, hemolysins damage the kidney (p. 58).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct treatment principle for this extra-intestinal E. coli infection?',
        options: [
          { id: 'a', text: 'Take a urine pregnancy test (beta-hCG), urinalysis, pre-treatment urine culture and blood cultures, then start empiric therapy immediately - never wait 24-48h for susceptibility results. Use the IDSA 2025 four-step approach (severity, resistance/ESBL risk, patient factors, local antibiogram): e.g. IV ceftriaxone, stepping down early to an AST-active oral agent, typically 5-7 days total for fluoroquinolone-treated cUTI.', correct: true, feedback: 'Correct: febrile pyelonephritis is a complicated UTI under IDSA 2025. Empiric therapy starts right after specimens are taken and is tailored by AST. Never use nitrofurantoin or oral fosfomycin for pyelonephritis - neither reaches renal tissue or blood adequately.' },
          { id: 'b', text: 'Any antibiotic blindly - all E. coli are uniformly sensitive.', feedback: 'Resistance, including ESBL-producing strains, is widespread - blind therapy fails and breeds more resistance.' },
          { id: 'c', text: 'Nitrofurantoin or oral fosfomycin and rest, no other antibiotics.', feedback: 'Dangerous error: nitrofurantoin and oral fosfomycin do not reach adequate renal parenchymal or blood concentrations and must never be used for pyelonephritis / complicated UTI.' },
        ],
        explain: 'IDSA 2025 cUTI: start empiric therapy immediately after cultures, guided by severity, ESBL risk, patient factors and the local antibiogram, then tailor by susceptibility and switch IV-to-oral early. Textbook cross-reference (p. 60) on ESBL prevalence.',
      },
    ],
    pearls: [
      'Fever + rigors + CVA tenderness = pyelonephritis, not cystitis (p. 58).',
      'E. coli: rose-pink lactose-fermenting colonies, IMViC ++-- (pp. 57-58).',
      'Start empiric therapy immediately after cultures and tailor by susceptibility - ESBL strains are widespread; never nitrofurantoin or fosfomycin for pyelonephritis.',
    ],
    outcome: 'On immediate empiric therapy, later tailored by susceptibility, her fever settles over the next days and she completes an early oral step-down course. No routine follow-up test-of-cure culture is needed while she is clinically improving and non-pregnant.',
    outcomeLost: 'Untreated, the infection progressed to septicemia with endotoxic shock - a recognized complication of E. coli infections.',
  },

  {
    id: 'typhoid',
    presentation: {
      // Faint rose-colored spots (rose spots) - small pink papules shown on the
      // proximal arms (documented site; the classic trunk sites are covered here).
      build: 'adult', ageYears: 19,
      signs: [{ t: 'rose-spots' }],
      inspection: ['Faint rose-colored spots (rose spots) on the trunk / abdomen - the classic site', 'Otherwise unremarkable skin'],
      focus: [-0.5, 1.1, 0],
    },
    // Acute/time-critical case: delays and errors worsen the patient's condition (game mechanic).
    deterioratesOnError: true,
    sectionId: 'bacteriology-2',
    section: 'General Bacteriology II',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['typhoid'] || [],
    title: 'A Week of Rising Fever',
    organism: 'Salmonella enterica serovar Typhi',
    family: 'Enterobacterales',
    vignette: 'A 19-year-old student returns from a village trip with 6 days of fever climbing higher each evening, headache, malaise, a tender abdomen and constipation. His pulse is slower than expected for the fever. The spleen is palpable, and faint rose-colored spots appear on his abdomen.',
    source: `${BOOK}, printed pp. 62-67 (Salmonella, enteric fever, lab diagnosis by week, Widal test, treatment).`,
    vitalsInitial: { hr: 88, bpSys: 106, bpDia: 68, rr: 18, temp: 40.0, spo2: 98 },
    vitalsRecovered: { hr: 76, bpSys: 116, bpDia: 74, rr: 15, temp: 37.0, spo2: 99 },
    vitalsCritical: { hr: 120, bpSys: 86, bpDia: 50, rr: 26, temp: 40.5, spo2: 94 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'Sustained climbing fever, headache, tender abdomen, constipation, splenomegaly and rose spots after travel - in Egypt. What syndrome fits?',
        options: [
          { id: 'a', text: 'Enteric (typhoid) fever - a generalized infection of the reticuloendothelial system and intestinal lymphoid tissue with bacteremia.', correct: true, feedback: 'Enteric fever is endemic in Egypt and caused by S. Typhi and S. Paratyphi A/B/C; typhoid is commoner and more severe.' },
          { id: 'b', text: 'Simple food poisoning that will pass in 24 hours.', feedback: 'A week of sustained fever with rose spots and splenomegaly is not self-limited food poisoning.' },
          { id: 'c', text: 'Acute appendicitis.', feedback: 'Appendicitis localizes to the right iliac fossa and does not cause rose spots or splenomegaly.' },
        ],
        explain: 'Transmission is faeco-oral via contaminated food or drinks; humans are the only reservoir - cases or carriers excreting the organism in feces or urine (pp. 64-65).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'He is in the FIRST week of fever. Which test is most likely to confirm the diagnosis now?',
        options: [
          { id: 'a', text: 'Blood culture before antibiotics (at least 2 sets / larger volume) - bone marrow culture is the most sensitive test (about 80-96%) but is NOT always positive and is too invasive for routine use.', correct: true, feedback: 'During the first week, blood culture is the diagnostic mainstay (single-set sensitivity only about 50-66%) and is essential for susceptibility testing. Stool culture is usually negative in week 1.' },
          { id: 'b', text: 'Stool culture.', feedback: 'Stool culture becomes useful from the second week onwards, when the organism re-enters the intestine from the gall bladder.' },
          { id: 'c', text: 'Widal serology today, read as a single result.', feedback: 'A single early titer can be falsely negative in the first week; a rising (4-fold) titer is what counts.' },
        ],
        explain: 'First week: blood culture, bone marrow culture, clot culture. Second week onwards: stool and urine culture plus serology (p. 66).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'Culture grows pale lactose-NON-fermenting colonies on MacConkey; the isolate produces H2S and on TSI gives a black butt. Which identification fits?',
        options: [
          { id: 'a', text: 'Salmonella Typhi - lactose non-fermenter, H2S producer (black colonies on SS agar, blackening on TSI), confirmed by slide agglutination with specific antisera.', correct: true, feedback: 'Pale colonies on MacConkey/DCA, H2S production, and agglutination with specific antisera clinch it; S. Typhi produces acid only (no gas) from glucose.' },
          { id: 'b', text: 'Escherichia coli.', feedback: 'E. coli gives rose-pink lactose-FERMENTING colonies - the opposite picture.' },
          { id: 'c', text: 'Vibrio cholerae.', feedback: 'Vibrio is a curved oxidase-positive bacillus growing yellow on TCBS - and causes profuse watery diarrhea, not this picture.' },
        ],
        explain: 'Salmonella: pale LNF colonies on MacConkey/DCA; SS agar detects H2S producers (black colonies); selenite/tetrathionate broth enrich stool isolates (p. 63).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the drug of choice, and what do you warn about?',
        options: [
          { id: 'a', text: 'Stratify by severity and resistance risk, then tailor by susceptibility: ciprofloxacin ONLY if fluoroquinolone resistance risk is low or susceptibility is confirmed; IV ceftriaxone if severe/hospitalized, oral azithromycin if uncomplicated in high-resistance settings; for suspected XDR S. Typhi (e.g. travel to Pakistan/Iraq or ceftriaxone failure) use azithromycin (uncomplicated) or IV meropenem (severe). Warn about intestinal hemorrhage and perforation in weeks 2-3.', correct: true, feedback: 'Correct: XDR S. Typhi (resistant to ampicillin, chloramphenicol, TMP-SMX, ciprofloxacin AND ceftriaxone) has spread since 2016, so empiric ciprofloxacin is no longer universal. Notify public health and discuss typhoid conjugate vaccine for prevention.' },
          { id: 'b', text: 'Oral rehydration alone - antibiotics are never needed in typhoid.', feedback: 'Typhoid is a bacteremic systemic infection; without antibiotics it risks hemorrhage and perforation.' },
          { id: 'c', text: 'Vancomycin.', feedback: 'Vancomycin covers Gram-positives; Salmonella is a Gram-negative bacillus.' },
        ],
        explain: 'Textbook vs current guideline: WHO and CDC advise AGAINST the Widal test (poor sensitivity/specificity and cross-reactivity) - a single O/H titer of 1/160 or more is NOT diagnostic, whatever local exam tradition says. Base diagnosis on blood culture and susceptibility testing. Textbook cross-reference (pp. 66-67).',
      },
    ],
    pearls: [
      'Week 1 = blood culture; week 2+ = stool/urine culture and Widal serology (p. 66).',
      'Widal is unreliable and not recommended by WHO/CDC - do not diagnose typhoid from a single titer of 1/160 or more.',
      'No single drug of choice: stratify by resistance risk - ceftriaxone, azithromycin, or meropenem for XDR; ciprofloxacin only if susceptible.',
    ],
    outcome: 'On ceftriaxone the step-ladder fever gradually breaks over the following days. He completes treatment, avoids complications, and is told how carriers spread the disease through food handling.',
    outcomeLost: 'Without antibiotics the third week brought intestinal hemorrhage and perforation - the classic fatal complications of enteric fever.',
  },

  {
    id: 'cholera',
    presentation: {
      // Severe dehydration: sunken eyes, poor skin turgor (tenting), ashen skin.
      build: 'adult', skin: 'pale',
      signs: [{ t: 'sunken-eyes' }, { t: 'skin-tent', site: 'forearm-right' }],
      inspection: ['Sunken eyes with dark shadows', 'Pinched skin on the forearm stays tented (poor turgor)', 'Pale, ashen skin'],
      focus: [-0.83, 1.25, 0],
    },
    // Acute/time-critical case: delays and errors worsen the patient's condition (game mechanic).
    deterioratesOnError: true,
    sectionId: 'bacteriology-2',
    section: 'General Bacteriology II',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['cholera'] || [],
    title: 'Rice-Water in the Camp',
    organism: 'Vibrio cholerae O1',
    family: 'Curved Gram-Negative Bacilli',
    vignette: 'In a crowded displacement camp after flooding, a man is carried in after hours of abrupt vomiting and massive watery diarrhea resembling rice water with flecks of mucus. His eyes are sunken, his skin tents, and you cannot feel his radial pulse.',
    source: `${BOOK}, printed pp. 76-81 (Vibrios, V. cholerae, cholera toxin, diagnosis, treatment).`,
    vitalsInitial: { hr: 135, bpSys: 84, bpDia: 50, rr: 26, temp: 36.4, spo2: 95 },
    vitalsRecovered: { hr: 84, bpSys: 116, bpDia: 74, rr: 16, temp: 36.9, spo2: 99 },
    vitalsCritical: { hr: 148, bpSys: 70, bpDia: 40, rr: 32, temp: 36.0, spo2: 91 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'Several liters of rice-water stool within hours, sunken eyes, loss of skin turgor, unmeasurable radial pulse. What kills this patient, and what is your immediate priority?',
        options: [
          { id: 'a', text: 'Hypovolemic shock from massive fluid and electrolyte loss - start aggressive fluid and electrolyte replacement immediately.', correct: true, feedback: 'Treatment of cholera consists essentially of replacing fluid and electrolytes, intravenously or orally. Rehydration is the life-saving step.' },
          { id: 'b', text: 'Toxin invasion of the blood - give an antitoxin first.', feedback: 'There is no cholera antitoxin; the toxin acts locally on intestinal epithelium and the killer is dehydration.' },
          { id: 'c', text: 'Bowel obstruction - prepare for emergency surgery.', feedback: 'Profuse painless watery diarrhea is not obstruction.' },
        ],
        explain: 'The cholera toxin (5 B subunits + active A subunit) activates adenylate cyclase, raising cAMP and driving massive secretion of water and electrolytes into the lumen (p. 79).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'As the first suspected case in this area, full bacteriological diagnosis is needed for notification and control. How is the organism isolated from stool?',
        options: [
          { id: 'a', text: 'Enrich in alkaline peptone water (surface pellicle after 6-8 h), subculture on TCBS agar where V. cholerae gives yellow sucrose-fermenting colonies.', correct: true, feedback: 'Alkaline peptone water enrichment then TCBS (yellow colonies), confirmed by slide agglutination with anti-O1 and anti-O139 antisera.' },
          { id: 'b', text: 'Plate on blood agar and look for beta-hemolytic colonies.', feedback: 'Blood agar is not the selective path for vibrios; alkaline enrichment plus TCBS is.' },
          { id: 'c', text: 'Acidify the sample to pH 4 to select the organism.', feedback: 'Vibrios are destroyed by low pH and tolerate alkaline conditions - the opposite approach.' },
        ],
        explain: 'In an epidemic, a wet mount showing darting motility that is stopped by specific antibody can confirm secondary cases quickly (pp. 80-81).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'Microscopy shows Gram-negative curved (comma-shaped) rods with darting motility. The isolate is oxidase-positive and string-test positive. What is it?',
        options: [
          { id: 'a', text: 'Vibrio cholerae - serogroups O1 and O139 cause epidemic cholera.', correct: true, feedback: 'Curved oxidase-positive bacilli, string-test positive (vs Aeromonas), yellow on TCBS; O1/O139 cause epidemics, confirmed by anti-O1/O139 agglutination.' },
          { id: 'b', text: 'Shigella dysenteriae.', feedback: 'Shigella is a non-motile Enterobacterium causing bloody dysentery, not rice-water stools.' },
          { id: 'c', text: 'Pseudomonas aeruginosa.', feedback: 'Pseudomonas is a non-fermenter of moist environments producing green pigment - not a cause of rice-water diarrhea.' },
        ],
        explain: 'O1 splits into serotypes (Ogawa, Inaba, Hikojima) and biotypes (classical vs El Tor); El Tor can produce a chronic carrier state (p. 78).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'Alongside the aggressive rehydration already running, what else is appropriate?',
        options: [
          { id: 'a', text: 'WHO Plan C rehydration first (100 mL/kg IV Ringer lactate over 3 hours: 30 mL/kg in the first 30 minutes, repeated if the pulse stays weak, then 70 mL/kg over 2.5 hours; plain 5% dextrose is NOT a substitute), plus - once vomiting stops - a single dose of oral doxycycline 300 mg (first-line for adults, children and pregnant women if susceptible; single-dose azithromycin if doxycycline-resistant). Antibiotics are adjuncts, never replacements for fluids.', correct: true, feedback: 'Correct: this is severe dehydration - fluids save the life. Start low-osmolarity ORS as soon as he can drink, watch for hypoglycemia, hypokalemia and pulmonary edema, and give zinc to children 6 months-5 years.' },
          { id: 'b', text: 'An anti-motility drug to stop the diarrhea.', feedback: 'Stopping motility does not replace lost fluid and is not the textbook treatment - fluids are.' },
          { id: 'c', text: 'Cholera vaccination as acute treatment.', feedback: 'Vaccines (killed IM, live-attenuated oral, whole-cell/B-subunit oral) are prevention, not treatment of established disease.' },
        ],
        explain: 'Prevention: sanitation, safe water and household WASH. WHO/GTFCC explicitly recommend AGAINST mass or household antibiotic chemoprophylaxis - it does not stop transmission and drives resistance. Textbook cross-reference (p. 81) is superseded on this point.',
      },
    ],
    pearls: [
      'Cholera kills by dehydration - fluid and electrolyte replacement IS the treatment (p. 81).',
      'Alkaline peptone water -> TCBS (yellow colonies) -> anti-O1/O139 agglutination (p. 80).',
      'Cholera toxin: A subunit raises cAMP -> massive intestinal secretion (p. 79).',
    ],
    outcome: 'WHO Plan C IV Ringer lactate and early ORS reversed the shock. With a single dose of doxycycline once vomiting stopped, the diarrhea slowed, and camp water sanitation was escalated as a notified outbreak - with no antibiotic chemoprophylaxis for contacts.',
    outcomeLost: 'Without rapid rehydration, hypovolemic shock progressed to irreversible organ failure - death from liters of fluid lost in hours.',
  },

  {
    id: 'pseudomonas-burn',
    presentation: {
      // Burn wound with blue-green discharge; spiking fever.
      build: 'adult', ageYears: 40, skin: 'flushed',
      signs: [{ t: 'burn-blue-green', site: 'forearm-right' }],
      inspection: ['Burn wound on the right forearm with blue-green discharge', 'Flushed with spiking fever'],
      focus: [-0.28, 1.0, -0.30],
    },
    // Acute/time-critical case: delays and errors worsen the patient's condition (game mechanic).
    deterioratesOnError: true,
    sectionId: 'bacteriology-2',
    section: 'General Bacteriology II',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['pseudomonas-burn'] || [],
    title: 'The Green Burn Wound',
    organism: 'Pseudomonas aeruginosa',
    family: 'Non-Fermentative Gram-Negative Bacilli',
    vignette: 'A 40-year-old man is on the burns unit 5 days after a house fire. His burn wound now shows a blue-green discharge with a sweet grape-like odor, and he has spiking fevers with chills.',
    source: `${BOOK}, printed pp. 87-89 (P. aeruginosa characters, diseases, lab diagnosis, resistance).`,
    vitalsInitial: { hr: 118, bpSys: 104, bpDia: 64, rr: 22, temp: 39.4, spo2: 96 },
    vitalsRecovered: { hr: 80, bpSys: 118, bpDia: 76, rr: 16, temp: 37.0, spo2: 99 },
    vitalsCritical: { hr: 134, bpSys: 84, bpDia: 50, rr: 28, temp: 40.0, spo2: 92 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'A burn wound with greenish-blue discharge, grape-like odor and new spiking fevers. Which organism should you suspect immediately?',
        options: [
          { id: 'a', text: 'Pseudomonas aeruginosa - the classic colonizer of burns that produces green diffusible exopigments.', correct: true, feedback: 'Green exopigment and grape-like (fruity) odor on a burn are near-pathognomonic for P. aeruginosa, which persists in hospitals and resists disinfectants.' },
          { id: 'b', text: 'Staphylococcus aureus.', feedback: 'Staph wound infections produce pus without green pigment or fruity odor.' },
          { id: 'c', text: 'Clostridium perfringens.', feedback: 'Gas gangrene brings crepitus and tissue gas - not a green, fruity-smelling discharge.' },
        ],
        explain: 'P. aeruginosa prefers moist environments, grows even in tap water with trace nutrients, and resists disinfectants - favoring persistence in the hospital environment (p. 87).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Pus from the wound is cultured. Which profile identifies P. aeruginosa?',
        options: [
          { id: 'a', text: 'Green pigment on nutrient agar, pale lactose-NON-fermenting colonies on MacConkey, oxidase positive, alkaline/alkaline (red/red) TSI, grape-like odor.', correct: true, feedback: 'This is the textbook identification: pigment, non-fermenter pale colonies, oxidase positive, red/red TSI - plus complete hemolysis on blood agar.' },
          { id: 'b', text: 'Rose-pink lactose-fermenting colonies on MacConkey with IMViC ++--.', feedback: 'That is E. coli - a fermenter, the opposite biochemical behavior.' },
          { id: 'c', text: 'Yellow sucrose-fermenting colonies on TCBS agar.', feedback: 'TCBS with yellow colonies points to Vibrio cholerae.' },
        ],
        explain: 'Specimen is pus (possibly greenish-blue); colonies are identified by pigment production, Gram stain and biochemical reactions (pp. 87-88).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'Which of its features explains why Pseudomonas is so hard to eradicate from wounds and equipment?',
        options: [
          { id: 'a', text: 'Biofilm formation that shields it from antibodies and phagocytes, plus intrinsic resistance to many antibiotics and disinfectants.', correct: true, feedback: 'Biofilm lets the organism live away from antibodies and phagocytes; combined with broad antibiotic resistance, eradication is difficult.' },
          { id: 'b', text: 'Spore formation that survives boiling.', feedback: 'Pseudomonas does not form spores; its persistence comes from biofilm and resistance.' },
          { id: 'c', text: 'It is an obligate intracellular organism invisible to immunity.', feedback: 'P. aeruginosa is an extracellular aerobe; its defenses are biofilm, toxins and enzymes.' },
        ],
        explain: 'Other virulence factors: pili, exotoxin A (acts like diphtheria toxin), proteases and elastases, and endotoxin (p. 88).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct approach to antibiotic therapy?',
        options: [
          { id: 'a', text: 'Stabilize him and start empiric intravenous antipseudomonal therapy NOW, guided by the burn unit antibiogram (e.g. cefepime, piperacillin-tazobactam, ceftazidime or meropenem, plus vancomycin if MRSA risk is high), with urgent surgical excision/debridement of infected eschar - then de-escalate once susceptibility results return.', correct: true, feedback: 'Correct: in febrile, tachycardic burn-wound sepsis, waiting for susceptibility results can be lethal. Take blood cultures and a deep wound tissue biopsy (surface swabs over-detect colonization), start empiric therapy, excise infected eschar, and tailor by AST.' },
          { id: 'b', text: 'Any first-generation cephalosporin will do.', feedback: 'Pseudomonas is intrinsically resistant to many common antibiotics - guessing wastes critical time.' },
          { id: 'c', text: 'No antibiotics - the green pigment is harmless.', feedback: 'Burn wound sepsis with spiking fevers is dangerous; the pigment marks real invasive infection.' },
        ],
        explain: 'Other diseases: UTI, respiratory infections (intubation, cystic fibrosis), wound infections especially burns, swimmer\'s ear, contact-lens eye infections (p. 88).',
      },
    ],
    pearls: [
      'Green exopigment + grape-like odor + burn wound = Pseudomonas (p. 87).',
      'Non-fermenter: pale colonies on MacConkey, red/red TSI, oxidase positive (p. 87).',
      'Never delay empiric IV antipseudomonal therapy awaiting susceptibility testing in burn-wound sepsis - start antibiogram-guided empiric therapy, excise infected eschar, then de-escalate by AST. Do not give prophylactic systemic antibiotics to uninfected burns.',
    ],
    outcome: 'With immediate empiric antipseudomonal antibiotics, surgical excision and later susceptibility-guided tailoring the fevers settle and the graft takes. The unit reviews its water and disinfectant protocols.',
    outcomeLost: 'The untreated burn sepsis escalated to septic shock - a lethal turn for a colonizer that resists casual antibiotics.',
  },

  {
    id: 'tuberculosis',
    presentation: {
      // Marked weight loss (cachexia), pale skin, sweating (night sweats).
      build: 'adult', ageYears: 45, skin: 'pale', cachexia: true,
      signs: [{ t: 'sweat' }],
      inspection: ['Marked weight loss - thin arms and narrow shoulders', 'Pale skin with sweat on the forehead'],
      focus: [-0.32, 1.15, 0],
    },
    // Localized/chronic case: a wrong choice costs a heart but does not crash the patient.
    deterioratesOnError: false,
    sectionId: 'bacteriology-2',
    section: 'General Bacteriology II',
    contentStatus: 'guideline-audited-pending-sme',
    reviewMeta: { ...REVIEW_META_DEFAULT },
    citations: CITATIONS_BY_CASE['tuberculosis'] || [],
    title: 'Three Months of Cough',
    organism: 'Mycobacterium tuberculosis',
    family: 'Mycobacteria',
    vignette: 'A 45-year-old man presents with 3 months of persistent cough now producing blood-streaked sputum, drenching night sweats, evening fever and marked weight loss. He shares a small room with four family members.',
    source: `${BOOK}, printed pp. 101-109 (Mycobacterium, TB pathogenesis, lab diagnosis, treatment).`,
    vitalsInitial: { hr: 100, bpSys: 110, bpDia: 70, rr: 22, temp: 38.4, spo2: 94 },
    vitalsRecovered: { hr: 76, bpSys: 118, bpDia: 76, rr: 15, temp: 36.9, spo2: 98 },
    vitalsCritical: { hr: 118, bpSys: 96, bpDia: 60, rr: 28, temp: 39.4, spo2: 89 },
    stages: [
      {
        id: 'assessment', hotspot: 'patient',
        prompt: 'Chronic cough with bloody sputum, night sweats, evening fever and weight loss. What is the most likely diagnosis, and how is it transmitted to his family?',
        options: [
          { id: 'a', text: 'Pulmonary tuberculosis - transmitted by airborne droplet nuclei from a patient with open pulmonary TB.', correct: true, feedback: 'Aerosol (airborne) infection from open pulmonary TB is the main route; his crowded room puts all four family members at risk.' },
          { id: 'b', text: 'Simple chronic bronchitis - no infection risk to anyone.', feedback: 'Hemoptysis, night sweats and weight loss are not simple bronchitis, and TB is infectious.' },
          { id: 'c', text: 'Lung cancer - order palliative care only.', feedback: 'Cancer is a differential, but the infectious picture must be worked up first - and it is treatable.' },
        ],
        explain: 'Symptoms of TB disease: malaise, fatigue, night sweats, fever, persistent cough and possibly bloody sputum; reactivation favors the lung apex (p. 104).',
      },
      {
        id: 'investigations', hotspot: 'monitor',
        prompt: 'Which sputum examination detects the organism directly, and what does it look like?',
        options: [
          { id: 'a', text: 'Ziehl-Neelsen staining of a sputum smear: acid-fast bacilli appear pink in a blue background; auramine-rhodamine makes them fluoresce orange-yellow.', correct: true, feedback: 'Their lipid-rich wall resists Gram stains but retains acid-fast dyes. GeneXpert MTB/RIF can detect TB DNA and rifampicin resistance the same day.' },
          { id: 'b', text: 'Gram stain showing Gram-positive cocci in clusters.', feedback: 'Mycobacteria do not take up Gram stain usefully - acid-fast staining is the method.' },
          { id: 'c', text: 'Overnight culture on blood agar.', feedback: 'M. tuberculosis grows slowly (2-8 weeks) on Lowenstein-Jensen or Middlebrook media, not overnight on blood agar.' },
        ],
        explain: 'Sputum is liquefied (NALC), decontaminated (4% NaOH) and concentrated before smear and culture; fluid systems (MGIT, BACTEC) detect growth in 4-14 days (pp. 105-106).',
      },
      {
        id: 'diagnosis', hotspot: 'monitor',
        prompt: 'His tuberculin skin test (0.1 ml PPD intradermal) is read after 48-72 h. How is it read and what does a positive result prove?',
        options: [
          { id: 'a', text: 'Measure the diameter of INDURATION (not erythema); a positive test indicates previous infection but cannot by itself distinguish latent infection from active disease.', correct: true, feedback: 'TST detects delayed hypersensitivity from prior exposure; thresholds vary by risk (≥5 mm in HIV/recent contacts, ≥10 mm in healthcare workers/diabetes, ≥15 mm in healthy people). Sputum smear and culture define the case.' },
          { id: 'b', text: 'Measure the redness at 20 minutes; any red area means active TB.', feedback: 'The result is read at 48-72 h by palpating induration, and positivity does not equal active disease.' },
          { id: 'c', text: 'A negative test in a sick patient rules out TB completely.', feedback: 'False negatives occur with anergy (severe TB, HIV) and in the first 4-6 weeks after infection.' },
        ],
        explain: 'Latent infection vs disease: both are tuberculin-positive, but only disease has symptoms and positive sputum smears/cultures - and only open disease is infectious (p. 104).',
      },
      {
        id: 'treatment', hotspot: 'iv',
        prompt: 'What is the correct treatment strategy for open pulmonary TB?',
        options: [
          { id: 'a', text: 'Daily combination therapy: either the standard 6-month 2HRZE/4HR regimen (2 months isoniazid, rifampin, pyrazinamide, ethambutol, then 4 months isoniazid + rifampin) or, if eligible (age 12+, >=40 kg, drug-susceptible), the 4-month 2HPZM/2HPM rifapentine-moxifloxacin regimen - with directly observed support.', correct: true, feedback: 'Correct: daily dosing, never streptomycin as a first-line drug. Airborne isolation is lifted only after clinical response on effective therapy (usually at least 2 weeks) AND three consecutive negative AFB smears 8-24h apart. His four household contacts need screening for TB infection and preventive treatment once active disease is excluded.' },
          { id: 'b', text: 'A single antibiotic for 7 days.', feedback: 'Monotherapy for days breeds drug-resistant mutants - TB needs months of combination therapy.' },
          { id: 'c', text: 'No treatment while he feels stable.', feedback: 'Open pulmonary TB is infectious and progressive; delaying treatment harms him and his household.' },
        ],
        explain: 'First-line drugs are isoniazid, rifampin, pyrazinamide and ethambutol - streptomycin is NOT first-line. Diagnosis starts with a molecular WHO-recommended rapid test (Xpert MTB/RIF Ultra) plus culture/DST and HIV testing; TST/IGRA are for screening contacts for latent infection, never to rule out active TB. Textbook cross-reference (pp. 108-109).',
      },
    ],
    pearls: [
      'Night sweats + evening fever + bloody sputum + weight loss = pulmonary TB workup (p. 104).',
      'AFB: pink in blue on Ziehl-Neelsen; GeneXpert gives same-day DNA + rifampicin resistance (p. 105).',
      'Daily 2HRZE/4HR for 6 months (or eligible 4-month 2HPZM/2HPM); de-isolate only after response plus 3 negative AFB smears 8-24h apart.',
    ],
    outcome: 'On daily 4-drug therapy, he improves and airborne isolation is lifted only after clinical response and three consecutive negative AFB smears. His household contacts are screened for TB infection and offered preventive treatment once active disease is excluded.',
    outcomeLost: 'Untreated open TB progressed to bilateral lung destruction and spread to the meninges - while infecting his whole household.',
  },
)



CASES.push(
{
  id: 'ehec-hus',
  presentation: {
    // Afebrile, crampy, dehydrated child after bloody diarrhea (EHEC classically spares fever).
    build: 'child', ageYears: 4, skin: 'pale', posture: 'guarding-abdomen',
    signs: [],
    inspection: ['Pale, tired child clutching his abdomen', 'Dry mucous membranes', 'No high fever'],
    focus: [0, 0.9, 0],
  },
  // Wrong choices cost a heart and teach risk; they do not force a crash.
  deterioratesOnError: false,
  sectionId: 'bacteriology-2',
  section: 'General Bacteriology II',
  contentStatus: 'guideline-audited-pending-sme',
  reviewMeta: { ...REVIEW_META_DEFAULT },
  citations: CITATIONS_BY_CASE['ehec-hus'] || [],
  title: 'Bloody Diarrhea After a Barbecue',
  organism: 'Enterohemorrhagic Escherichia coli (EHEC) O157:H7',
  family: 'Enterobacterales',
  vignette: 'A 4-year-old boy develops crampy abdominal pain and watery diarrhea 3 days after eating undercooked ground beef at a family barbecue. Over 48 hours the stools become grossly bloody. He has no high fever, is drinking poorly, and his mother notes he has passed little urine today.',
  source: `${BOOK}, printed pp. 56-60 (E. coli characters, diarrheagenic groups incl. EHEC, lab diagnosis) and Table 1.6 (EHEC O157:H7, verotoxin, HUS). Management aligned with current CDC STEC guidance.`,
  vitalsInitial: { hr: 128, bpSys: 95, bpDia: 60, rr: 24, temp: 37.4, spo2: 99 },
  vitalsRecovered: { hr: 104, bpSys: 100, bpDia: 65, rr: 20, temp: 37.2, spo2: 99 },
  vitalsCritical: { hr: 150, bpSys: 74, bpDia: 46, rr: 32, temp: 37.8, spo2: 97 },
  stages: [
    {
      id: 'assessment', hotspot: 'patient',
      prompt: 'Bloody diarrhea in a child points to several causes. Which feature here most specifically raises suspicion of Shiga toxin-producing E. coli (STEC/EHEC) rather than invasive dysentery?',
      options: [
        { id: 'a', text: 'Grossly bloody diarrhea with cramping but little or no fever, starting 3-4 days after a high-risk food (undercooked ground beef).', correct: true, feedback: 'This is the classic STEC syndrome: bloody diarrhea that typically spares fever, after a 3-4 day incubation. Shigella and other invasive causes usually bring high fever and toxicity.' },
        { id: 'b', text: 'The presence of abdominal cramping.', feedback: 'Cramping is common to nearly all infectious diarrheas and does not separate STEC from other causes.' },
        { id: 'c', text: 'The child\'s age alone.', feedback: 'Children under 5 do carry the highest STEC incidence and the highest risk of progression to HUS (about 8% of diagnosed O157 STEC cases overall per CDC, and 15-20% in young children with high-risk Stx2 strains) - but it is the afebrile bloody picture plus exposure that raises the suspicion.' },
      ],
      explain: 'EHEC (verotoxin/Shiga-toxin producing E. coli such as O157:H7) causes hemorrhagic colitis and can be complicated by hemolytic uremic syndrome, which the textbook notes is potentially fatal (Table 1.6, pp. 56-60).',
    },
    {
      id: 'investigations', hotspot: 'monitor',
      prompt: 'Which laboratory workup both confirms STEC and watches for its most dangerous complication?',
      options: [
        { id: 'a', text: 'Stool culture on sorbitol-MacConkey agar plus a Shiga toxin (stx) assay, and baseline CBC with creatinine and electrolytes.', correct: true, feedback: 'O157:H7 does not ferment sorbitol (pale colonies on sorbitol-MacConkey); toxin or stx-gene testing also catches non-O157 STEC. CDC advises culturing for O157 AND assaying Shiga toxin, and sending isolates to a public health lab. CBC/creatinine watch for HUS: hemolysis, falling platelets, kidney injury.' },
        { id: 'b', text: 'Blood cultures, because this infection commonly invades the bloodstream.', feedback: 'EHEC is non-invasive; bacteremia is rare. The organism and its toxin are found in stool.' },
        { id: 'c', text: 'Stool ova and parasite examination.', feedback: 'Parasites do not explain acute afebrile bloody diarrhea after undercooked beef; the test that changes management is bacterial culture plus toxin detection.' },
      ],
      explain: 'The textbook lists slide agglutination, ELISA and PCR for toxin/verotoxin detection in E. coli diarrhea (p. 60); current guidance adds sorbitol-MacConkey screening for O157 and direct Shiga-toxin assays for non-O157 strains.',
    },
    {
      id: 'diagnosis', hotspot: 'monitor',
      prompt: 'Stool grows pale (non-sorbitol-fermenting) colonies on sorbitol-MacConkey, and the Shiga toxin 2 assay is positive. What is the organism?',
      options: [
        { id: 'a', text: 'Enterohemorrhagic E. coli O157:H7 - a Shiga toxin (verotoxin) producer.', correct: true, feedback: 'Non-sorbitol-fermenting colonies plus Stx positivity identify EHEC O157:H7. Its toxin inhibits protein synthesis in endothelial cells (60S ribosomal inactivation), injuring kidney microvasculature - the mechanism behind HUS.' },
        { id: 'b', text: 'Shigella dysenteriae.', feedback: 'Shigella also makes Shiga toxin but is a lactose/sorbitol non-fermenter with a different identification profile, and dysentery with high fever is typical. The sorbitol-MacConkey screen and exposure fit EHEC O157:H7.' },
        { id: 'c', text: 'Salmonella Enteritidis.', feedback: 'Salmonella gastroenteritis is usually inflammatory with fever, and does not produce Shiga toxin.' },
      ],
      explain: 'The textbook describes EHEC verotoxin (Shiga-like toxin) damaging colonic and renal endothelium, with HUS as the feared systemic complication (Table 1.6).',
    },
    {
      id: 'treatment', hotspot: 'iv',
      prompt: 'The key management decision. Which approach is correct for suspected or confirmed STEC infection?',
      options: [
        { id: 'a', text: 'Prompt isotonic IV rehydration, then frequent clinical reassessment - urine output, CBC and creatinine monitored and fluids adjusted accordingly; avoid antibiotics and antimotility drugs.', correct: true, feedback: 'Supportive care is the treatment. Evidence in children with O157 infection suggests early IV fluids (within the first 4 days of diarrhea) may decrease the risk of renal failure - a risk reduction, not a guarantee. With good supportive care most patients, especially children, recover completely; he is monitored for falling platelets and rising creatinine over the next week. Fluid plans are individualized - this scenario deliberately prescribes no doses.' },
        { id: 'b', text: 'Start antibiotics (e.g. a beta-lactam or ciprofloxacin) to shorten the illness and prevent complications.', feedback: 'In a syndrome suggesting STEC, antimicrobials - beta-lactams in particular - may INCREASE the risk of hemolytic uremic syndrome, so current guidance avoids them. This raises risk; it does not make HUS certain, and that uncertainty is exactly why prevention-minded hydration and monitoring matter.' },
        { id: 'c', text: 'Give loperamide to stop the bloody diarrhea.', feedback: 'Antimotility agents should be avoided in bloody diarrhea and suspected STEC: they may increase the risk of complications including toxic megacolon, HUS and neurologic complications.' },
      ],
      consequence3d: {
        a: {
          ivRunning: true, tone: 'supportive',
          title: 'Branch A: prompt IV fluids + close monitoring',
          caption: 'Isotonic IV rehydration begins (running drip shown on the stand). Evidence in children with O157 infection suggests early IV fluids within the first 4 days of diarrhea may DECREASE the risk of renal failure - a risk reduction, not a guarantee of recovery.',
          monitoring: 'Clinical monitoring over the next week: urine output, CBC for hemolysis and platelets, creatinine and electrolytes, with fluids adjusted to what those show.',
          trendLabel: 'Illustrative possible course with good supportive care - not a prediction, no numeric scale',
          series: [
            { name: 'Urine output', dir: 'up', good: true },
            { name: 'Platelets', dir: 'flat', good: true },
            { name: 'Creatinine', dir: 'flat', good: true },
          ],
        },
        b: {
          ivRunning: false, tone: 'risk',
          title: 'Branch B: antibiotics given',
          caption: 'Notice what does NOT happen: no new sign appears on the patient. HUS is recognized through clinical assessment and laboratory evaluation - the triad of hemolytic anemia, thrombocytopenia and acute kidney injury - which is exactly why monitoring matters. In a syndrome suggesting STEC, antimicrobials - beta-lactams in particular - may INCREASE the risk of HUS. Increased risk is not certainty: this patient may still recover, and close monitoring becomes even more important.',
          monitoring: 'After antibiotics, monitor the HUS triad even more closely over the coming days: hemoglobin and blood film for hemolysis, platelet count for thrombocytopenia, creatinine and urine output for acute kidney injury.',
          trendLabel: 'One hypothetical course if HUS develops - illustrative, not a prediction, no numeric scale',
          series: [
            { name: 'Platelets', dir: 'down', good: false },
            { name: 'Creatinine', dir: 'up', good: false },
            { name: 'Urine output', dir: 'down', good: false },
          ],
        },
        c: {
          ivRunning: false, tone: 'risk',
          title: 'Branch C: antimotility agent given',
          caption: 'Again, no visible sign warns you: antimotility agents in suspected STEC may increase the risk of complications including toxic megacolon and HUS - a raised risk, not a certainty. Complications would surface first in clinical assessment and laboratory monitoring, not on the skin or in the vitals display.',
          monitoring: 'After an antimotility agent, watch for worsening abdominal distension and falling urine output on examination, and track the laboratory triad closely: hemolysis markers, platelets and creatinine.',
          trendLabel: 'One hypothetical course if complications develop - illustrative, not a prediction, no numeric scale',
          series: [
            { name: 'Platelets', dir: 'down', good: false },
            { name: 'Creatinine', dir: 'up', good: false },
            { name: 'Urine output', dir: 'down', good: false },
          ],
        },
      },
      explain: 'Teaching point (the "grease fire"): with STEC the reflex to "treat the infection" can harm. Antibiotics and antimotility drugs each raise the risk of the very complication you fear, while early fluids lower renal risk. Most children recover fully with supportive care.',
    },
  ],
  pearls: [
      'Afebrile bloody diarrhea 3-4 days after undercooked ground beef = suspect STEC/EHEC O157:H7; test stool by sorbitol-MacConkey culture PLUS Shiga toxin assay and notify public health (STEC and HUS are notifiable).',
      'Avoid antibiotics, antimotility drugs AND NSAIDs in suspected STEC - each raises HUS / complication risk.',
      'Early isotonic IV fluids (first 4 days) lower oligoanuric HUS risk - but once oligoanuric HUS is established, unmeasured fluids cause overload and hyperkalemia: strict input/output, daily weights, blood film for microangiopathic hemolysis, and watch WBC >20,000/uL and neurologic red flags.',
    ],
  outcome: 'With aggressive IV hydration and close monitoring of his platelet count and kidney function, he recovers over the following week without developing HUS - the likely course with good supportive care, especially in children, though not a certainty for every patient.',
  outcomeLost: 'Over the next days his platelets fall, his urine output drops and his creatinine climbs - hemolytic uremic syndrome, a possible (not inevitable) outcome that the avoidable choices made more likely.',
  // Added only when the learner chose that option during treatment (see lossOutcome in lib/engine.js).
  outcomeLostNotes: {
    'treatment:b': 'The antibiotic you chose may have raised his risk of HUS; the evidence on this is contested, so it is a risk, not a certainty.',
    'treatment:c': 'The antimotility drug you chose (loperamide) is advised against in bloody diarrhea because it may raise the risk of complications.',
  },
}
)

// Replace the earlier pending-slot definitions if present (keep roster ids stable).
const IDS = new Set(CASES.map(c => c.id))
for (let i = CASES.length - 1; i >= 0; i--) {
  if (CASES[i].contentStatus === 'pending' && IDS.has(CASES[i].id)) {
    // remove pending duplicates of real cases
    const firstIdx = CASES.findIndex(c => c.id === CASES[i].id)
    if (firstIdx !== i) CASES.splice(i, 1)
  }
}

export function getCase(id) { return CASES.find(c => c.id === id) }



