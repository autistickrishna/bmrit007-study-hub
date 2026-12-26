// Bespoke, question-specific plain-English decode guides for EVERY question (Q1–Q50).
// Explains what THAT exact question is truly asking, the exact pieces required for full marks,
// and custom 3-node SVG bridge labels (zero generic verb boilerplate).

window.QUESTION_GUIDES = {
  // ── UNIT I (CO1) ──────────────────────────────────────────────────────────
  1: {
    asking: 'This asks for two things: (1) what medical ethics actually means in everyday clinical work (not just “being nice”), and (2) the 4 specific jobs it performs to protect patients and guide staff.',
    parts: ['Plain definition tied to clinician–patient power gap', 'All 4 goals: Protect, Guide, Trust, Resolve', '1 line distinguishing ethics (higher standard) from law (minimum floor)'],
    nodes: ['Define Ethics', '4 Core Goals', 'Law vs Ethics']
  },
  2: {
    asking: 'The examiner wants you to name and briefly explain the 4 universal pillars used globally to judge whether a medical action is right or wrong.',
    parts: ['Autonomy (patient choice)', 'Beneficence (do good)', 'Non-Maleficence (avoid preventable harm)', 'Justice (fairness & resource sharing)'],
    nodes: ['4 Universal Pillars', '1-Line Meaning Each', 'Draw Cross Diagram']
  },
  3: {
    asking: 'You are being asked what promises a healthcare professional actually agrees to uphold under an official Code of Conduct—as if explaining a public contract to a patient.',
    parts: ['Competence & continuous learning', 'Patient welfare first (no bribes/kickbacks)', 'Honesty/integrity, respect without bias, confidentiality & accountability'],
    nodes: ['Public Contract', '6 Conduct Pillars', 'Clinical Duty']
  },
  4: {
    asking: 'Don’t just list “consent and privacy.” This asks WHERE medical ethics applies across all levels of healthcare—from bedside to hospital teams to society.',
    parts: ['Patient level (dignity, consent, privacy)', 'Clinical/technical level (ALARA, avoiding unnecessary tests)', 'Team level (honesty, error reporting) & Societal/legal level (resource justice)'],
    nodes: ['Bedside Patient', 'Tech & Team Care', 'Society & Law']
  },
  5: {
    asking: 'This tests whether you understand the CAUSE-AND-EFFECT link between keeping patient secrets and getting accurate diagnoses—not just “privacy is respectful.”',
    parts: ['What breaks if confidentiality is lost (fear & shame)', 'How fear makes patients hide symptoms (HIV, abuse, mental health)', 'Result: missed diagnosis, preventable harm & lost public trust'],
    nodes: ['Privacy Kept', 'Honest History', 'Safe Diagnosis']
  },
  6: {
    asking: 'You must cleanly separate two words people confuse every day: general careless mistakes (negligence) vs. professional/unethical/willful violations (malpractice).',
    parts: ['Define negligence + list the 4 Ds (Duty, Dereliction, Direct cause, Damages)', 'Define malpractice (licensed-duty breach, gross/willful/fraud)', 'Side-by-side contrast + 1 clear example each'],
    nodes: ['Negligence (4 Ds)', 'vs. Malpractice', 'Real Example Each']
  },
  7: {
    asking: 'This is a practical roleplay test: an unauthorized stranger/caller/employer asks for patient info RIGHT NOW. Show the exact step-by-step moves you make without leaking anything.',
    parts: ['Verify identity & authority first', 'Check only the 4 legal exceptions (consent, court order, law/MLC, grave danger)', 'Refuse politely WITHOUT confirming admission + log & escalate to MRO'],
    nodes: ['Verify Requester', 'Check 4 Exceptions', 'Refuse & Log']
  },
  8: {
    asking: 'For 20 marks, you must take a concrete clinical scenario and dissect it like a judge: separate accidental lapse from intentional misconduct, prove fault using the 4 Ds, and name every ethical duty broken.',
    parts: ['Set up a crisp scenario (e.g., skipped contrast allergy + chart edit)', 'Run all 4 Ds on the accidental lapse (negligence)', 'Show why altering the chart = malpractice + list ethical duties broken & rescue/fix'],
    nodes: ['Split the 2 Acts', 'Run 4-D Test', 'Ethics + Fix']
  },
  9: {
    asking: 'This asks you to weigh the full ethical fallout of smart vs. reckless prescribing—looking beyond today’s patient to see how bad prescriptions harm future society too.',
    parts: ['WHO 5-Rights definition of rational drug use', 'Irrational patterns (polypharmacy, antibiotic overuse, pharma kickbacks)', '2nd-order harms: ADRs, Antimicrobial Resistance (AMR), bankruptcy & trust loss'],
    nodes: ['WHO 5-Rights', 'Irrational Risks', 'AMR & Justice']
  },
  10: {
    asking: 'In real hospitals, two GOOD principles often collide (e.g., patient wants secrecy vs. someone else is in danger). This asks HOW a written Code of Conduct breaks the tie.',
    parts: ['Give 1 concrete conflict between two principles', 'Show the ordered tie-breaker: Safety → Law/exceptions → Minimum harm', 'Explain documenting reasoning & escalating to supervisor/ethics committee'],
    nodes: ['Principle Clash', 'Ordered Tie-Breaker', 'Log & Escalate']
  },

  // ── UNIT II (CO2) ─────────────────────────────────────────────────────────
  11: {
    asking: 'The examiner wants crisp definitions of TWO linked ideas: the patient’s right to decide about their own body (autonomy) and the real conversation that puts that right into action (informed consent).',
    parts: ['Define autonomy (competent adult’s self-rule free of coercion)', 'Define informed consent (process of disclosure + understanding + choice)', 'Explicitly note: consent is a process, NOT just a signature'],
    nodes: ['Body Ownership', 'Consent Process', 'Not Just Paper']
  },
  12: {
    asking: 'You need to give a complete, organized inventory of a patient’s rights in a hospital—not a random scattered list of 3 things.',
    parts: ['Information & Choice rights (consent, refusal, 2nd opinion, records)', 'Safety & Quality rights (emergency care, safe standard care, clear bills)', 'Dignity & Privacy rights (confidentiality, chaperone, non-discrimination)'],
    nodes: ['Info & Choice', 'Safety & Quality', 'Dignity & Privacy']
  },
  13: {
    asking: 'When a patient cannot be cured, what moral rules guide the team? This asks how care shifts from “save life at any cost” to “protect comfort and dignity.”',
    parts: ['Truth-telling, living will/advance directive & surrogate decisions', 'Palliative pain/symptom relief (Beneficence as comfort)', 'Avoiding cruel futile treatments + emotional/family dignity support'],
    nodes: ['Cure Stops', 'Comfort Leads', 'Dignity & Will']
  },
  14: {
    asking: 'Why do hospitals bother getting informed consent BEFORE a scan or procedure? Show the patient-centered, safety, AND legal reasons—not just “to avoid lawsuits.”',
    parts: ['Respects autonomy & bodily integrity', 'Improves safety/cooperation (patients share allergies & follow prep)', 'Protects clinicians legally against unauthorized-procedure/battery claims'],
    nodes: ['Honors Body', 'Improves Safety', 'Legal Shield']
  },
  15: {
    asking: 'This asks you to untangle the heated debate around euthanasia by first separating 3 very different practices, then showing BOTH sides of the moral argument.',
    parts: ['Separate Active (illegal), Passive (safeguards/living will) & Palliative (always ethical)', 'Pro-autonomy side (unbearable suffering, dignity, self-rule)', 'Anti side (sanctity of life, coercion/money pressure, slippery slope)'],
    nodes: ['3-Part Spectrum', 'Pro-Autonomy Side', 'Safeguards & Risks']
  },
  16: {
    asking: 'Why does organ donation have special ethical rules? Explain the danger created by organ scarcity and the safeguards protecting donors and recipients.',
    parts: ['Link scarcity → black markets/exploitation of poor (ban organ sale)', 'Uncoerced consent for living donors + brain-stem death board for deceased', 'Fair objective waitlist (Justice over wealth) & donor–recipient anonymity'],
    nodes: ['Scarcity Risk', 'Consent & Death', 'Fair Waitlist']
  },
  17: {
    asking: 'A real patient is hesitant or scared before a procedure. You are tested on HOW to respond empathetically and ethically WITHOUT pushing, rushing, or scaring them.',
    parts: ['Pause immediately — zero coercion or pressure', 'Explore the real reason (fear, cost, pain, belief, confusion)', 'Re-explain benefits/risks/alternatives + teach-back + respect & log choice'],
    nodes: ['Pause & Listen', 'Explain + Teach-Back', 'Respect & Log']
  },
  18: {
    asking: 'Analyze a tough end-of-life case where patient wishes, family emotions, and medical futility meet—showing exactly how patient rights remain protected.',
    parts: ['Check decision capacity + living will / lawful surrogate', 'Protect rights to truth, pain relief, dignity & refusing futile machines', 'Keep clear line between palliative care & unlawful active euthanasia'],
    nodes: ['Capacity & Will', 'Comfort Rights', 'Team & Docs']
  },
  19: {
    asking: 'Evaluate organ transplantation from BOTH ethics AND law—covering every risk around donors, recipients, families, and society.',
    parts: ['Evaluate commercialization, coercion, VIP queue-jumping & death-cert errors', 'Cite THOTA safeguards: no sale, authorization committee, brain-death board', 'Show how transparent waitlists & anonymity protect justice and privacy'],
    nodes: ['Ethical Risks', 'THOTA Safeguards', 'Justice Verdict']
  },
  20: {
    asking: 'This is a detective question! Inspect a consent scenario against the 5 Gates and prove clearly whether the patient’s autonomy was truly respected or violated.',
    parts: ['Audit all 5 Gates individually (Capacity, Disclosure, Understanding, Voluntariness, Auth)', 'Pinpoint which exact gate(s) passed or failed', 'Explain consequences of invalid consent & exact steps to fix it'],
    nodes: ['Audit 5 Gates', 'Spot Failed Gate', 'Fix & Re-Consent']
  },

  // ── UNIT III (CO3) ────────────────────────────────────────────────────────
  21: {
    asking: 'You must explain what turns an ordinary hospital case into a medico-legal case (MLC)—and why flagging it matters for the patient, the courts, AND the staff.',
    parts: ['Definition: doctor flags case needing possible legal/police investigation', 'Protects victim’s legal rights & aids objective justice', 'Shields clinician/hospital from false accusations'],
    nodes: ['Medicine + Law', 'Doctor Flags MLC', 'Protects All Sides']
  },
  22: {
    asking: 'Show that you can quickly recognize the main real-world emergency and hospital cases that MUST be treated as MLCs.',
    parts: ['Trauma/RTA & suspicious falls; Rape/abuse; Assault/burns/stabs/guns', 'Intoxication/poisoning/overdose; Terminal/unnatural deaths (suicide, brought-dead)', 'Professional/industrial accidents & medical negligence allegations'],
    nodes: ['Use TRAIT-P', 'List All 6 Groups', 'Add Quick Example']
  },
  23: {
    asking: 'Name the specific paper and digital documents created for an MLC so nothing legally important is missing from the file.',
    parts: ['MLC Register entry (serial no., timestamp, police intimation)', 'Wound/injury certificate (size, site, shape, age, simple vs. grievous)', 'Progress/imaging notes, consent/dying declaration & discharge/PM report'],
    nodes: ['Entry Register', 'Injury & Notes', 'Legal Summaries']
  },
  24: {
    asking: 'Why does accuracy in MLC records matter so much compared to rough casual notes? Show both immediate patient safety and long-term courtroom proof.',
    parts: ['Clinical continuity & safe handovers across shifts', 'Objective legal evidence years later when memory fades', 'Defense against false claims + audit/insurance support'],
    nodes: ['Safe Care Today', 'Court Proof Later', 'Clinician Shield']
  },
  25: {
    asking: 'This asks a classic trick question: “Who actually owns a medical record?” The answer splits neatly into the physical container vs. the information inside.',
    parts: ['Physical/digital container (chart, film, server) → Hospital owns & stores', 'Health information inside → Patient owns access & copy rights', 'Practical rule: keep originals safe; never deny patient copies'],
    nodes: ['Container = Hospital', 'Data = Patient', 'Give Copies Safely']
  },
  26: {
    asking: 'Explain why certain conversations between a patient and clinician are legally protected from casual sharing—and name the ONLY narrow moments that shield drops.',
    parts: ['Definition of privileged communication & why it enables honest history', 'Protects dignity, reputation & fiduciary trust', '4 exceptions: consent, court order, mandatory law/MLC, imminent grave harm'],
    nodes: ['Protected Speech', 'Enables Honesty', '4 Narrow Exceptions']
  },
  27: {
    asking: 'Apply concrete documentation rules to an MLC file so a judge would trust every line years later—not just “write neatly.”',
    parts: ['Accurate & objective facts; Complete (no blanks); Timely (date + time)', 'Intact corrections (single strikethrough + initial + date; NEVER whitener)', 'Origin/chain of custody + Named legible signature & reg. no.'],
    nodes: ['Run A-C-T-I-O-N', 'No Whitener Rule', 'Chain of Custody']
  },
  28: {
    asking: 'Someone asks you for a patient’s medical record—this asks you to run a strict Yes/No legal decision tree before handing over a single page.',
    parts: ['Gate 1: Verified patient? → Give copies + log', 'Gate 2: Written patient consent? → Minimum needed + log', 'Gate 3: Valid court order / mandatory law? → Mandated scope only; else REFUSE'],
    nodes: ['Check 3 Gates', 'Min. Necessary', 'Else Refuse & Log']
  },
  29: {
    asking: 'Evaluate everything that goes wrong when confidential patient data leaks without permission—across ethics, law, AND hospital operations.',
    parts: ['Patient zone: stigma, distress, job harm, avoided future care', 'Clinician zone: civil lawsuit, council discipline/suspension, penalties', 'Institution zone: vicarious liability, reputation & accreditation loss'],
    nodes: ['Patient Harm', 'Clinician Liability', 'Hospital Damage']
  },
  30: {
    asking: 'Show how documentation, confidentiality, and controlled release work TOGETHER as a mutual shield protecting BOTH sides (patient AND clinician).',
    parts: ['Patient protected by continuity of care, dignity & privacy', 'Clinician protected by verifiable proof against false suits & breach claims', 'Highlight synergy: each pillar backs up the other two'],
    nodes: ['3 Working Shields', 'Protects Patient', 'Protects Clinician']
  },

  // ── UNIT IV (CO4) ─────────────────────────────────────────────────────────
  31: {
    asking: 'Define what it actually means to be professionally accountable in a hospital—including BOTH what you did AND what you failed to do.',
    parts: ['Own clinical decisions, actions AND omissions', 'Explain/justify actions against accepted professional standards', 'Accept corrective learning, ethical or legal consequences'],
    nodes: ['Own Actions', 'Match Standards', 'Accept Outcome']
  },
  32: {
    asking: 'Give a plain-English definition of professional indemnity insurance and explain both who it protects (clinician AND harmed patient).',
    parts: ['Covers legal defense, settlements & valid negligence compensation', 'Protects clinician from catastrophic financial ruin', 'Ensures genuinely injured patients receive awarded compensation'],
    nodes: ['Insurance Policy', 'Clinician Shield', 'Patient Payout']
  },
  33: {
    asking: 'Why do hospitals write standardized protocols (SOPs/checklists) instead of letting experts rely on memory? Show the human-factors reason.',
    parts: ['Humans slip under stress/fatigue — protocols reduce memory dependence', 'Guarantees consistent, evidence-based safety across all shifts', 'Creates clear benchmarks for quality audits & legal review'],
    nodes: ['Human Fatigue', 'Repeatable SOP', 'Consistent Safety']
  },
  34: {
    asking: 'Explain the real-world impact of accountability on hospital culture, patient safety, and public confidence—don’t frame it as mere punishment.',
    parts: ['Stops cover-ups & complacency', 'Turns mistakes into safety & quality improvements', 'Maintains public trust in clinicians and institutions'],
    nodes: ['Zero Cover-Up', 'Quality Loop', 'Public Trust']
  },
  35: {
    asking: 'Show precisely how layered protocols catch small mistakes early (near-miss) before they turn into catastrophic harm (sentinel event).',
    parts: ['Define near-miss (caught before harm) vs. sentinel event (death/severe injury)', 'Apply Swiss Cheese layers: 2-ID check, checklist, team time-out', 'Explain how reporting near-misses closes system holes'],
    nodes: ['Layered Defenses', 'Catch Near-Miss', 'Stop Sentinel']
  },
  36: {
    asking: 'Unlike Unit II (which focuses on patient rights), this asks why obtaining informed consent proves the CLINICIAN is acting ethically and accountably.',
    parts: ['Operationalizes respect for autonomy & dignity in daily practice', 'Prevents paternalism and builds shared partnership', 'Demonstrates transparency, accountability & legal defensibility'],
    nodes: ['Daily Duty', 'Prevents Paternalism', 'Proves Accountability']
  },
  37: {
    asking: 'Walk through a real preventable clinical error step by step—proving you put the patient’s life FIRST before paperwork or blame.',
    parts: ['Step 1: Stabilize/rescue patient FIRST', 'Step 2: Preserve unedited records + honest incident report + open disclosure', 'Step 3: Root Cause Analysis (RCA) + SOP redesign & retraining'],
    nodes: ['Rescue First', 'Report & Disclose', 'RCA & Redesign']
  },
  38: {
    asking: 'Analyze ONE concrete clinical hazard (like a wrong-patient CT) and trace exactly which protocol layer stops it from harming the patient.',
    parts: ['Pick concrete hazard (e.g., similar names, contrast allergy)', 'Trace Layer 1 slip → Layer 2 interception (2-ID console check)', 'Explain non-punitive near-miss logging + RIS/wristband upgrade'],
    nodes: ['Trace Hazard', 'Layer Intercepts', 'Upgrade System']
  },
  39: {
    asking: 'Think critically: does having insurance protect clinicians without making them careless? Weigh BOTH the benefits AND the moral-hazard limits.',
    parts: ['Benefits: prevents ruinous loss, ensures patient payout, fair defense', 'Limits: excludes fraud/criminal acts; never saves license or reputation', 'Moral hazard solved only when paired with protocols, audits & accountability'],
    nodes: ['Benefits Side', 'Limits & Exclusions', 'Seatbelt Verdict']
  },
  40: {
    asking: 'Resolve a messy triple conflict (privacy + consent + professional duty) cleanly using the 4-Box Solver—showing clear moral ranking.',
    parts: ['Box 1: Name the exact 3-way clash clearly', 'Box 2: Rank via first principles (honesty/safety → competent autonomy → privacy)', 'Box 3 & 4: Legal rule + compassionate step-by-step action & documentation'],
    nodes: ['Name 3-Way Clash', 'Rank Principles', 'Action & Log']
  },

  // ── UNIT V (CO5 Synthesis) ────────────────────────────────────────────────
  41: {
    asking: 'Quick Unit V recall check: define negligence AND malpractice cleanly side by side without blurring unintentional lapses with willful violations.',
    parts: ['Negligence = careless breach of standard causing harm (4 Ds)', 'Malpractice = licensed-duty violation (gross, unethical, or willful/fraud)', 'Include 1 concise contrasting example'],
    nodes: ['4-D Negligence', 'vs. Malpractice', 'Quick Contrast']
  },
  42: {
    asking: 'List the main ethical AND legal concerns around how drugs are prescribed, sold, and used—hitting both personal and societal harms.',
    parts: ['ADRs/toxicity & avoidable patient harm', 'Antimicrobial resistance (AMR) affecting future patients', 'Pharma kickbacks, cost burden, prescribing rules & poor counseling'],
    nodes: ['Patient Harm', 'AMR & Cost', 'Kickbacks & Law']
  },
  43: {
    asking: 'Recall specifically the patient rights that protect AUTONOMY and INFORMED CONSENT (don’t drift only into billing or general comfort).',
    parts: ['Plain-language info on diagnosis, risks & alternatives', 'Voluntary consent, right to refuse & right to a 2nd opinion', 'Privacy/confidentiality & access to own medical records'],
    nodes: ['Full Info Right', 'Consent & Refusal', '2nd Opinion & Data']
  },
  44: {
    asking: 'Summarize the core ethical considerations in terminal care and euthanasia—keeping palliative comfort cleanly distinct from active ending of life.',
    parts: ['Shift from futile cure to comfort, dignity & pain relief', 'Respect living wills/advance directives & empathetic family talks', 'Active (illegal) vs. Passive (safeguards) + coercion/slippery-slope risk'],
    nodes: ['Comfort Shift', 'Active vs Passive', 'Coercion Guard']
  },
  45: {
    asking: 'Connect three concepts into one coherent story: why confidentiality, privileged communication, and controlled release all matter together.',
    parts: ['Confidentiality keeps trust & honest history-taking', 'Privileged communication legally shields clinical speech (4 exceptions)', 'Controlled release prevents leaks, stigma & institutional liability'],
    nodes: ['Keep Trust', 'Guard Privilege', 'Control Release']
  },
  46: {
    asking: 'Explain why hospitals cannot casually throw away old MLC files—linking proper storage to future courts, audits, and patient continuity.',
    parts: ['Legal claims & criminal trials happen years later', 'Supports continuity of care, clinical audits & statutory compliance', 'Protects both patient justice and clinician defense'],
    nodes: ['Delayed Trials', 'Care Continuity', 'Mutual Defense']
  },
  47: {
    asking: 'Apply your full Unit I + II toolkit to ONE case combining negligence, malpractice, and violated patient rights—showing fault AND remedy.',
    parts: ['Run 4 Ds + separate unintentional error from willful breach', 'Explicitly name EVERY patient right violated (safety, info, consent, dignity)', 'Propose rescue, open disclosure, intact docs, redressal & system fix'],
    nodes: ['4 Ds & Fault', 'Rights Violated', 'Remedy & Fix']
  },
  48: {
    asking: 'An MLC record leaked without authorization. Analyze heightened legal risk AND spell out the clinician’s exact responsibilities right after the leak.',
    parts: ['Flag heightened MLC sensitivity + prove breach of privacy/privilege', 'Trace 3 risk zones (Patient, Clinician, Hospital)', 'Clinician duties: stop spread, preserve evidence, incident report, notify & fix gate'],
    nodes: ['MLC Breach', '3 Risk Zones', '30-Min Duties']
  },
  49: {
    asking: 'Evaluate how standardized protocols AND indemnity insurance work BETTER together than either alone to produce safer, accountable care.',
    parts: ['Protocols = proactive prevention (Swiss Cheese stops errors early)', 'Indemnity = reactive financial buffer (covers residual risk & payouts)', 'Warn of moral hazard/exclusions → conclude with combined accountability'],
    nodes: ['Proactive SOPs', 'Reactive Indemnity', 'Safe Synergy']
  },
  50: {
    asking: 'The grand boss question: integrate consent, confidentiality, organ transplantation, documentation, AND accountability inside ONE justified answer.',
    parts: ['Layer 1: 5-Gate Consent + THOTA, brain-stem death, non-commercial fairness', 'Layer 2: Anonymity & 3-Gate Controlled Release (block leaks/media)', 'Layer 3 & 4: A-C-T-I-O-N docs/MLC + honest reporting, ethics review & justification'],
    nodes: ['L1–L2 Rights/Privacy', 'L3 MLC Docs', 'L4 Accountability']
  }
};
