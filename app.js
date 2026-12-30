(function () {
  const DATA = window.STUDY_DATA;
  const STORAGE_KEY = 'bmrit007_mastered_v1';
  const THEME_KEY = 'bmrit007_theme_v1';
  const TEACH_KEY = 'bmrit007_teach_v1';

  let state = {
    view: 'home',
    teachMode: localStorage.getItem(TEACH_KEY) === '1',
    mastered: loadMastered(),
    expandedQ: new Set(DATA.questions.map(q => q.n)),
    qFilters: { unit: 'all', btl: 'all', marks: 'all', status: 'all' },
    activeCaseId: DATA.caseLab[0].id,
    revealedSteps: new Set(DATA.caseLab.flatMap(c => c.steps.map((_, i) => `${c.id}-${i}`))),
    flash: { unit: 'all', onlyUnmastered: false, deck: [], index: 0, flipped: false }
  };

  function loadMastered() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveMastered() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.mastered]));
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = DATA.questions.length;
    const count = state.mastered.size;
    const pct = Math.round((count / total) * 100);
    document.getElementById('progress-pct').textContent = pct + '%';
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-meta').textContent = `${count} of ${total} questions mastered`;

    // Update per-unit mini progress bars in sidebar
    for (let u = 1; u <= 5; u++) {
      const btn = document.querySelector(`.nav-item[data-view="unit-${u}"]`);
      if (!btn) continue;
      let fill = btn.querySelector('.nav-mini-fill');
      if (!fill) {
        const co = btn.querySelector('.nav-co');
        const bar = document.createElement('span');
        bar.className = 'nav-mini-bar';
        fill = document.createElement('span');
        fill.className = 'nav-mini-fill';
        bar.appendChild(fill);
        btn.insertBefore(bar, co);
      }
      const unitQs = DATA.questions.filter(q => q.unit === u);
      const done = unitQs.filter(q => state.mastered.has(q.n)).length;
      fill.style.width = Math.round((done / unitQs.length) * 100) + '%';
    }
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
    localStorage.setItem(THEME_KEY, theme);
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // VC Teach Mode toggle
  function applyTeachMode(enabled) {
    state.teachMode = enabled;
    document.body.classList.toggle('teach-mode', enabled);
    const btn = document.getElementById('teach-toggle');
    if (btn) btn.setAttribute('aria-pressed', String(enabled));
    localStorage.setItem(TEACH_KEY, enabled ? '1' : '0');
  }
  applyTeachMode(state.teachMode);

  document.getElementById('teach-toggle').addEventListener('click', () => {
    applyTeachMode(!state.teachMode);
  });

  function renderVCCue(key) {
    const g = DATA.vcGuides && DATA.vcGuides[key];
    if (!g) return '';
    return `
      <div class="vc-cue-box">
        <div>
          <span class="vc-pill">🎙 Say This on VC</span>
          <span class="vc-time">${g.time}</span>
        </div>
        <div class="vc-cue-grid">
          <p class="vc-say">${g.say}</p>
          <div class="vc-ask-card">
            <div class="vc-ask-label">❓ Live Check-In Question</div>
            <p class="vc-ask-q">${g.ask}</p>
          </div>
        </div>
      </div>
    `;
  }

  // Mobile sidebar
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('open');
  });
  backdrop.addEventListener('click', closeSidebar);

  // Navigation
  function navigate(view) {
    state.view = view;
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    document.querySelectorAll('.mbn-btn').forEach(btn => {
      const k = btn.dataset.mbn;
      const isUnitMatch = k === 'units' && view.startsWith('unit-');
      btn.classList.toggle('active', k === view || isUnitMatch);
    });
    if (view === 'flashcards') rebuildFlashDeck();
    render();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.getElementById('nav-list').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (btn) navigate(btn.dataset.view);
  });

  const mbn = document.getElementById('mobile-bottom-nav');
  if (mbn) {
    mbn.addEventListener('click', (e) => {
      const btn = e.target.closest('.mbn-btn');
      if (!btn) return;
      const target = btn.dataset.mbn;
      if (target === 'units') {
        sidebar.classList.add('open');
        backdrop.classList.add('open');
      } else {
        navigate(target);
      }
    });
  }

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (confirm('Reset all mastered question checkmarks?')) {
      state.mastered.clear();
      saveMastered();
      render();
    }
  });

  // SVG Diagrams (Adaptive colors via CSS variables)
  function getDiagramSVG(id) {
    const box = (x, y, w, h, title, sub, fill, stroke) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
      <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 5 : h / 2 + 5)}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text)">${title}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${sub}</text>` : ''}
    `;

    const arrow = (x1, y1, x2, y2) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-soft)" stroke-width="1.8" marker-end="url(#arr)"/>`;

    const defs = `
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-soft)"/>
        </marker>
      </defs>`;

    if (id === 'master') {
      return `<svg viewBox="0 0 780 322" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(230, 12, 320, 52, 'POWER ASYMMETRY', 'Clinician knows more · Patient is vulnerable', 'var(--bg-soft)', 'var(--border-strong)')}
        ${arrow(390, 64, 390, 92)}
        ${box(270, 94, 240, 48, 'TRUST', 'Core currency of healthcare', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(310, 142, 165, 174)}
        ${arrow(470, 142, 615, 174)}
        ${box(20, 176, 290, 52, 'UNIT I · Internal Compass', 'Ethics, Code, Confidentiality, Negligence', 'var(--bg-elevated)', 'var(--accent)')}
        ${box(470, 176, 290, 52, 'UNIT II · Power Boundary', 'Autonomy, Consent, Rights, EOL, Organs', 'var(--bg-elevated)', 'var(--accent)')}
        ${arrow(165, 228, 255, 258)}
        ${arrow(615, 228, 525, 258)}
        ${box(140, 260, 230, 48, 'UNIT III · Objective Memory', 'MLC, Records, Privilege', 'var(--bg-elevated)', 'var(--purple)')}
        ${arrow(370, 284, 410, 284)}
        ${box(410, 260, 230, 48, 'UNIT IV · Safety Net', 'Accountability, Protocols, Indemnity', 'var(--bg-elevated)', 'var(--warm)')}
      </svg>`;
    }

    if (id === 'confidentiality') {
      return `<svg viewBox="0 0 760 150" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(10, 40, 145, 62, 'Privacy Breach', 'Confidentiality lost', 'var(--danger-soft)', 'var(--danger)')}
        ${arrow(155, 71, 195, 71)}
        ${box(197, 40, 145, 62, 'Patient Fear', '& social shame', 'var(--warm-soft)', 'var(--warm)')}
        ${arrow(342, 71, 382, 71)}
        ${box(384, 40, 155, 62, 'Hides Symptoms', 'Delayed / partial history', 'var(--bg-soft)', 'var(--border-strong)')}
        ${arrow(539, 71, 579, 71)}
        ${box(581, 40, 168, 62, 'Misdiagnosis', '& public distrust', 'var(--danger-soft)', 'var(--danger)')}
        <path d="M 665 102 Q 390 148 82 104" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arr)"/>
        <text x="380" y="138" text-anchor="middle" font-size="11" fill="var(--danger)">Destructive feedback loop</text>
      </svg>`;
    }

    if (id === 'consent') {
      return `<svg viewBox="0 0 790 120" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(8, 28, 132, 62, '1. Capacity', 'Able to decide', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(140, 59, 166, 59)}
        ${box(168, 28, 136, 62, '2. Disclosure', 'Risks + alternatives', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(304, 59, 330, 59)}
        ${box(332, 28, 140, 62, '3. Understanding', 'Plain + teach-back', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(472, 59, 498, 59)}
        ${box(500, 28, 136, 62, '4. Voluntariness', 'Zero coercion', 'var(--accent-soft)', 'var(--accent)')}
        ${arrow(636, 59, 662, 59)}
        ${box(664, 28, 118, 62, '5. Authorize', 'Logged consent', 'var(--success-soft)', 'var(--success)')}
      </svg>`;
    }

    if (id === 'release') {
      return `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(14, 78, 145, 60, 'Info Request', 'Verify requester', 'var(--bg-soft)', 'var(--border-strong)')}
        ${arrow(159, 108, 195, 108)}
        ${box(197, 20, 180, 50, '1. Verified Patient?', 'Give COPIES + log', 'var(--success-soft)', 'var(--success)')}
        ${box(197, 83, 180, 50, '2. Written Consent?', 'Minimum needed + log', 'var(--accent-soft)', 'var(--accent)')}
        ${box(197, 146, 180, 50, '3. Court Order / Law?', 'Mandated scope + log', 'var(--purple-soft)', 'var(--purple)')}
        ${arrow(377, 45, 445, 45)}
        ${arrow(377, 108, 445, 108)}
        ${arrow(377, 171, 445, 171)}
        ${box(447, 20, 290, 50, 'AUTHORIZED RELEASE', 'Keep original in hospital custody', 'var(--bg-elevated)', 'var(--success)')}
        ${box(447, 83, 290, 50, 'CONTROLLED RELEASE', 'Document recipient & timestamp', 'var(--bg-elevated)', 'var(--accent)')}
        ${box(447, 146, 290, 50, 'IF ALL 3 ARE “NO” → REFUSE', 'Do not confirm details · Log & escalate', 'var(--danger-soft)', 'var(--danger)')}
      </svg>`;
    }

    if (id === 'swisscheese') {
      return `<svg viewBox="0 0 780 155" xmlns="http://www.w3.org/2000/svg">${defs}
        ${box(10, 44, 130, 62, 'HAZARD', 'Wrong ID / Allergy', 'var(--warm-soft)', 'var(--warm)')}
        ${arrow(140, 75, 174, 75)}
        ${box(176, 30, 130, 90, 'Layer 1', 'SOP / 2-ID Check', 'var(--bg-elevated)', 'var(--accent)')}
        ${arrow(306, 75, 336, 75)}
        ${box(338, 30, 130, 90, 'Layer 2', 'Pre-Scan Checklist', 'var(--bg-elevated)', 'var(--accent)')}
        ${arrow(468, 75, 498, 75)}
        ${box(500, 30, 120, 90, 'Layer 3', 'Team Time-Out', 'var(--bg-elevated)', 'var(--success)')}
        ${arrow(620, 75, 650, 75)}
        ${box(652, 44, 118, 62, 'SENTINEL', 'If all holes align', 'var(--danger-soft)', 'var(--danger)')}
        <text x="403" y="142" text-anchor="middle" font-size="11.5" fill="var(--success)" font-weight="600">Stopped at Layer 1–3 = Near-Miss (Free Safety Warning!)</text>
      </svg>`;
    }

    // Integrated 4-Layer Stack
    return `<svg viewBox="0 0 740 248" xmlns="http://www.w3.org/2000/svg">
      ${box(40, 10, 660, 48, 'LAYER 1 · PATIENT RIGHTS & CONSENT (Unit II)', '5-Gate Consent · Autonomy · Terminal Care · Organ Fairness (THOTA)', 'var(--accent-soft)', 'var(--accent)')}
      ${box(40, 68, 660, 48, 'LAYER 2 · PRIVACY & CONFIDENTIALITY (Units I & III)', 'Privileged Comm. · Anonymity · Controlled Release Gate', 'var(--purple-soft)', 'var(--purple)')}
      ${box(40, 126, 660, 48, 'LAYER 3 · DOCUMENTATION & MLC STATUS (Unit III)', 'A-C-T-I-O-N Rules · Chain of Custody · Retention', 'var(--bg-soft)', 'var(--border-strong)')}
      ${box(40, 184, 660, 48, 'LAYER 4 · ACCOUNTABILITY, PROTOCOLS & INDEMNITY (Units I & IV)', '4-D Negligence Check · Swiss Cheese · Open Disclosure · RCA', 'var(--warm-soft)', 'var(--warm)')}
    </svg>`;
  }

  // Renderers
  const contentEl = document.getElementById('content');

  function render() {
    if (state.view === 'home') return renderHome();
    if (state.view.startsWith('unit-')) return renderUnit(state.view);
    if (state.view === 'questions') return renderQuestions();
    if (state.view === 'caselab') return renderCaseLab();
    if (state.view === 'flashcards') return renderFlashcards();
    if (state.view === 'cheatsheet') return renderCheatSheet();
  }

  function renderHome() {
    const hotCount = DATA.questions.filter(q => q.btl === 'HOT').length;
    const lotCount = DATA.questions.filter(q => q.btl === 'LOT').length;

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">${DATA.course.university} · ${DATA.course.program}</span>
        <h2>Medical Law &amp; Ethics, derived from first principles.</h2>
        <p class="lead">Instead of memorizing 50 disconnected answers, learn <strong>3 root truths</strong>, <strong>1 connected system</strong>, and <strong>5 thinking models</strong> — then derive every 10-mark and 20-mark answer on demand.</p>
      </div>

      ${renderVCCue('home')}

      <div class="stats-row">
        <div class="stat-card"><div class="stat-val">5</div><div class="stat-label">Core Units (CO1–CO5)</div></div>
        <div class="stat-card"><div class="stat-val">50</div><div class="stat-label">Practice Set Questions</div></div>
        <div class="stat-card"><div class="stat-val">${lotCount} / ${hotCount}</div><div class="stat-label">LOT / HOT Split</div></div>
        <div class="stat-card"><div class="stat-val">${state.mastered.size}/50</div><div class="stat-label">Questions Mastered</div></div>
      </div>

      <div class="section-block">
        <h3 class="section-title">The 3 First Principles</h3>
        <p class="section-desc">Everything in the entire BMRIT007 syllabus collapses into these three irreducible axioms.</p>
        <div class="grid-3">
          ${DATA.firstPrinciples.map(fp => `
            <div class="card">
              <span class="fp-tag">${fp.id}</span>
              <h3>${fp.title}</h3>
              <p>${fp.desc}</p>
              <p><strong>Without it:</strong> ${fp.breaks}</p>
              <p style="font-size:12px; color:var(--accent); font-weight:600; margin-top:8px;">${fp.units}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">The Master Systems Map</h3>
        <p class="section-desc">See how every unit feeds the next — from power asymmetry to safe clinical accountability.</p>
        <div class="diagram-card">
          ${getDiagramSVG('master')}
          <p class="diagram-caption">Unit V is simply Units I–IV operating simultaneously inside a real clinical case.</p>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">Explore the 5 Units</h3>
        <div class="grid-3">
          ${DATA.units.map((u, idx) => {
            const unitQs = DATA.questions.filter(q => q.unit === idx + 1);
            const done = unitQs.filter(q => state.mastered.has(q.n)).length;
            return `
              <div class="unit-home-card" data-nav="${u.id}">
                <div class="unit-home-top">
                  <span class="fp-tag" style="margin:0">UNIT ${u.roman}</span>
                  <span class="pill pill-co">${u.co}</span>
                </div>
                <h3 style="margin:4px 0 0; font-size:16px;">${u.title}</h3>
                <p style="font-size:13px; color:var(--text-muted); margin:0; flex:1;">${u.subtitle}</p>
                <div style="font-size:12px; color:var(--text-soft); margin-top:6px;">${done}/${unitQs.length} mastered · ${u.qRange.split('(')[0]}</div>
              </div>
            `;
          }).join('')}
          <div class="unit-home-card" data-nav="caselab" style="border-style:dashed;">
            <div class="unit-home-top">
              <span class="fp-tag" style="margin:0; background:var(--warm-soft); color:var(--warm);">PRACTICE</span>
              <span class="pill pill-hot">20m HOT</span>
            </div>
            <h3 style="margin:4px 0 0; font-size:16px;">20-Mark Case Lab</h3>
            <p style="font-size:13px; color:var(--text-muted); margin:0; flex:1;">Step interactively through Q7, Q8, Q20, Q37, Q40 &amp; Q50 using the 4-Box / 4-Layer solver.</p>
            <div style="font-size:12px; color:var(--accent); font-weight:600; margin-top:6px;">Open Case Lab →</div>
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">Your 5 Thinking Models Toolkit</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Model</th><th>Core Rule</th><th>How It Wins Marks</th></tr></thead>
            <tbody>
              ${DATA.thinkingModels.map(m => `
                <tr>
                  <td><strong>${m.name}</strong></td>
                  <td>${m.rule}</td>
                  <td>${m.use}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    contentEl.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });
  }

  function renderUnit(unitId) {
    const idx = DATA.units.findIndex(u => u.id === unitId);
    const u = DATA.units[idx];
    const prev = DATA.units[idx - 1];
    const next = DATA.units[idx + 1];
    const unitNum = idx + 1;
    const unitQs = DATA.questions.filter(q => q.unit === unitNum);

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">Unit ${u.roman} · ${u.co} · ${u.qRange}</span>
        <h2>${u.title}</h2>
        <p class="lead">${u.subtitle}</p>
        <div class="unit-actions">
          <button class="btn-primary" id="btn-unit-flash">Practice Unit ${u.roman} Flashcards</button>
          <button class="btn-secondary" id="btn-unit-q">Jump to Unit ${u.roman} Questions (${unitQs.length})</button>
        </div>
      </div>

      ${renderVCCue(u.id)}

      <div class="section-block">
        <div class="diagram-card">
          ${getDiagramSVG(u.diagramId)}
          <p class="diagram-caption">${u.diagramCaption}</p>
        </div>
      </div>

      ${u.lessons.map(l => `
        <article class="lesson-card">
          <div class="lesson-head">
            <h3>${l.title}</h3>
            <span class="model-badge">${l.model}</span>
          </div>
          <div class="lesson-body">${l.body}</div>
        </article>
      `).join('')}

      <div class="section-block">
        <h3 class="section-title">Unit ${u.roman} Practice Set Questions</h3>
        <p class="section-desc">Check off each question once you can derive the answer cleanly without peeking.</p>
        <div class="q-list">
          ${unitQs.map(renderQuestionCard).join('')}
        </div>
      </div>

      <div class="unit-pager">
        ${prev ? `<button class="btn-secondary" data-nav="${prev.id}">← Unit ${prev.roman}: ${prev.title}</button>` : `<button class="btn-secondary" data-nav="home">← Master Engine</button>`}
        ${next ? `<button class="btn-primary" data-nav="${next.id}">Unit ${next.roman}: ${next.title} →</button>` : `<button class="btn-primary" data-nav="caselab">Open 20-Mark Case Lab →</button>`}
      </div>
    `;

    document.getElementById('btn-unit-flash').addEventListener('click', () => {
      state.flash.unit = String(unitNum);
      state.flash.onlyUnmastered = false;
      navigate('flashcards');
    });
    document.getElementById('btn-unit-q').addEventListener('click', () => {
      state.qFilters = { unit: String(unitNum), btl: 'all', marks: 'all', status: 'all' };
      navigate('questions');
    });
    bindQuestionEvents();
    contentEl.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });
  }

  function decodeQuestion(q, note) {
    const firstWord = (q.q.trim().split(/\s+/)[0] || 'Explain').replace(/[^A-Za-z]/g, '');
    const guide = (window.QUESTION_GUIDES && window.QUESTION_GUIDES[q.n]) || null;
    const asking = guide ? guide.asking : 'Break the prompt down clearly from first principles and connect it to clinical practice.';
    const parts = guide ? guide.parts : q.pts.slice(0, 3);
    const nodes = guide ? guide.nodes : ['Read Prompt', 'Core Framework', 'Answer Cleanly'];
    const svg = `
      <svg viewBox="0 0 600 66" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qdarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-soft)"/>
          </marker>
        </defs>
        <rect x="4" y="8" width="174" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="91" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">STEP 1 · ${firstWord.toUpperCase()}</text>
        <text x="91" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${nodes[0]}</text>
        <line x1="178" y1="33" x2="210" y2="33" stroke="var(--text-soft)" stroke-width="1.5" marker-end="url(#qdarr)"/>
        <rect x="213" y="8" width="174" height="50" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.4"/>
        <text x="300" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--purple)">STEP 2 · COVER</text>
        <text x="300" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${nodes[1]}</text>
        <line x1="387" y1="33" x2="419" y2="33" stroke="var(--text-soft)" stroke-width="1.5" marker-end="url(#qdarr)"/>
        <rect x="422" y="8" width="174" height="50" rx="8" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.4"/>
        <text x="509" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--success)">STEP 3 · DELIVER</text>
        <text x="509" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${nodes[2]}</text>
      </svg>`;
    return { verb: firstWord, asking, parts, svg };
  }

  function renderQuestionCard(q) {
    const isMastered = state.mastered.has(q.n);
    const isOpen = state.expandedQ.has(q.n);
    const note = (window.QA_NOTES && window.QA_NOTES[q.n]) || null;
    const vis = window.getQuestionVisual ? window.getQuestionVisual(q.n) : null;
    const dec = decodeQuestion(q, note);
    const examPlan = q.marks === 20
      ? `Write 4 clear headed sections: (1) Brief rule/definition + visual box, (2) Apply/analyze every key point directly to the scenario, (3) Address ethical & legal implications, (4) Conclude with concrete justified action.`
      : `Keep it crisp for 10 marks: (1) 2-line root definition, (2) Draw the mini diagram above, (3) Write clean numbered bullet points matching each keyword, (4) End with a 1-line clinical takeaway.`;
    return `
      <div class="q-card ${isMastered ? 'mastered' : ''}" data-q="${q.n}">
        <div class="q-row">
          <button class="q-check ${isMastered ? 'checked' : ''}" data-check="${q.n}" aria-label="Mark Q${q.n} mastered">${isMastered ? '✓' : ''}</button>
          <div class="q-main">
            <div class="q-badges">
              <span class="q-num">Q${q.n}</span>
              <span class="pill pill-co">${q.co}</span>
              <span class="pill ${q.btl === 'HOT' ? 'pill-hot' : 'pill-lot'}">${q.btl}</span>
              <span class="pill pill-marks">${q.marks} Marks</span>
            </div>
            <p class="q-text">${q.q}</p>
          </div>
          <button class="q-toggle" data-toggle="${q.n}">${isOpen ? 'Hide Note' : 'Full Q&A Note'}</button>
        </div>
        ${isOpen ? `
          <div class="q-answer">
            <div class="q-split">
              <div class="q-split-main" style="background:transparent; border:none; padding:0;">
                <div class="q-zone-question">
                  <span class="zone-badge z-q">1 · Question</span>
                  <p class="q-split-q">Q${q.n}. ${q.q}</p>
                </div>

                <div class="q-flow-connector">↓ Read Explanation First</div>

                <div class="q-decode-box">
                  <div class="q-decode-head">
                    <span class="zone-badge z-exp" style="margin:0;">2 · Explanation (What It’s Asking)</span>
                    <span class="pill pill-co">Command: ${dec.verb}</span>
                  </div>
                  <div class="q-decode-svg">${dec.svg}</div>
                  <div class="q-decode-grid">
                    <div class="q-decode-item">
                      <strong>Plain-English Meaning of Q${q.n}</strong>
                      ${dec.asking}
                    </div>
                    <div class="q-decode-item">
                      <strong>Must-Hit Parts For Full Marks</strong>
                      <ul style="margin:3px 0 0; padding-left:16px;">
                        ${dec.parts.map(pt => `<li style="margin-bottom:2px; font-size:12.2px; color:var(--text);">${pt}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                </div>

                <div class="q-flow-connector">↓ Write This Answer In The Exam</div>

                <div class="q-zone-answer">
                  <span class="zone-badge z-ans">3 · Model Answer (${q.marks} Marks — Write This)</span>
                  ${vis ? `
                    <div class="q-visual-box" style="background:var(--bg-elevated);">
                      ${vis.svg}
                      <div class="q-visual-caption">Answer Diagram · ${vis.caption}</div>
                    </div>
                  ` : ''}
                  ${note ? `<p class="q-split-prose">${note.fullAnswer}</p>` : ''}
                  <div class="q-split-pts-label" style="color:var(--success);">Key Points To Include</div>
                  <ul>${q.pts.map(p => `<li>${p}</li>`).join('')}</ul>
                </div>
              </div>
              <aside class="q-split-side" aria-label="Logic and teaching notes">
                <div class="q-side-header">Logic &amp; Side Notes</div>
                ${note ? `
                  <div class="q-side-box">
                    <span class="q-side-label">📍 Derived From</span>
                    <div>${note.source}</div>
                    <button class="q-source-link" data-nav="${note.sourceUnit}">Open Source Lesson →</button>
                  </div>
                ` : ''}
                <div class="q-side-box trigger-box">
                  <span class="q-side-label">⚡ Core Logic / Trigger</span>
                  ${q.trigger}
                </div>
                ${note ? `
                  <div class="q-side-box vc-box">
                    <span class="q-side-label">🎙 How to Explain on VC</span>
                    ${note.vcExplain}
                  </div>
                  <div class="q-side-box trap-box">
                    <span class="q-side-label">⚠ Red-Pen Exam Trap</span>
                    ${note.trap}
                  </div>
                ` : ''}
              </aside>
            </div>

            ${note ? `
              <section class="q-full-tailored" aria-label="Full tailored study note for Q${q.n}">
                <div class="q-tailored-head">
                  <span class="q-tailored-title">Full Tailored Q&amp;A Study Note · Q${q.n}</span>
                  <span class="pill ${q.btl === 'HOT' ? 'pill-hot' : 'pill-lot'}">${q.marks} Marks · ${q.btl} · ${q.co}</span>
                </div>
                <div class="q-tailored-grid">
                  <div class="q-tailored-block full-span">
                    <span class="q-tailored-block-label">Step-by-Step Answer Flow (How to Write It in the Exam)</span>
                    <ol>${q.pts.map(p => `<li>${p}</li>`).join('')}</ol>
                  </div>
                  <div class="q-tailored-block">
                    <span class="q-tailored-block-label">Exam Structure Tip</span>
                    <p>${examPlan}</p>
                  </div>
                  <div class="q-tailored-block">
                    <span class="q-tailored-block-label">One-Line Closing Takeaway</span>
                    <p><strong>${q.trigger}</strong></p>
                  </div>
                </div>
              </section>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindQuestionEvents() {
    contentEl.querySelectorAll('[data-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.check);
        if (state.mastered.has(n)) state.mastered.delete(n);
        else state.mastered.add(n);
        saveMastered();
        render();
      });
    });
    contentEl.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.toggle);
        if (state.expandedQ.has(n)) state.expandedQ.delete(n);
        else state.expandedQ.add(n);
        render();
      });
    });
    contentEl.querySelectorAll('.q-source-link[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
  }

  function renderQuestions() {
    const f = state.qFilters;
    const filtered = DATA.questions.filter(q => {
      if (f.unit !== 'all' && q.unit !== Number(f.unit)) return false;
      if (f.btl !== 'all' && q.btl !== f.btl) return false;
      if (f.marks !== 'all' && q.marks !== Number(f.marks)) return false;
      if (f.status === 'mastered' && !state.mastered.has(q.n)) return false;
      if (f.status === 'pending' && state.mastered.has(q.n)) return false;
      return true;
    });

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">All 50 Practice Set Questions</span>
        <h2>50-Question Derivation Bank</h2>
        <p class="lead">Filter by Unit, Bloom’s level (LOT / HOT), Marks, or Mastery status. Expand any question to inspect its thinking trigger and high-scoring outline.</p>
      </div>

      <div class="filters-bar">
        <select class="filter-select" id="f-unit">
          <option value="all" ${f.unit === 'all' ? 'selected' : ''}>All Units</option>
          ${[1,2,3,4,5].map(u => `<option value="${u}" ${f.unit === String(u) ? 'selected' : ''}>Unit ${['I','II','III','IV','V'][u-1]}</option>`).join('')}
        </select>
        <select class="filter-select" id="f-btl">
          <option value="all" ${f.btl === 'all' ? 'selected' : ''}>All BTL Levels</option>
          <option value="LOT" ${f.btl === 'LOT' ? 'selected' : ''}>LOT Only</option>
          <option value="HOT" ${f.btl === 'HOT' ? 'selected' : ''}>HOT Only</option>
        </select>
        <select class="filter-select" id="f-marks">
          <option value="all" ${f.marks === 'all' ? 'selected' : ''}>All Marks</option>
          <option value="10" ${f.marks === '10' ? 'selected' : ''}>10 Marks (Sec A)</option>
          <option value="20" ${f.marks === '20' ? 'selected' : ''}>20 Marks (Sec B)</option>
        </select>
        <select class="filter-select" id="f-status">
          <option value="all" ${f.status === 'all' ? 'selected' : ''}>All Status</option>
          <option value="pending" ${f.status === 'pending' ? 'selected' : ''}>Needs Review</option>
          <option value="mastered" ${f.status === 'mastered' ? 'selected' : ''}>Mastered</option>
        </select>
        <button class="btn-secondary" id="btn-expand-all" style="margin-left:auto; padding:6px 12px; font-size:12.5px;">Expand Visible</button>
        <button class="btn-secondary" id="btn-collapse-all" style="padding:6px 12px; font-size:12.5px;">Collapse All</button>
      </div>

      <p style="font-size:13px; color:var(--text-soft); margin:0 0 8px;">Showing <strong>${filtered.length}</strong> of ${DATA.questions.length} questions · Tap to jump:</p>
      ${filtered.length > 1 ? `<div class="q-jump-strip" aria-label="Quick jump to question">${filtered.map(q => `<button class="q-jump-chip ${state.mastered.has(q.n) ? 'done' : ''}" data-qjump="${q.n}">Q${q.n}</button>`).join('')}</div>` : ''}
      <div class="q-list">
        ${filtered.length ? filtered.map(renderQuestionCard).join('') : '<div class="card"><p>No questions match these filters.</p></div>'}
      </div>
    `;

    ['unit', 'btl', 'marks', 'status'].forEach(k => {
      document.getElementById('f-' + k).addEventListener('change', (e) => {
        state.qFilters[k] = e.target.value;
        renderQuestions();
      });
    });
    document.getElementById('btn-expand-all').addEventListener('click', () => {
      filtered.forEach(q => state.expandedQ.add(q.n));
      renderQuestions();
    });
    document.getElementById('btn-collapse-all').addEventListener('click', () => {
      state.expandedQ.clear();
      renderQuestions();
    });
    contentEl.querySelectorAll('[data-qjump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.qjump);
        state.expandedQ.add(n);
        const el = document.querySelector(`[data-q="${n}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    bindQuestionEvents();
  }

  function renderCaseLab() {
    const idx = Math.max(0, DATA.caseLab.findIndex(c => c.id === state.activeCaseId));
    const active = DATA.caseLab[idx];
    const prevCase = DATA.caseLab[idx - 1];
    const nextCase = DATA.caseLab[idx + 1];
    const cn = (window.CASELAB_NOTES && window.CASELAB_NOTES[active.id]) || null;
    const vis = cn && window.getQuestionVisual ? window.getQuestionVisual(cn.visualQ) : null;

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">Complete 20-Mark HOT Simulator · ${idx + 1} of ${DATA.caseLab.length}</span>
        <h2>4-Box / 4-Layer Case Lab</h2>
        <p class="lead">Every major clinical scenario — complete with its custom visual diagram, 4-step breakdown, full 20-mark model exam answer, VC teaching script, and examiner rubric.</p>
      </div>

      <div class="case-tabs">
        ${DATA.caseLab.map(c => `
          <button class="case-tab ${c.id === active.id ? 'active' : ''}" data-case="${c.id}">${c.label}</button>
        `).join('')}
      </div>

      <div class="card" style="margin-bottom:18px; border-left:4px solid var(--accent);">
        <span class="pill pill-hot" style="margin-bottom:10px;">${active.badge}</span>
        <h3 style="font-family:var(--font-serif); font-size:23px; margin-bottom:8px;">${active.title}</h3>
        <p style="font-size:15.2px; color:var(--text); line-height:1.6;">${active.prompt}</p>
        <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn-primary" id="case-reveal-all">Show All Steps</button>
          <button class="btn-secondary" id="case-hide-all">Hide Steps (Self-Test)</button>
        </div>
      </div>

      <div class="case-grid">
        <div class="case-main-col">
          ${vis ? `
            <div class="q-visual-box" style="margin:0; background:var(--bg-elevated); padding:14px;">
              ${vis.svg}
              <div class="q-visual-caption">Case Visual Framework · ${vis.caption}</div>
            </div>
          ` : ''}

          ${active.steps.map((s, sIdx) => {
            const key = `${active.id}-${sIdx}`;
            const open = state.revealedSteps.has(key);
            return `
              <div class="case-step" style="margin:0;">
                <div class="case-step-head">
                  <div class="case-step-num">${s.label}</div>
                  <button class="q-toggle" data-step="${key}">${open ? 'Hide Step' : 'Show Step'}</button>
                </div>
                ${open ? `<div class="case-step-body">${s.content}</div>` : `<p style="margin:8px 0 0; font-size:13px; color:var(--text-soft);">Think through this step aloud before showing.</p>`}
              </div>
            `;
          }).join('')}

          ${cn ? `
            <section class="case-model-answer" aria-label="Full 20-mark model answer">
              <div class="q-tailored-head">
                <span class="q-tailored-title">Complete 20-Mark Model Exam Answer</span>
                <span class="pill pill-hot">Ready to Study &amp; Teach</span>
              </div>
              <pre>${cn.modelAnswer}</pre>
            </section>
          ` : ''}
        </div>

        <aside class="case-side-col" aria-label="VC teaching and examiner rubric notes">
          ${cn ? `
            <div class="q-split-side">
              <div class="q-side-header">VC Teaching &amp; Examiner Notes</div>
              <div class="q-side-box">
                <span class="q-side-label">⚖ Principles Tested</span>
                <div class="case-principle-chips">
                  ${cn.principles.map(p => `<span class="pill pill-co">${p}</span>`).join('')}
                </div>
              </div>
              <div class="q-side-box trigger-box">
                <span class="q-side-label">📜 Law / Protocol Anchor</span>
                ${cn.lawRef}
              </div>
              <div class="q-side-box vc-box">
                <span class="q-side-label">🎙 How to Explain on VC</span>
                ${cn.vcSay}
              </div>
              <div class="q-side-box">
                <span class="q-side-label">✓ How 20 Marks Are Scored</span>
                <ul class="case-rubric-list">
                  ${cn.rubric.map(r => `<li>${r}</li>`).join('')}
                </ul>
              </div>
            </div>
          ` : ''}
        </aside>
      </div>

      <div class="unit-pager">
        ${prevCase ? `<button class="btn-secondary" data-case="${prevCase.id}">← ${prevCase.label}</button>` : `<button class="btn-secondary" data-nav="questions">← 50-Question Bank</button>`}
        ${nextCase ? `<button class="btn-primary" data-case="${nextCase.id}">Next Case: ${nextCase.label} →</button>` : `<button class="btn-primary" data-nav="flashcards">Active Recall Cards →</button>`}
      </div>
    `;

    contentEl.querySelectorAll('[data-case]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeCaseId = btn.dataset.case;
        renderCaseLab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    contentEl.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
    contentEl.querySelectorAll('[data-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.step;
        if (state.revealedSteps.has(k)) state.revealedSteps.delete(k);
        else state.revealedSteps.add(k);
        renderCaseLab();
      });
    });
    document.getElementById('case-reveal-all').addEventListener('click', () => {
      active.steps.forEach((_, sIdx) => state.revealedSteps.add(`${active.id}-${sIdx}`));
      renderCaseLab();
    });
    document.getElementById('case-hide-all').addEventListener('click', () => {
      active.steps.forEach((_, sIdx) => state.revealedSteps.delete(`${active.id}-${sIdx}`));
      renderCaseLab();
    });
  }

  function rebuildFlashDeck() {
    let deck = DATA.questions.filter(q => {
      if (state.flash.unit !== 'all' && q.unit !== Number(state.flash.unit)) return false;
      if (state.flash.onlyUnmastered && state.mastered.has(q.n)) return false;
      return true;
    });
    state.flash.deck = deck;
    state.flash.index = 0;
    state.flash.flipped = false;
  }

  function renderFlashcards() {
    const f = state.flash;
    if (!f.deck.length && !(f.onlyUnmastered || f.unit !== 'all')) rebuildFlashDeck();
    const card = f.deck[f.index];

    contentEl.innerHTML = `
      <div class="hero">
        <span class="eyebrow">Active Recall Mode</span>
        <h2>Flashcard Recall Deck</h2>
        <p class="lead">Read the exam question, speak your derivation aloud using first principles, then click the card to check your thinking trigger and key points.</p>
      </div>

      <div class="flash-controls">
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <select class="filter-select" id="fc-unit">
            <option value="all" ${f.unit === 'all' ? 'selected' : ''}>All Units (50)</option>
            ${[1,2,3,4,5].map(u => `<option value="${u}" ${f.unit === String(u) ? 'selected' : ''}>Unit ${['I','II','III','IV','V'][u-1]}</option>`).join('')}
          </select>
          <label style="font-size:13px; color:var(--text-muted); display:flex; align-items:center; gap:6px; cursor:pointer;">
            <input type="checkbox" id="fc-unmastered" ${f.onlyUnmastered ? 'checked' : ''} /> Unmastered only
          </label>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn-secondary" id="fc-shuffle" style="padding:6px 12px; font-size:12.5px;">Shuffle</button>
          <span style="font-family:var(--font-mono); font-size:12.5px; color:var(--text-soft);">
            ${f.deck.length ? `${f.index + 1} / ${f.deck.length}` : '0 / 0'}
          </span>
        </div>
      </div>

      ${card ? `
        <div class="flashcard-stage">
          <div class="flashcard ${f.flipped ? 'flipped' : ''}" id="fc-card">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div class="q-badges" style="margin:0">
                <span class="q-num">Q${card.n}</span>
                <span class="pill pill-co">${card.co}</span>
                <span class="pill ${card.btl === 'HOT' ? 'pill-hot' : 'pill-lot'}">${card.btl}</span>
                <span class="pill pill-marks">${card.marks}m</span>
              </div>
              ${state.mastered.has(card.n) ? '<span class="pill pill-lot">Mastered ✓</span>' : ''}
            </div>

            ${!f.flipped ? `
              <div class="flash-front-q">${card.q}</div>
              <div class="flash-hint">Click card to reveal thinking trigger &amp; outline</div>
            ` : `
              <div class="flash-back-body">
                ${window.getQuestionVisual ? `
                  <div class="q-visual-box" style="margin-bottom:12px;">
                    ${window.getQuestionVisual(card.n).svg}
                    <div class="q-visual-caption">${window.getQuestionVisual(card.n).caption}</div>
                  </div>
                ` : ''}
                <div style="font-weight:700; color:var(--accent); margin-bottom:8px;">⚡ ${card.trigger}</div>
                <ul>${card.pts.map(p => `<li>${p}</li>`).join('')}</ul>
              </div>
              <div class="flash-hint">Click card to flip back</div>
            `}
          </div>
        </div>

        <div class="flash-nav">
          <button class="btn-secondary" id="fc-prev">← Previous</button>
          <button class="btn-primary" id="fc-mark">${state.mastered.has(card.n) ? 'Unmark Mastered' : 'Mark Mastered ✓'}</button>
          <button class="btn-secondary" id="fc-next">Next →</button>
        </div>
        <div class="kb-legend">
          <span><kbd>Space</kbd> Flip</span>
          <span><kbd>←</kbd> <kbd>→</kbd> Navigate</span>
          <span><kbd>M</kbd> Mark Mastered</span>
        </div>
      ` : `
        <div class="card" style="text-align:center; padding:42px;">
          <h3>Deck Complete!</h3>
          <p>Every question matching this filter is mastered.</p>
          <button class="btn-primary" id="fc-show-all" style="margin-top:10px;">Show All Questions</button>
        </div>
      `}
    `;

    document.getElementById('fc-unit').addEventListener('change', (e) => {
      state.flash.unit = e.target.value;
      rebuildFlashDeck();
      renderFlashcards();
    });
    document.getElementById('fc-unmastered').addEventListener('change', (e) => {
      state.flash.onlyUnmastered = e.target.checked;
      rebuildFlashDeck();
      renderFlashcards();
    });
    document.getElementById('fc-shuffle').addEventListener('click', () => {
      for (let i = state.flash.deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.flash.deck[i], state.flash.deck[j]] = [state.flash.deck[j], state.flash.deck[i]];
      }
      state.flash.index = 0;
      state.flash.flipped = false;
      renderFlashcards();
    });

    if (card) {
      document.getElementById('fc-card').addEventListener('click', () => {
        state.flash.flipped = !state.flash.flipped;
        renderFlashcards();
      });
      document.getElementById('fc-prev').addEventListener('click', () => {
        state.flash.index = (state.flash.index - 1 + f.deck.length) % f.deck.length;
        state.flash.flipped = false;
        renderFlashcards();
      });
      document.getElementById('fc-next').addEventListener('click', () => {
        state.flash.index = (state.flash.index + 1) % f.deck.length;
        state.flash.flipped = false;
        renderFlashcards();
      });
      document.getElementById('fc-mark').addEventListener('click', () => {
        if (state.mastered.has(card.n)) state.mastered.delete(card.n);
        else state.mastered.add(card.n);
        saveMastered();
        if (state.flash.onlyUnmastered && state.mastered.has(card.n)) {
          rebuildFlashDeck();
        }
        renderFlashcards();
      });
    } else {
      document.getElementById('fc-show-all').addEventListener('click', () => {
        state.flash.onlyUnmastered = false;
        rebuildFlashDeck();
        renderFlashcards();
      });
    }
  }

  function renderCheatSheet() {
    const zp = window.ZERO_PREP_GUIDE;
    const contrasts = [
      ['Law vs. Ethics', 'Minimum enforceable floor (statutes/penalties)', 'Higher moral standard (what a good clinician owes)'],
      ['Negligence vs. Malpractice', 'Broader; usually unintentional breach (4 Ds)', 'Professional subset; gross, unethical, or willful breach/fraud'],
      ['Active vs. Passive Euthanasia', 'Deliberate act to end life (Illegal in India)', 'Withdraw/withhold futile life support (safeguards/living will)'],
      ['Palliative Care vs. Euthanasia', 'Relieves pain & distress; never intends death', 'Always ethical standard when cure is impossible'],
      ['Container vs. Data Ownership', 'Original chart/film/server → HOSPITAL', 'Health info inside & copy access → PATIENT'],
      ['Near-Miss vs. Sentinel Event', 'Caught BEFORE reaching patient (zero harm)', 'Reaches patient; death or serious permanent injury'],
      ['Protocols vs. Indemnity', 'Steering wheel (proactively prevents error)', 'Seatbelt (reactively covers residual legal/financial risk)']
    ];

    const traps = [
      '<strong>Confirming admission leaks privacy:</strong> Never say “Yes, he’s admitted, I just can’t share his scan.” Refuse neutrally without confirming.',
      '<strong>A signature ≠ valid consent:</strong> If ANY of the 5 gates fails (jargon, rush, no alternatives, family pressure), the signed form is INVALID.',
      '<strong>Bad outcome ≠ negligence:</strong> You must prove all 4 Ds (Duty, Dereliction, Direct cause, Damages).',
      '<strong>Never use whitener / backdate MLC notes:</strong> Use a single strikethrough + initial + date/time. Tampering implies fraud.',
      '<strong>A lawyer’s letter ≠ court order:</strong> Privileged communication yields only to patient consent, valid court order, mandatory law, or imminent grave harm.',
      '<strong>Irrational drug harm has 2 victims:</strong> Today’s patient (ADR/cost) AND future society (Antimicrobial Resistance — AMR).',
      '<strong>Indemnity never covers fraud:</strong> Insurance excludes intentional/criminal acts and never saves your license or reputation.',
      '<strong>Step 1 after a clinical error:</strong> Always STABILIZE the patient first — paperwork, reporting, and RCA come after rescue.'
    ];

    contentEl.innerHTML = `
      <div class="hero" style="border-left:5px solid var(--warm);">
        <span class="eyebrow" style="background:var(--warm-soft); color:var(--warm);">⚡ Zero-Prep Standalone Exam Survival Manual</span>
        <h2>Just Before Exam — Start Here Even If You Studied Nothing</h2>
        <p class="lead">This single tab explains <strong>every single unit in plain English</strong> with real-life examples, fill-in-the-blank answer sheets for 10 &amp; 20 marks, a full plain-English glossary, red-pen traps, and direct links to all 50 full answers.</p>
      </div>

      <div class="section-block">
        <h3 class="section-title">1. Complete Plain-English Crash Course (Units I → V)</h3>
        <p class="section-desc">Read these 5 cards slowly once (~12 minutes total). No prior studying needed — every term is explained plainly with an exam-ready example.</p>
        ${zp.crashUnits.map((u, uIdx) => {
          const diagMap = ['confidentiality', 'consent', 'release', 'swisscheese', 'stack'];
          const diagCap = [
            'Unit I Visual · Why breaking privacy breaks diagnosis & trust',
            'Unit II Visual · All 5 Gates must pass for consent to be valid',
            'Unit III Visual · Run these 3 Gates before releasing any medical record',
            'Unit IV Visual · Layered protocol checks catch near-misses before sentinel harm',
            'Unit V Visual · Walk all 4 Layers top-to-bottom on Q50 & grand cases'
          ];
          return `
          <article class="lesson-card" style="border-left:4px solid var(--accent);">
            <div class="lesson-head" style="margin-bottom:10px;">
              <div>
                <span class="pill pill-co" style="margin-bottom:6px;">Unit ${u.roman} · ${u.co}</span>
                <h3>${u.title}</h3>
              </div>
            </div>
            <div class="callout" style="margin-top:0; border-left:5px solid var(--accent);">
              <strong>The Big Idea in 1 Sentence (Core Logic)</strong>
              ${u.bigIdea}
            </div>
            <div class="diagram-card" style="margin:12px 0; padding:14px 16px;">
              ${getDiagramSVG(diagMap[uIdx])}
              <p class="diagram-caption">${diagCap[uIdx]}</p>
            </div>
            <div class="grid-2" style="gap:12px; margin-top:12px;">
              ${u.topics.map(t => `
                <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:8px;">
                  <div style="font-weight:700; font-size:14.5px; color:var(--text);">${t.name}</div>
                  <div style="background:color-mix(in srgb, var(--purple-soft) 70%, var(--bg-elevated)); border-left:4px solid var(--purple); border-radius:0 8px 8px 0; padding:9px 11px;">
                    <span class="zone-badge z-exp" style="margin-bottom:4px;">Explanation · Read First</span>
                    <p style="font-size:13.2px; line-height:1.54; margin:0; color:var(--text); white-space:pre-line;">${t.plain}</p>
                  </div>
                  <div style="background:color-mix(in srgb, var(--success-soft) 65%, var(--bg-elevated)); border-left:4px solid var(--success); border-radius:0 8px 8px 0; padding:9px 11px;">
                    <span class="zone-badge z-ans" style="margin-bottom:4px;">Write This / Exam Example</span>
                    <p style="font-size:12.8px; line-height:1.48; margin:0; color:var(--text);">${t.example}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </article>
        `;
        }).join('')}
      </div>

      <div class="section-block">
        <h3 class="section-title">2. Fill-in-the-Blank Exam Paper Templates</h3>
        <p class="section-desc">Even if you blank out in the exam hall, copy these exact headings and fill them in.</p>
        <div class="grid-2">
          <div class="card" style="border-left:5px solid var(--success); background:color-mix(in srgb, var(--success-soft) 50%, var(--bg-elevated));">
            <span class="zone-badge z-ans">10 Marks · Section A (LOT)</span>
            <pre style="white-space:pre-wrap; font-family:var(--font-sans); font-size:13.6px; line-height:1.62; margin:4px 0 0; color:var(--text);">${zp.examFillIns.tenMark}</pre>
          </div>
          <div class="card" style="border-left:5px solid var(--accent); background:color-mix(in srgb, var(--accent-soft) 50%, var(--bg-elevated));">
            <span class="zone-badge z-vc">20 Marks · Section B (HOT / Case)</span>
            <pre style="white-space:pre-wrap; font-family:var(--font-sans); font-size:13.6px; line-height:1.62; margin:4px 0 0; color:var(--text);">${zp.examFillIns.twentyMark}</pre>
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">3. Must-Not-Confuse Contrast Table</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Pair</th><th>First Concept</th><th>Second Concept</th></tr></thead>
            <tbody>
              ${contrasts.map(c => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">4. Plain-English Glossary (All 17 Exam Terms Decoded)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th style="width:24%;">Term</th><th>What It Actually Means (No Jargon)</th></tr></thead>
            <tbody>
              ${zp.glossary.map(g => `<tr><td><strong>${g[0]}</strong></td><td>${g[1]}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">5. Top 8 Red-Pen Traps (Don’t Lose Free Marks)</h3>
        <div class="grid-2">
          ${traps.map(t => `<div class="callout warn" style="margin:0; font-size:13.5px; border-left:5px solid var(--danger);"><span class="zone-badge z-trap" style="margin-bottom:5px;">Exam Trap · Avoid</span>${t}</div>`).join('')}
        </div>
      </div>

      <div class="section-block">
        <h3 class="section-title">6. All 50 Questions — Quick Lookup + Jump to Full Answer</h3>
        <p class="section-desc">Read the 1-line hook right here, or click <strong>Full Answer →</strong> on any question to see its SVG diagram, complete answer, and side notes.</p>
        ${[1, 2, 3, 4, 5].map(u => {
          const qs = DATA.questions.filter(q => q.unit === u);
          return `
            <div class="table-wrap" style="margin-bottom:14px;">
              <table>
                <thead><tr><th style="width:74px;">Unit ${['I','II','III','IV','V'][u-1]}</th><th>Question</th><th style="width:30%;">1-Line Answer Hook</th><th style="width:110px;">Open</th></tr></thead>
                <tbody>
                  ${qs.map(q => `
                    <tr>
                      <td><strong>Q${q.n}</strong> <span style="font-size:11px; color:var(--text-soft);">(${q.marks}m)</span></td>
                      <td>${q.q}</td>
                      <td style="color:var(--accent); font-weight:500;">${q.trigger}</td>
                      <td><button class="q-source-link" data-jump-q="${q.n}" style="margin:0;">Full Answer →</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;
        }).join('')}
      </div>
    `;

    contentEl.querySelectorAll('[data-jump-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.jumpQ);
        state.expandedQ.add(n);
        state.qFilters = { unit: 'all', btl: 'all', marks: 'all', status: 'all' };
        navigate('questions');
        setTimeout(() => {
          const el = document.querySelector(`[data-q="${n}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      });
    });
  }

  // Global Search
  const searchInput = document.getElementById('global-search');
  const searchResults = document.getElementById('search-results');

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      searchResults.hidden = true;
      searchInput.blur();
    }
    if (state.view === 'flashcards' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && state.flash.deck.length) {
      if (e.code === 'Space') {
        e.preventDefault();
        state.flash.flipped = !state.flash.flipped;
        renderFlashcards();
      } else if (e.key === 'ArrowRight') {
        state.flash.index = (state.flash.index + 1) % state.flash.deck.length;
        state.flash.flipped = false;
        renderFlashcards();
      } else if (e.key === 'ArrowLeft') {
        state.flash.index = (state.flash.index - 1 + state.flash.deck.length) % state.flash.deck.length;
        state.flash.flipped = false;
        renderFlashcards();
      } else if (e.key.toLowerCase() === 'm') {
        const card = state.flash.deck[state.flash.index];
        if (state.mastered.has(card.n)) state.mastered.delete(card.n);
        else state.mastered.add(card.n);
        saveMastered();
        if (state.flash.onlyUnmastered && state.mastered.has(card.n)) rebuildFlashDeck();
        renderFlashcards();
      }
    }
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      return;
    }

    const hits = [];
    DATA.units.forEach(u => {
      if (u.title.toLowerCase().includes(q) || u.subtitle.toLowerCase().includes(q)) {
        hits.push({ type: 'Unit', label: `Unit ${u.roman}: ${u.title}`, sub: u.subtitle, action: () => navigate(u.id) });
      }
      u.lessons.forEach(l => {
        if (l.title.toLowerCase().includes(q) || l.body.toLowerCase().includes(q)) {
          hits.push({ type: 'Lesson', label: l.title, sub: `Unit ${u.roman} · ${l.model}`, action: () => navigate(u.id) });
        }
      });
    });

    DATA.questions.forEach(item => {
      if (`q${item.n}`.includes(q) || item.q.toLowerCase().includes(q) || item.trigger.toLowerCase().includes(q)) {
        hits.push({
          type: `Q${item.n}`,
          label: item.q,
          sub: `${item.co} · ${item.marks}m · ${item.btl} — ${item.trigger}`,
          action: () => {
            state.expandedQ.add(item.n);
            state.qFilters = { unit: 'all', btl: 'all', marks: 'all', status: 'all' };
            navigate('questions');
            setTimeout(() => {
              const el = document.querySelector(`[data-q="${item.n}"]`);
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 60);
          }
        });
      }
    });

    if (!hits.length) {
      searchResults.innerHTML = `<div style="padding:12px; font-size:13px; color:var(--text-soft);">No matches for "${q}"</div>`;
    } else {
      searchResults.innerHTML = hits.slice(0, 10).map((h, i) => `
        <button class="search-hit" data-hit="${i}">
          <div class="search-hit-title"><span class="pill pill-co">${h.type}</span><span>${h.label}</span></div>
          <div class="search-hit-sub">${h.sub}</div>
        </button>
      `).join('');
      searchResults.querySelectorAll('[data-hit]').forEach(btn => {
        btn.addEventListener('click', () => {
          hits[Number(btn.dataset.hit)].action();
          searchResults.hidden = true;
          searchInput.value = '';
        });
      });
    }
    searchResults.hidden = false;
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) searchResults.hidden = true;
  });

  // Floating Back-to-Top button for effortless mobile scrolling
  const topBtn = document.createElement('button');
  topBtn.className = 'back-to-top-btn';
  topBtn.setAttribute('aria-label', 'Scroll back to top');
  topBtn.title = 'Back to top';
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('visible', window.scrollY > 360);
  }, { passive: true });

  // Boot
  updateProgressUI();
  render();
})();
