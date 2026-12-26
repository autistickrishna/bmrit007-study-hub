// BMRIT007 — Medical Law and Ethics (Jharkhand Rai University, Dec 2026 Practice Set)
// Complete structured curriculum data: First Principles, Systems Thinking, Units I–V, Q1–Q50, Case Lab

window.STUDY_DATA = {
  course: {
    code: 'BMRIT007',
    title: 'Medical Law and Ethics',
    program: 'BMRIT · Semester I',
    university: 'Jharkhand Rai University, Ranchi',
    totalMarks: 700,
    totalQuestions: 50
  },

  vcGuides: {
    home: {
      time: '3–4 min opener',
      say: '“Before we touch a single definition, look at the whole subject in one sentence: a doctor holds life-or-death power, and the patient is vulnerable. Everything in all 5 units is just a guardrail built around that one problem.”',
      ask: 'Ask them: “If you had to design hospital rules from scratch with only one goal—keeping patients safe and willing to come back—what are the first 3 rules you’d invent?”'
    },
    'unit-1': {
      time: '10–12 min',
      say: '“Start with the 4-Principle Cross: Autonomy, Beneficence, Non-Maleficence, Justice. Then flip confidentiality backwards—if people think you’ll leak their secrets, they lie about symptoms, and we miss the diagnosis.”',
      ask: 'Ask them: “If someone skips checking a contrast allergy during a rush, is that negligence or malpractice? What if they quietly edit the chart afterward?”'
    },
    'unit-2': {
      time: '10–12 min',
      say: '“Here’s the trap examiners love: a signed consent form is NOT consent. Walk through the 5 Gates—Capacity, Disclosure, Understanding, Voluntariness, Authorization. If even one fails, the signature means nothing.”',
      ask: 'Ask them: “Why is active euthanasia illegal while palliative care is always ethical—and why are organ sales strictly banned?”'
    },
    'unit-3': {
      time: '8–10 min',
      say: '“Memory dies in five years, court cases don’t. That’s why we separate the container (hospital owns it) from the data (patient has access), and why every MLC note follows A-C-T-I-O-N.”',
      ask: 'Ask them: “A patient’s employer calls asking for an X-ray on WhatsApp. Do you even confirm the patient is admitted?”'
    },
    'unit-4': {
      time: '8–10 min',
      say: '“Humans slip when tired. Protocols are Swiss cheese slices—if Layer 2 catches a wrong-patient scan, that’s a free warning called a near-miss. And remember: indemnity insurance is the seatbelt, not the steering wheel.”',
      ask: 'Ask them: “If a doctor has indemnity insurance, why don’t they just stop being careful?”'
    },
    'unit-5': {
      time: '8–10 min wrap',
      say: '“Unit V isn’t new syllabus—it’s the boss fight where Units I–IV hit at once. For Q50, don’t panic and write an essay: just climb the 4-Layer Stack from Rights down to Accountability.”',
      ask: 'Ask them: “Pick one scenario in the Case Lab—walk me through Box 1 to Box 4 out loud without peeking.”'
    }
  },

  firstPrinciples: [
    {
      id: 'FP-1',
      title: 'Power Asymmetry Creates Fiduciary Duty',
      desc: 'In healthcare, one person holds specialized knowledge and life-affecting power; the other is vulnerable. That asymmetry imposes a strict duty to act in the patient’s best interest — never against them.',
      breaks: 'Exploitation, negligence, irrational drug use, broken trust.',
      units: 'Generates Unit I (Ethics, Conduct, Confidentiality, Negligence vs. Malpractice)'
    },
    {
      id: 'FP-2',
      title: 'A Patient’s Body Belongs to the Patient',
      desc: 'Clinical expertise never transfers ownership of a person’s body or life choices. Consent is the operational bridge that lets clinicians help without taking away self-rule.',
      breaks: 'Paternalism, coerced procedures, unethical end-of-life or organ practices.',
      units: 'Generates Unit II (Autonomy, Consent, Rights, Terminal Illness, Euthanasia, Organs)'
    },
    {
      id: 'FP-3',
      title: 'Memory Fails; Systems Outlive Individuals',
      desc: 'Good intentions aren’t provable five years later, and tired humans inevitably slip. Reliable documentation, legal privilege, protocols, and accountability systems protect both patients and clinicians.',
      breaks: 'Unprovable care, repeat fatal errors, unfair blame, legal collapse.',
      units: 'Generates Unit III (MLC & Records) and Unit IV (Accountability, Protocols, Indemnity)'
    }
  ],

  thinkingModels: [
    {
      name: 'First Principles',
      rule: 'Strip away jargon and ask: “What fundamental problem does this concept solve?”',
      use: 'Open every 10-mark definition with the root problem before stating the textbook phrase.'
    },
    {
      name: 'Systems Thinking',
      rule: 'Map inputs → processes → feedback loops instead of isolated facts.',
      use: 'Show how breaking trust, records, or a protocol cascades into patient harm and legal liability.'
    },
    {
      name: 'Inversion',
      rule: 'Ask “What causes total failure?” then reverse it to see why a rule exists.',
      use: 'Explain confidentiality by tracing what happens when patients hide symptoms out of fear.'
    },
    {
      name: 'Second-Order Effects',
      rule: 'Never stop at the first outcome; ask “And then what happens next?”',
      use: 'Essential for rational drug therapy (AMR), euthanasia (coercion), organ trade, and breaches.'
    },
    {
      name: '4-Box Case Solver',
      rule: '1. Facts & Clash → 2. Ethical Principles → 3. Legal/Protocol Rule → 4. Action & Defense.',
      use: 'Universal high-scoring structure for every 20-mark Section-B HOT question.'
    }
  ],

  courseOutcomes: [
    { code: 'CO1', text: 'Describe the principles, scope, and code of conduct in medical ethics.', marks: 160 },
    { code: 'CO2', text: 'Explain patient rights, informed consent, euthanasia, and organ transplantation.', marks: 160 },
    { code: 'CO3', text: 'Interpret medico-legal records, documentation, and confidentiality requirements in healthcare.', marks: 160 },
    { code: 'CO4', text: 'Examine professional accountability measures, indemnity policies, and ethical protocols in clinical practice.', marks: 160 },
    { code: 'CO5', text: 'Assess ethical and legal issues involved in patient care and healthcare decision-making.', marks: 60 }
  ],

  units: [
    {
      id: 'unit-1',
      roman: 'I',
      co: 'CO1',
      title: 'Foundations of Medical Ethics & Conduct',
      subtitle: 'Moral operating system, the 4 principles, confidentiality, negligence vs. malpractice & rational drug therapy.',
      qRange: 'Q1–Q10 (plus Q41–Q42 in Unit V)',
      diagramId: 'confidentiality',
      diagramCaption: 'Inversion Loop: Why confidentiality is a structural requirement for accurate diagnosis, not mere politeness.',
      lessons: [
        {
          title: '1. What Medical Ethics Is, Its Goals & Scope',
          model: 'First Principles',
          body: `
            <p>Medicine is not just biology — it is <strong>applied power over vulnerable humans</strong>. <strong>Medical ethics</strong> is the moral operating system that guides what a healthcare professional <em>ought</em> to do, not just what they technically <em>can</em> do.</p>
            <p><strong>4 Core Goals (Protect · Guide · Trust · Resolve):</strong></p>
            <ul>
              <li><strong>Protect</strong> patient dignity, safety, and fundamental rights.</li>
              <li><strong>Guide</strong> clinical decisions when science alone provides no clear answer.</li>
              <li><strong>Maintain public trust</strong> so society willingly seeks healthcare.</li>
              <li><strong>Resolve conflicts</strong> between competing professional duties (e.g., truth-telling vs. kindness).</li>
            </ul>
            <p><strong>Scope of Medical Ethics (4 Expanding Circles):</strong></p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Circle</th><th>Clinical Scope</th><th>BMRIT / Imaging Example</th></tr></thead>
                <tbody>
                  <tr><td><strong>Patient Level</strong></td><td>Consent, dignity, privacy, pain relief, end-of-life care.</td><td>Explaining contrast media risks &amp; ensuring privacy/chaperone.</td></tr>
                  <tr><td><strong>Clinical / Technical</strong></td><td>Evidence-based care, safety, avoiding unnecessary procedures.</td><td>Applying ALARA radiation protection &amp; checking pregnancy status.</td></tr>
                  <tr><td><strong>Team / Professional</strong></td><td>Honesty with colleagues, error reporting, zero kickbacks.</td><td>Refusing commissions for unnecessary MRI/CT referrals.</td></tr>
                  <tr><td><strong>Societal / Legal</strong></td><td>Public health, fair allocation, research ethics, law compliance.</td><td>Prioritizing urgent emergency scans over VIP requests.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout tip">
              <strong>Exam Distinction</strong>
              Law sets the <em>floor</em> (minimum enforceable rule). Ethics sets the <em>standard</em> (what a good clinician owes a vulnerable patient).
            </div>
          `
        },
        {
          title: '2. The 4 Basic Principles (Beauchamp & Childress)',
          model: 'Tension Axis',
          body: `
            <p>Nearly every ethical conflict in Units I–V is a tug-of-war between these four pillars:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Principle</th><th>Plain-English Rule</th><th>First-Principles Root</th><th>Typical Conflict</th></tr></thead>
                <tbody>
                  <tr><td><strong>Autonomy</strong></td><td>Let the patient decide about their own body.</td><td>Body ownership</td><td>Patient refuses a life-saving scan or treatment.</td></tr>
                  <tr><td><strong>Beneficence</strong></td><td>Actively act for the patient’s best interest.</td><td>Fiduciary duty</td><td>Sharing a distressing prognosis vs. maintaining hope.</td></tr>
                  <tr><td><strong>Non-Maleficence</strong></td><td><em>First, do no harm</em> — avoid preventable injury.</td><td>Power can hurt</td><td>Contrast/radiation risk vs. diagnostic benefit.</td></tr>
                  <tr><td><strong>Justice</strong></td><td>Treat fairly; allocate scarce resources without bias.</td><td>Equal moral worth</td><td>One ICU bed or CT slot, two urgent patients.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '3. Professional Code of Conduct & Conflict Resolution',
          model: 'Public Contract',
          body: `
            <p>A <strong>Professional Code of Conduct</strong> is society’s contract with healthcare workers. Think of its <strong>6 Pillars</strong>:</p>
            <ol>
              <li><strong>Competence &amp; Continuous Learning</strong> — practice within training and stay updated.</li>
              <li><strong>Patient Welfare First</strong> — reject conflicts of interest, commissions, or bribes.</li>
              <li><strong>Honesty &amp; Integrity</strong> — truthful communication and accurate records; zero falsification.</li>
              <li><strong>Respect &amp; Non-Discrimination</strong> — equal care regardless of caste, gender, religion, or wealth.</li>
              <li><strong>Confidentiality</strong> — safeguard patient information except under valid legal duty.</li>
              <li><strong>Accountability</strong> — comply with standards/laws and report unsafe practices.</li>
            </ol>
            <div class="callout good">
              <strong>How a Code Resolves Ethical Conflicts (Q10 — 20 Marks)</strong>
              Abstract principles collide; a Code gives an <strong>ordered tie-breaker</strong>: (1) Prevent irreversible harm (safety first) → (2) Check statutory law &amp; explicit exceptions → (3) Apply proportionality / minimum harm → (4) Document the reasoning and escalate to a supervisor or ethics committee.
            </div>
          `
        },
        {
          title: '4. Confidentiality & Handling Unauthorized Requests',
          model: 'Inversion',
          body: `
            <p>Using <strong>Inversion</strong>: imagine a hospital with zero confidentiality. Patients with HIV, STIs, trauma, abuse, or mental health conditions would lie or stay home — causing missed diagnoses, preventable deaths, and public distrust.</p>
            <p><strong>4-Step Script for an Unauthorized Request (Q7 — 20 Marks):</strong></p>
            <ol>
              <li><strong>Stop &amp; Verify Identity/Authority:</strong> Never share details with phone callers, neighbors, employers, curious relatives, or unverified media.</li>
              <li><strong>Check Only Valid Legal Exceptions:</strong> (a) Explicit patient consent, (b) Court order/subpoena, (c) Mandatory public-health or MLC reporting, (d) Imminent grave risk to self or an identifiable third party.</li>
              <li><strong>Refuse Politely &amp; Neutrally:</strong> Cite hospital policy — <em>do not even confirm whether the person is admitted</em>.</li>
              <li><strong>Document &amp; Escalate:</strong> Log who asked, what they requested, timestamp, your refusal, and inform your supervisor / Medical Records Officer (MRO).</li>
            </ol>
          `
        },
        {
          title: '5. Negligence vs. Malpractice (The 4 Ds)',
          model: 'Contrast Table',
          body: `
            <p><strong>First Principle:</strong> Not every bad outcome is negligence — medicine carries biological uncertainty. To prove <strong>medical negligence</strong>, all <strong>4 Ds</strong> must exist:</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>#</th><th>The 4 Ds</th><th>What Must Be Proven</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong>Duty</strong></td><td>A clinician–patient relationship (duty of care) existed.</td></tr>
                  <tr><td>2</td><td><strong>Dereliction (Breach)</strong></td><td>Clinician fell below the reasonable standard of care.</td></tr>
                  <tr><td>3</td><td><strong>Direct Causation</strong></td><td>The breach <em>directly</em> caused the injury (not an unrelated illness).</td></tr>
                  <tr><td>4</td><td><strong>Damages</strong></td><td>Actual, measurable harm occurred (physical, financial, emotional).</td></tr>
                </tbody>
              </table>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Dimension</th><th>Negligence (Broader)</th><th>Malpractice (Professional Subset)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Core Nature</strong></td><td>Careless omission/commission below standard of care.</td><td>Breach of <em>professional</em> duty/rules — often gross, unethical, or illegal.</td></tr>
                  <tr><td><strong>Intent</strong></td><td>Usually <strong>unintentional</strong> (oversight, lapse).</td><td>May involve <strong>willful misconduct</strong>, fraud, or practicing beyond license.</td></tr>
                  <tr><td><strong>Applies To</strong></td><td>Any person/entity owing a duty of care (incl. hospitals).</td><td>Specifically licensed/trained professionals acting in their role.</td></tr>
                  <tr><td><strong>Example</strong></td><td>Skipping contrast allergy check → severe reaction.</td><td>Falsifying records, performing unauthorized procedures, dangerous profit-driven therapy.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '6. Rational vs. Irrational Drug Therapy',
          model: 'Second-Order Effects',
          body: `
            <p><strong>WHO Rational Drug Use:</strong> <em>Right patient + Right drug + Right dose + Right duration + Lowest affordable cost.</em></p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Irrational Practice</th><th>1st-Order Effect</th><th>2nd-Order System Harm</th><th>Principles Broken</th></tr></thead>
                <tbody>
                  <tr><td><strong>Polypharmacy</strong></td><td>More pills taken</td><td>ADRs, drug interactions, wasted money</td><td>Non-maleficence, Justice</td></tr>
                  <tr><td><strong>Antibiotic Overuse</strong></td><td>Short-term reassurance</td><td><strong>Antimicrobial resistance (AMR)</strong> harming society</td><td>Justice (future patients)</td></tr>
                  <tr><td><strong>Pharma Kickbacks</strong></td><td>Clinician/hospital profit</td><td>Patient financial ruin, lost fiduciary trust</td><td>Integrity, Beneficence</td></tr>
                  <tr><td><strong>Poor Counseling / Self-Med</strong></td><td>Wrong/incomplete course</td><td>Treatment failure, toxicity, masked disease</td><td>Autonomy, Beneficence</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: 'unit-2',
      roman: 'II',
      co: 'CO2',
      title: 'Patient Rights, Consent & End-of-Life',
      subtitle: 'Autonomy, the 5-Gate Consent Test, patient rights, terminal illness, euthanasia & organ transplantation.',
      qRange: 'Q11–Q20 (plus Q43–Q44 in Unit V)',
      diagramId: 'consent',
      diagramCaption: '5-Gate Validity Flow: If ANY single gate fails, informed consent is invalid — even if the form is signed.',
      lessons: [
        {
          title: '1. Patient Autonomy & Informed Consent',
          model: 'Gatekeeper Checklist',
          body: `
            <p><strong>Patient Autonomy</strong> is the moral right of a competent adult to make decisions about their own body and care, free from coercion. <strong>Informed Consent</strong> is the operational bridge that turns autonomy into action.</p>
            <div class="callout warn">
              <strong>Red-Pen Exam Trap</strong>
              Informed consent is a <strong>communication process</strong>, NOT a signature on a form. A signed form without comprehension, alternatives, or freedom to refuse is legally and ethically invalid.
            </div>
            <p><strong>The 5-Gate Audit (Use on Q17 &amp; Q20):</strong></p>
            <ol>
              <li><strong>Capacity:</strong> Can the patient understand, weigh, and communicate a choice?</li>
              <li><strong>Disclosure:</strong> Did we share diagnosis, purpose, benefits, risks, <em>alternatives</em>, and consequences of no treatment?</li>
              <li><strong>Understanding:</strong> Plain language + <em>teach-back</em> verification (not rushed medical jargon).</li>
              <li><strong>Voluntariness:</strong> Zero coercion, intimidation, manipulation, or hidden family pressure.</li>
              <li><strong>Authorization:</strong> Clear agreement (verbal/written as required) properly documented.</li>
            </ol>
          `
        },
        {
          title: '2. Major Patient Rights (3 Easy Buckets)',
          model: 'Grouping',
          body: `
            <div class="grid-3">
              <div class="card">
                <span class="fp-tag">Bucket 1</span>
                <h3>Information &amp; Choice</h3>
                <p>Informed consent, right to refuse treatment, second opinion, access to own medical records &amp; itemized bills.</p>
              </div>
              <div class="card">
                <span class="fp-tag">Bucket 2</span>
                <h3>Safety &amp; Quality</h3>
                <p>Emergency care without discrimination, safe standard treatment, qualified staff, transparent cost estimates.</p>
              </div>
              <div class="card">
                <span class="fp-tag">Bucket 3</span>
                <h3>Dignity &amp; Privacy</h3>
                <p>Confidentiality, physical privacy &amp; chaperone during exams, non-discrimination, grievance redressal.</p>
              </div>
            </div>
            <div class="callout tip">
              <strong>Script for a Hesitant Patient (Q17 — 20 Marks)</strong>
              (1) Pause — never rush or scare. (2) Ask openly <em>why</em> they hesitate (fear, cost, belief, misunderstanding). (3) Re-explain purpose, risks, alternatives, and refusal impact. (4) Use teach-back. (5) Support their final decision (proceed, defer, second opinion, or refuse) and document thoroughly.
            </div>
          `
        },
        {
          title: '3. Terminal Illness & the Euthanasia Spectrum',
          model: 'Decision Spectrum',
          body: `
            <p><strong>First Principle:</strong> When <em>cure</em> is no longer possible, care does not stop — it shifts to <strong>comfort, dignity, and symptom relief (Palliative Care)</strong>. Core duties include honest prognosis, honoring advance directives / living wills, avoiding futile cruelty, and supporting patient + family empathetically.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Type</th><th>What Happens</th><th>Ethical / Legal Status</th></tr></thead>
                <tbody>
                  <tr><td><strong>Active Euthanasia</strong></td><td>Deliberate act to end life (e.g., lethal injection).</td><td>Illegal in most countries including India.</td></tr>
                  <tr><td><strong>Passive Euthanasia</strong></td><td>Withholding/withdrawing life-support allowing natural death.</td><td>Legally recognized in India (<em>Common Cause</em> framework) with strict safeguards / living will.</td></tr>
                  <tr><td><strong>Palliative Care</strong></td><td>Relieving pain/distress without intending death.</td><td>Fully ethical and standard duty of care.</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Core Clash:</strong> <em>Pro-autonomy</em> stresses unbearable suffering, bodily self-rule, and death with dignity. <em>Anti-euthanasia</em> warns of sanctity of life, financial/emotional <strong>coercion</strong> on elderly or poor patients, the <strong>slippery slope</strong>, and erosion of the healer’s role.</p>
          `
        },
        {
          title: '4. Organ Transplantation Ethics & Law',
          model: 'Stakeholder Matrix',
          body: `
            <p><strong>First Principle:</strong> Organs are scarce, life-saving, and non-reproducible — creating extreme incentives for <strong>poverty exploitation and black markets</strong>.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Issue</th><th>Ethical Principle</th><th>Legal / Governance Safeguard</th></tr></thead>
                <tbody>
                  <tr><td><strong>Organ Sale / Commercialization</strong></td><td>Turns human bodies into commodities; exploits the poor.</td><td>Strict ban on buying/selling organs (India’s <strong>THOTA</strong> framework).</td></tr>
                  <tr><td><strong>Living Donor Consent</strong></td><td>Surgical risk with zero direct medical benefit to donor.</td><td>Independent, uncoerced informed consent + authorization committee check.</td></tr>
                  <tr><td><strong>Deceased / Brain-Stem Death</strong></td><td>Accuracy of death determination; respecting family grief.</td><td>Strict brain-stem death certification criteria + prior/family consent.</td></tr>
                  <tr><td><strong>Fair Allocation</strong></td><td><strong>Justice</strong> vs. wealth, bribes, or VIP influence.</td><td>Objective medical waitlist (urgency, compatibility, waiting time).</td></tr>
                  <tr><td><strong>Anonymity &amp; Privacy</strong></td><td>Prevents extortion, harassment, or emotional coercion.</td><td>Donor/recipient identities kept confidential unless authorized.</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: 'unit-3',
      roman: 'III',
      co: 'CO3',
      title: 'Medico-Legal Cases, Records & Privilege',
      subtitle: 'MLC recognition, A-C-T-I-O-N documentation, physical vs. data ownership, privileged communication & release gates.',
      qRange: 'Q21–Q30 (plus Q45–Q46 in Unit V)',
      diagramId: 'release',
      diagramCaption: 'Controlled Release Gate: The exact decision sequence to answer Q7, Q28, Q29, Q30 & Q48 cleanly.',
      lessons: [
        {
          title: '1. Medico-Legal Cases (MLCs) & Core Records',
          model: 'Chain of Custody',
          body: `
            <p>A <strong>Medico-Legal Case (MLC)</strong> is any case of injury, illness, or death where clinical medicine meets the law — meaning the attending doctor determines <strong>legal investigation is needed</strong> to establish cause or responsibility. It protects the victim, aids justice, and shields clinicians from false accusations.</p>
            <p><strong>Common MLC Types (Acronym: TRAIT-P):</strong></p>
            <ul>
              <li><strong>T</strong>rauma / Road Traffic Accidents (RTA) &amp; suspicious falls</li>
              <li><strong>R</strong>ape / sexual assault &amp; domestic/child abuse</li>
              <li><strong>A</strong>ssaults, homicides, firearms, stab wounds, burns</li>
              <li><strong>I</strong>ntoxication / poisoning &amp; suspected overdose</li>
              <li><strong>T</strong>erminal / unnatural deaths (suicide attempts, brought-dead, custodial)</li>
              <li><strong>P</strong>rofessional / industrial accidents &amp; negligence allegations</li>
            </ul>
            <p><strong>Key MLC Documents:</strong> MLC Register entry (serial no., date/time, police intimation), Wound/Injury Certificate (size, site, shape, age, simple vs. grievous), Admission &amp; Progress Notes, Imaging/Lab Reports, Consent Forms &amp; Dying Declaration, Discharge/Referral Summary or Post-Mortem request.</p>
          `
        },
        {
          title: '2. The 6 Laws of Reliable Documentation (A-C-T-I-O-N)',
          model: 'Checklist',
          body: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Letter</th><th>Rule</th><th>Legal Risk If Broken</th></tr></thead>
                <tbody>
                  <tr><td><strong>A</strong></td><td><strong>Accurate &amp; Objective</strong> (record facts, not opinions)</td><td>Speculation collapses in cross-examination.</td></tr>
                  <tr><td><strong>C</strong></td><td><strong>Complete</strong> (no blank lines, full measurements)</td><td><em>“If it wasn’t written, it wasn’t done.”</em></td></tr>
                  <tr><td><strong>T</strong></td><td><strong>Timely</strong> (date + exact time on every entry)</td><td>Delayed edits look like fabrication.</td></tr>
                  <tr><td><strong>I</strong></td><td><strong>Intact / No Tampering</strong> (single strikethrough + initial + date; NO whitener)</td><td>Tampering implies guilt/fraud.</td></tr>
                  <tr><td><strong>O</strong></td><td><strong>Origin / Chain of Custody</strong> (who collected, sealed, transferred)</td><td>Broken chain invalidates evidence in court.</td></tr>
                  <tr><td><strong>N</strong></td><td><strong>Named &amp; Signed</strong> (legible name, role, registration no.)</td><td>Unattributed notes carry weak evidentiary weight.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout good">
              <strong>Why Retain Records Appropriately? (Q46)</strong>
              Civil suits and criminal trials often happen <strong>years after treatment</strong>. Proper retention secures continuity of care, audits, statutory compliance, and objective legal defense.
            </div>
          `
        },
        {
          title: '3. Ownership of Medical Records & Privileged Communication',
          model: 'Dual-Key Access',
          body: `
            <div class="grid-2">
              <div class="card">
                <span class="fp-tag">Physical / Digital Container</span>
                <h3>Hospital Owns It</h3>
                <p>The institution owns the original paper chart, server storage, and original films — and is responsible for security, integrity, and statutory retention.</p>
              </div>
              <div class="card">
                <span class="fp-tag">Information Inside</span>
                <h3>Patient Owns Access</h3>
                <p>The health data belongs to the patient, who has the right to obtain <strong>copies</strong> and control who else can view it (never refuse a patient their own record).</p>
              </div>
            </div>
            <p style="margin-top:16px"><strong>Privileged Communication (Q26, Q45):</strong> Confidential patient–clinician exchanges made during treatment that are legally protected from casual disclosure so patients can speak honestly without fear. It yields <strong>only</strong> to four narrow exceptions: (1) explicit patient consent, (2) court order (not just a lawyer’s letter), (3) statutory public-health/MLC reporting, or (4) imminent serious harm to self/identifiable third party.</p>
            <div class="callout warn">
              <strong>Risks of Unauthorized Disclosure (Q29, Q48)</strong>
              Trace all 3 zones: <strong>Patient</strong> (stigma, psychological/social harm, lost trust), <strong>Clinician</strong> (civil damages, disciplinary license action, privacy penalties), <strong>Institution</strong> (vicarious liability, reputational loss, accreditation risk).
            </div>
          `
        }
      ]
    },
    {
      id: 'unit-4',
      roman: 'IV',
      co: 'CO4',
      title: 'Accountability, Indemnity & Safety Protocols',
      subtitle: 'Professional accountability, Swiss Cheese safety defense, near-miss vs. sentinel events & indemnity insurance.',
      qRange: 'Q31–Q40 (plus Q49 in Unit V)',
      diagramId: 'swisscheese',
      diagramCaption: 'Swiss Cheese Model: Protocols stack independent defenses so a single human slip is caught as a near-miss before becoming a sentinel event.',
      lessons: [
        {
          title: '1. Professional Accountability & Error Response',
          model: 'Ownership Loop',
          body: `
            <p><strong>Professional Accountability</strong> is the obligation to own your clinical decisions, actions, and omissions, justify them against accepted standards, and accept appropriate corrective or legal consequences.</p>
            <p><strong>5-Step Script After a Preventable Clinical Error (Q37 — 20 Marks):</strong></p>
            <ol>
              <li><strong>Stabilize the patient FIRST</strong> — clinical rescue overrides ego or paperwork.</li>
              <li><strong>Preserve facts &amp; file an honest incident report</strong> — never alter or hide records.</li>
              <li><strong>Open disclosure</strong> — empathetic, truthful explanation to patient/family per hospital policy.</li>
              <li><strong>Root Cause Analysis (RCA)</strong> — ask <em>why did the system defenses align?</em>, not merely who slipped.</li>
              <li><strong>Update protocols &amp; retrain</strong> — close the loop so the error cannot repeat.</li>
            </ol>
          `
        },
        {
          title: '2. Standardized Protocols: Near-Miss vs. Sentinel Events',
          model: 'Swiss Cheese Model',
          body: `
            <p><strong>First Principle:</strong> <em>To err is human.</em> Relying on individual memory under fatigue guarantees mistakes. Standardized protocols (SOPs, checklists, 2-identifier checks, contrast screening, team time-outs) convert best practice into <strong>repeatable system defenses</strong>.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Event Type</th><th>Definition</th><th>Why It Matters</th></tr></thead>
                <tbody>
                  <tr><td><strong>Near-Miss</strong></td><td>An error caught <em>before</em> reaching the patient (no harm).</td><td><strong>Free warning!</strong> Non-punitive near-miss reporting closes gaps before tragedy strikes.</td></tr>
                  <tr><td><strong>Sentinel Event</strong></td><td>Unexpected serious event reaching patient causing death or severe permanent physical/psychological injury.</td><td>Triggers mandatory <strong>Root Cause Analysis (RCA)</strong> and immediate system redesign.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '3. Professional Indemnity Insurance vs. Accountability',
          model: 'Risk-Buffer Loop',
          body: `
            <p><strong>Professional Indemnity Insurance</strong> is a financial policy protecting clinicians and hospitals against legal defense costs, settlements, and compensation claims from alleged clinical negligence.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>How Indemnity Helps</th><th>Limits (Why It Cannot Replace Ethics)</th></tr></thead>
                <tbody>
                  <tr><td>Shields clinicians from financial ruin during long litigation.</td><td>Does <strong>NOT</strong> cover intentional fraud, criminal acts, or willful misconduct.</td></tr>
                  <tr><td>Ensures injured patients can actually receive awarded compensation.</td><td>Does <strong>NOT</strong> protect reputation, medical license, or conscience.</td></tr>
                  <tr><td>Supports proper legal representation and fair defense.</td><td>Risk of <strong>moral hazard</strong> unless paired with protocols, audits, and claims-linked premiums.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout good">
              <strong>Remember This Line for Q39 &amp; Q49</strong>
              Indemnity insurance is the <strong>seatbelt</strong>, not the <strong>steering wheel</strong>. Protocols steer; accountability corrects; insurance absorbs the unavoidable residual crash.
            </div>
          `
        }
      ]
    },
    {
      id: 'unit-5',
      roman: 'V',
      co: 'CO5',
      title: 'Integrated Clinical Judgment (Synthesis)',
      subtitle: 'Combining Units I–IV into one 4-Layer Decision Stack for complex clinical scenarios (especially Q47–Q50).',
      qRange: 'Q41–Q50 (Synthesis + Grand Scenarios)',
      diagramId: 'stack',
      diagramCaption: 'The 4-Layer Integrated Stack: Walk top-to-bottom on any multi-issue 20-mark scenario so you never miss a dimension.',
      lessons: [
        {
          title: '1. How Unit V Works in the Exam',
          model: '4-Layer Stack',
          body: `
            <p>Questions <strong>Q41–Q46</strong> are rapid recall reviews pulling directly from Units I–III (all mapped inside the 50-Question Bank). The heavy marks in Unit V come from <strong>Q47, Q48, Q49, and Q50</strong>, where multiple ethical and legal duties hit you inside <em>one</em> clinical scenario.</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Scenario Q#</th><th>Topics Colliding</th><th>Exact Winning Formula</th></tr></thead>
                <tbody>
                  <tr><td><strong>Q47 (20m)</strong></td><td>Malpractice + Negligence + Patient Rights</td><td>Run 4 Ds → separate unintentional negligence from malpractice → name broken patient rights → remedy + system fix.</td></tr>
                  <tr><td><strong>Q48 (20m)</strong></td><td>MLC + Unauthorized Disclosure</td><td>Flag MLC sensitivity → show confidentiality/privilege breach → trace 3 risk zones → containment + reporting + release rule.</td></tr>
                  <tr><td><strong>Q49 (20m)</strong></td><td>Indemnity + Standardized Protocols</td><td>Contrast proactive defense (Swiss Cheese) vs. reactive financial shield (indemnity) → address moral hazard → safe accountability.</td></tr>
                  <tr><td><strong>Q50 (20m)</strong></td><td>Consent + Privacy + Organ Transplant + Docs + Accountability</td><td>Walk all <strong>4 Layers</strong>: (1) 5-Gate Consent + THOTA/brain-death/fairness, (2) Controlled release/anonymity, (3) A-C-T-I-O-N docs &amp; retention, (4) Accountability, audit &amp; justification.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '2. Course Outcomes Coverage (JRU Practice Set)',
          model: 'Meta Map',
          body: `
            <div class="table-wrap">
              <table>
                <thead><tr><th>CO</th><th>Description</th><th>Practice Set Weight</th></tr></thead>
                <tbody>
                  <tr><td><span class="pill pill-co">CO1</span></td><td>Principles, scope, and code of conduct in medical ethics.</td><td>160 marks (Q1–10, Q41–42)</td></tr>
                  <tr><td><span class="pill pill-co">CO2</span></td><td>Patient rights, informed consent, euthanasia, and organ transplantation.</td><td>160 marks (Q11–20, Q43–44)</td></tr>
                  <tr><td><span class="pill pill-co">CO3</span></td><td>Medico-legal records, documentation, and confidentiality requirements.</td><td>160 marks (Q21–30, Q45–46)</td></tr>
                  <tr><td><span class="pill pill-co">CO4</span></td><td>Professional accountability, indemnity policies, and ethical protocols.</td><td>160 marks (Q31–40, Q49)</td></tr>
                  <tr><td><span class="pill pill-co">CO5</span></td><td>Ethical and legal issues in patient care and healthcare decision-making.</td><td>60 marks (Q47, Q48, Q50)</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    }
  ],

  questions: [
    // UNIT I
    { n: 1, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Define medical ethics and state its main goals in healthcare practice.', trigger: 'Power asymmetry → Protect, Guide, Trust, Resolve.', pts: ['Moral operating system guiding what clinicians ought to do (not just can do).', 'Goals: (1) Protect dignity/safety, (2) Guide grey clinical choices, (3) Maintain public trust, (4) Resolve competing duties.'] },
    { n: 2, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'List the basic principles of medical ethics.', trigger: '4-Principle Cross: Autonomy, Beneficence, Non-Maleficence, Justice.', pts: ['Autonomy — self-rule / informed choice.', 'Beneficence — act in patient’s best interest.', 'Non-Maleficence — first, do no harm.', 'Justice — fair, unbiased allocation of care & resources.'] },
    { n: 3, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Identify the key elements of a professional code of conduct for healthcare professionals.', trigger: '6 Pillars public contract.', pts: ['Competence & lifelong learning.', 'Patient welfare first (no kickbacks/conflicts).', 'Honesty & integrity in communication/records.', 'Respect & non-discrimination.', 'Confidentiality & legal compliance.', 'Accountability & reporting unsafe conduct.'] },
    { n: 4, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Explain the scope of medical ethics in clinical practice.', trigger: '4 Expanding Circles: Patient → Clinical → Team → Societal.', pts: ['Patient level: consent, dignity, confidentiality, EOL care.', 'Clinical level: ALARA radiation safety, rational therapy, avoiding unnecessary tests.', 'Team level: honesty, error reporting, anti-corruption.', 'Societal/Legal level: public health, resource justice, research & law.'] },
    { n: 5, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Describe the importance of confidentiality in maintaining the trust of patients.', trigger: 'Inversion Loop: Breach → Fear → Hidden symptoms → Harm.', pts: ['Patients disclose sensitive info only when privacy is assured.', 'Without trust: delayed care, withheld history, misdiagnosis, stigma.', 'Confidentiality is a structural requirement for safe clinical care, not mere etiquette.'] },
    { n: 6, unit: 1, co: 'CO1', marks: 10, btl: 'LOT', q: 'Explain the difference between malpractice and negligence in healthcare practice.', trigger: 'Contrast Table + 4 Ds.', pts: ['Negligence: broader failure below standard of care (usually unintentional).', 'Malpractice: professional subset involving breach of licensed duties, gross lapse, or willful misconduct/fraud.', 'Proving negligence needs 4 Ds: Duty, Dereliction, Direct causation, Damages.'] },
    { n: 7, unit: 1, co: 'CO1', marks: 20, btl: 'LOT', q: 'Apply the principle of confidentiality to a situation in which a patient’s clinical information is requested by an unauthorized person.', trigger: '4-Step Script: Verify → Exceptions → Refuse neutrally → Log/Escalate.', pts: ['Verify identity & authority immediately; share nothing over casual calls.', 'Check valid exceptions only: explicit patient consent, court order, mandatory law/MLC, imminent grave harm.', 'Refuse politely without confirming admission or clinical details.', 'Document requester, time, refusal & inform supervisor/MRO; explain trust-protection rationale.'] },
    { n: 8, unit: 1, co: 'CO1', marks: 20, btl: 'HOT', q: 'Analyze a clinical situation to distinguish between negligence and malpractice and explain the ethical concerns involved.', trigger: 'Apply 4 Ds → Intent/Scope → Ethical duties broken.', pts: ['State scenario facts (e.g., missed contrast allergy check vs. falsified report / unauthorized procedure).', 'Run 4 Ds: Duty, Dereliction, Direct causation, Damages.', 'Distinguish unintentional lapse (negligence) vs. professional/willful misconduct (malpractice).', 'Explain ethical breaches: non-maleficence, competence, integrity, fiduciary trust, patient rights & corrective steps.'] },
    { n: 9, unit: 1, co: 'CO1', marks: 20, btl: 'HOT', q: 'Evaluate the ethical concerns associated with rational and irrational drug therapy in patient care.', trigger: 'WHO 5-Rights + 2nd-Order Effects chain.', pts: ['Define rational use: right patient, drug, dose, duration, lowest cost.', 'Irrational patterns: polypharmacy, antibiotic overuse, brand bias/kickbacks, poor counseling.', '2nd-order harms: ADRs, Antimicrobial Resistance (AMR) harming future society, bankruptcy, trust loss.', 'Principles broken: non-maleficence, justice, beneficence, integrity, autonomy.'] },
    { n: 10, unit: 1, co: 'CO1', marks: 20, btl: 'HOT', q: 'Analyze how a professional code of conduct can guide healthcare professionals when ethical principles conflict in clinical practice.', trigger: 'Ordered Tie-Breaker: Safety → Law → Proportionality → Document.', pts: ['Give a real clash (e.g., autonomy vs. beneficence, or confidentiality vs. duty to protect).', 'Show why abstract principles alone stall without a practical rulebook.', 'Code sequence: prevent irreversible harm → check statutory law/exceptions → apply minimal-harm proportionality → escalate & document.', 'Justify how the Code protects consistency, public trust, and legal defensibility.'] },

    // UNIT II
    { n: 11, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Define patient autonomy and informed consent.', trigger: 'Body ownership + communication bridge.', pts: ['Patient autonomy: competent adult’s right to decide about their own body/care free of coercion.', 'Informed consent: voluntary, informed authorization after plain-language disclosure (a process, not just a signature).'] },
    { n: 12, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'List the major rights of patients in healthcare settings.', trigger: '3 Buckets: Info/Choice, Safety/Quality, Dignity/Privacy.', pts: ['Info & Choice: informed consent, refusal, second opinion, access to records & billing.', 'Safety & Quality: emergency care, standard safe treatment, qualified clinicians.', 'Dignity & Privacy: confidentiality, chaperone/physical privacy, non-discrimination, grievance redressal.'] },
    { n: 13, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Identify the main ethical considerations in caring for a terminally ill patient.', trigger: 'Shift from cure → comfort & dignity.', pts: ['Autonomy & truth-telling (advance directives / living will / surrogate).', 'Beneficence via palliative comfort rather than futile interventions.', 'Non-maleficence (do not prolong suffering).', 'Dignity, empathy, and cultural/family support.'] },
    { n: 14, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Describe the purpose and importance of informed consent before a medical procedure.', trigger: 'Protects autonomy, improves safety & adherence, prevents legal claims.', pts: ['Respects bodily integrity & self-determination.', 'Improves patient preparation, cooperation, and safety reporting (e.g., allergies).', 'Reduces conflict/litigation and protects clinician from battery/unauthorized-procedure claims.'] },
    { n: 15, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Explain the ethical issues associated with euthanasia.', trigger: 'Spectrum: Active vs. Passive vs. Palliative + clash.', pts: ['Distinguish active (illegal), passive (withholding/withdrawing support under safeguards), and palliative care (ethical standard).', 'Pro-autonomy: relief of unbearable suffering, dignity, self-determination.', 'Anti-euthanasia: sanctity of life, coercion/financial pressure, slippery slope, role of healer.'] },
    { n: 16, unit: 2, co: 'CO2', marks: 10, btl: 'LOT', q: 'Describe the basic ethical considerations involved in organ transplantation.', trigger: 'Scarcity → zero sale, uncoerced consent, brain-death, fairness.', pts: ['Ban on commercial organ trade/exploitation (THOTA).', 'Independent, uncoerced informed consent for living donors.', 'Accurate brain-stem death certification & family respect for deceased donors.', 'Fair, transparent waitlist (justice over wealth) and anonymity.'] },
    { n: 17, unit: 2, co: 'CO2', marks: 20, btl: 'LOT', q: 'Apply the principles of autonomy and informed consent to a case in which a patient is hesitant to undergo a proposed procedure.', trigger: 'Pause → Explore → Re-explain + alternatives → Teach-back → Document.', pts: ['Pause immediately; never coerce, rush, or use fear tactics.', 'Explore reason for hesitation (fear, pain, cost, belief, misunderstanding).', 'Re-explain benefits, risks, alternatives, and no-treatment outcome in plain language.', 'Use teach-back to confirm understanding; honor final choice (consent/defer/refuse) & document thoroughly.'] },
    { n: 18, unit: 2, co: 'CO2', marks: 20, btl: 'HOT', q: 'Analyze an ethical situation involving a terminally ill patient and explain how patient rights should be considered.', trigger: 'Capacity/living will + comfort over futility + family balance.', pts: ['Assess decision capacity and any existing living will / surrogate.', 'Respect right to information, dignity, pain relief, and refusal of futile life-support.', 'Distinguish palliative care from unlawful active euthanasia; check passive withdrawal safeguards.', 'Include empathetic family communication, team review, and complete documentation.'] },
    { n: 19, unit: 2, co: 'CO2', marks: 20, btl: 'HOT', q: 'Evaluate the ethical and legal concerns that may arise during organ transplantation.', trigger: 'Stakeholder matrix + THOTA + committee + justice.', pts: ['Evaluate risks: organ commercialization, coercion of vulnerable donors, VIP queue-jumping, improper death certification.', 'Cite legal framework principles (THOTA, authorization committees, brain-stem death board, non-commerciality).', 'Balance donor safety, recipient survival/urgency, family grief, and confidentiality/anonymity.', 'Conclude with transparent, auditable allocation as the safeguard of justice.'] },
    { n: 20, unit: 2, co: 'CO2', marks: 20, btl: 'HOT', q: 'Analyze a clinical scenario involving informed consent and determine whether the patient’s autonomy has been adequately respected.', trigger: 'Audit all 5 Gates.', pts: ['Systematically audit: (1) Capacity, (2) Disclosure (incl. alternatives), (3) Understanding (teach-back), (4) Voluntariness (no pressure), (5) Authorization.', 'Identify exact gate(s) that passed or failed (e.g., signed form under rush/jargon/family pressure = invalid).', 'State ethical & legal consequences of defective consent.', 'Recommend concrete remediation before proceeding.'] },

    // UNIT III
    { n: 21, unit: 3, co: 'CO3', marks: 10, btl: 'LOT', q: 'Define a medico-legal case and state its significance in healthcare practice.', trigger: 'Medicine meets law; protects victim, justice & clinician.', pts: ['Case of injury, illness, or death where attending doctor believes legal investigation is required.', 'Significance: protects victim’s legal rights, supplies reliable evidence for justice, shields clinician/hospital from false claims.'] },
    { n: 22, unit: 3, co: 'CO3', marks: 10, btl: 'LOT', q: 'List the common types of medico-legal cases encountered in healthcare settings.', trigger: 'TRAIT-P mnemonic.', pts: ['Trauma/RTA & suspicious falls.', 'Rape/sexual assault & domestic/child abuse.', 'Assaults, homicides, burns, stab/firearm wounds.', 'Intoxication/poisoning/overdose.', 'Terminal/unnatural deaths (suicide, brought-dead, custodial).', 'Professional/industrial accidents & negligence claims.'] },
    { n: 23, unit: 3, co: 'CO3', marks: 10, btl: 'LOT', q: 'Identify important records and documents associated with a medico-legal case.', trigger: 'MLC Register → Wound Cert → Notes → Consent/Dying Decl → Summary/PM.', pts: ['MLC Register (unique number, timestamp, police intimation).', 'Wound/injury certificate (size, site, shape, age, simple/grievous).', 'Admission, progress, imaging & lab records.', 'Consent forms, dying declaration (if applicable), discharge/referral/post-mortem records.'] },
    { n: 24, unit: 3, co: 'CO3', marks: 10, btl: 'LOT', q: 'Explain the importance of maintaining accurate medico-legal records.', trigger: 'Treats patient today; proves truth years later.', pts: ['Ensures continuity & safety of clinical care.', 'Serves as objective legal evidence in court proceedings.', 'Protects clinicians/hospitals from false allegations & supports audits/insurance.'] },
    { n: 25, unit: 3, co: 'CO3', marks: 10, btl: 'LOT', q: 'Describe the concept of ownership of medical records.', trigger: 'Physical container = Hospital; Info inside = Patient.', pts: ['Hospital/provider owns the physical/digital container and must preserve originals securely.', 'Patient owns right to access the health information inside, receive copies, and control third-party sharing.'] },
    { n: 26, unit: 3, co: 'CO3', marks: 10, btl: 'LOT', q: 'Explain privileged communication and its importance in healthcare.', trigger: 'Protected clinical speech + 4 narrow exceptions.', pts: ['Confidential patient–clinician exchanges made during treatment, protected from casual disclosure.', 'Importance: encourages honest history-taking, protects dignity/reputation, sustains trust.', 'Exceptions: patient consent, court order, mandatory law/MLC, imminent grave harm.'] },
    { n: 27, unit: 3, co: 'CO3', marks: 20, btl: 'LOT', q: 'Apply appropriate documentation principles to a medico-legal case to ensure that the record is complete and reliable.', trigger: 'A-C-T-I-O-N checklist.', pts: ['Accurate & objective facts (no assumptions).', 'Complete entries (no blanks, full injury descriptions).', 'Timely dating & exact timestamps.', 'Intact corrections (single strikethrough + initial + date; zero whitener/alteration).', 'Origin & Chain of Custody for samples/reports.', 'Named, legible signature & registration number.'] },
    { n: 28, unit: 3, co: 'CO3', marks: 20, btl: 'HOT', q: 'Analyze a situation involving a request for medical information and determine whether the information can be released.', trigger: 'Release Gate Flowchart.', pts: ['Gate 1: Is requester the verified patient? → Release copies + log.', 'Gate 2: Valid written patient consent? → Minimum necessary + log.', 'Gate 3: Valid court order / mandatory statutory duty? → Mandated scope only + log.', 'Otherwise → Refuse politely, do not confirm details, document & escalate to MRO/supervisor.'] },
    { n: 29, unit: 3, co: 'CO3', marks: 20, btl: 'HOT', q: 'Evaluate the ethical and legal risks associated with unauthorized disclosure of confidential patient information.', trigger: '3 Risk Zones: Patient, Clinician, Institution.', pts: ['Patient: stigma, distress, social/job harm, broken trust & avoidance of future care.', 'Clinician: civil negligence/damages, professional council disciplinary action/suspension, privacy law penalties.', 'Institution: vicarious liability, reputational collapse, loss of accreditation.', 'Mitigation: access controls, training, audit logs, strict release SOP.'] },
    { n: 30, unit: 3, co: 'CO3', marks: 20, btl: 'HOT', q: 'Analyze how proper documentation, confidentiality, and controlled release of information can protect both the patient and the healthcare professional.', trigger: '3-Shield Mutual Protection System.', pts: ['Patient protection: accurate continuity of care + privacy/dignity + authorized access only.', 'Clinician protection: verifiable defense against false claims + protection against breach-of-confidentiality lawsuits.', 'Synergy: records prove care; confidentiality preserves trust; controlled release prevents unlawful leaks.'] },

    // UNIT IV
    { n: 31, unit: 4, co: 'CO4', marks: 10, btl: 'LOT', q: 'Define professional accountability in clinical practice.', trigger: 'Own actions → justify vs. standards → accept consequences.', pts: ['Personal & professional obligation to answer for one’s decisions, actions, and omissions against accepted standards.', 'Includes openness to corrective feedback, reporting errors, and legal/ethical responsibility.'] },
    { n: 32, unit: 4, co: 'CO4', marks: 10, btl: 'LOT', q: 'What is professional indemnity insurance? State its basic purpose.', trigger: 'Financial shield for defense & valid patient compensation.', pts: ['Policy covering legal defense expenses, settlements, and compensation awards for alleged negligence.', 'Purpose: protects clinicians from catastrophic financial loss and ensures harmed patients receive awarded compensation.'] },
    { n: 33, unit: 4, co: 'CO4', marks: 10, btl: 'LOT', q: 'Identify the purpose of standardized clinical protocols.', trigger: 'Best practice turned into repeatable system defense.', pts: ['Reduce variation & reliance on individual memory under stress/fatigue.', 'Ensure consistent, evidence-based, safe care across staff and shifts.', 'Create clear audit benchmarks for quality and medico-legal review.'] },
    { n: 34, unit: 4, co: 'CO4', marks: 10, btl: 'LOT', q: 'Explain the importance of professional accountability in healthcare services.', trigger: 'Safety, anti-cover-up, quality loop, public trust.', pts: ['Prevents complacency and cover-ups.', 'Drives continuous patient-safety and quality improvement.', 'Sustains public confidence and credibility of healthcare institutions.'] },
    { n: 35, unit: 4, co: 'CO4', marks: 10, btl: 'LOT', q: 'Describe how standardized protocols can help prevent near-miss and sentinel events.', trigger: 'Swiss Cheese Model — layered defenses.', pts: ['Define near-miss (caught before harm) vs. sentinel event (serious harm/death).', 'Protocols stack checks (2-identifier verification, pre-procedure checklist, team time-out).', 'Reporting near-misses closes “holes” before hazards align into sentinel events.'] },
    { n: 36, unit: 4, co: 'CO4', marks: 10, btl: 'LOT', q: 'Explain the importance of obtaining informed consent as part of professional ethical practice.', trigger: 'Ethical duty beyond paperwork.', pts: ['Operationalizes respect for autonomy and patient dignity.', 'Prevents paternalism and strengthens clinician–patient partnership.', 'Demonstrates professional accountability and provides ethical/legal protection.'] },
    { n: 37, unit: 4, co: 'CO4', marks: 20, btl: 'LOT', q: 'Apply the principles of professional accountability to a situation involving a preventable clinical error.', trigger: 'Stabilize → Report → Disclose → RCA → Redesign.', pts: ['Stabilize/treat the patient immediately.', 'Preserve objective records & submit honest incident report (zero tampering/blame-shifting).', 'Perform empathetic open disclosure per institutional policy.', 'Conduct Root Cause Analysis (RCA), update protocols, and retrain staff.'] },
    { n: 38, unit: 4, co: 'CO4', marks: 20, btl: 'HOT', q: 'Analyze how a standardized protocol can reduce the risk of a near-miss or sentinel event in a clinical setting.', trigger: 'Trace exact hazard through Swiss Cheese layers.', pts: ['Choose a concrete clinical hazard (e.g., wrong-patient CT, contrast allergy, wrong-site procedure).', 'Map defense layers: SOP/ID check → checklist/allergy screening → team time-out.', 'Explain how catching the error at Layer 2 produces a learning near-miss instead of a sentinel event.', 'Discuss training, compliance audits, and human-factors barriers.'] },
    { n: 39, unit: 4, co: 'CO4', marks: 20, btl: 'HOT', q: 'Evaluate the role of professional indemnity insurance in protecting healthcare professionals while maintaining accountability for their practice.', trigger: 'Seatbelt vs. steering wheel + moral hazard check.', pts: ['Strengths: shields against ruinous litigation, guarantees patient compensation, supports fair legal defense.', 'Limits: excludes intentional fraud/criminal acts; cannot protect reputation, license, or conscience.', 'Evaluate moral hazard risk — solved only when paired with protocols, peer audits, and accountability.', 'Conclude: indemnity complements, never replaces, ethical standards.'] },
    { n: 40, unit: 4, co: 'CO4', marks: 20, btl: 'HOT', q: 'Analyze an ethical dilemma involving confidentiality, informed consent, and professional responsibility and suggest an appropriate course of action.', trigger: '4-Box Solver.', pts: ['Box 1: Identify exact clash among privacy, consent, and professional duty.', 'Box 2: Rank using first principles (safety/non-maleficence → autonomy/consent → confidentiality → integrity).', 'Box 3: Apply legal exceptions, capacity checks & hospital SOPs.', 'Box 4: Lay out step-by-step action, documentation, and ethics escalation.'] },

    // UNIT V
    { n: 41, unit: 5, co: 'CO1', marks: 10, btl: 'LOT', q: 'Define malpractice and negligence in the context of healthcare practice.', trigger: '4 Ds (unintentional lapse) vs. professional/willful breach.', pts: ['Negligence: careless failure to meet standard of care causing harm (4 Ds).', 'Malpractice: breach of professional duty/ethics/rules by a licensed provider (may be gross or willful).'] },
    { n: 42, unit: 5, co: 'CO1', marks: 10, btl: 'LOT', q: 'List the major ethical and legal issues associated with rational and irrational drug therapy.', trigger: 'WHO 5-Rights + AMR, ADRs, kickbacks, cost.', pts: ['ADRs/toxicity & avoidable patient harm.', 'Antimicrobial resistance (AMR) from overuse.', 'Financial burden, pharma kickbacks & conflict of interest.', 'Regulatory/prescribing violations and poor patient counseling.'] },
    { n: 43, unit: 5, co: 'CO2', marks: 10, btl: 'LOT', q: 'Identify the main rights of patients related to autonomy and informed consent.', trigger: 'Info, alternatives, refusal, second opinion, privacy, records.', pts: ['Right to full, plain-language information & alternatives.', 'Right to voluntary consent or refusal without coercion.', 'Right to second opinion, privacy, and access to own medical records.'] },
    { n: 44, unit: 5, co: 'CO2', marks: 10, btl: 'LOT', q: 'Describe the ethical considerations involved in the care of terminally ill patients and euthanasia.', trigger: 'Palliative comfort vs. active/passive spectrum + safeguards.', pts: ['Shift to comfort, pain relief & dignity; avoid futile interventions.', 'Honor living wills/advance directives & compassionate family involvement.', 'Euthanasia debate: autonomy/suffering vs. sanctity of life, coercion & slippery slope.'] },
    { n: 45, unit: 5, co: 'CO3', marks: 10, btl: 'LOT', q: 'Explain the importance of confidentiality, privileged communication, and proper release of medical information.', trigger: 'Dual-key gate + trust foundation.', pts: ['Protects patient dignity and sustains honest history-taking.', 'Shields sensitive info via privileged communication except 4 narrow legal exceptions.', 'Controlled release prevents stigma, unlawful leaks, and institutional liability.'] },
    { n: 46, unit: 5, co: 'CO3', marks: 10, btl: 'LOT', q: 'Describe the importance of retaining medico-legal records and other related documents appropriately.', trigger: 'Legal claims happen years later.', pts: ['Preserves objective evidence for delayed trials/inquiries.', 'Supports continuity of care, clinical audits, and statutory compliance.', 'Protects both patient claims and clinician legal defense.'] },
    { n: 47, unit: 5, co: 'CO5', marks: 20, btl: 'LOT', q: 'Apply ethical and legal principles to a case involving malpractice, negligence, and patient rights.', trigger: '4 Ds → Negligence vs. Malpractice → Rights broken → Remedy.', pts: ['Summarize scenario facts & patient vulnerability.', 'Test the 4 Ds and separate unintentional error (negligence) from unethical/willful breach (malpractice).', 'Identify violated patient rights (safety, information, consent, dignity).', 'Propose clinical rescue, honest disclosure, documentation, redressal & system fix.'] },
    { n: 48, unit: 5, co: 'CO5', marks: 20, btl: 'HOT', q: 'Analyze a medico-legal case involving unauthorized disclosure and determine the responsibilities of the healthcare professional.', trigger: 'MLC weight + breach + 3 risk zones + clinician duties.', pts: ['Flag heightened MLC sensitivity and exact breach of confidentiality/privilege.', 'Analyze ethical, legal, and institutional risks across all 3 zones.', 'Detail clinician duties: stop further leak, notify supervisor/MRO & affected patient per policy, file incident report.', 'State correct controlled-release protocol for future requests (verify, consent/court order, log).'] },
    { n: 49, unit: 5, co: 'CO4', marks: 20, btl: 'HOT', q: 'Evaluate how professional indemnity insurance and standardized protocols can contribute to safer and more accountable clinical practice.', trigger: 'Proactive Swiss Cheese + reactive financial buffer.', pts: ['Standardized protocols act proactively to prevent errors, near-misses, and sentinel events.', 'Indemnity insurance acts reactively to absorb unavoidable legal/financial risk and protect compensation.', 'Address moral hazard & exclusions (fraud/criminal acts).', 'Show synergy: protocols + accountability + indemnity = safer, transparent, sustainable healthcare.'] },
    { n: 50, unit: 5, co: 'CO5', marks: 20, btl: 'HOT', q: 'Assess an integrated clinical scenario involving informed consent, confidentiality, organ transplantation, documentation, and professional accountability, and justify the most appropriate ethical and legal approach.', trigger: 'Run full 4-Layer Integrated Stack.', pts: ['Layer 1 — Rights & Consent: audit 5-Gate Consent + THOTA/brain-death/non-commercial fairness & donor protection.', 'Layer 2 — Confidentiality: enforce donor/recipient anonymity & controlled-release gate.', 'Layer 3 — Documentation: apply A-C-T-I-O-N rules, chain of custody, MLC entries & proper retention.', 'Layer 4 — Accountability: protocol/checklist audit, honest disclosure of any lapse, ethics committee escalation & legal justification.'] }
  ],

  caseLab: [
    {
      id: 'case-50',
      label: 'Q50 · Grand Scenario',
      badge: 'Unit V · 20 Marks · HOT',
      title: 'Integrated Organ Transplant, Consent & Privacy Dilemma',
      prompt: 'A critically ill patient is declared brain-stem dead after an RTA (MLC). A distressed relative pressures the team to rush organ retrieval without waiting for full authorization committee/documentation formalities, while a local journalist calls asking for the donor’s name and medical details. One junior staff member realizes the pre-transfer checklist missed a timestamp.',
      steps: [
        { label: 'Layer 1 · Rights, Consent & Transplant Law (Unit II)', content: 'Pause retrieval until lawful criteria are satisfied: confirm independent brain-stem death certification, verify documented prior/family consent free from coercion, ensure zero commercial inducement under THOTA, and keep allocation strictly on the objective medical waitlist (Justice).' },
        { label: 'Layer 2 · Confidentiality & Controlled Release (Units I & III)', content: 'Politely refuse the journalist’s request without confirming admission, identity, or organ-donation status. Maintain strict donor–recipient anonymity and log the unauthorized inquiry.' },
        { label: 'Layer 3 · MLC Documentation & Chain of Custody (Unit III)', content: 'Apply A-C-T-I-O-N: record exact brain-death test times, consent signatures, and police/MLC intimation. Correct the missed timestamp transparently with a dated, initialed addendum — NEVER backdate or alter originals.' },
        { label: 'Layer 4 · Accountability & Protocol Defense (Unit IV)', content: 'Acknowledge the checklist gap honestly via an incident report, trigger supervisor/ethics committee review before retrieval, and update handover protocols to prevent repeat near-misses. Document every justification.' }
      ]
    },
    {
      id: 'case-20',
      label: 'Q20 · Consent Audit',
      badge: 'Unit II · 20 Marks · HOT',
      title: 'The Rushed Contrast-CT Consent Form',
      prompt: 'A 62-year-old anxious patient is handed a dense English contrast-CT consent form 2 minutes before being wheeled into the scanner. He speaks limited English, was not told about mild/severe contrast reactions or non-contrast alternatives, and his son says “just sign, doctor knows best.” He signs.',
      steps: [
        { label: 'Box 1 · Facts & Core Clash', content: 'A signed form exists, creating the illusion of consent. The clash is between workflow speed/family paternalism and true patient autonomy.' },
        { label: 'Box 2 · 5-Gate Validity Audit', content: 'Gate 1 (Capacity): intact. Gate 2 (Disclosure): FAILED — no risks/alternatives explained. Gate 3 (Understanding): FAILED — language barrier, no teach-back. Gate 4 (Voluntariness): COMPROMISED — rushed + family pressure. Gate 5 (Authorization): signature is legally weak.' },
        { label: 'Box 3 · Ethical & Legal Rule', content: 'Consent is a communication process, not a signature. Proceeding on invalid consent breaches Autonomy and Non-Maleficence (risk of unscreened reaction) and exposes the team to legal liability.' },
        { label: 'Box 4 · Proper Action & Defense', content: 'Pause the scan. Provide plain-language explanation in the patient’s preferred language, ask about allergies/renal history/alternatives, use teach-back without pressure, obtain fresh informed authorization, and document counseling.' }
      ]
    },
    {
      id: 'case-7',
      label: 'Q7 & Q28 · Privacy Gate',
      badge: 'Units I & III · 20 Marks · LOT/HOT',
      title: 'Phone Call Demanding an MLC Patient’s Report',
      prompt: 'Someone claiming to be a patient’s employer calls the radiology desk demanding to know whether the patient was admitted after a road accident and asks for a photo of the X-ray report on WhatsApp.',
      steps: [
        { label: 'Box 1 · Facts & Core Clash', content: 'An unverified external party requests sensitive clinical/MLC information over an insecure channel (WhatsApp) without patient consent.' },
        { label: 'Box 2 · Ethical Principles', content: 'Confidentiality, Autonomy, and Fiduciary Trust directly prohibit casual disclosure; Inversion warns that leaks cause job loss, stigma, and distrust.' },
        { label: 'Box 3 · Legal Gate Check', content: 'Is caller the verified patient? No. Written patient consent? No. Court order or statutory mandate? No. Therefore, disclosure is strictly UNAUTHORIZED (privileged communication applies).' },
        { label: 'Box 4 · Exact Action & Log', content: 'Politely refuse without even confirming whether the patient is in the hospital. Never send patient data over personal WhatsApp. Log caller name/number, time, request, and refusal, and escalate to supervisor/MRO.' }
      ]
    },
    {
      id: 'case-8',
      label: 'Q8 · Negligence vs. Malpractice',
      badge: 'Unit I · 20 Marks · HOT',
      title: 'Preventable Reaction & Record Alteration',
      prompt: 'During a busy shift, a technician skips checking the documented iodine-contrast allergy flag, causing severe anaphylaxis. Panicked afterward, a staff member tries to quietly edit the screening sheet to tick “No allergy history.”',
      steps: [
        { label: 'Box 1 · Separate the Two Acts', content: 'Act A (skipping allergy check) = unintentional careless lapse → Medical Negligence. Act B (altering the screening sheet) = intentional falsification → Malpractice / unethical misconduct.' },
        { label: 'Box 2 · Run the 4 Ds on Act A', content: 'Duty existed (patient in care) → Dereliction (breached allergy-check SOP) → Direct causation (contrast triggered anaphylaxis) → Damages (acute life-threatening harm).' },
        { label: 'Box 3 · Ethical & Legal Concerns', content: 'Breaches Non-Maleficence, Competence, Honesty, Integrity, and Trust. Altering records destroys evidentiary integrity and signals fraud in court.' },
        { label: 'Box 4 · Immediate Corrective Path', content: 'Rescue patient first; preserve original unedited records; file an honest incident report; perform open disclosure & RCA; retrain team on mandatory contrast safety checklists.' }
      ]
    },
    {
      id: 'case-37',
      label: 'Q37 & Q38 · Swiss Cheese',
      badge: 'Unit IV · 20 Marks · LOT/HOT',
      title: 'Catching a Wrong-Patient Imaging Mix-Up',
      prompt: 'Two patients with similar names wait for pelvic imaging. A porter brings the wrong patient to the CT room. At the scanner console, the technologist performs the 2-identifier check (full name + DOB/MRN) and realizes the mismatch before any radiation is delivered.',
      steps: [
        { label: 'Box 1 · Classify the Event', content: 'This is a Near-Miss — an error that occurred in the workflow but was caught BEFORE reaching the patient, resulting in zero harm.' },
        { label: 'Box 2 · Swiss Cheese Analysis', content: 'Layer 1 (porter handover) had a hole (similar names). Layer 2 (standardized 2-identifier console check) intercepted the hazard and stopped a Sentinel Event (wrong-patient radiation dose).' },
        { label: 'Box 3 · Accountability Mindset', content: 'Do NOT hide it because “nothing bad happened.” Non-punitive near-miss reporting exposes systemic vulnerabilities (e.g., lack of barcode wristbands or unclear staging).' },
        { label: 'Box 4 · System Upgrade', content: 'Log near-miss report, safely swap to the correct patient after re-verification, flag duplicate-name alerts on the RIS worklist, and reinforce 2-identifier checks across shifts.' }
      ]
    },
    {
      id: 'case-40',
      label: 'Q40 · Triple Dilemma',
      badge: 'Unit IV · 20 Marks · HOT',
      title: 'Family Wants Diagnosis Hidden from Competent Adult',
      prompt: 'A CT scan reveals a likely malignancy in a fully alert, competent 48-year-old patient. Her husband privately begs the doctor not to tell her (“she won’t survive the shock”) and asks you to proceed with biopsy consent framed only as a “routine check.”',
      steps: [
        { label: 'Box 1 · Name the Triple Clash', content: 'Conflict between (1) Confidentiality/Family wishes, (2) Truthful Informed Consent & Autonomy, and (3) Professional Responsibility/Honesty.' },
        { label: 'Box 2 · Rank via First Principles', content: 'Safety & Honesty → Competent Patient’s Autonomy & Valid Consent → Confidentiality (information belongs to the patient, not the spouse).' },
        { label: 'Box 3 · Ethical & Legal Rule', content: 'Deceiving a competent adult into a biopsy invalidates consent. Clinicians cannot withhold core diagnosis from the patient solely at a relative’s request.' },
        { label: 'Box 4 · Compassionate Action', content: 'Empathize with the husband’s fear without promising secrecy. Ask the patient directly how much detail she wants to know and who she wants present. Share truthfully, obtain genuine informed consent for biopsy, and document.' }
      ]
    }
  ]
};
