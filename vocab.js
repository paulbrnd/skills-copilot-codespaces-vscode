'use strict';
/* =====================================================================
   Anglais : entraînement à la traduction (FR → EN / EN → FR)
   - Choix multiple ou réponse écrite.
   - Tirage pondéré : un mot raté revient souvent ; un mot réussi revient
     d’autant moins qu’il a été réussi plusieurs fois d’affilée.
   - Niveaux : le suivant se débloque quand 80 % des mots du niveau
     sont « maîtrisés » (2 bonnes réponses d’affilée). Les mots des niveaux
     précédents restent dans le tirage.
   Chargé avant app.js : n’utilise les globales de l’app (db, save, view…)
   qu’à l’intérieur des fonctions.
   ===================================================================== */

const MASTERED_STREAK = 2;   // bonnes réponses d’affilée pour « maîtriser » un mot
const UNLOCK_RATIO = 0.8;    // part des mots maîtrisés pour débloquer le niveau suivant

/* ---------------- Données ---------------- */
const VOCAB = VOCAB_LEVELS.map((lvl, li) => ({
  name: lvl.name,
  words: lvl.words.trim().split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const [en, fr] = line.split('|');
    const enAlts = en.split('/').map(s => s.trim());
    return { id: enAlts[0].toLowerCase(), level: li + 1, en: enAlts, fr: fr.split('/').map(s => s.trim()) };
  }),
}));
const VOCAB_ALL = VOCAB.flatMap(l => l.words);
const VOCAB_BY_ID = new Map(VOCAB_ALL.map(w => [w.id, w]));

/** Normalisation : minuscules, sans accents ni ponctuation, sans les précisions entre parenthèses. */
function vNorm(s) {
  return String(s).toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’`´]/g, "'").replace(/\(.*?\)/g, ' ').replace(/[-–]/g, ' ')
    .replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
}
const V_ARTICLES = {
  en: /^(?:to|the|an|a)\s+/,
  fr: /^(?:(?:les|le|la|une|un|des|du|se)\s+|(?:de l|l|s|d)'\s*)/,
};
/** Forme comparée à la saisie : on ignore les articles (« la maison » = « maison », « to eat » = « eat »). */
function vAns(s, lang) {
  let t = vNorm(s);
  for (let k = 0; k < 2; k++) t = t.replace(V_ARTICLES[lang], '');
  return t.trim();
}

// Index : forme normalisée → mots qui la contiennent (pour accepter les synonymes)
const V_INDEX = { en: new Map(), fr: new Map() };
for (const w of VOCAB_ALL) {
  for (const lang of ['en', 'fr']) {
    for (const alt of w[lang]) {
      const k = vNorm(alt);
      if (!V_INDEX[lang].has(k)) V_INDEX[lang].set(k, []);
      V_INDEX[lang].get(k).push(w);
    }
  }
}
const vSides = dir => (dir === 'fr-en' ? ['fr', 'en'] : ['en', 'fr']);

/** Toutes les traductions acceptées : celles du mot + celles des mots qui partagent la même forme source. */
function vAccepted(w, dir) {
  const [src, tgt] = vSides(dir);
  const related = new Set([w]);
  for (const alt of w[src]) for (const x of V_INDEX[src].get(vNorm(alt)) || []) related.add(x);
  return [...related].flatMap(x => x[tgt]);
}

/** Deux mots « se recouvrent » s’ils partagent une traduction (on évite de les proposer ensemble). */
function vOverlap(a, b) {
  return ['en', 'fr'].some(lang => a[lang].some(x => b[lang].some(y => vAns(x, lang) === vAns(y, lang))));
}

function vLevenshtein(a, b) {
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/** Vérifie une réponse écrite. Une faute de frappe est tolérée sur les mots de 5 lettres ou plus. */
function vCheckTyped(input, w, dir) {
  const tgt = vSides(dir)[1];
  const a = vAns(input, tgt);
  if (!a) return { ok: false, empty: true };
  const acc = vAccepted(w, dir).map(s => vAns(s, tgt));
  if (acc.includes(a)) return { ok: true };
  if (a.length >= 5 && acc.some(x => vLevenshtein(a, x) <= 1)) return { ok: true, typo: true };
  return { ok: false };
}

/* ---------------- État & progression ---------------- */
function vState() {
  const d = db.vocab || (db.vocab = {});
  d.level = Math.min(VOCAB.length, Math.max(1, d.level || 1));
  d.dir = d.dir === 'en-fr' ? 'en-fr' : 'fr-en';
  d.mode = d.mode === 'write' ? 'write' : 'qcm';
  d.words = d.words || {};
  d.recent = Array.isArray(d.recent) ? d.recent : [];
  d.n = d.n || 0;
  d.ok = d.ok || 0;
  return d;
}
const vStat = id => vState().words[id];
const vUnlocked = () => VOCAB.slice(0, vState().level).flatMap(l => l.words);
const vIsMastered = id => (vStat(id)?.s || 0) >= MASTERED_STREAK;
const vMasteredIn = L => VOCAB[L - 1].words.filter(w => vIsMastered(w.id)).length;
const vNeedFor = L => Math.ceil(VOCAB[L - 1].words.length * UNLOCK_RATIO);

/** Poids de tirage : raté récemment ≫ nouveau > réussi (divisé par 2 à chaque réussite d’affilée). */
function vWeight(w) {
  const st = vStat(w.id);
  if (!st) return 4;
  const difficulty = 1 + Math.min(st.ko, 5) * 0.15;
  if (st.s === 0) return 12 * difficulty;
  return Math.max(0.04, (4 / 2 ** st.s) * difficulty);
}

function vPick() {
  const pool = vUnlocked();
  const V = vState();
  const avoid = new Set(V.recent.slice(0, Math.min(8, Math.floor(pool.length / 3))));
  const cands = pool.filter(w => !avoid.has(w.id));
  const list = cands.length ? cands : pool;
  const weights = list.map(vWeight);
  let r = Math.random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) { r -= weights[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}

const vShuffle = arr => {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
};
const vIsVerb = w => /^to /i.test(w.en[0]);

/** 4 propositions : la bonne + 3 leurres de même nature (verbe / autre), sans synonyme de la réponse. */
function vOptions(w, dir) {
  const tgt = vSides(dir)[1];
  const chosen = [w];
  const fits = x => !chosen.some(c => c === x || vOverlap(c, x));
  for (const pool of [vUnlocked(), VOCAB_ALL]) {
    for (const sameKind of [true, false]) {
      for (const x of vShuffle(pool.filter(x => (vIsVerb(x) === vIsVerb(w)) === sameKind))) {
        if (chosen.length >= 4) break;
        if (fits(x)) chosen.push(x);
      }
    }
  }
  return vShuffle(chosen.map(x => ({ id: x.id, label: x[tgt][0], correct: x === w })));
}

/** Enregistre une réponse : série en cours, totaux, statistiques de la séance, déblocage. */
function vRecord(w, ok) {
  const V = vState();
  const st = V.words[w.id] || (V.words[w.id] = { s: 0, ok: 0, ko: 0 });
  if (ok) { st.s++; st.ok++; } else { st.s = 0; st.ko++; }
  st.t = Date.now();
  V.recent = [w.id, ...V.recent.filter(x => x !== w.id)].slice(0, 8);
  V.n++;
  if (ok) V.ok++;
  const wk = vWorkout();
  if (wk) {
    wk.quiz = wk.quiz || { n: 0, ok: 0 };
    wk.quiz.n++;
    if (ok) wk.quiz.ok++;
  }
  const before = V.level;
  while (V.level < VOCAB.length && vMasteredIn(V.level) >= vNeedFor(V.level)) V.level++;
  save();
  if (V.level > before) {
    toast(`🎉 Niveau ${V.level} débloqué : ${VOCAB[V.level - 1].words.length} nouveaux mots !`, 4500);
    buzz();
  }
}

/** Séance en cours à laquelle rattacher les statistiques (si on vient d’une séance). */
function vWorkout() {
  if (route.name !== 'anglais' || !route.id) return null;
  const w = getWorkout(route.id);
  return w && !w.endedAt ? w : null;
}

const pct = (ok, n) => (n ? Math.round((ok / n) * 100) : 0);

/* =====================================================================
   Écran
   ===================================================================== */
let Q = null;        // question en cours
let qTimer = null;   // passage automatique à la question suivante

function renderVocab(wid) {
  const V = vState();
  const w = wid ? getWorkout(wid) : null;
  const live = !!w && !w.endedAt;
  if (w) view.className = `view ${tplAccent(w.templateId)}`;
  view.innerHTML = `
    ${topbar('Anglais', { back: w ? `#/seance/${w.id}` : '#/bilan', sub: `Niveau ${V.level} · ${vUnlocked().length} mots à réviser` })}
    ${live ? timerBarHTML(w, 'anglais') : ''}
    <div class="q-settings">
      <div class="segmented" role="group" aria-label="Sens de traduction">
        ${[['fr-en', 'FR → EN'], ['en-fr', 'EN → FR']].map(([k, l]) =>
          `<button type="button" data-action="q-dir" data-key="${k}" aria-pressed="${V.dir === k}">${l}</button>`).join('')}
      </div>
      <div class="segmented" role="group" aria-label="Mode de réponse">
        ${[['qcm', 'Choix multiple'], ['write', 'Écrire']].map(([k, l]) =>
          `<button type="button" data-action="q-mode" data-key="${k}" aria-pressed="${V.mode === k}">${l}</button>`).join('')}
      </div>
    </div>
    <section class="card quiz" id="quiz"></section>
    <p class="q-session" id="q-session"></p>
    <div id="q-stats"></div>
  `;
  vNext(true);
  vRenderStats();
  if (live) updateTimers();
}

function vStatusText(w) {
  const st = vStat(w.id);
  if (!st) return 'Nouveau mot';
  if (st.s === 0) return 'Raté la dernière fois';
  return `${'✓'.repeat(Math.min(st.s, 5))} ${st.s} fois d’affilée`;
}

function vQuestionTop() {
  const [src, tgt] = vSides(Q.dir);
  return `
    <p class="q-hint">Traduis en ${tgt === 'en' ? 'anglais' : 'français'}</p>
    <p class="q-word" lang="${src}">${esc(Q.w[src].join(' / '))}</p>
    <p class="q-meta">Niveau ${Q.w.level} · ${vStatusText(Q.w)}</p>`;
}

function vNext(fresh = false) {
  clearTimeout(qTimer);
  const card = document.getElementById('quiz');
  if (!card) return;
  const V = vState();
  const w = vPick();
  Q = { w, dir: V.dir, mode: V.mode, done: false, opts: V.mode === 'qcm' ? vOptions(w, V.dir) : null };

  const input = document.getElementById('q-input');
  if (!fresh && Q.mode === 'write' && input) {
    // Mise à jour sur place : le champ garde le focus, le clavier reste ouvert.
    card.querySelector('.q-top').innerHTML = vQuestionTop();
    input.value = '';
    input.readOnly = false;
    input.classList.remove('ok', 'ko');
    input.lang = vSides(Q.dir)[1];
    card.querySelector('[data-action="q-enter"]').textContent = 'Valider';
    card.querySelector('[data-action="q-skip"]').hidden = false;
    vFeedback('');
    return;
  }
  card.innerHTML = `
    <div class="q-top">${vQuestionTop()}</div>
    ${Q.mode === 'qcm' ? `
      <div class="q-opts">
        ${Q.opts.map((o, k) => `<button type="button" class="q-opt" data-action="q-opt" data-i="${k}">${esc(o.label)}</button>`).join('')}
      </div>` : `
      <div class="q-write">
        <input type="text" id="q-input" lang="${vSides(Q.dir)[1]}" autocomplete="off" autocorrect="off" autocapitalize="off"
          spellcheck="false" enterkeyhint="done" placeholder="Ta traduction" data-enter="q-enter" aria-label="Ta traduction">
        <button type="button" class="btn btn-primary" data-action="q-enter">Valider</button>
      </div>
      <button type="button" class="btn btn-ghost btn-sm q-skip" data-action="q-skip">Je ne sais pas</button>`}
    <div class="q-feedback" id="q-feedback" hidden></div>
    <button type="button" class="btn btn-block q-next" data-action="q-next" hidden>Mot suivant</button>`;
}

function vFeedback(html, kind = '') {
  const fb = document.getElementById('q-feedback');
  if (!fb) return;
  fb.hidden = !html;
  fb.className = `q-feedback ${kind}`;
  fb.innerHTML = html;
}

/** Affiche le résultat ; si c’est juste, passe tout seul au mot suivant. */
function vAfterAnswer(ok, extraHTML = '') {
  const [src, tgt] = vSides(Q.dir);
  const answers = Q.w[tgt].join(' / ');
  vRecord(Q.w, ok);
  Q.done = true;
  if (ok) {
    vFeedback(`<strong>✓ Correct !</strong> ${esc(Q.w[src][0])} = ${esc(answers)}${extraHTML}`, 'ok');
    qTimer = setTimeout(() => vNext(), Q.mode === 'write' ? 1400 : 900);
  } else {
    vFeedback(`<strong>✗ La bonne réponse :</strong> <span class="q-answer">${esc(answers)}</span>${extraHTML}`, 'ko');
    const next = document.querySelector('#quiz .q-next');
    if (Q.mode === 'qcm' && next) next.hidden = false;
  }
  if (Q.mode === 'write') {
    const input = document.getElementById('q-input');
    input.classList.add(ok ? 'ok' : 'ko');
    input.readOnly = true;
    document.querySelector('#quiz [data-action="q-enter"]').textContent = 'Suivant';
    document.querySelector('#quiz [data-action="q-skip"]').hidden = true;
  }
  vRenderStats();
}

/* ---------------- Statistiques & niveaux ---------------- */
function vRenderStats() {
  const V = vState();
  const sess = document.getElementById('q-session');
  const box = document.getElementById('q-stats');
  if (!sess || !box) return;

  const wk = vWorkout();
  if (wk) {
    const q = wk.quiz || { n: 0, ok: 0 };
    sess.innerHTML = q.n
      ? `Cette séance : <strong>${q.ok}/${q.n}</strong> justes · ${pct(q.ok, q.n)} %`
      : 'Cette séance : pas encore de mot traduit';
  } else {
    sess.innerHTML = V.n ? `Au total : <strong>${V.ok}/${V.n}</strong> justes · ${pct(V.ok, V.n)} %` : '';
  }

  const L = V.level;
  const cur = VOCAB[L - 1];
  const m = vMasteredIn(L), need = vNeedFor(L);
  const totalMastered = vUnlocked().filter(w => vIsMastered(w.id)).length;

  const levelRow = (lvl, i) => {
    const n = i + 1;
    if (n > L) {
      return `<li class="level-row locked"><span class="lv-num">${n}</span>
        <span class="grow"><strong>${esc(lvl.name)}</strong><p>${lvl.words.length} mots · verrouillé</p></span>
        ${n === L + 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-action="vocab-unlock">Débloquer</button>` : ''}</li>`;
    }
    const mm = vMasteredIn(n), size = lvl.words.length;
    return `<li class="level-row"><span class="lv-num">${n}</span>
      <span class="grow"><strong>${esc(lvl.name)}</strong>
        <span class="meter" aria-hidden="true"><span style="width:${pct(mm, size)}%"></span></span></span>
      <span class="list-value">${mm}/${size}<small>maîtrisés</small></span></li>`;
  };
  const shownLevels = VOCAB.slice(0, Math.min(VOCAB.length, L + 1));
  const hiddenCount = VOCAB.length - shownLevels.length;

  const toReview = Object.entries(V.words)
    .filter(([id, st]) => st.ko > 0 && st.s < MASTERED_STREAK && VOCAB_BY_ID.has(id))
    .sort((a, b) => (a[1].s - b[1].s) || (b[1].ko - a[1].ko))
    .slice(0, 10);

  const sessions = sortedWorkouts().filter(w => w.quiz?.n).reverse().slice(0, 8);

  box.innerHTML = `
    <p class="section-title">Progression</p>
    <div class="card stack">
      <div class="row"><strong class="grow">Niveau ${L} · ${esc(cur.name)}</strong><span class="muted small num">${m}/${cur.words.length}</span></div>
      <div class="meter big" role="img" aria-label="${m} mots maîtrisés sur ${cur.words.length}">
        <span style="width:${pct(m, cur.words.length)}%"></span><i style="left:${UNLOCK_RATIO * 100}%"></i></div>
      <p class="small muted">${L < VOCAB.length
        ? (m >= need ? 'Niveau suivant débloqué !' : `Encore <strong>${need - m}</strong> mot${need - m > 1 ? 's' : ''} à maîtriser pour débloquer le niveau ${L + 1}.`)
        : 'Dernier niveau atteint 🎉'}
        Un mot est maîtrisé après ${MASTERED_STREAK} bonnes réponses d’affilée.</p>
      <div class="tiles">
        <div class="tile"><div class="label">Mots maîtrisés</div><div class="value">${totalMastered} <small>/ ${vUnlocked().length}</small></div></div>
        <div class="tile"><div class="label">Réussite globale</div><div class="value">${V.n ? `${pct(V.ok, V.n)} <small>%</small>` : '–'}</div>
          <div class="hint">${V.n} réponse${V.n > 1 ? 's' : ''}</div></div>
      </div>
    </div>

    ${toReview.length ? `
    <p class="section-title">Mots à revoir</p>
    <ul class="list">${toReview.map(([id, st]) => {
      const w = VOCAB_BY_ID.get(id);
      return `<li class="edit-row"><span class="name"><strong>${esc(w.en[0])}</strong> <span class="muted">= ${esc(w.fr.join(' / '))}</span></span>
        <span class="list-value">${st.ko}<small>erreur${st.ko > 1 ? 's' : ''}</small></span></li>`;
    }).join('')}</ul>` : ''}

    ${sessions.length ? `
    <p class="section-title">Par séance</p>
    <ul class="list">${sessions.map(w => `
      <li><a class="list-link ${tplAccent(w.templateId)}" href="#/seance/${w.id}">
        <span class="dot"></span>
        <span class="grow"><strong>${esc(w.name)}</strong> <span class="muted">· ${cap(fmtDate(w.date))}</span>
          <p>${w.quiz.n} mot${w.quiz.n > 1 ? 's' : ''} · ${w.quiz.ok} juste${w.quiz.ok > 1 ? 's' : ''}</p></span>
        <span class="list-value">${pct(w.quiz.ok, w.quiz.n)} %</span>
      </a></li>`).join('')}</ul>` : ''}

    <p class="section-title">Niveaux</p>
    <ul class="list">${shownLevels.map(levelRow).join('')}
      ${hiddenCount ? `<li class="level-row locked"><span class="lv-num">…</span><span class="grow"><p>Et ${hiddenCount} autres niveaux à débloquer</p></span></li>` : ''}
    </ul>
  `;
}

/* ---------------- Actions ---------------- */
const vocabActions = {
  'q-dir': el => {
    vState().dir = el.dataset.key;
    save();
    el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el));
    vNext();
  },
  'q-mode': el => {
    vState().mode = el.dataset.key;
    save();
    el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el));
    vNext(true);
  },
  'q-opt': el => {
    if (!Q || Q.done) return;
    const o = Q.opts[+el.dataset.i];
    document.querySelectorAll('#quiz .q-opt').forEach((b, k) => {
      b.disabled = true;
      if (Q.opts[k].correct) b.classList.add('ok');
    });
    if (!o.correct) el.classList.add('ko');
    vAfterAnswer(o.correct);
  },
  'q-enter': () => {
    if (!Q) return;
    if (Q.done) return vNext();
    const input = document.getElementById('q-input');
    const res = vCheckTyped(input.value, Q.w, Q.dir);
    if (res.empty) { toast('Écris ta traduction ou touche « Je ne sais pas »'); input.focus(); return; }
    const extra = res.ok
      ? (res.typo ? '<br><span class="small">Attention à l’orthographe.</span>' : '')
      : `<br><span class="small">Ta réponse : ${esc(input.value.trim())}</span>`;
    vAfterAnswer(res.ok, extra);
    input.focus();
  },
  'q-skip': () => {
    if (!Q || Q.done) return;
    vAfterAnswer(false);
    document.getElementById('q-input')?.focus();
  },
  'q-next': () => vNext(),
  'vocab-unlock': () => {
    const V = vState();
    if (V.level >= VOCAB.length) return;
    if (!confirm(`Débloquer le niveau ${V.level + 1} (${VOCAB[V.level].name}) sans terminer le niveau ${V.level} ?`)) return;
    V.level++;
    save();
    render();
    toast(`Niveau ${V.level} débloqué`);
  },
};
