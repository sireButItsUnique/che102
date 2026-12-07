/* ChE 102 study site — app shell, progress store, practice/exam engine */
'use strict';

/* =========================================================
   Progress store (localStorage on this device)
   ========================================================= */
/* Source of truth: data/progress.json, written by serve.py via /api/progress.
   localStorage is only an emergency fallback when the server isn't running. */
const STORE_KEY = 'che102-progress-fallback';
const Store = {
  data: null, mode: 'file', timer: null, pending: false,
  blank() { return { lessons: {}, questions: {}, exams: {}, mistakes: {}, created: Date.now() }; },
  normalize() { for (const k of ['lessons', 'questions', 'exams', 'mistakes']) this.data[k] = this.data[k] || {}; },
  load() {
    try {
      // synchronous on purpose: nothing renders (or saves) until the file has been read
      const x = new XMLHttpRequest(); x.open('GET', 'api/progress', false); x.send();
      if (x.status !== 200) throw new Error(x.status);
      this.data = JSON.parse(x.responseText) || this.blank();
      this.mode = 'file';
      // merge any progress made while the server was down
      let fb = null; try { fb = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) {}
      if (fb && fb.updated > (this.data.updated || 0)) { this.data = fb; this.normalize(); this.flush(); }
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    } catch (e) {
      this.mode = 'fallback';
      try { this.data = JSON.parse(localStorage.getItem(STORE_KEY)) || this.blank(); } catch (x) { this.data = this.blank(); }
    }
    this.normalize();
    return this.data;
  },
  save() {
    this.data.updated = Date.now();
    if (this.mode === 'fallback') { try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (e) {} return; }
    clearTimeout(this.timer); this.pending = true;
    this.timer = setTimeout(() => this.flush(), 400);
  },
  async flush() {
    clearTimeout(this.timer);
    try {
      const r = await fetch('api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.data), keepalive: true });
      if (!r.ok) throw new Error(r.status);
      this.pending = false; setSaveState('saved');
    } catch (e) {
      this.mode = 'fallback'; try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (x) {}
      setSaveState('fallback');
    }
  },
  lesson(id) { return this.data.lessons[id] || (this.data.lessons[id] = { notes: false, sessions: [], mastery: 0 }); },
  recordQ(qid, correct) {
    const q = this.data.questions[qid] || (this.data.questions[qid] = { right: 0, wrong: 0 });
    correct ? q.right++ : q.wrong++;
    q.last = Date.now(); q.lastOk = correct;
    if (!correct) this.data.mistakes[qid] = { t: Date.now(), streak: 0 };
    else if (this.data.mistakes[qid]) {
      this.data.mistakes[qid].streak = (this.data.mistakes[qid].streak || 0) + 1;
      if (this.data.mistakes[qid].streak >= 2) delete this.data.mistakes[qid];
    }
  },
};
const MASTERY = ['Not started', 'Attempted', 'Familiar', 'Proficient', 'Mastered'];

function updateMastery(lessonId) {
  const L = Store.lesson(lessonId);
  const s = L.sessions.map(x => x.score / x.total);
  let m = s.length ? 1 : 0;
  if (s.some(v => v >= 0.6)) m = 2;
  if (s.some(v => v >= 0.85)) m = 3;
  if (s.filter(v => v >= 0.85).length >= 2 || (L.examBoost && s.some(v => v >= 0.85))) m = 4;
  L.mastery = Math.max(L.mastery || 0, m);
}

/* =========================================================
   Lookup tables
   ========================================================= */
const IDX = { lessons: {}, questions: {}, unitOf: {}, lessonOfQ: {} };
function buildIndex() {
  for (const u of COURSE.units) for (const l of u.lessons) {
    IDX.lessons[l.id] = l; IDX.unitOf[l.id] = u;
    for (const q of l.questions) { IDX.questions[q.id] = q; IDX.lessonOfQ[q.id] = l; }
  }
}

/* =========================================================
   Question instantiation & checking
   ========================================================= */
function instantiate(q, seed) {
  const R = makeRng(seed || (Math.random() * 2 ** 32) >>> 0);
  let inst = q.gen ? Object.assign({}, q, q.gen(R)) : Object.assign({}, q);
  inst.base = q; inst.uid = q.id + ':' + R.seed;
  if (inst.type === 'mcq') inst = shuffleChoices(inst, R);
  if (inst.type === 'multi') inst.parts = inst.parts.map(p => p.type === 'mcq' ? shuffleChoices(Object.assign({}, p), R) : p);
  return inst;
}
function shuffleChoices(q, R) {
  if (q.fixed) return q;
  const order = R.shuffle(q.choices.map((_, i) => i));
  q.choices = order.map(i => q.choices[i]);
  q.answer = order.indexOf(q.answer);
  return q;
}
function checkPart(p, val) {
  if (p.type === 'mcq') return +val === p.answer;
  const x = parseNum(val);
  if (!isFinite(x)) return false;
  const a = p.answer;
  if (p.atol != null && Math.abs(x - a) <= p.atol) return true;
  const tol = p.tol != null ? p.tol : 0.02;
  if (a === 0) return Math.abs(x) <= (p.atol || 1e-9);
  if (Math.abs(x - a) <= tol * Math.abs(a)) return true;
  // percent answers: accept fraction form too, and vice versa
  if (p.pctOk && Math.abs(x * 100 - a) <= tol * Math.abs(a)) return true;
  return false;
}
function answerText(p) {
  if (p.type === 'mcq') return fmt(p.choices[p.answer]);
  return sf(p.answer, p.sig || 3) + (p.unit ? ' ' + fmt(p.unit) : '');
}

/* =========================================================
   Rendering a question widget
   ========================================================= */
function partInput(p, name, opts = {}) {
  if (p.type === 'mcq') {
    return `<div class="choices" role="radiogroup">${p.choices.map((c, i) => `
      <label class="choice"><input type="radio" name="${name}" value="${i}"><span class="cl">${String.fromCharCode(65 + i)}</span><span class="ct">${fmt(c)}</span></label>`).join('')}</div>`;
  }
  return `<div class="numrow"><input class="num" name="${name}" inputmode="decimal" autocomplete="off" placeholder="${opts.placeholder || 'e.g. 0.0258 or 2.6e-2'}">${p.unit ? `<span class="unit">${fmt(p.unit)}</span>` : ''}</div>`;
}
function qBody(inst, name) {
  let h = `<div class="qprompt">${fmt(inst.prompt)}</div>`;
  if (inst.figure) h += inst.figure;
  if (inst.type === 'multi') {
    h += inst.parts.map((p, i) => `<div class="part" data-part="${i}"><div class="plabel">${p.label || '(' + String.fromCharCode(97 + i) + ')'} ${fmt(p.prompt)}</div>${partInput(p, name + '_' + i)}<div class="pfb"></div></div>`).join('');
  } else h += partInput(inst, name);
  return h;
}
function readAnswers(root, inst, name) {
  const get = (p, n) => {
    if (p.type === 'mcq') { const r = root.querySelector(`input[name="${n}"]:checked`); return r ? r.value : null; }
    const el = root.querySelector(`input[name="${n}"]`); return el ? el.value : null;
  };
  if (inst.type === 'multi') return inst.parts.map((p, i) => get(p, name + '_' + i));
  return [get(inst, name)];
}
function gradeInst(inst, vals) {
  const parts = inst.type === 'multi' ? inst.parts : [inst];
  const res = parts.map((p, i) => vals[i] != null && vals[i] !== '' && checkPart(p, vals[i]));
  return { parts: res, all: res.every(Boolean), blank: vals.every(v => v == null || v === '') };
}
function showPartFeedback(root, inst, res, reveal) {
  const parts = inst.type === 'multi' ? inst.parts : [inst];
  parts.forEach((p, i) => {
    const holder = inst.type === 'multi' ? root.querySelector(`.part[data-part="${i}"]`) : root;
    if (!holder) return;
    const inp = holder.querySelector('input.num');
    if (inp) { inp.classList.toggle('ok', res.parts[i]); inp.classList.toggle('bad', !res.parts[i]); }
    if (p.type === 'mcq') holder.querySelectorAll('.choice').forEach((c, ci) => {
      c.classList.remove('ok', 'bad');
      const r = c.querySelector('input');
      if (r.checked) c.classList.add(ci === p.answer ? 'ok' : 'bad');
      if (reveal && ci === p.answer) c.classList.add('ok');
    });
    const pfb = holder.querySelector('.pfb');
    if (pfb && inst.type === 'multi') pfb.innerHTML = res.parts[i] ? '<span class="good">✓</span>' : (reveal ? `<span class="badt">✗ Answer: ${answerText(p)}</span>` : '<span class="badt">✗</span>');
  });
}
function solutionHTML(inst) {
  const parts = inst.type === 'multi' ? inst.parts : [inst];
  const ans = parts.map((p, i) => (inst.type === 'multi' ? `<b>${p.label || '(' + String.fromCharCode(97 + i) + ')'}</b> ` : '') + answerText(p)).join('<br>');
  return `<div class="sol"><div class="sol-a"><b>Answer:</b> ${ans}</div>${inst.solution ? `<div class="sol-w">${fmt(inst.solution)}</div>` : ''}</div>`;
}

/* =========================================================
   Router & shell
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = () => $('#main');

function route() {
  try { routeInner(); }
  catch (e) { console.error(e); main().innerHTML = `<div class="card"><div class="t">Something broke rendering this page</div><pre style="white-space:pre-wrap">${String(e && e.stack || e).replace(/</g, '&lt;')}</pre></div>`; }
}
function routeInner() {
  const h = location.hash.replace(/^#\/?/, '') || '';
  const [view, arg] = h.split('/');
  window.scrollTo(0, 0);
  renderSidebar();
  closeNav();
  if (view === 'u') return viewUnit(arg);
  if (view === 'l') return viewNotes(arg);
  if (view === 'p') return viewPractice(arg);
  if (view === 'e') return viewExam(arg);
  if (view === 'final') return viewExam('final');
  if (view === 'review') return viewReview();
  if (view === 'midterm') return viewMidterm();
  if (view === 'formulas') return viewFormulas();
  if (view === 'data') return viewData();
  return viewHome();
}

const examName = u => u.examName || `Unit ${u.num} exam`;
function masteryDot(m) { return `<span class="dot m${m}" title="${MASTERY[m]}"></span>`; }

function renderSidebar() {
  const cur = location.hash;
  let h = `<a href="#/" class="side-home ${cur === '' || cur === '#/' ? 'on' : ''}">Dashboard</a>
  <a href="#/midterm" class="${cur === '#/midterm' ? 'on' : ''}">Midterm post-mortem</a>
  <a href="#/review" class="${cur === '#/review' ? 'on' : ''}">Mistake review <span class="pill">${Object.keys(Store.data.mistakes).filter(id => IDX.questions[id]).length}</span></a>
  <a href="#/formulas" class="${cur === '#/formulas' ? 'on' : ''}">Formula sheet</a>`;
  for (const u of COURSE.units) {
    h += `<div class="side-unit"><a href="#/u/${u.id}" class="ut ${cur === '#/u/' + u.id ? 'on' : ''}">${u.short}${u.isNew ? ' <span class="new">new</span>' : ''}</a>`;
    for (const l of u.lessons) {
      const L = Store.lesson(l.id);
      const on = cur.endsWith('/' + l.id);
      h += `<a href="#/l/${l.id}" class="ll ${on ? 'on' : ''}">${masteryDot(L.mastery)}${l.title}</a>`;
    }
    h += `<a href="#/e/${u.id}" class="ll exam ${cur === '#/e/' + u.id ? 'on' : ''}">✎ ${examName(u)}</a></div>`;
  }
  h += `<a href="#/final" class="${cur === '#/final' ? 'on' : ''}">✎ Cumulative final mock</a><a href="#/data" class="${cur === '#/data' ? 'on' : ''}">Backup / reset progress</a>`;
  $('#side').innerHTML = h;
}
function openNav() { document.body.classList.add('nav-open'); }
function closeNav() { document.body.classList.remove('nav-open'); }

/* =========================================================
   Views
   ========================================================= */
function unitStats(u) {
  const ms = u.lessons.map(l => Store.lesson(l.id).mastery);
  const pts = ms.reduce((a, b) => a + b, 0), max = ms.length * 4;
  const ex = Store.data.exams[u.id] || [];
  return { pct: pts / max, best: ex.length ? Math.max(...ex.map(e => e.score / e.total)) : null, n: ex.length };
}

function viewHome() {
  const units = COURSE.units;
  const total = units.reduce((a, u) => a + u.lessons.length * 4, 0);
  const done = units.reduce((a, u) => a + u.lessons.reduce((b, l) => b + Store.lesson(l.id).mastery, 0), 0);
  // next up: first lesson in units not yet proficient, prioritising post-midterm content
  const order = [...units.filter(u => u.isNew), ...units.filter(u => !u.isNew)];
  let next = null;
  for (const u of order) { for (const l of u.lessons) if (Store.lesson(l.id).mastery < 3) { next = l; break; } if (next) break; }
  const mistakes = Object.keys(Store.data.mistakes).filter(id => IDX.questions[id]).length;
  main().innerHTML = `
  <header class="hero">
    <h1>ChE 102 — Chemistry for Engineers</h1>
    <p class="sub">Notes → practice → repeat → unit exam. Progress is saved to <code>data/progress.json</code>.</p>
    <div class="bar big"><span style="width:${(done / total * 100).toFixed(1)}%"></span></div>
    <div class="muted small">${Math.round(done / total * 100)}% course mastery · ${mistakes} question${mistakes === 1 ? '' : 's'} in your mistake queue</div>
  </header>
  ${next ? `<a class="card next" href="#/l/${next.id}"><div class="k">Up next</div><div class="t">${next.title}</div><div class="muted">${IDX.unitOf[next.id].title} · ${MASTERY[Store.lesson(next.id).mastery]}</div></a>` : `<div class="card next"><div class="t">Everything is at least Proficient — run the cumulative final mock.</div></div>`}
  <div class="grid2">
    <a class="card warn" href="#/midterm"><div class="k">Start here</div><div class="t">Midterm post-mortem</div><div class="muted">All 6 questions you lost marks on, reworked, plus the habits that would have caught them.</div></a>
    <a class="card" href="#/review"><div class="k">Spaced review</div><div class="t">Mistake review (${mistakes})</div><div class="muted">Each question you miss comes back with new numbers until you get it right twice in a row.</div></a>
  </div>
  <h2>Units</h2>
  <div class="units">${units.map(u => {
    const s = unitStats(u);
    return `<a class="card unit" href="#/u/${u.id}">
      <div class="k">${u.tag || (u.isNew ? '<span class="new">post-midterm</span>' : 'midterm content')}</div>
      <div class="t">${u.title}</div>
      <div class="dots">${u.lessons.map(l => masteryDot(Store.lesson(l.id).mastery)).join('')}</div>
      <div class="bar"><span style="width:${(s.pct * 100).toFixed(0)}%"></span></div>
      <div class="muted small">${s.best != null ? 'Best ' + examName(u).toLowerCase() + ': ' + Math.round(s.best * 100) + '%' : examName(u) + ' not taken'}</div></a>`;
  }).join('')}</div>
  <div class="legend">${MASTERY.map((m, i) => `${masteryDot(i)} ${m}`).join('&nbsp;&nbsp; ')}</div>
  <p class="muted small">Mastery: Familiar = practice set ≥ 60%, Proficient = ≥ 85%, Mastered = ≥ 85% twice (or once plus a passing unit exam).</p>`;
}

function viewUnit(uid) {
  const u = COURSE.units.find(x => x.id === uid); if (!u) return viewHome();
  const ex = Store.data.exams[u.id] || [];
  main().innerHTML = `<div class="crumbs"><a href="#/">Dashboard</a> › ${u.short}</div>
  <h1>${u.title}</h1>
  ${u.intro ? `<div class="lead">${fmt(u.intro)}</div>` : ''}
  <div class="lessonlist">${u.lessons.map(l => {
    const L = Store.lesson(l.id); const last = L.sessions[L.sessions.length - 1];
    return `<div class="lrow">${masteryDot(L.mastery)}<div class="lt"><a href="#/l/${l.id}"><b>${l.title}</b></a><div class="muted small">${MASTERY[L.mastery]}${last ? ` · last practice ${last.score}/${last.total}` : ''} · ${l.questions.length} question types</div></div>
      <a class="btn ghost" href="#/l/${l.id}">Notes</a><a class="btn" href="#/p/${l.id}">Practice</a></div>`;
  }).join('')}</div>
  <div class="card examcard"><div class="t">${examName(u)}</div><div class="muted">${u.examSize || 14} questions across all ${u.noFinal ? 'tutorials' : 'lessons'}, weighted toward hard multi-step problems. No hints. Solutions shown after you submit.</div>
  ${ex.length ? `<div class="small">Attempts: ${ex.map(e => Math.round(e.score / e.total * 100) + '%').join(', ')}</div>` : ''}
  <a class="btn" href="#/e/${u.id}">Start ${examName(u).toLowerCase()}</a></div>`;
}

function viewNotes(lid) {
  const l = IDX.lessons[lid]; if (!l) return viewHome();
  const u = IDX.unitOf[lid];
  const i = u.lessons.indexOf(l);
  const prev = u.lessons[i - 1], next = u.lessons[i + 1];
  main().innerHTML = `<div class="crumbs"><a href="#/">Dashboard</a> › <a href="#/u/${u.id}">${u.short}</a> › ${l.title}</div>
  <article class="notes"><h1>${l.title}</h1>
  ${l.outcomes ? `<div class="outcomes"><b>By the end you should be able to:</b><ul>${l.outcomes.map(o => `<li>${fmt(o)}</li>`).join('')}</ul></div>` : ''}
  ${fmt(l.notes)}</article>
  <div class="notes-end card">
    <div class="t">Done reading?</div>
    <div class="muted">Practice draws ${PRACTICE_N} questions (always including hard ones). "Practice again" gives new numbers.</div>
    <a class="btn" href="#/p/${l.id}" id="go-practice">Start practice</a>
  </div>
  <div class="pager">${prev ? `<a href="#/l/${prev.id}">← ${prev.title}</a>` : '<span></span>'}${next ? `<a href="#/l/${next.id}">${next.title} →</a>` : `<a href="#/e/${u.id}">${examName(u)} →</a>`}</div>`;
  const L = Store.lesson(lid); L.notes = true; if (!L.mastery) L.mastery = 0; Store.save();
  // inline checks
  $$('.inline-check').forEach((el, k) => {
    const q = IDX.questions[el.dataset.q]; if (!q) { el.remove(); return; }
    mountSingle(el, instantiate(q), { title: 'Quick check', record: false });
  });
}

/** standalone question widget (inline checks & review) */
function mountSingle(el, inst, opts = {}) {
  const name = 'q' + Math.random().toString(36).slice(2, 8);
  el.innerHTML = `<div class="qcard ${opts.title ? 'inline' : ''}">${opts.title ? `<div class="k">${opts.title}${inst.src ? ' · ' + inst.src : ''}</div>` : ''}
    ${qBody(inst, name)}
    <div class="qactions"><button class="btn chk">Check</button>${inst.hint ? '<button class="btn ghost hint">Hint</button>' : ''}<button class="btn ghost show">Show solution</button>${opts.again ? '<button class="btn ghost again">New numbers</button>' : ''}</div>
    <div class="hintbox" hidden>${fmt(inst.hint || '')}</div><div class="fb"></div></div>`;
  let first = true;
  $('.chk', el).onclick = () => {
    const vals = readAnswers(el, inst, name); const r = gradeInst(inst, vals);
    if (r.blank) { $('.fb', el).innerHTML = '<span class="muted">Enter an answer first.</span>'; return; }
    showPartFeedback(el, inst, r, false);
    if (first && opts.record !== false) { Store.recordQ(inst.base.id, r.all); Store.save(); opts.onRecord && opts.onRecord(r.all); }
    first = false;
    $('.fb', el).innerHTML = r.all ? `<div class="good big">✓ Correct</div>${solutionHTML(inst)}` : '<div class="badt">Not quite — try again, take a hint, or show the solution.</div>';
  };
  const hb = $('.hint', el); if (hb) hb.onclick = () => { $('.hintbox', el).hidden = false; };
  $('.show', el).onclick = () => {
    if (first && opts.record !== false) { Store.recordQ(inst.base.id, false); Store.save(); opts.onRecord && opts.onRecord(false); first = false; }
    showPartFeedback(el, inst, gradeInst(inst, readAnswers(el, inst, name)), true);
    $('.fb', el).innerHTML = solutionHTML(inst);
  };
  const ag = $('.again', el); if (ag) ag.onclick = () => mountSingle(el, instantiate(inst.base), opts);
}

/* ---------- practice ---------- */
const PRACTICE_N = 7;
function pickSet(pool, n, minHard) {
  const R = makeRng();
  const hard = R.shuffle(pool.filter(q => q.diff >= 3));
  const rest = R.shuffle(pool.filter(q => !(q.diff >= 3)));
  // prefer questions the user got wrong / hasn't seen
  const score = q => { const s = Store.data.questions[q.id]; return (Store.data.mistakes[q.id] ? -2 : 0) + (s ? s.right * 0.5 : -1) + R.rand(); };
  hard.sort((a, b) => score(a) - score(b)); rest.sort((a, b) => score(a) - score(b));
  const out = hard.slice(0, Math.min(minHard, hard.length));
  const remaining = R.shuffle([...rest, ...hard.slice(out.length)]).sort((a, b) => score(a) - score(b));
  for (const q of remaining) { if (out.length >= n) break; out.push(q); }
  // easy → hard ordering
  return out.sort((a, b) => (a.diff || 1) - (b.diff || 1));
}

function viewPractice(lid) {
  const l = IDX.lessons[lid]; if (!l) return viewHome();
  const u = IDX.unitOf[lid];
  const set = pickSet(l.questions, Math.min(PRACTICE_N, l.questions.length), 2).map(q => instantiate(q));
  runSequence({
    title: `Practice: ${l.title}`, crumbs: `<a href="#/">Dashboard</a> › <a href="#/u/${u.id}">${u.short}</a> › <a href="#/l/${l.id}">${l.title}</a> › Practice`,
    set, onDone: (score, total) => {
      const L = Store.lesson(lid); L.sessions.push({ t: Date.now(), score, total }); updateMastery(lid); Store.save(); renderSidebar();
      return `<a class="btn" href="#/p/${lid}" onclick="setTimeout(route,0)">Practice again (new numbers)</a> <a class="btn ghost" href="#/l/${lid}">Back to notes</a> ${nextLink(lid)}`;
    }
  });
}
function nextLink(lid) {
  const u = IDX.unitOf[lid]; const i = u.lessons.findIndex(l => l.id === lid); const n = u.lessons[i + 1];
  return n ? `<a class="btn ghost" href="#/l/${n.id}">Next lesson →</a>` : `<a class="btn ghost" href="#/e/${u.id}">Unit exam →</a>`;
}

/** Khan-style one-at-a-time sequence with immediate feedback */
function runSequence(cfg) {
  let i = 0; const results = [];
  const draw = () => {
    const inst = cfg.set[i]; const name = 'pq' + i;
    main().innerHTML = `<div class="crumbs">${cfg.crumbs}</div><h1>${cfg.title}</h1>
    <div class="progressdots">${cfg.set.map((_, k) => `<span class="pd ${k < results.length ? (results[k] ? 'ok' : 'bad') : (k === i ? 'cur' : '')}"></span>`).join('')}</div>
    <div class="qcard" id="qc"><div class="k">Question ${i + 1} of ${cfg.set.length} · ${'●'.repeat(inst.diff || 1)}${'○'.repeat(3 - (inst.diff || 1))} ${['', 'core', 'exam-level', 'hard / multi-step'][inst.diff || 1]}${inst.src ? ' · ' + inst.src : ''}</div>
      ${qBody(inst, name)}
      <div class="qactions"><button class="btn chk">Check</button>${inst.hint ? '<button class="btn ghost hint">Hint</button>' : ''}<button class="btn ghost show">I'm stuck — show solution</button><button class="btn next" hidden>Next →</button></div>
      <div class="hintbox" hidden>${fmt(inst.hint || '')}</div><div class="fb"></div></div>`;
    const el = $('#qc'); let scored = false; let usedHint = false;
    const finish = (ok) => {
      if (!scored) { scored = true; results.push(ok); Store.recordQ(inst.base.id, ok); Store.save(); }
      $('.next', el).hidden = false; $('.chk', el).hidden = !ok ? false : true;
    };
    $('.chk', el).onclick = () => {
      const vals = readAnswers(el, inst, name); const r = gradeInst(inst, vals);
      if (r.blank) { $('.fb', el).innerHTML = '<span class="muted">Enter an answer first.</span>'; return; }
      showPartFeedback(el, inst, r, false);
      if (r.all) {
        const counted = !scored && !usedHint;
        $('.fb', el).innerHTML = `<div class="good big">✓ Correct${counted ? '' : usedHint && !scored ? ' (hint used — counts as a miss)' : ' (not counted — first try was wrong)'}</div>${solutionHTML(inst)}`;
        finish(counted); $('.next', el).focus();
      }
      else { $('.fb', el).innerHTML = '<div class="badt">Not quite. Check units, molar masses (diatomics!), and which reactant limits. Try again or show the solution.</div>'; if (!scored) finish(false); $('.next', el).hidden = false; }
    };
    const hb = $('.hint', el); if (hb) hb.onclick = () => { usedHint = true; $('.hintbox', el).hidden = false; };
    $('.show', el).onclick = () => { if (!scored) finish(false); showPartFeedback(el, inst, gradeInst(inst, readAnswers(el, inst, name)), true); $('.fb', el).innerHTML = solutionHTML(inst); };
    $('.next', el).onclick = () => { i++; i < cfg.set.length ? draw() : done(); };
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.num')) { e.preventDefault(); $('.chk', el).click(); } });
    const f = $('input.num', el); if (f) f.focus();
  };
  const done = () => {
    const score = results.filter(Boolean).length, total = results.length;
    const extra = cfg.onDone(score, total);
    main().innerHTML = `<div class="crumbs">${cfg.crumbs}</div><h1>${cfg.title}</h1>
    <div class="card result"><div class="t">${score} / ${total} correct on first try</div>
    <div class="bar big"><span style="width:${score / total * 100}%"></span></div>
    <p>${score / total >= 0.85 ? 'Strong. Do one more set to confirm Mastery, then move on.' : score / total >= 0.6 ? 'Getting there. Read the solutions for the ones you missed, then practise again (new numbers).' : 'Re-read the notes — especially the worked examples — then practise again.'}</p>
    <div class="review">${cfg.set.map((q, k) => `<details><summary>${results[k] ? '✓' : '✗'} Q${k + 1}: ${fmt(q.prompt).replace(/<\/(td|th|div|span|tr)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 90)}…</summary>${solutionHTML(q)}</details>`).join('')}</div>
    <div class="qactions">${extra}</div></div>`;
  };
  draw();
}

/* ---------- exams ---------- */
function viewExam(uid) {
  let pool, title, n, crumbs;
  if (uid === 'final') {
    title = 'Cumulative final mock'; n = 24; crumbs = '<a href="#/">Dashboard</a> › Final mock';
    // weight post-midterm units more heavily
    const R = makeRng(); const set = [];
    for (const u of COURSE.units.filter(x => !x.noFinal)) {
      const k = u.isNew ? 7 : 5;
      set.push(...examPick(u, k, R));
    }
    return startExam(uid, title, crumbs, set);
  }
  const u = COURSE.units.find(x => x.id === uid); if (!u) return viewHome();
  title = examName(u); n = u.examSize || 14; crumbs = `<a href="#/">Dashboard</a> › <a href="#/u/${u.id}">${u.short}</a> › Exam`;
  startExam(uid, title, crumbs, examPick(u, n, makeRng()));
}
function examPick(u, n, R) {
  const per = Math.max(1, Math.floor(n / u.lessons.length));
  let set = [];
  for (const l of u.lessons) {
    const pool = l.questions.filter(q => (q.diff || 1) >= 2 && !q.noExam);
    set.push(...pickSet(pool.length ? pool : l.questions, per, Math.ceil(per / 2)));
  }
  const extra = R.shuffle(u.lessons.flatMap(l => l.questions.filter(q => q.diff >= 3 && !set.includes(q))));
  while (set.length < n && extra.length) set.push(extra.pop());
  set = set.slice(0, n);
  return R.shuffle(set).sort((a, b) => (a.diff || 1) - (b.diff || 1));
}
function startExam(uid, title, crumbs, set) {
  const insts = set.map(q => instantiate(q));
  const t0 = Date.now();
  main().innerHTML = `<div class="crumbs">${crumbs}</div><h1>${title}</h1>
  <div class="examhead"><span>${insts.length} questions · no hints · answers revealed on submit</span><span id="timer">0:00</span></div>
  <form id="exam">${insts.map((q, k) => `<div class="qcard ex-q" data-k="${k}"><div class="k">Q${k + 1} · ${'●'.repeat(q.diff || 1)}${'○'.repeat(3 - (q.diff || 1))}${q.src ? ' · ' + q.src : ''}</div>${qBody(q, 'e' + k)}<div class="fb"></div></div>`).join('')}
  <button class="btn big" type="submit">Submit exam</button></form>`;
  const timer = setInterval(() => { const el = $('#timer'); if (!el) return clearInterval(timer); const s = Math.floor((Date.now() - t0) / 1000); el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
  $('#exam').onsubmit = e => {
    e.preventDefault();
    const unanswered = insts.filter((q, k) => gradeInst(q, readAnswers($(`.ex-q[data-k="${k}"]`), q, 'e' + k)).blank).length;
    if (unanswered && !confirm(`${unanswered} question(s) unanswered. Submit anyway?`)) return;
    clearInterval(timer);
    let score = 0; const byLesson = {};
    insts.forEach((q, k) => {
      const el = $(`.ex-q[data-k="${k}"]`); const r = gradeInst(q, readAnswers(el, q, 'e' + k));
      if (r.all) score++;
      Store.recordQ(q.base.id, r.all);
      const lid = IDX.lessonOfQ[q.base.id].id; (byLesson[lid] = byLesson[lid] || [0, 0]); byLesson[lid][1]++; if (r.all) byLesson[lid][0]++;
      showPartFeedback(el, q, r, true);
      $('.fb', el).innerHTML = (r.all ? '<div class="good">✓ Correct</div>' : '<div class="badt">✗ Incorrect</div>') + `<details ${r.all ? '' : 'open'}><summary>Solution</summary>${solutionHTML(q)}</details>`;
      el.querySelectorAll('input').forEach(x => x.disabled = true);
    });
    const secs = Math.round((Date.now() - t0) / 1000);
    (Store.data.exams[uid] = Store.data.exams[uid] || []).push({ t: Date.now(), score, total: insts.length, secs });
    if (score / insts.length >= 0.75) for (const lid in byLesson) { const L = Store.lesson(lid); if (byLesson[lid][0] === byLesson[lid][1]) { L.examBoost = true; L.mastery = Math.max(L.mastery, 3); updateMastery(lid); } }
    Store.save(); renderSidebar();
    const sb = $('#exam button[type=submit]'); sb.remove();
    const weak = Object.entries(byLesson).filter(([, v]) => v[0] < v[1]).map(([lid, v]) => `<li><a href="#/l/${lid}">${IDX.lessons[lid].title}</a> — ${v[0]}/${v[1]}</li>`).join('');
    main().insertAdjacentHTML('afterbegin', `<div class="card result"><div class="t">Score: ${score} / ${insts.length} (${Math.round(score / insts.length * 100)}%) in ${Math.floor(secs / 60)} min</div>
      ${weak ? `<div><b>Lessons to revisit:</b><ul>${weak}</ul></div>` : '<p>Perfect score.</p>'}
      <a class="btn" href="#/${uid === 'final' ? 'final' : 'e/' + uid}" onclick="setTimeout(route,0)">Retake (new questions)</a></div>`);
    window.scrollTo(0, 0);
  };
}

/* ---------- mistake review ---------- */
function viewReview() {
  const ids = Object.keys(Store.data.mistakes).filter(id => IDX.questions[id]).sort((a, b) => Store.data.mistakes[a].t - Store.data.mistakes[b].t);
  if (!ids.length) { main().innerHTML = `<h1>Mistake review</h1><div class="card"><p>Nothing in the queue. Every question you miss in practice or an exam lands here, and leaves once you get it right twice in a row (with fresh numbers when it's a generated problem).</p></div>`; return; }
  const set = ids.slice(0, 10).map(id => instantiate(IDX.questions[id]));
  runSequence({ title: `Mistake review (${ids.length} queued)`, crumbs: '<a href="#/">Dashboard</a> › Mistake review', set, onDone: () => `<a class="btn" href="#/review" onclick="setTimeout(route,0)">Continue reviewing</a>` });
}

/* ---------- midterm post-mortem ---------- */
function viewMidterm() {
  const m = window.MIDTERM;
  main().innerHTML = `<div class="crumbs"><a href="#/">Dashboard</a> › Midterm post-mortem</div><h1>Midterm post-mortem</h1>${fmt(m.intro)}
  ${m.items.map((it, k) => `<section class="pm"><h2>${it.title}</h2><div class="pm-grid"><div><div class="k">The question</div>${fmt(it.q)}</div><div><div class="k">What happened</div>${fmt(it.what)}</div></div>
    <details><summary>Correct solution</summary>${fmt(it.fix)}</details>
    <div class="k">Habit to build</div><div class="habit">${fmt(it.habit)}</div>
    ${it.drill ? `<div class="k">Drill (new numbers each time)</div><div class="drill" data-q="${it.drill}"></div>` : ''}
    ${it.lesson ? `<a class="small" href="#/l/${it.lesson}">Go to the lesson →</a>` : ''}</section>`).join('')}
  ${fmt(m.outro || '')}`;
  $$('.drill').forEach(el => { const q = IDX.questions[el.dataset.q]; if (q) mountSingle(el, instantiate(q), { again: true }); });
}

/* ---------- formula sheet ---------- */
function viewFormulas() { main().innerHTML = `<div class="crumbs"><a href="#/">Dashboard</a> › Formula sheet</div><article class="notes">${fmt(window.FORMULAS)}</article>`; }

/* ---------- backup / reset ---------- */
function viewData() {
  main().innerHTML = `<h1>Backup / reset progress</h1>
  <div class="card"><p>Progress is written to <code>site/data/progress.json</code> by <code>serve.py</code> on every answer (atomic write; the previous version is kept as <code>progress.json.bak</code>). Current mode: <b>${Store.mode === 'file' ? 'saving to file' : 'server not reachable — temporary browser fallback'}</b>.</p>
  <div class="qactions"><button class="btn" id="exp">Export progress (.json)</button><label class="btn ghost">Import…<input type="file" id="imp" accept="application/json" hidden></label><button class="btn danger" id="rst">Reset all progress</button></div><div id="msg" class="muted"></div></div>`;
  $('#exp').onclick = () => {
    const blob = new Blob([JSON.stringify(Store.data, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `che102-progress-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  $('#imp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { try { const d = JSON.parse(t); if (!d.lessons) throw 0; Store.data = d; Store.normalize(); Store.save(); renderSidebar(); $('#msg').textContent = 'Imported.'; } catch (x) { $('#msg').textContent = 'That file is not a progress export.'; } });
  };
  $('#rst').onclick = () => { if (confirm('Erase all progress on this device?')) { Store.data = Store.blank(); Store.save(); renderSidebar(); $('#msg').textContent = 'Progress reset.'; } };
}

/* =========================================================
   Boot
   ========================================================= */
function setSaveState(s) {
  const el = $('#savestate'); if (!el) return;
  if (s === 'fallback') { el.className = 'savestate warn'; el.innerHTML = '⚠ Not saving to file — run <code>python3 serve.py</code> and open <code>http://localhost:8102</code>. (Progress is held in the browser until then and merged in automatically.)'; }
  else { el.className = 'savestate'; el.textContent = 'Saved to data/progress.json'; }
}
function boot() {
  Store.load(); buildIndex();
  setSaveState(Store.mode === 'file' ? 'saved' : 'fallback');
  window.addEventListener('beforeunload', () => { if (Store.pending) Store.flush(); });
  $('#navbtn').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = closeNav;
  const tb = $('#themebtn');
  const applyTheme = t => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
  try { applyTheme(localStorage.getItem('che102-theme')); } catch (e) {}
  tb.onclick = () => {
    const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const t = dark ? 'light' : 'dark'; applyTheme(t); try { localStorage.setItem('che102-theme', t); } catch (e) {}
  };
  window.addEventListener('hashchange', route);
  route();
}
document.addEventListener('DOMContentLoaded', boot);
