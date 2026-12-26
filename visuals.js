// Custom theme-aware SVG visual diagrams for every single question (Q1–Q50)
// Guarantees 50/50 visual coverage inside Q&A Split Cards and Active Recall Flashcards.

(function () {
  const DEFS = `
    <defs>
      <marker id="va" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-soft)"/>
      </marker>
    </defs>`;

  function box(x, y, w, h, title, sub, fill, stroke) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
      <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 4 : h / 2 + 4)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">${title}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">${sub}</text>` : ''}
    `;
  }

  function arrow(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-soft)" stroke-width="1.5" marker-end="url(#va)"/>`;
  }

  function rowFlow(steps, colors) {
    const n = steps.length;
    const gap = 20;
    const pad = 10;
    const w = Math.floor((640 - pad * 2 - gap * (n - 1)) / n);
    let out = '';
    steps.forEach((s, i) => {
      const x = pad + i * (w + gap);
      const [fill, stroke] = colors[i] || ['var(--bg-elevated)', 'var(--accent)'];
      out += box(x, 18, w, 58, s[0], s[1], fill, stroke);
      if (i < n - 1) out += arrow(x + w + 2, 47, x + w + gap - 2, 47);
    });
    return `<svg viewBox="0 0 640 94" xmlns="http://www.w3.org/2000/svg">${DEFS}${out}</svg>`;
  }

  const TEMPLATES = {
    goals_shield: () => `
      <svg viewBox="0 0 640 112" xmlns="http://www.w3.org/2000/svg">${DEFS}
        ${box(14, 28, 130, 56, 'POWER GAP', 'Clinician ↔ Patient', 'var(--bg-soft)', 'var(--border-strong)')}
        ${arrow(144, 56, 174, 56)}
        ${box(176, 8, 110, 42, 'PROTECT', 'Dignity & safety', 'var(--accent-soft)', 'var(--accent)')}
        ${box(176, 62, 110, 42, 'GUIDE', 'Grey choices', 'var(--purple-soft)', 'var(--purple)')}
        ${box(298, 8, 110, 42, 'TRUST', 'Public faith', 'var(--success-soft)', 'var(--success)')}
        ${box(298, 62, 110, 42, 'RESOLVE', 'Duty conflicts', 'var(--warm-soft)', 'var(--warm)')}
        ${arrow(408, 56, 438, 56)}
        ${box(440, 28, 186, 56, 'MEDICAL ETHICS', 'Moral operating system', 'var(--bg-elevated)', 'var(--accent)')}
      </svg>`,

    principles: () => `
      <svg viewBox="0 0 640 154" xmlns="http://www.w3.org/2000/svg">${DEFS}
        <line x1="320" y1="38" x2="320" y2="116" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="170" y1="77" x2="470" y2="77" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 3"/>
        ${box(225, 6, 190, 42, 'BENEFICENCE', 'Actively do good', 'var(--success-soft)', 'var(--success)')}
        ${box(225, 106, 190, 42, 'JUSTICE', 'Fairness & scarce resources', 'var(--purple-soft)', 'var(--purple)')}
        ${box(16, 56, 182, 42, 'AUTONOMY', 'Patient’s own choice', 'var(--accent-soft)', 'var(--accent)')}
        ${box(442, 56, 182, 42, 'NON-MALEFICENCE', 'First, do no harm', 'var(--danger-soft)', 'var(--danger)')}
        <circle cx="320" cy="77" r="14" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="320" y="81" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">⚖</text>
      </svg>`,

    pillars: () => `
      <svg viewBox="0 0 640 108" xmlns="http://www.w3.org/2000/svg">${DEFS}
        ${box(12, 8, 616, 26, 'PUBLIC CONTRACT · PROFESSIONAL CODE OF CONDUCT', '', 'var(--accent-soft)', 'var(--accent)')}
        ${box(12, 44, 96, 54, 'Competence', 'Stay trained', 'var(--bg-elevated)', 'var(--border-strong)')}
        ${box(116, 44, 96, 54, 'Welfare', 'Patient first', 'var(--bg-elevated)', 'var(--border-strong)')}
        ${box(220, 44, 96, 54, 'Integrity', 'Honest records', 'var(--bg-elevated)', 'var(--border-strong)')}
        ${box(324, 44, 96, 54, 'Respect', 'Zero bias', 'var(--bg-elevated)', 'var(--border-strong)')}
        ${box(428, 44, 96, 54, 'Privacy', 'Guard data', 'var(--bg-elevated)', 'var(--border-strong)')}
        ${box(532, 44, 96, 54, 'Accountable', 'Own & report', 'var(--bg-elevated)', 'var(--border-strong)')}
      </svg>`,

    circles: () => `
      <svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="320" cy="60" rx="305" ry="54" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.3"/>
        <ellipse cx="320" cy="60" rx="228" ry="43" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1.3"/>
        <ellipse cx="320" cy="60" rx="152" ry="32" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.3"/>
        <ellipse cx="320" cy="60" rx="78" ry="21" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="320" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">1. Patient</text>
        <text x="206" y="64" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text)">2. Clinical</text>
        <text x="434" y="64" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text)">ALARA / Care</text>
        <text x="128" y="64" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text)">3. Team</text>
        <text x="512" y="64" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text)">No Kickbacks</text>
        <text x="54" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text)">4. Law</text>
        <text x="586" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text)">Society</text>
      </svg>`,

    inversion: () => rowFlow(
      [['Privacy Breach', 'Leak occurs'], ['Patient Fear', 'Social shame'], ['Hides History', 'Delayed care'], ['Harm & Distrust', 'Wrong dx']],
      [['var(--danger-soft)', 'var(--danger)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--bg-soft)', 'var(--border-strong)'], ['var(--danger-soft)', 'var(--danger)']]
    ),

    four_ds: () => rowFlow(
      [['1. DUTY', 'Care relationship'], ['2. DERELICTION', 'Breach of SOP'], ['3. DIRECT CAUSE', 'Caused injury'], ['4. DAMAGES', 'Actual harm']],
      [['var(--accent-soft)', 'var(--accent)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--danger-soft)', 'var(--danger)']]
    ),

    neg_vs_mal: () => `
      <svg viewBox="0 0 640 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="290" height="92" rx="12" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="1.5"/>
        <text x="159" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">NEGLIGENCE (Broader)</text>
        <text x="159" y="59" text-anchor="middle" font-size="11" fill="var(--text-muted)">Usually unintentional lapse</text>
        <text x="159" y="77" text-anchor="middle" font-size="11" fill="var(--text-muted)">Skipped allergy check in rush</text>
        <text x="159" y="95" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--warm)">Proven via the 4 Ds</text>

        <rect x="336" y="14" width="290" height="92" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
        <text x="481" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">MALPRACTICE (Subset)</text>
        <text x="481" y="59" text-anchor="middle" font-size="11" fill="var(--text-muted)">Professional / gross / willful</text>
        <text x="481" y="77" text-anchor="middle" font-size="11" fill="var(--text-muted)">Chart tampering · fraud</text>
        <text x="481" y="95" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--danger)">Licensed-duty breach</text>

        <text x="320" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-soft)">vs</text>
      </svg>`,

    unauth_script: () => rowFlow(
      [['1. VERIFY', 'ID & authority'], ['2. CHECK LAW', '4 exceptions only'], ['3. REFUSE', 'Don’t confirm stay'], ['4. LOG', 'Inform MRO']],
      [['var(--bg-soft)', 'var(--border-strong)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--danger-soft)', 'var(--danger)'], ['var(--success-soft)', 'var(--success)']]
    ),

    drug_chain: () => rowFlow(
      [['Irrational Rx', 'Overuse/kickback'], ['1st Order', 'Cost & pill load'], ['2nd Order', 'ADR + Superbugs'], ['Broken Ethics', 'Justice & trust']],
      [['var(--warm-soft)', 'var(--warm)'], ['var(--bg-soft)', 'var(--border-strong)'], ['var(--danger-soft)', 'var(--danger)'], ['var(--purple-soft)', 'var(--purple)']]
    ),

    tiebreaker: () => rowFlow(
      [['1. SAFETY', 'Stop harm first'], ['2. LAW', 'Check exceptions'], ['3. MIN HARM', 'Proportional'], ['4. DOCUMENT', 'Escalate & log']],
      [['var(--danger-soft)', 'var(--danger)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--success-soft)', 'var(--success)']]
    ),

    consent_gates: () => rowFlow(
      [['1. Capacity', 'Can decide'], ['2. Disclose', 'Risks & alts'], ['3. Understand', 'Teach-back'], ['4. Voluntary', 'No pressure'], ['5. Authorize', 'Logged']],
      [['var(--accent-soft)', 'var(--accent)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--success-soft)', 'var(--success)']]
    ),

    rights_buckets: () => `
      <svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
        ${box(12, 14, 196, 72, '1. INFO & CHOICE', 'Consent · Refusal · Records', 'var(--accent-soft)', 'var(--accent)')}
        ${box(222, 14, 196, 72, '2. SAFETY & QUALITY', 'Emergency care · Standards', 'var(--success-soft)', 'var(--success)')}
        ${box(432, 14, 196, 72, '3. DIGNITY & PRIVACY', 'Confidentiality · Chaperone', 'var(--purple-soft)', 'var(--purple)')}
      </svg>`,

    hesitant_script: () => rowFlow(
      [['1. PAUSE', 'Zero rush'], ['2. EXPLORE', 'Ask real fear'], ['3. RE-EXPLAIN', 'Risks + alts'], ['4. TEACH-BACK', 'Verify grasp'], ['5. HONOR', 'Log choice']],
      [['var(--warm-soft)', 'var(--warm)'], ['var(--bg-soft)', 'var(--border-strong)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--success-soft)', 'var(--success)']]
    ),

    euthanasia_spectrum: () => `
      <svg viewBox="0 0 640 104" xmlns="http://www.w3.org/2000/svg">
        ${box(12, 14, 196, 74, 'ACTIVE EUTHANASIA', 'Deliberate act → Illegal', 'var(--danger-soft)', 'var(--danger)')}
        ${box(222, 14, 196, 74, 'PASSIVE EUTHANASIA', 'Withdraw futile support · Law', 'var(--warm-soft)', 'var(--warm)')}
        ${box(432, 14, 196, 74, 'PALLIATIVE CARE', 'Comfort & pain relief · Duty', 'var(--success-soft)', 'var(--success)')}
      </svg>`,

    organ_hub: () => `
      <svg viewBox="0 0 640 118" xmlns="http://www.w3.org/2000/svg">${DEFS}
        ${box(224, 34, 192, 50, 'ORGAN SCARCITY', 'High exploitation risk', 'var(--warm-soft)', 'var(--warm)')}
        ${box(12, 8, 178, 44, 'NO ORGAN SALE', 'THOTA strict ban', 'var(--danger-soft)', 'var(--danger)')}
        ${box(12, 66, 178, 44, 'DONOR CONSENT', 'Uncoerced + committee', 'var(--accent-soft)', 'var(--accent)')}
        ${box(450, 8, 178, 44, 'BRAIN-STEM DEATH', 'Strict board criteria', 'var(--purple-soft)', 'var(--purple)')}
        ${box(450, 66, 178, 44, 'FAIR WAITLIST', 'Justice + anonymity', 'var(--success-soft)', 'var(--success)')}
        ${arrow(224, 48, 192, 34)}${arrow(224, 70, 192, 86)}${arrow(416, 48, 448, 34)}${arrow(416, 70, 448, 86)}
      </svg>`,

    mlc_flow: () => rowFlow(
      [['TRAIT-P Case', 'Doctor flags MLC'], ['MLC Register', 'No. + police note'], ['Wound / Notes', 'Obj. measurements'], ['Archive Safely', 'Years-later proof']],
      [['var(--warm-soft)', 'var(--warm)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--success-soft)', 'var(--success)']]
    ),

    action_strip: () => rowFlow(
      [['A · Accurate', 'Facts only'], ['C · Complete', 'No blanks'], ['T · Timely', 'Date + time'], ['I · Intact', 'No whitener'], ['O · Origin', 'Custody'], ['N · Named', 'Signed']],
      [['var(--accent-soft)', 'var(--accent)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--danger-soft)', 'var(--danger)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--success-soft)', 'var(--success)']]
    ),

    ownership_split: () => `
      <svg viewBox="0 0 640 108" xmlns="http://www.w3.org/2000/svg">
        ${box(16, 14, 286, 80, 'PHYSICAL / DIGITAL CONTAINER', 'Original chart · film · server → HOSPITAL', 'var(--bg-soft)', 'var(--border-strong)')}
        ${box(338, 14, 286, 80, 'HEALTH INFORMATION INSIDE', 'Access · copies · sharing right → PATIENT', 'var(--accent-soft)', 'var(--accent)')}
        <text x="320" y="59" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text-soft)">|</text>
      </svg>`,

    release_gate: () => rowFlow(
      [['Info Request', 'Verify ID'], ['1. Patient?', 'Give copies'], ['2. Consent?', 'Min. needed'], ['3. Court/Law?', 'Else REFUSE']],
      [['var(--bg-soft)', 'var(--border-strong)'], ['var(--success-soft)', 'var(--success)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--danger-soft)', 'var(--danger)']]
    ),

    risk_ripple: () => rowFlow(
      [['Unauthorized Leak', 'Privacy broken'], ['Patient Zone', 'Stigma & harm'], ['Clinician Zone', 'Suit & license'], ['Hospital Zone', 'Trust & fines']],
      [['var(--danger-soft)', 'var(--danger)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--danger-soft)', 'var(--danger)']]
    ),

    three_shields: () => `
      <svg viewBox="0 0 640 104" xmlns="http://www.w3.org/2000/svg">
        ${box(12, 14, 196, 74, 'SHIELD 1 · RECORDS', 'Proves care years later', 'var(--accent-soft)', 'var(--accent)')}
        ${box(222, 14, 196, 74, 'SHIELD 2 · PRIVACY', 'Protects honest trust', 'var(--purple-soft)', 'var(--purple)')}
        ${box(432, 14, 196, 74, 'SHIELD 3 · RELEASE', 'Stops unlawful leaks', 'var(--success-soft)', 'var(--success)')}
      </svg>`,

    swiss_cheese: () => rowFlow(
      [['HAZARD', 'ID / allergy slip'], ['Layer 1 · SOP', '2-ID check'], ['Layer 2 · List', 'Pre-scan screen'], ['Layer 3 · Stop', 'Near-miss caught']],
      [['var(--warm-soft)', 'var(--warm)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--success-soft)', 'var(--success)']]
    ),

    error_steps: () => rowFlow(
      [['1. Rescue', 'Patient first'], ['2. Report', 'Honest facts'], ['3. Disclose', 'Tell family'], ['4. RCA', 'Find gap'], ['5. Fix SOP', 'Retrain']],
      [['var(--danger-soft)', 'var(--danger)'], ['var(--warm-soft)', 'var(--warm)'], ['var(--accent-soft)', 'var(--accent)'], ['var(--purple-soft)', 'var(--purple)'], ['var(--success-soft)', 'var(--success)']]
    ),

    indemnity_balance: () => `
      <svg viewBox="0 0 640 104" xmlns="http://www.w3.org/2000/svg">
        ${box(12, 14, 196, 74, 'PROTOCOLS', 'Steering Wheel (Prevent)', 'var(--success-soft)', 'var(--success)')}
        ${box(222, 14, 196, 74, 'ACCOUNTABILITY', 'GPS & Correction (Own)', 'var(--accent-soft)', 'var(--accent)')}
        ${box(432, 14, 196, 74, 'INDEMNITY', 'Seatbelt (Residual Risk)', 'var(--warm-soft)', 'var(--warm)')}
      </svg>`,

    four_layer: () => `
      <svg viewBox="0 0 640 132" xmlns="http://www.w3.org/2000/svg">
        ${box(16, 6, 608, 26, 'LAYER 1 · RIGHTS, CONSENT & TRANSPLANT LAW (Unit II)', '', 'var(--accent-soft)', 'var(--accent)')}
        ${box(16, 37, 608, 26, 'LAYER 2 · PRIVACY, PRIVILEGE & CONTROLLED RELEASE (Units I & III)', '', 'var(--purple-soft)', 'var(--purple)')}
        ${box(16, 68, 608, 26, 'LAYER 3 · A-C-T-I-O-N DOCS, MLC & RETENTION (Unit III)', '', 'var(--bg-soft)', 'var(--border-strong)')}
        ${box(16, 99, 608, 26, 'LAYER 4 · ACCOUNTABILITY, PROTOCOLS & INDEMNITY (Units I & IV)', '', 'var(--warm-soft)', 'var(--warm)')}
      </svg>`
  };

  const MAP = {
    1: ['goals_shield', 'Power gap → 4 goals of medical ethics'],
    2: ['principles', '4-Principle Cross (Beauchamp & Childress)'],
    3: ['pillars', '6 Pillars of a Professional Code of Conduct'],
    4: ['circles', '4 Expanding Circles of ethical scope'],
    5: ['inversion', 'Inversion Loop: why privacy enables diagnosis'],
    6: ['neg_vs_mal', 'Negligence (broader) vs. Malpractice (subset)'],
    7: ['unauth_script', '4-step response to unauthorized requests'],
    8: ['four_ds', 'Run all 4 Ds before calling it negligence'],
    9: ['drug_chain', '2nd-order damage chain of irrational therapy'],
    10: ['tiebreaker', 'Ordered conflict tie-breaker in a Code'],
    11: ['consent_gates', 'Consent = 5-gate process, not just a signature'],
    12: ['rights_buckets', '3 recall buckets for major patient rights'],
    13: ['euthanasia_spectrum', 'Cure shifts to comfort, pain relief & dignity'],
    14: ['consent_gates', '5 gates that protect autonomy & clinical safety'],
    15: ['euthanasia_spectrum', 'Active vs. Passive vs. Palliative spectrum'],
    16: ['organ_hub', 'Scarcity safeguards around organ transplantation'],
    17: ['hesitant_script', '5-step script for a hesitant patient'],
    18: ['euthanasia_spectrum', 'Terminal rights: comfort, living will & safeguards'],
    19: ['organ_hub', 'Stakeholder & THOTA legal safeguards'],
    20: ['consent_gates', 'Audit all 5 gates to verify real autonomy'],
    21: ['mlc_flow', 'How clinical medicine meets law in an MLC'],
    22: ['mlc_flow', 'TRAIT-P categories flagged as MLCs'],
    23: ['mlc_flow', 'Core chronological MLC record trail'],
    24: ['action_strip', 'Records treat today & prove truth years later'],
    25: ['ownership_split', 'Hospital owns container · Patient owns access'],
    26: ['release_gate', 'Privileged communication & 4 narrow exceptions'],
    27: ['action_strip', 'A-C-T-I-O-N documentation reliability checklist'],
    28: ['release_gate', '3-gate decision flow for medical info requests'],
    29: ['risk_ripple', '3 risk zones hit by unauthorized disclosure'],
    30: ['three_shields', '3-shield mutual protection for patient & clinician'],
    31: ['error_steps', 'Accountability loop: own, explain, correct'],
    32: ['indemnity_balance', 'Indemnity covers residual legal/financial risk'],
    33: ['swiss_cheese', 'Protocols take safety out of tired memory'],
    34: ['error_steps', 'Accountability prevents cover-ups & repeat harm'],
    35: ['swiss_cheese', 'Near-miss caught early prevents sentinel event'],
    36: ['consent_gates', 'Informed consent as daily ethical accountability'],
    37: ['error_steps', '5-step response after a preventable error'],
    38: ['swiss_cheese', 'Layered checks intercepting a clinical hazard'],
    39: ['indemnity_balance', 'Seatbelt vs. steering wheel (moral hazard check)'],
    40: ['four_layer', '4-Box / 4-Layer ranking for triple dilemmas'],
    41: ['neg_vs_mal', 'Negligence vs. Malpractice quick contrast'],
    42: ['drug_chain', 'WHO 5-Rights vs. ADR, AMR & kickback harms'],
    43: ['rights_buckets', 'Autonomy & consent rights grouped cleanly'],
    44: ['euthanasia_spectrum', 'Terminal care & euthanasia decision spectrum'],
    45: ['release_gate', 'Privacy + privilege + controlled release gate'],
    46: ['mlc_flow', 'Proper MLC retention protects future trials'],
    47: ['four_ds', '4 Ds → separate fault → rights broken → remedy'],
    48: ['risk_ripple', 'MLC breach ripple across all 3 risk zones'],
    49: ['indemnity_balance', 'Proactive protocols + reactive indemnity'],
    50: ['four_layer', 'Full 4-Layer Stack for Q50 grand scenarios']
  };

  window.getQuestionVisual = function (qNum) {
    const entry = MAP[qNum] || ['four_layer', 'Core visual framework'];
    const svgFn = TEMPLATES[entry[0]] || TEMPLATES.four_layer;
    return {
      svg: svgFn(),
      caption: entry[1]
    };
  };
})();
