'use strict';
/* =====================================================================
   Anglais : entraînement à la traduction
   - 4 parcours indépendants, chacun avec ses niveaux et ses statistiques :
     FR → EN / EN → FR, en choix multiple ou en écrivant la réponse.
   - Un mot est « validé » s’il est trouvé du premier coup ; sinon il faut
     3 bonnes réponses d’affilée. Une erreur fait perdre la validation.
   - Tirage pondéré : un mot raté revient souvent ; un mot réussi revient
     d’autant moins qu’il a été réussi plusieurs fois d’affilée.
   - Le niveau suivant se débloque quand 80 % des mots du niveau sont
     validés (ou écartés). Les mots des niveaux précédents restent dans le tirage.
   - « Ne plus revoir ce mot » l’écarte du parcours en cours (réversible).
   Chargé avant app.js : n’utilise les globales de l’app (db, save, view…)
   qu’à l’intérieur des fonctions.
   ===================================================================== */

const STREAK_AFTER_MISS = 3; // bonnes réponses d’affilée pour valider un mot déjà raté
const UNLOCK_RATIO = 0.8;    // part des mots validés pour débloquer le niveau suivant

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

/* ---------------- Parcours & progression ---------------- */
const V_TRACKS = [
  { key: 'fr-en:qcm', dir: 'fr-en', mode: 'qcm' },
  { key: 'en-fr:qcm', dir: 'en-fr', mode: 'qcm' },
  { key: 'fr-en:write', dir: 'fr-en', mode: 'write' },
  { key: 'en-fr:write', dir: 'en-fr', mode: 'write' },
];
const vTrackLabel = key => {
  const [dir, mode] = key.split(':');
  return `${dir === 'fr-en' ? 'FR → EN' : 'EN → FR'} · ${mode === 'qcm' ? 'Choix multiple' : 'Écrit'}`;
};

const vTrackShort = key => {
  const [dir, mode] = key.split(':');
  return `${dir === 'fr-en' ? 'FR→EN' : 'EN→FR'} ${mode === 'qcm' ? 'QCM' : 'écrit'}`;
};

/** État global : sens et mode choisis, totaux, et un état par parcours. */
function vRoot() {
  const d = db.vocab || (db.vocab = {});
  d.dir = d.dir === 'en-fr' ? 'en-fr' : 'fr-en';
  d.mode = d.mode === 'write' ? 'write' : 'qcm';
  if (!d.tracks || typeof d.tracks !== 'object') {
    d.tracks = {};
    // Ancien format (un seul parcours) : rattaché au parcours qui était sélectionné
    if (d.words) {
      d.tracks[`${d.dir}:${d.mode}`] = { level: d.level || 1, words: d.words, recent: d.recent || [], n: d.n || 0, ok: d.ok || 0, hidden: [] };
    }
    delete d.words; delete d.level; delete d.recent;
  }
  d.n = d.n || 0;
  d.ok = d.ok || 0;
  return d;
}
const vCurKey = () => { const d = vRoot(); return `${d.dir}:${d.mode}`; };

function vTrack(key = vCurKey()) {
  const d = vRoot();
  const t = d.tracks[key] || (d.tracks[key] = {});
  t.level = Math.min(VOCAB.length, Math.max(1, t.level || 1));
  t.words = t.words || {};
  t.recent = Array.isArray(t.recent) ? t.recent : [];
  t.hidden = Array.isArray(t.hidden) ? t.hidden : [];
  t.n = t.n || 0;
  t.ok = t.ok || 0;
  return t;
}

/** Validé : juste du premier coup (jamais raté), ou 3 bonnes réponses d’affilée après une erreur. */
const vIsValidated = st => !!st && st.s >= (st.ko === 0 ? 1 : STREAK_AFTER_MISS);
const vUnlocked = t => VOCAB.slice(0, t.level).flatMap(l => l.words);
const vDone = (t, id) => t.hidden.includes(id) || vIsValidated(t.words[id]);
const vDoneIn = (t, L) => VOCAB[L - 1].words.filter(w => vDone(t, w.id)).length;
const vNeedFor = L => Math.ceil(VOCAB[L - 1].words.length * UNLOCK_RATIO);

/** Débloque autant de niveaux que nécessaire. Renvoie true si un niveau a été débloqué. */
function vCheckUnlock(t) {
  const before = t.level;
  while (t.level < VOCAB.length && vDoneIn(t, t.level) >= vNeedFor(t.level)) t.level++;
  return t.level > before;
}

/** Poids de tirage : raté ≫ en cours de validation > nouveau > validé (divisé par 2 à chaque réussite). */
function vWeight(w, t) {
  const st = t.words[w.id];
  if (!st) return 4;
  const difficulty = 1 + Math.min(st.ko, 5) * 0.15;
  if (st.s === 0) return 12 * difficulty;
  if (!vIsValidated(st)) return (st.s === 1 ? 5 : 3.5) * difficulty;
  const need = st.ko === 0 ? 1 : STREAK_AFTER_MISS;
  return Math.max(0.04, 0.8 / 2 ** (st.s - need)) * difficulty;
}

function vPick(t) {
  const hidden = new Set(t.hidden);
  const pool = vUnlocked(t).filter(w => !hidden.has(w.id));
  if (!pool.length) return null;
  const avoid = new Set(t.recent.slice(0, Math.min(8, Math.floor(pool.length / 3))));
  const cands = pool.filter(w => !avoid.has(w.id));
  const list = cands.length ? cands : pool;
  const weights = list.map(w => vWeight(w, t));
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
function vOptions(w, dir, t) {
  const tgt = vSides(dir)[1];
  const chosen = [w];
  const fits = x => !chosen.some(c => c === x || vOverlap(c, x));
  for (const pool of [vUnlocked(t), VOCAB_ALL]) {
    for (const sameKind of [true, false]) {
      for (const x of vShuffle(pool.filter(x => (vIsVerb(x) === vIsVerb(w)) === sameKind))) {
        if (chosen.length >= 4) break;
        if (fits(x)) chosen.push(x);
      }
    }
  }
  return vShuffle(chosen.map(x => ({ id: x.id, label: x[tgt][0], correct: x === w })));
}

/** Enregistre une réponse dans le parcours, les totaux et la séance en cours. */
function vRecord(w, ok, key) {
  const d = vRoot();
  const t = vTrack(key);
  const st = t.words[w.id] || (t.words[w.id] = { s: 0, ok: 0, ko: 0 });
  const wasValid = vIsValidated(st);
  const firstTry = ok && st.ok === 0 && st.ko === 0;
  if (ok) { st.s++; st.ok++; } else { st.s = 0; st.ko++; }
  st.t = Date.now();
  t.recent = [w.id, ...t.recent.filter(x => x !== w.id)].slice(0, 8);
  t.n++; d.n++;
  if (ok) { t.ok++; d.ok++; }
  const wk = vWorkout();
  if (wk) {
    wk.quiz = wk.quiz || { n: 0, ok: 0 };
    wk.quiz.n++;
    if (ok) wk.quiz.ok++;
  }
  const unlocked = vCheckUnlock(t);
  save();
  if (unlocked) {
    toast(`🎉 Niveau ${t.level} débloqué en ${vTrackLabel(key)} : ${VOCAB[t.level - 1].words.length} nouveaux mots !`, 4500);
    buzz();
  }
  return { st, firstTry, validatedNow: !wasValid && vIsValidated(st), lostValidation: wasValid && !ok };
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
  const d = vRoot();
  const t = vTrack();
  const w = wid ? getWorkout(wid) : null;
  const live = !!w && !w.endedAt;
  if (w) view.className = `view ${tplAccent(w.templateId)}`;
  view.innerHTML = `
    ${topbar('Anglais', { back: w ? `#/seance/${w.id}` : '#/bilan', sub: `Niveau ${t.level} · ${vTrackLabel(vCurKey())}` })}
    ${live ? timerBarHTML(w, 'anglais') : ''}
    <div class="q-settings">
      <div class="segmented" role="group" aria-label="Sens de traduction">
        ${[['fr-en', 'FR → EN'], ['en-fr', 'EN → FR']].map(([k, l]) =>
          `<button type="button" data-action="q-dir" data-key="${k}" aria-pressed="${d.dir === k}">${l}</button>`).join('')}
      </div>
      <div class="segmented" role="group" aria-label="Mode de réponse">
        ${[['qcm', 'Choix multiple'], ['write', 'Écrire']].map(([k, l]) =>
          `<button type="button" data-action="q-mode" data-key="${k}" aria-pressed="${d.mode === k}">${l}</button>`).join('')}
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

function vStatusText(st) {
  if (!st) return 'Nouveau mot · juste du premier coup = validé';
  if (vIsValidated(st)) return `✓ Validé${st.s > 1 ? ` · ${st.s} fois d’affilée` : ''}`;
  if (st.s === 0) return `Raté la dernière fois · ${STREAK_AFTER_MISS} bonnes réponses d’affilée pour valider`;
  return `${st.s}/${STREAK_AFTER_MISS} pour valider`;
}

function vQuestionTop() {
  const [src, tgt] = vSides(Q.dir);
  return `
    <p class="q-hint">Traduis en ${tgt === 'en' ? 'anglais' : 'français'}</p>
    <p class="q-word" lang="${src}">${esc(Q.w[src].join(' / '))}</p>
    <p class="q-meta">Niveau ${Q.w.level} · ${vStatusText(vTrack(Q.key).words[Q.w.id])}</p>`;
}

function vNext(fresh = false) {
  clearTimeout(qTimer);
  const card = document.getElementById('quiz');
  if (!card) return;
  const d = vRoot();
  const key = vCurKey();
  const t = vTrack(key);
  const w = vPick(t);
  if (!w) {
    Q = null;
    card.innerHTML = `<p class="q-hint">${esc(vTrackLabel(key))}</p>
      <p class="q-meta" style="margin:8px 0 0">Plus aucun mot à réviser dans ce parcours : tous les mots débloqués ont été écartés.
      Remets des mots écartés (plus bas) ou change de parcours.</p>`;
    return;
  }
  Q = { w, key, dir: d.dir, mode: d.mode, done: false, opts: d.mode === 'qcm' ? vOptions(w, d.dir, t) : null };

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
      </div>`}
    <div class="q-feedback" id="q-feedback" hidden></div>
    <button type="button" class="btn btn-block q-next" data-action="q-next" hidden>Mot suivant</button>
    <div class="q-foot">
      ${Q.mode === 'write' ? '<button type="button" class="btn btn-ghost btn-sm" data-action="q-skip">Je ne sais pas</button>' : '<span></span>'}
      <button type="button" class="btn btn-ghost btn-sm q-hide" data-action="q-hide">Ne plus revoir ce mot</button>
    </div>`;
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
  const r = vRecord(Q.w, ok, Q.key);
  Q.done = true;
  let note = '';
  if (ok && r.validatedNow) note = r.firstTry ? ' · <strong>validé du premier coup</strong>' : ' · <strong>mot validé</strong>';
  else if (ok && !vIsValidated(r.st)) note = ` · ${r.st.s}/${STREAK_AFTER_MISS} pour le valider`;
  else if (!ok) note = `<br><span class="small">${r.lostValidation ? 'Validation perdue : ' : ''}${STREAK_AFTER_MISS} bonnes réponses d’affilée pour le valider.</span>`;

  if (ok) {
    vFeedback(`<strong>✓ Correct !</strong> ${esc(Q.w[src][0])} = ${esc(answers)}${note}${extraHTML}`, 'ok');
    qTimer = setTimeout(() => vNext(), Q.mode === 'write' ? 1500 : 1000);
  } else {
    vFeedback(`<strong>✗ La bonne réponse :</strong> <span class="q-answer">${esc(answers)}</span>${extraHTML}${note}`, 'ko');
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
  const d = vRoot();
  const key = vCurKey();
  const t = vTrack(key);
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
    sess.innerHTML = d.n ? `Au total : <strong>${d.ok}/${d.n}</strong> justes · ${pct(d.ok, d.n)} %` : '';
  }

  const L = t.level;
  const cur = VOCAB[L - 1];
  const done = vDoneIn(t, L), need = vNeedFor(L);
  const hiddenInLevel = cur.words.filter(w => t.hidden.includes(w.id)).length;
  const unlocked = vUnlocked(t);
  const validatedTotal = unlocked.filter(w => vIsValidated(t.words[w.id])).length;

  const levelRow = (lvl, i) => {
    const n = i + 1;
    if (n > L) {
      return `<li class="level-row locked"><span class="lv-num">${n}</span>
        <span class="grow"><strong>${esc(lvl.name)}</strong><p>${lvl.words.length} mots · verrouillé</p></span>
        ${n === L + 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-action="vocab-unlock">Débloquer</button>` : ''}</li>`;
    }
    const dn = vDoneIn(t, n), size = lvl.words.length;
    return `<li class="level-row"><span class="lv-num">${n}</span>
      <span class="grow"><strong>${esc(lvl.name)}</strong>
        <span class="meter" aria-hidden="true"><span style="width:${pct(dn, size)}%"></span></span></span>
      <span class="list-value">${dn}/${size}<small>validés</small></span></li>`;
  };
  const shownLevels = VOCAB.slice(0, Math.min(VOCAB.length, L + 1));
  const hiddenCount = VOCAB.length - shownLevels.length;

  const toReview = Object.entries(t.words)
    .filter(([id, st]) => st.ko > 0 && !vIsValidated(st) && !t.hidden.includes(id) && VOCAB_BY_ID.has(id))
    .sort((a, b) => (a[1].s - b[1].s) || (b[1].ko - a[1].ko))
    .slice(0, 10);
  const hiddenWords = t.hidden.map(id => VOCAB_BY_ID.get(id)).filter(Boolean);
  const sessions = sortedWorkouts().filter(w => w.quiz?.n).reverse().slice(0, 8);

  box.innerHTML = `
    <p class="section-title">Progression · ${esc(vTrackLabel(key))}</p>
    <div class="card stack">
      <div class="row"><strong class="grow">Niveau ${L} · ${esc(cur.name)}</strong><span class="muted small num">${done}/${cur.words.length}</span></div>
      <div class="meter big" role="img" aria-label="${done} mots validés sur ${cur.words.length}">
        <span style="width:${pct(done, cur.words.length)}%"></span><i style="left:${UNLOCK_RATIO * 100}%"></i></div>
      <p class="small muted">${L < VOCAB.length
        ? (done >= need ? 'Niveau suivant débloqué !' : `Encore <strong>${need - done}</strong> mot${need - done > 1 ? 's' : ''} à valider pour débloquer le niveau ${L + 1}.`)
        : 'Dernier niveau atteint 🎉'}
        ${hiddenInLevel ? `(${hiddenInLevel} écarté${hiddenInLevel > 1 ? 's' : ''} compté${hiddenInLevel > 1 ? 's' : ''} comme validé${hiddenInLevel > 1 ? 's' : ''}.)` : ''}
        Un mot est validé s’il est trouvé du premier coup, sinon après ${STREAK_AFTER_MISS} bonnes réponses d’affilée.</p>
      <div class="tiles">
        <div class="tile"><div class="label">Mots validés</div><div class="value">${validatedTotal} <small>/ ${unlocked.length}</small></div></div>
        <div class="tile"><div class="label">Réussite du parcours</div><div class="value">${t.n ? `${pct(t.ok, t.n)} <small>%</small>` : '–'}</div>
          <div class="hint">${t.n} réponse${t.n > 1 ? 's' : ''}</div></div>
      </div>
    </div>

    <p class="section-title">Tes 4 parcours</p>
    <ul class="list">${V_TRACKS.map(tr => {
      const tt = vTrack(tr.key);
      const isCur = tr.key === key;
      const val = vUnlocked(tt).filter(w => vIsValidated(tt.words[w.id])).length;
      return `<li><button type="button" class="list-link track-row ${isCur ? 'current' : ''}" data-action="q-track" data-key="${tr.key}" ${isCur ? 'aria-current="true"' : ''}>
        <span class="lv-num" title="Niveau">${tt.level}</span>
        <span class="grow"><strong>${esc(vTrackLabel(tr.key))}</strong>
          <p>Niveau ${tt.level} · ${val} mot${val > 1 ? 's' : ''} validé${val > 1 ? 's' : ''}${tt.n ? ` · ${pct(tt.ok, tt.n)} % de réussite` : ' · pas encore commencé'}</p></span>
        ${isCur ? '<span class="list-value">en cours</span>' : I.chev}
      </button></li>`;
    }).join('')}</ul>

    ${toReview.length ? `
    <p class="section-title">Mots à revoir</p>
    <ul class="list">${toReview.map(([id, st]) => {
      const w = VOCAB_BY_ID.get(id);
      return `<li class="edit-row"><span class="name"><strong>${esc(w.en[0])}</strong> <span class="muted">= ${esc(w.fr.join(' / '))}</span></span>
        <span class="list-value">${st.s}/${STREAK_AFTER_MISS}<small>${st.ko} erreur${st.ko > 1 ? 's' : ''}</small></span></li>`;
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

    <p class="section-title">Niveaux · ${esc(vTrackLabel(key))}</p>
    <ul class="list">${shownLevels.map(levelRow).join('')}
      ${hiddenCount ? `<li class="level-row locked"><span class="lv-num">…</span><span class="grow"><p>Et ${hiddenCount} autres niveaux à débloquer</p></span></li>` : ''}
    </ul>

    ${hiddenWords.length ? `
    <details class="card hidden-words">
      <summary>Mots écartés de ce parcours (${hiddenWords.length})</summary>
      <ul class="list">${hiddenWords.map(w => `
        <li class="edit-row"><span class="name"><strong>${esc(w.en[0])}</strong> <span class="muted">= ${esc(w.fr.join(' / '))}</span></span>
          <button type="button" class="btn btn-sm btn-ghost" data-action="q-unhide" data-id="${esc(w.id)}">Remettre</button></li>`).join('')}
      </ul>
    </details>` : ''}
  `;
}

/* ---------------- Actions ---------------- */
function vSwitchTrack(dir, mode) {
  const d = vRoot();
  d.dir = dir;
  d.mode = mode;
  save();
  render(); // titre, quiz et statistiques du nouveau parcours
}

const vocabActions = {
  'q-dir': el => vSwitchTrack(el.dataset.key, vRoot().mode),
  'q-mode': el => vSwitchTrack(vRoot().dir, el.dataset.key),
  'q-track': el => {
    const [dir, mode] = el.dataset.key.split(':');
    vSwitchTrack(dir, mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
  'q-hide': () => {
    if (!Q) return;
    const t = vTrack(Q.key);
    if (!t.hidden.includes(Q.w.id)) t.hidden.push(Q.w.id);
    const label = Q.w[vSides(Q.dir)[0]][0];
    const unlocked = vCheckUnlock(t);
    save();
    toast(unlocked
      ? `🎉 Niveau ${t.level} débloqué ! « ${label} » ne reviendra plus.`
      : `« ${label} » ne reviendra plus dans ce parcours`, 3500);
    vNext(true);
    vRenderStats();
  },
  'q-unhide': el => {
    const t = vTrack();
    t.hidden = t.hidden.filter(id => id !== el.dataset.id);
    save();
    toast('Mot remis dans le tirage');
    if (!Q) vNext(true);
    vRenderStats();
  },
  'vocab-unlock': () => {
    const t = vTrack();
    if (t.level >= VOCAB.length) return;
    if (!confirm(`Débloquer le niveau ${t.level + 1} (${VOCAB[t.level].name}) en ${vTrackLabel(vCurKey())} sans terminer le niveau ${t.level} ?`)) return;
    t.level++;
    save();
    render();
    toast(`Niveau ${t.level} débloqué`);
  },
};
