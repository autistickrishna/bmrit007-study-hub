// Complete ergonomic enrichment for all 6 scenarios in the 20-Mark Case Lab.
// Adds full-length 20-mark model exam answers, 20-mark rubrics, VC teaching notes, and legal/protocol anchors.

window.CASELAB_NOTES = {
  'case-50': {
    visualQ: 50,
    principles: ['Autonomy & Valid Consent', 'Justice (Fair Allocation)', 'Confidentiality', 'Accountability'],
    lawRef: 'THOTA (Transplantation of Human Organs & Tissues Act), Brain-Stem Death Certification Board, MLC Intimation & A-C-T-I-O-N Records',
    vcSay: '“Walk her top to bottom through the 4 Layers: pause retrieval until law is met, shut down the journalist without confirming identity, fix the timestamp transparently (never backdate), and file the checklist gap honestly.”',
    rubric: [
      '4 marks — Pause retrieval + verify brain-stem death, THOTA & uncoerced consent',
      '4 marks — Block journalist, maintain donor/recipient anonymity & log call',
      '4 marks — A-C-T-I-O-N documentation + dated addendum (zero backdating)',
      '4 marks — Incident report for missed timestamp + ethics committee escalation',
      '4 marks — Clear structured justification tying all 5 syllabus pillars together'
    ],
    modelAnswer: `1. Immediate Clinical & Legal Position (Rights, Consent & Organ Law — Unit II):
Retrieval MUST be paused until all statutory and ethical safeguards are fulfilled. Under India’s THOTA framework, deceased organ donation after an RTA (MLC) requires: (a) formal, independent brain-stem death certification by the authorized medical board; (b) documented prior donor consent or uncoerced informed consent from the lawful next-of-kin after empathetic counseling; (c) strict verification of non-commerciality (no payment or inducement); and (d) allocation solely through the objective medical waitlist based on compatibility and urgency — never external pressure.

2. Confidentiality & Controlled Release (Units I & III):
The journalist’s phone call is an unauthorized third-party request. Staff must politely refuse to share ANY information — without even confirming whether the patient is admitted, deceased, or an organ donor. Donor and recipient identities must remain strictly anonymous to protect families from harassment, stigma, or coercion. The call details (name, number, time, refusal) must be logged and reported to the Medical Records Officer (MRO) / supervisor.

3. Medico-Legal Documentation & Integrity (Unit III):
Because this is an RTA medico-legal case, every record must obey A-C-T-I-O-N: accurate facts, complete entries, exact timestamps, intact integrity, chain of custody, and signed attribution. Police/MLC intimation records must be complete. For the missed pre-transfer checklist timestamp, staff must NEVER backdate or alter the original record; instead, make a transparent, single-line dated and initialed addendum noting the actual time of recording.

4. Professional Accountability & System Defense (Units I & IV):
The junior staff member acted responsibly by flagging the gap early. An honest internal incident report should be submitted, senior leadership and the hospital ethics/transplant committee should review the file before proceeding, and handover checklists should be updated (e.g., mandatory hard-stop digital timestamps) so the same near-miss cannot repeat.

Conclusion: Speed must never override legality, dignity, or documentation integrity. Fulfilling all 4 layers simultaneously protects the donor, the recipient, the families, the integrity of organ transplantation, and the healthcare team.`
  },

  'case-20': {
    visualQ: 20,
    principles: ['Patient Autonomy', 'Non-Maleficence', 'Beneficence', 'Fiduciary Integrity'],
    lawRef: '5-Gate Informed Consent Standard · Patient Rights Charter (Info, Refusal & Plain Language)',
    vcSay: '“Point at the signed paper and ask her: ‘Does this signature count?’ Then walk Gate 1 to Gate 5 — she’ll instantly see why Gates 2, 3, and 4 all failed.”',
    rubric: [
      '4 marks — Frame the core conflict (workflow rush + family pressure vs. autonomy)',
      '6 marks — Explicitly audit all 5 Gates (Pass / Fail / Compromised)',
      '5 marks — State ethical & legal consequences of proceeding on invalid consent',
      '5 marks — Concrete remediation script (pause, plain language, teach-back, log)'
    ],
    modelAnswer: `1. Core Ethical Tension:
A signature exists on paper, creating a false appearance of consent. However, informed consent is a communication process, not a form. Proceeding on rushed paperwork subordinates the patient’s autonomy to scanner workflow speed and family paternalism.

2. Systematic 5-Gate Consent Audit:
• Gate 1 — Capacity: PASS. The patient is a conscious, competent 62-year-old adult.
• Gate 2 — Disclosure: FAIL. Contrast reaction risks (mild to severe anaphylaxis), renal considerations, non-contrast alternatives, and consequences of declining were omitted.
• Gate 3 — Understanding: FAIL. Dense English medical jargon created a language barrier, with zero teach-back verification.
• Gate 4 — Voluntariness: COMPROMISED. Two-minute time pressure plus the son’s instruction (“just sign, doctor knows best”) undermined free, uncoerced decision-making.
• Gate 5 — Authorization: INVALID. Because Gates 2, 3, and 4 failed, the signature lacks genuine legal and ethical validity.

3. Ethical & Legal Consequences:
Proceeding breaches Autonomy and Non-Maleficence (risking an unscreened severe contrast reaction or acute kidney injury) and exposes the team and hospital to complaints, negligence claims, or unauthorized-procedure liability.

4. Correct Clinical Action Plan:
Pause the CT scan immediately. Bring a neutral interpreter or use the patient’s preferred language. Clearly explain purpose, contrast benefits, risks, alternatives (e.g., non-contrast CT / ultrasound / MRI), and screening questions (allergies, asthma, kidney function). Confirm comprehension via teach-back (“Could you tell me in your own words what this scan involves?”). Respect the patient’s own unpressured decision — consent, delay, or refuse — obtain a fresh valid authorization, and document the entire counseling exchange.`
  },

  'case-7': {
    visualQ: 28,
    principles: ['Confidentiality', 'Privileged Communication', 'Trust', 'Non-Maleficence'],
    lawRef: '3-Gate Controlled Release Protocol · MLC Privacy Safeguards · Institutional Information Security SOP',
    vcSay: '“Test her live: ‘Can you say yes, he’s in our hospital?’ Wait for her answer — then remind her that confirming admission alone already leaks medical info!”',
    rubric: [
      '4 marks — Identify unauthorized requester + insecure channel (WhatsApp) + MLC sensitivity',
      '6 marks — Run the 3-Gate Release Decision Check (Patient / Consent / Court Order)',
      '5 marks — Apply exact refusal steps (neutral tone, do not confirm admission, log)',
      '5 marks — Explain ethical & legal risks of leaking (Patient, Clinician, Hospital)'
    ],
    modelAnswer: `1. Assessment of the Request:
An unverified external caller claiming to be an employer is demanding admission status and an MLC patient’s X-ray report via an insecure personal messaging app (WhatsApp). Releasing this would violate confidentiality, privileged communication, and data-security rules.

2. 3-Gate Controlled Release Decision Check:
• Gate 1 — Is the requester the verified patient? NO.
• Gate 2 — Is there explicit, specific written patient consent for this employer and report? NO.
• Gate 3 — Is there a valid court order or mandatory statutory reporting duty (e.g., police/MLC legal authority with formal requisition)? NO.
Decision: STRICTLY REFUSE disclosure.

3. Proper Action Protocol:
(a) Remain polite, firm, and neutral — cite hospital privacy policy.
(b) Do NOT confirm or deny whether the patient is admitted, treated, or involved in an MLC.
(c) Never photograph or transmit patient records over personal WhatsApp.
(d) Record the incident in the inquiry log (caller name, phone number, timestamp, requested info, refusal given) and escalate immediately to the supervisor / Medical Records Officer (MRO).

4. Risk Evaluation (Why This Matters):
An unauthorized leak harms all three zones: the Patient (employment discrimination, stigma, distress, broken trust), the Clinician (civil damages, disciplinary license action, statutory penalties), and the Hospital (vicarious liability, reputational collapse, loss of accreditation).`
  },

  'case-8': {
    visualQ: 8,
    principles: ['Non-Maleficence', 'Competence', 'Honesty & Integrity', 'Accountability'],
    lawRef: '4 Ds of Medical Negligence · A-C-T-I-O-N Record Integrity · Incident Reporting & RCA',
    vcSay: '“This is the cleanest example in the whole course: Act 1 (skipping the allergy check) is negligence. Act 2 (quietly changing the chart) turns a mistake into malpractice.”',
    rubric: [
      '5 marks — Clearly separate Act A (negligence) from Act B (malpractice/falsification)',
      '5 marks — Run all 4 Ds explicitly on Act A (Duty, Dereliction, Direct Cause, Damages)',
      '5 marks — Identify all ethical & legal concerns (safety, integrity, fraud in court)',
      '5 marks — Proper post-event action (rescue first, preserve records, report, disclose, RCA)'
    ],
    modelAnswer: `1. Distinguishing the Two Separate Acts:
• Act A — Skipping the documented iodine-contrast allergy check during a rush: An unintentional lapse below the reasonable standard of care → Medical Negligence.
• Act B — Quietly altering the screening sheet afterward to mark “No allergy history”: An intentional falsification of clinical evidence → Malpractice and serious ethical misconduct.

2. Applying the 4 Ds to Act A (Negligence):
• Duty: Established the moment the patient was placed under the imaging team’s care.
• Dereliction (Breach): Failed to execute the mandatory pre-contrast allergy screening protocol.
• Direct Causation: Administering contrast directly triggered severe anaphylaxis.
• Damages: Actual acute life-threatening injury requiring emergency intervention (and potential ongoing harm).

3. Ethical & Legal Concerns:
Act A violates Non-Maleficence and Competence. Act B destroys Honesty, Integrity, and Fiduciary Trust — and in legal proceedings, tampering with a medical record destroys credibility, implies guilt/fraud, removes defensibility, and dramatically worsens disciplinary and legal penalties (often excluded by indemnity insurance).

4. Proper Corrective & Accountable Response:
(1) Stabilize and treat the patient immediately (rescue overrides everything).
(2) Freeze and preserve ALL original, unedited records (stop any further tampering).
(3) File an objective, honest internal incident report documenting both the missed check and the attempted alteration.
(4) Conduct empathetic open disclosure to the patient/family per policy.
(5) Complete Root Cause Analysis (RCA) and reinforce mandatory hard-stop contrast safety checklists and staff retraining.`
  },

  'case-37': {
    visualQ: 35,
    principles: ['Non-Maleficence', 'Professional Accountability', 'System Safety', 'Just Culture'],
    lawRef: 'Swiss Cheese Model · Standardized 2-Identifier Protocol · Non-Punitive Near-Miss Reporting',
    vcSay: '“Remind her: just because nothing bad happened doesn’t mean you stay quiet. A near-miss is a free alarm bell telling you where the next accident is hiding.”',
    rubric: [
      '4 marks — Correctly classify event as a Near-Miss (zero patient harm)',
      '6 marks — Explain via Swiss Cheese Model (Layer 1 hole vs. Layer 2 interception)',
      '5 marks — Justify why near-miss MUST be reported non-punitively',
      '5 marks — Concrete protocol/system upgrades to prevent recurrence'
    ],
    modelAnswer: `1. Event Classification:
This is a classic Near-Miss — an error entered the clinical workflow (wrong patient transported to the CT room) but was intercepted BEFORE reaching the patient, resulting in zero radiation exposure or harm.

2. Swiss Cheese System Analysis:
• Hazard: Two waiting patients with similar names.
• Layer 1 (Transport/Handover): Had a “hole” — porter relied on partial name recall instead of two identifiers.
• Layer 2 (Scanner Console 2-ID Check): The standardized protocol (verifying full name + DOB/MRN) acted as an intact defense layer, catching the mismatch before exposure.
• Outcome: A potential Sentinel Event (wrong-patient radiation dose and misdiagnosis/wrong treatment plan) was converted into a zero-harm Near-Miss.

3. Why Honest Reporting Matters (Accountability):
Staff must NOT dismiss this as “no harm, no foul.” Near-misses are free warnings revealing latent system flaws (similar names, missing wristbands, rushed handovers). Non-punitive reporting builds a Just Culture where teams surface risks early instead of hiding them until a patient gets hurt.

4. System-Level Redesign & Action:
(a) Re-verify and bring the correct patient safely for imaging.
(b) Submit an objective near-miss report without blame-shifting.
(c) Add duplicate-name warning flags to the RIS worklist, enforce barcode wristband scanning, and reinforce the mandatory 2-identifier pause across all shifts and porters.`
  },

  'case-40': {
    visualQ: 40,
    principles: ['Autonomy', 'Truthful Informed Consent', 'Confidentiality', 'Professional Integrity'],
    lawRef: 'Competent Adult Right to Information · Prohibition on Deceptive Consent · 4-Box Conflict Solver',
    vcSay: '“This happens all the time in Indian hospitals. Teach her the compassionate middle path: respect the husband’s love and fear, but NEVER lie to a sharp, competent patient.”',
    rubric: [
      '4 marks — Box 1: Name the exact triple clash (family secrecy vs. consent vs. honesty)',
      '5 marks — Box 2: Rank duties logically using first principles',
      '5 marks — Box 3: Explain why deceptive “routine check” consent is legally invalid',
      '6 marks — Box 4: Compassionate, step-by-step communication + documentation plan'
    ],
    modelAnswer: `1. Box 1 — Name the Triple Clash:
The clinician faces competing pressures between: (a) the spouse’s request for secrecy/confidentiality, (b) the competent adult patient’s right to truthful disclosure and valid informed consent, and (c) the clinician’s professional duty of honesty and integrity.

2. Box 2 — Rank via First Principles:
Clinical Honesty & Safety → Competent Patient’s Autonomy & Valid Informed Consent → Respectful Family Support. Crucially, medical confidentiality belongs to the PATIENT, not the spouse — so a relative cannot invoke privacy to hide the patient’s own diagnosis from her.

3. Box 3 — Ethical & Legal Guardrails:
Obtaining biopsy consent disguised as a “routine check” constitutes deception. It invalidates Gates 2, 3, and 4 of Informed Consent, breaches Autonomy and Fiduciary Trust, destroys the doctor–patient relationship once the truth emerges, and creates serious medico-legal liability.

4. Box 4 — Compassionate Course of Action:
(a) Empathize privately with the husband’s fear and grief — acknowledge his care, while gently explaining why you cannot deceive a competent adult.
(b) Meet the patient privately (or ask whom she wants present) and ask open-endedly how much detail she wants to know about her results.
(c) Deliver the likely findings clearly, gently, and truthfully with emotional support; explain biopsy purpose, risks, benefits, and alternatives.
(d) Obtain genuine, uncoerced informed consent (or respect refusal), offer psycho-oncology/counseling support, and document every discussion objectively.`
  }
};
