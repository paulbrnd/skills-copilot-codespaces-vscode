'use strict';

/* =====================================================================
   Muscu PPL — carnet d’entraînement hors-ligne
   Données stockées dans localStorage (sur l’appareil uniquement).
   ===================================================================== */

const STORE_KEY = 'muscu.data.v1';
const APP_VERSION = '1.2.1';

/* Une séance type est une liste de « postes ». Chaque poste regroupe des
   exercices équivalents (ex. développé couché barre OU haltères) : pendant la
   séance on choisit celui qu’on fait. Chaque exercice garde son propre historique. */
const DEFAULT_SESSIONS = [
  { id: 'push', name: 'Push', color: 'push', slots: [
    ['Développé couché barre', 'Développé couché haltères'],
    ['Développé incliné haltères', 'Développé incliné barre'],
    ['Développé militaire', 'Développé militaire haltères'],
    ['Élévations latérales'],
    ['Dips'],
    ['Extension triceps poulie'],
  ] },
  { id: 'pull', name: 'Pull', color: 'pull', slots: [
    ['Tractions', 'Tirage vertical'],
    ['Rowing barre', 'Rowing haltère'],
    ['Face pull'],
    ['Curl barre', 'Curl haltères'],
    ['Curl marteau'],
  ] },
  { id: 'legs', name: 'Legs', color: 'legs', slots: [
    ['Squat', 'Hack squat'],
    ['Soulevé de terre roumain'],
    ['Presse à cuisses'],
    ['Leg curl'],
    ['Leg extension'],
    ['Mollets debout', 'Mollets assis'],
  ] },
];

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function defaultData() {
  const exercises = {};
  const templates = DEFAULT_SESSIONS.map(s => ({
    id: s.id,
    name: s.name,
    color: s.color,
    slots: s.slots.map(names => ({
      id: uid(),
      lastId: null,
      exerciseIds: names.map(name => {
        const id = uid();
        exercises[id] = { id, name };
        return id;
      }),
    })),
  }));
  return { version: 2, exercises, templates, workouts: [], bodyweight: [], currentId: null, settings: { theme: 'auto', playlists: [] } };
}

function isValidData(d) {
  return !!d && typeof d === 'object' && Array.isArray(d.templates) &&
    !!d.exercises && typeof d.exercises === 'object' && Array.isArray(d.workouts);
}

function normalize(d) {
  d.settings = d.settings || { theme: 'auto' };
  if (!Array.isArray(d.settings.playlists)) d.settings.playlists = [];
  if (!Array.isArray(d.bodyweight)) d.bodyweight = [];
  // v1 → v2 : la liste simple d’exercices devient une liste de postes
  for (const t of d.templates) {
    if (!Array.isArray(t.slots)) {
      t.slots = (t.exerciseIds || []).map(id => ({ id: uid(), lastId: null, exerciseIds: [id] }));
      delete t.exerciseIds;
    }
  }
  // Relie les exercices des séances passées à leur poste (pour pouvoir changer d’équivalent)
  for (const w of d.workouts) {
    const t = d.templates.find(x => x.id === w.templateId);
    for (const en of w.entries) {
      if (!en.slotId && t) en.slotId = t.slots.find(s => s.exerciseIds.includes(en.exerciseId))?.id;
    }
  }
  d.version = 2;
  if (!d.workouts.some(w => w.id === d.currentId)) d.currentId = null;
  return d;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (isValidData(d)) return normalize(d);
    }
  } catch (e) { console.warn('Lecture impossible', e); }
  return defaultData();
}

let db = loadData();

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
  catch (e) { toast('Impossible d’enregistrer (stockage plein ?)'); }
}
save();

/* ---------------- Requêtes ---------------- */
const getTpl = id => db.templates.find(t => t.id === id);
const getEx = id => db.exercises[id];
const exName = id => getEx(id)?.name ?? 'Exercice supprimé';
const getWorkout = id => db.workouts.find(w => w.id === id);
const currentWorkout = () => (db.currentId ? getWorkout(db.currentId) : null);
const accentOf = color => (['push', 'pull', 'legs'].includes(color) ? `accent-${color}` : 'accent-other');
const tplAccent = id => accentOf(getTpl(id)?.color);
const tplExIds = t => t.slots.flatMap(s => s.exerciseIds);
const inTpl = (t, exId) => t.slots.some(s => s.exerciseIds.includes(exId));
const getSlot = (tplId, slotId) => getTpl(tplId)?.slots.find(s => s.id === slotId) || null;
const slotVariants = slot => slot.exerciseIds.filter(getEx);
const exAccent = exId => accentOf(db.templates.find(t => inTpl(t, exId))?.color);
/** Équivalents d’un exercice (dans toutes les séances types), sans lui-même. */
const equivalentsOf = exId => [...new Set(db.templates.flatMap(t => t.slots)
  .filter(s => s.exerciseIds.includes(exId)).flatMap(slotVariants))].filter(id => id !== exId);
/** Variante proposée par défaut : la dernière utilisée, sinon la première. */
function defaultVariant(slot) {
  const v = slotVariants(slot);
  return v.includes(slot.lastId) ? slot.lastId : v[0];
}
const byDate = (a, b) => new Date(a.date) - new Date(b.date);
const validSets = en => en.sets.filter(s => s.r > 0);
const sortedWorkouts = () => [...db.workouts].sort(byDate);

/** Historique d’un exercice : [{ workout, sets }] trié du plus ancien au plus récent. */
function exerciseHistory(exId, { excludeId = null, before = null } = {}) {
  const out = [];
  for (const w of sortedWorkouts()) {
    if (w.id === excludeId) continue;
    if (before && new Date(w.date) >= new Date(before)) continue;
    for (const en of w.entries) {
      if (en.exerciseId !== exId) continue;
      const sets = validSets(en);
      if (sets.length) out.push({ workout: w, sets });
    }
  }
  return out;
}

const lastPerf = (exId, w) => exerciseHistory(exId, { excludeId: w.id, before: w.date }).at(-1) || null;

/* ---------------- Calculs ---------------- */
const e1rm = s => (s.w || 0) * (s.r === 1 ? 1 : 1 + s.r / 30); // formule d’Epley
const bestSet = sets => sets.reduce((b, s) =>
  (!b || (s.w || 0) > (b.w || 0) || ((s.w || 0) === (b.w || 0) && s.r > b.r)) ? s : b, null);
const volume = sets => sets.reduce((a, s) => a + (s.w || 0) * s.r, 0);

/* ---------------- Formatage ---------------- */
const nf1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
const fmt = n => nf1.format(Math.round(n * 10) / 10);
const fmtW = w => (w ? `${fmt(w)} kg` : 'PDC');
const fmtSet = s => `${fmtW(s.w)} × ${s.r}`;
const fmtSetShort = s => `${s.w ? fmt(s.w) : 'PDC'}×${s.r}`;
const fmtInput = v => (v == null ? '' : String(v).replace('.', ','));
const dfShort = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
const dfShortY = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const dfDay = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });
const dfLong = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const dfTime = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });
const fmtDate = iso => {
  const d = new Date(iso);
  return (d.getFullYear() === new Date().getFullYear() ? dfShort : dfShortY).format(d);
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

function relDay(iso) {
  const a = new Date(); a.setHours(0, 0, 0, 0);
  const b = new Date(iso); b.setHours(0, 0, 0, 0);
  const n = Math.round((a - b) / 86400000);
  if (n <= 0) return 'aujourd’hui';
  if (n === 1) return 'hier';
  if (n < 7) return `il y a ${n} j`;
  if (n < 60) return `il y a ${Math.round(n / 7)} sem.`;
  return `le ${dfDay.format(new Date(iso))}`;
}

function fmtDuration(ms) {
  const min = Math.round(ms / 60000);
  if (min < 1) return '< 1 min';
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

function toDateInput(iso) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parseNum(str, int = false) {
  const s = String(str).trim().replace(',', '.');
  if (s === '') return null;
  const n = int ? parseInt(s, 10) : parseFloat(s);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- Icônes ---------------- */
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  back: svg('M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12z'),
  chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 5.4 10 4l8 8-8 8-1.4-1.4 6.6-6.6z"/></svg>',
  check: svg('M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L21 7.5l-1.4-1.4z'),
  close: svg('M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z'),
  chart: svg('M4 19h16v2H4zM5 17l4-6 4 3 5-8 1.7 1-6.2 9.9-4-3L6.7 18z'),
  edit: svg('M4 17.2V20h2.8l8.3-8.3-2.8-2.8zm15.7-7.5a.8.8 0 0 0 0-1.1L17.4 6.3a.8.8 0 0 0-1.1 0l-1.8 1.8 2.8 2.8z'),
  trash: svg('M7 21a2 2 0 0 1-2-2V7H4V5h5V4h6v1h5v2h-1v12a2 2 0 0 1-2 2zM7 7v12h10V7zm2 2h2v8H9zm4 0h2v8h-2z'),
  up: svg('M12 7.6 5.4 14.2 6.8 15.6 12 10.4l5.2 5.2 1.4-1.4z'),
  down: svg('M12 16.4 5.4 9.8l1.4-1.4 5.2 5.2 5.2-5.2 1.4 1.4z'),
  plus: svg('M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z'),
  play: svg('M8 5v14l11-7z'),
  dumbbell: svg('M3 10h2v4H3zM19 10h2v4h-2zM6 7h2v10H6zM16 7h2v10h-2zM8 11h8v2H8z'),
  music: svg('M12 3v10.6A4 4 0 1 0 14 17V7h4V3z'),
  timer: svg('M9 1h6v2H9zm10 6.4 1.4-1.4-1.4-1.4-1.5 1.5A9 9 0 1 0 21 13a9 9 0 0 0-2-5.6zM12 20a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm-1-11h2v5h-2z'),
  scale: svg('M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v14h14V5zm7 2a5 5 0 0 1 4.6 3h-2.3a3 3 0 0 0-1.3-.9V11h-2V9.1a3 3 0 0 0-1.3.9H7.4A5 5 0 0 1 12 7z'),
};

/* ---------------- UI utilitaires ---------------- */
const view = document.getElementById('view');
let toastTimer;
function toast(msg, ms = 2600) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}
const buzz = () => { try { navigator.vibrate?.(12); } catch (e) { /* rien */ } };

function applyTheme() {
  const t = db.settings.theme;
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
}
applyTheme();

const topbar = (title, { back = null, sub = '', actions = '' } = {}) => `
  <header class="topbar">
    ${back ? `<button class="icon-btn" data-action="back" data-fallback="${back}" aria-label="Retour">${I.back}</button>` : ''}
    <h1>${title}${sub ? `<span class="sub">${sub}</span>` : ''}</h1>
    ${actions}
  </header>`;

const emptyState = (title, text = '') => `
  <div class="empty">${I.dumbbell}<p><strong>${title}</strong></p>${text ? `<p>${text}</p>` : ''}</div>`;

/* =====================================================================
   Routeur (hash)
   ===================================================================== */
const navStack = [];
const scrollMemory = {};
let route = { name: '', id: '' };
let lastHash = null;
let replacing = false;

function parseHash() {
  const [, name = '', id = ''] = (location.hash || '#/').slice(1).split('/');
  return { name, id: decodeURIComponent(id) };
}

function onHashChange() {
  const h = location.hash || '#/';
  if (lastHash) scrollMemory[lastHash] = window.scrollY;
  if (replacing) { navStack[navStack.length - 1] = h; replacing = false; }
  else if (navStack.length > 1 && navStack[navStack.length - 2] === h) navStack.pop();
  else if (navStack.at(-1) !== h) navStack.push(h);
  lastHash = h;
  render();
  window.scrollTo(0, scrollMemory[h] || 0);
}

function go(hash) {
  if ((location.hash || '#/') === hash) render();
  else location.hash = hash;
}

function goBack(fallback = '#/') {
  if (navStack.length > 1) history.back();
  else { replacing = true; location.replace(fallback); }
}

const ROUTES = {
  poids: renderBodyweight,
  '': renderHome,
  seance: renderWorkout,
  modele: renderTemplate,
  bilan: renderBilan,
  exercice: renderExercise,
  historique: renderHistory,
  reglages: renderSettings,
};
const TAB_OF = { '': 'home', seance: 'home', modele: 'home', bilan: 'bilan', exercice: 'bilan', poids: 'bilan', historique: 'historique', reglages: 'reglages' };

function render() {
  route = parseHash();
  const fn = ROUTES[route.name] || renderHome;
  view.className = 'view';
  document.body.classList.toggle('in-workout', route.name === 'seance');
  const tab = TAB_OF[route.name] || 'home';
  document.querySelectorAll('.tabbar a').forEach(a => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  fn(route.id);
}

/* =====================================================================
   Accueil : choix de la séance
   ===================================================================== */
function renderHome() {
  const cur = currentWorkout();
  const lastOf = tplId => sortedWorkouts().filter(w => w.templateId === tplId).at(-1);
  const today = cap(dfLong.format(new Date()));

  view.innerHTML = `
    ${topbar('Muscu', { sub: today })}
    ${cur ? `
      <div class="banner ${tplAccent(cur.templateId)}">
        <div class="grow">
          <h3>Séance ${esc(cur.name)} en cours</h3>
          <p>Commencée ${relDay(cur.date) === 'aujourd’hui' ? `à ${dfTime.format(new Date(cur.date))}` : relDay(cur.date)}</p>
        </div>
        <a class="btn btn-primary" href="#/seance/${cur.id}">Reprendre</a>
      </div>` : ''}
    <p class="section-title">Choisis ta séance</p>
    ${db.templates.map(t => {
      const last = lastOf(t.id);
      const n = t.slots.length;
      return `
      <div class="card session-card ${accentOf(t.color)}">
        <button class="session-main" data-action="start" data-id="${esc(t.id)}">
          <h2>${esc(t.name)}</h2>
          <p>${n} exercice${n > 1 ? 's' : ''} · ${last ? `dernière ${relDay(last.date)}` : 'jamais faite'}</p>
        </button>
        <button class="icon-btn" data-action="edit-tpl" data-id="${esc(t.id)}" aria-label="Modifier les exercices de ${esc(t.name)}">${I.edit}</button>
        <button class="btn btn-primary start" data-action="start" data-id="${esc(t.id)}" aria-label="Démarrer ${esc(t.name)}">${I.play}</button>
      </div>`;
    }).join('')}
    <button class="btn btn-ghost btn-block" data-action="tpl-new" style="margin-top:12px">${I.plus} Nouvelle séance type</button>
  `;
}

function startWorkout(tplId) {
  const t = getTpl(tplId);
  if (!t) return;
  const cur = currentWorkout();
  if (cur) {
    if (cur.templateId === tplId) return go(`#/seance/${cur.id}`);
    if (!confirm(`La séance ${cur.name} est en cours. La terminer et démarrer ${t.name} ?`)) return;
    finishWorkout(cur, { quiet: true });
  }
  const w = {
    id: uid(),
    templateId: t.id,
    name: t.name,
    date: new Date().toISOString(),
    endedAt: null,
    entries: [],
  };
  w.entries = t.slots.filter(sl => slotVariants(sl).length).map(sl => {
    const exId = defaultVariant(sl);
    return { exerciseId: exId, slotId: sl.id, sets: initialSets(exId, w) };
  });
  db.workouts.push(w);
  db.currentId = w.id;
  save();
  go(`#/seance/${w.id}`);
}

function initialSets(exId, w) {
  const last = lastPerf(exId, w);
  const n = last ? last.sets.length : 3;
  return Array.from({ length: n }, () => ({ w: null, r: null, done: false }));
}

function finishWorkout(w, { quiet = false } = {}) {
  const prs = [];
  for (const en of w.entries) {
    const sets = validSets(en);
    if (!sets.length) continue;
    const prev = exerciseHistory(en.exerciseId, { excludeId: w.id, before: w.date });
    if (!prev.length) continue;
    const prevMax = Math.max(...prev.flatMap(h => h.sets.map(s => s.w || 0)));
    const curMax = Math.max(...sets.map(s => s.w || 0));
    if (curMax > prevMax) prs.push(`${exName(en.exerciseId)} ${fmt(curMax)} kg`);
  }
  for (const en of w.entries) {
    en.sets = validSets(en).map(s => ({ w: s.w ?? 0, r: s.r, done: true }));
    const slot = getSlot(w.templateId, en.slotId);
    if (slot && en.sets.length) slot.lastId = en.exerciseId; // mémorise l’équivalent choisi
  }
  w.entries = w.entries.filter(en => en.sets.length);
  if (db.currentId === w.id) db.currentId = null;
  if (!w.entries.length) {
    db.workouts = db.workouts.filter(x => x.id !== w.id);
    save();
    if (!quiet) toast('Séance vide : rien n’a été enregistré');
    return false;
  }
  w.endedAt = new Date().toISOString();
  save();
  if (!quiet) toast(prs.length ? `🏆 Record : ${prs.join(', ')}` : 'Séance enregistrée 💪', prs.length ? 4500 : 2600);
  return true;
}

/* =====================================================================
   Séance (saisie des séries)
   ===================================================================== */
function placeholderFor(en, j, last) {
  const ref = last ? (last.sets[j] || last.sets.at(-1)) : null;
  const prev = j > 0 ? en.sets[j - 1] : null;
  const w = prev && prev.w != null ? prev.w : ref ? (ref.w ?? 0) : null;
  const r = ref ? ref.r : prev && prev.r != null ? prev.r : null;
  return { w, r };
}

function setRowHTML(en, j, last) {
  const s = en.sets[j];
  const ph = placeholderFor(en, j, last);
  return `
    <tr class="${s.done ? 'done' : ''}" data-set="${j}">
      <td class="idx">${j + 1}</td>
      <td><input type="text" inputmode="decimal" autocomplete="off" data-field="w"
        value="${fmtInput(s.w)}" placeholder="${ph.w != null ? fmtInput(ph.w) : 'kg'}" aria-label="Poids série ${j + 1}"></td>
      <td><input type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" data-field="r"
        value="${s.r ?? ''}" placeholder="${ph.r ?? 'reps'}" aria-label="Répétitions série ${j + 1}"></td>
      <td><button type="button" class="check-btn" data-action="set-check" aria-pressed="${!!s.done}"
        aria-label="Valider la série ${j + 1}">${I.check}</button></td>
    </tr>`;
}

/** Libellés courts des équivalents : retire les premiers mots communs
    (« Développé couché barre / haltères » → « Barre » / « Haltères »). */
function variantLabels(ids) {
  const words = ids.map(id => exName(id).split(/\s+/));
  let c = 0;
  while (words.every(w => w.length > c + 1) && words.every(w => w[c].toLowerCase() === words[0][c].toLowerCase())) c++;
  return words.map(w => cap(w.slice(c).join(' ')));
}

function exerciseCardHTML(w, i) {
  const en = w.entries[i];
  const last = lastPerf(en.exerciseId, w);
  const lastTxt = last
    ? `Dernière fois (${dfDay.format(new Date(last.workout.date))}) : ${last.sets.map(fmtSetShort).join(' · ')}`
    : 'Première fois sur cet exercice';
  // Équivalents du poste : on choisit celui qu’on fait aujourd’hui
  const slot = getSlot(w.templateId, en.slotId);
  const variants = slot ? slotVariants(slot) : [];
  if (variants.length && !variants.includes(en.exerciseId)) variants.unshift(en.exerciseId);
  const taken = new Set(w.entries.filter(x => x !== en).map(x => x.exerciseId));
  const labels = variantLabels(variants);
  const variantsHTML = variants.length > 1 ? `
      <div class="variants" role="group" aria-label="Exercice équivalent">
        ${variants.map((id, k) => `<button type="button" data-action="variant" data-id="${id}" aria-label="${esc(exName(id))}"
          aria-pressed="${id === en.exerciseId}" ${taken.has(id) ? 'disabled' : ''}>${esc(labels[k])}</button>`).join('')}
      </div>` : '';
  return `
    <section class="card ex-card ${exAccent(en.exerciseId)}" data-ex="${i}">
      <div class="ex-head">
        <div class="grow">
          <h3>${esc(exName(en.exerciseId))}</h3>
          <p class="ex-last num">${lastTxt}</p>
        </div>
        <div class="ex-actions">
          <a class="icon-btn" href="#/exercice/${en.exerciseId}" aria-label="Bilan de ${esc(exName(en.exerciseId))}">${I.chart}</a>
          <button type="button" class="icon-btn" data-action="ex-remove" aria-label="Retirer de la séance">${I.close}</button>
        </div>
      </div>
      ${variantsHTML}
      ${en.sets.length ? `
      <table class="sets">
        <thead><tr><th>#</th><th>Poids (kg)</th><th>Reps</th><th><span class="sr">Fait</span></th></tr></thead>
        <tbody>${en.sets.map((_, j) => setRowHTML(en, j, last)).join('')}</tbody>
      </table>` : '<p class="muted small" style="margin:10px 0 6px">Aucune série.</p>'}
      <div class="set-tools">
        <button type="button" class="btn btn-sm" data-action="set-add">${I.plus} Série</button>
        <button type="button" class="btn btn-sm btn-ghost" data-action="set-del" ${en.sets.length ? '' : 'disabled'}>Retirer la dernière</button>
      </div>
      ${w.endedAt ? '' : en.doneAt
        ? `<button type="button" class="btn btn-block ex-done is-done" data-action="ex-done">${I.check} Terminé à ${dfTime.format(new Date(en.doneAt))} · annuler</button>`
        : `<button type="button" class="btn btn-block ex-done" data-action="ex-done">Exo terminé · passer au suivant</button>`}
    </section>`;
}

function renderWorkout(id) {
  const w = getWorkout(id);
  if (!w) {
    view.innerHTML = topbar('Séance', { back: '#/' }) + emptyState('Séance introuvable');
    return;
  }
  const t = getTpl(w.templateId);
  const inProgress = !w.endedAt;
  view.className = `view ${accentOf(t?.color)}`;
  const sub = inProgress
    ? `En cours · ${dfTime.format(new Date(w.date))}`
    : `${fmtDuration(new Date(w.endedAt) - new Date(w.date))}`;

  view.innerHTML = `
    ${topbar(`<span class="row"><span class="dot"></span>${esc(w.name)}</span>`, {
      back: '#/',
      sub: `<input type="date" class="date-input" data-field="wdate" value="${toDateInput(w.date)}" aria-label="Date de la séance"> · ${sub}`,
    })}
    ${inProgress ? `
    <div class="timerbar" id="timerbar">
      <div class="timer">
        <span class="t-label">Séance</span>
        <span class="t-val num" id="t-session">–</span>
      </div>
      <button type="button" class="timer rest" data-action="rest-reset" aria-label="Relancer le chrono depuis la dernière série">
        <span class="t-label">Depuis la dernière série</span>
        <span class="t-val num" id="t-rest">–</span>
      </button>
      ${musicButtonHTML()}
    </div>` : ''}
    <div id="ex-list">
      ${w.entries.map((_, i) => exerciseCardHTML(w, i)).join('') || '<div class="card muted">Aucun exercice dans cette séance.</div>'}
    </div>
    <div class="workout-footer">
      <button type="button" class="btn btn-block" data-action="add-ex">${I.plus} Ajouter un exercice</button>
      ${inProgress
        ? '<button type="button" class="btn btn-primary btn-block" data-action="finish">Terminer la séance</button>'
        : '<button type="button" class="btn btn-primary btn-block" data-action="back" data-fallback="#/historique">Fermer</button>'}
      ${t ? `<a class="btn btn-ghost btn-block" href="#/modele/${esc(t.id)}">Modifier la séance type ${esc(t.name)}</a>` : ''}
      <button type="button" class="btn btn-ghost btn-danger btn-block" data-action="delete-workout">Supprimer cette séance</button>
    </div>
  `;
  updateTimers();
}

/* ---------------- Chronos de séance ---------------- */
const pad2 = n => String(n).padStart(2, '0');
function fmtElapsedMin(ms) {
  const m = Math.floor(ms / 60000);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${pad2(m % 60)}`;
}
function fmtClock(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  if (sec >= 3600) return `${Math.floor(sec / 3600)} h ${pad2(Math.floor(sec / 60) % 60)}`;
  return `${Math.floor(sec / 60)}:${pad2(sec % 60)}`;
}
function updateTimers() {
  if (route.name !== 'seance') return;
  const w = getWorkout(route.id);
  const elS = document.getElementById('t-session');
  const elR = document.getElementById('t-rest');
  if (!w || !elS) return;
  const now = Date.now();
  const since = now - new Date(w.date).getTime();
  // Séance dont la date a été changée à la main : le chrono n’a plus de sens
  elS.textContent = since >= 0 && since < 12 * 3600e3 ? fmtElapsedMin(since) : '–';
  if (elR) {
    elR.textContent = w.restStart ? fmtClock(now - new Date(w.restStart).getTime()) : '–';
    elR.parentElement.classList.toggle('idle', !w.restStart);
  }
}
/** Relance le chrono « depuis la dernière série » (validation d’une série ou appui sur le chrono). */
function restartRest(w) {
  w.restStart = new Date().toISOString();
  buzz();
  updateTimers();
  const box = document.getElementById('t-rest')?.parentElement;
  if (box) { box.classList.remove('pulse'); void box.offsetWidth; box.classList.add('pulse'); }
}
setInterval(updateTimers, 1000);
document.addEventListener('visibilitychange', updateTimers);

/* ---------------- Musique (YouTube Music) ---------------- */
const YTM_HOME = 'https://music.youtube.com/';
function musicButtonHTML() {
  const pls = db.settings.playlists;
  if (pls.length > 1) {
    return `<button type="button" class="music-btn" data-action="music" aria-label="Choisir une playlist">${I.music}</button>`;
  }
  const p = pls[0];
  return `<a class="music-btn" href="${esc(p ? p.url : YTM_HOME)}" target="_blank" rel="noopener"
    aria-label="Ouvrir ${esc(p ? p.name : 'YouTube Music')}">${I.music}</a>`;
}
function openMusicSheet() {
  const dlg = document.getElementById('music');
  document.getElementById('music-list').innerHTML = db.settings.playlists.map(p => `
    <li><a href="${esc(p.url)}" target="_blank" rel="noopener">${I.music}<span>${esc(p.name)}</span></a></li>`).join('') +
    `<li><a href="${YTM_HOME}" target="_blank" rel="noopener">${I.play}<span>Ouvrir YouTube Music</span></a></li>`;
  dlg.showModal();
}

function rerenderCard(w, i, focusSel) {
  const card = view.querySelector(`[data-ex="${i}"]`);
  if (!card) return render();
  card.outerHTML = exerciseCardHTML(w, i);
  if (focusSel) view.querySelector(`[data-ex="${i}"] ${focusSel}`)?.focus();
}

function refreshPlaceholders(card, w) {
  const i = +card.dataset.ex;
  const en = w.entries[i];
  const last = lastPerf(en.exerciseId, w);
  card.querySelectorAll('tr[data-set]').forEach(tr => {
    const ph = placeholderFor(en, +tr.dataset.set, last);
    tr.querySelector('[data-field="w"]').placeholder = ph.w != null ? fmtInput(ph.w) : 'kg';
    tr.querySelector('[data-field="r"]').placeholder = ph.r ?? 'reps';
  });
}

/* =====================================================================
   Séance type (modèle) : modifier les exercices
   ===================================================================== */
function renderTemplate(id) {
  const t = getTpl(id);
  if (!t) {
    view.innerHTML = topbar('Séance type', { back: '#/' }) + emptyState('Séance type introuvable');
    return;
  }
  view.className = `view ${accentOf(t.color)}`;
  t.slots = t.slots.filter(sl => slotVariants(sl).length);
  const slots = t.slots;
  view.innerHTML = `
    ${topbar('Modifier la séance', { back: '#/' })}
    <label class="field">
      <span>Nom de la séance</span>
      <input type="text" data-field="tpl-name" value="${esc(t.name)}" maxlength="40" autocomplete="off">
    </label>
    <p class="section-title">Exercices (${slots.length})</p>
    ${slots.length ? `<ul class="list">
      ${slots.map((sl, i) => `
        <li class="slot" data-slot-id="${sl.id}">
          ${slotVariants(sl).map((exId, k) => `
          <div class="edit-row ${k ? 'alt' : ''}" data-ex-id="${exId}">
            ${k ? '<span class="or">ou</span>' : ''}
            <span class="name">${esc(exName(exId))}</span>
            ${k === 0 ? `
            <button type="button" class="icon-btn" data-action="slot-up" ${i === 0 ? 'disabled' : ''} aria-label="Monter">${I.up}</button>
            <button type="button" class="icon-btn" data-action="slot-down" ${i === slots.length - 1 ? 'disabled' : ''} aria-label="Descendre">${I.down}</button>` : ''}
            <button type="button" class="icon-btn" data-action="ex-rename" data-id="${exId}" aria-label="Renommer ${esc(exName(exId))}">${I.edit}</button>
            <button type="button" class="icon-btn danger" data-action="variant-remove" aria-label="Retirer ${esc(exName(exId))}">${I.trash}</button>
          </div>`).join('')}
          <button type="button" class="alt-add" data-action="variant-add">${I.plus} Équivalent</button>
        </li>`).join('')}
    </ul>` : '<div class="card muted">Aucun exercice pour l’instant.</div>'}
    <div class="workout-footer">
      <button type="button" class="btn btn-block" data-action="tpl-add">${I.plus} Ajouter un exercice</button>
      <button type="button" class="btn btn-primary btn-block" data-action="start" data-id="${esc(t.id)}">${I.play} Démarrer cette séance</button>
      <button type="button" class="btn btn-ghost btn-danger btn-block" data-action="tpl-delete">Supprimer cette séance type</button>
    </div>
    <p class="muted small" style="margin-top:16px">
      Un <strong>équivalent</strong> remplace l’exercice au même poste (ex. développé couché barre ou haltères) :
      pendant la séance, tu choisis celui que tu fais. Chacun garde son propre historique.<br>
      Retirer un exercice d’une séance ne supprime pas son historique.</p>
  `;
}

/* =====================================================================
   Bilan : liste des exercices
   ===================================================================== */
function renderBilan() {
  const ws = db.workouts.filter(w => w.entries.some(en => validSets(en).length));
  const now = new Date();
  const monday = new Date(now); monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const nWeek = ws.filter(w => new Date(w.date) >= monday).length;
  const nMonth = ws.filter(w => new Date(w.date) >= monthStart).length;

  const row = (exId, alt = false) => {
    const h = exerciseHistory(exId);
    const all = h.flatMap(x => x.sets);
    const best = bestSet(all);
    const n = h.length;
    return `
      <li><a class="list-link ${alt ? 'alt' : ''} ${exAccent(exId)}" href="#/exercice/${exId}">
        ${alt ? '<span class="or">ou</span>' : '<span class="dot"></span>'}
        <span class="grow"><strong>${esc(exName(exId))}</strong>
          <p>${n ? `${n} séance${n > 1 ? 's' : ''} · ${relDay(h.at(-1).workout.date)}` : 'Pas encore de données'}</p></span>
        ${best ? `<span class="list-value">${best.w ? `${fmt(best.w)} kg` : `${best.r} reps`}<small>record</small></span>` : ''}
        ${I.chev}
      </a></li>`;
  };
  const slotRows = sl => slotVariants(sl).map((exId, k) => row(exId, k > 0)).join('');

  const bw = sortedBodyweight();
  const bwLast = bw.at(-1), bwPrev = bw.at(-2);
  const allTplIds = new Set(db.templates.flatMap(tplExIds));
  const others = Object.keys(db.exercises).filter(id => !allTplIds.has(id) && exerciseHistory(id).length);

  view.innerHTML = `
    ${topbar('Bilan', { sub: 'Progression par exercice' })}
    <div class="tiles">
      <div class="tile"><div class="label">Cette semaine</div><div class="value">${nWeek} <small>séance${nWeek > 1 ? 's' : ''}</small></div></div>
      <div class="tile"><div class="label">Ce mois-ci</div><div class="value">${nMonth} <small>séance${nMonth > 1 ? 's' : ''}</small></div></div>
    </div>
    <p class="section-title">Corps</p>
    <ul class="list">
      <li><a class="list-link" href="#/poids">
        <span class="list-icon">${I.scale}</span>
        <span class="grow"><strong>Poids de corps</strong>
          <p>${bwLast ? `pesé ${relDay(bwLast.date)}` : 'Touche pour noter ton poids'}</p></span>
        ${bwLast ? `<span class="list-value">${fmt(bwLast.kg)} kg${bwPrev ? `<small>${fmtDelta(bwLast.kg - bwPrev.kg)}</small>` : ''}</span>` : ''}
        ${I.chev}
      </a></li>
    </ul>
    ${db.templates.map(t => {
      const html = t.slots.map(slotRows).join('');
      return html ? `<p class="section-title">${esc(t.name)}</p><ul class="list">${html}</ul>` : '';
    }).join('')}
    ${others.length ? `<p class="section-title">Autres exercices</p><ul class="list">${others.map(id => row(id)).join('')}</ul>` : ''}
  `;
}

/* =====================================================================
   Bilan d’un exercice : stats, courbe, historique
   ===================================================================== */
let chartMetric = {};

function metricsFor(bodyweight) {
  return bodyweight
    ? [
      { key: 'reps', label: 'Reps max', int: true, val: s => Math.max(...s.map(x => x.r)), fmt: v => `${fmt(v)} reps` },
      { key: 'tot', label: 'Total reps', int: true, val: s => s.reduce((a, x) => a + x.r, 0), fmt: v => `${fmt(v)} reps` },
    ]
    : [
      { key: 'max', label: 'Charge max', val: s => Math.max(...s.map(x => x.w || 0)), fmt: v => `${fmt(v)} kg` },
      { key: '1rm', label: '1RM estimé', val: s => Math.max(...s.map(e1rm)), fmt: v => `${fmt(v)} kg` },
      { key: 'vol', label: 'Volume', val: volume, fmt: v => `${fmt(v)} kg` },
    ];
}

function renderExercise(id) {
  const ex = getEx(id);
  if (!ex) {
    view.innerHTML = topbar('Exercice', { back: '#/bilan' }) + emptyState('Exercice introuvable');
    return;
  }
  view.className = `view ${exAccent(id)}`;
  const tplNames = db.templates.filter(t => inTpl(t, id)).map(t => t.name).join(', ');
  const h = exerciseHistory(id);
  const eq = equivalentsOf(id);
  const head = topbar(esc(ex.name), {
    back: '#/bilan',
    sub: tplNames ? esc(tplNames) : 'Hors séance type',
    actions: `<button class="icon-btn" data-action="ex-rename" data-id="${id}" aria-label="Renommer">${I.edit}</button>`,
  }) + (eq.length ? `
    <div class="eq-links"><span class="muted small">Équivalents :</span>
      ${eq.map(x => `<a class="chip" href="#/exercice/${x}">${esc(exName(x))}</a>`).join('')}
    </div>` : '');

  if (!h.length) {
    view.innerHTML = head + emptyState('Pas encore de données', 'Fais une séance avec cet exercice pour voir ta progression ici.') +
      `<button class="btn btn-ghost btn-danger btn-block" data-action="ex-delete" data-id="${id}">Supprimer cet exercice</button>`;
    return;
  }

  const all = h.flatMap(x => x.sets);
  const bodyweight = all.every(s => !s.w);
  const best = bestSet(all);
  const bestW = h.find(x => x.sets.includes(best)).workout;
  const best1rm = Math.max(...all.map(e1rm));
  const first = h[0].workout, last = h.at(-1);
  const metrics = metricsFor(bodyweight);
  const mKey = metrics.some(m => m.key === chartMetric[id]) ? chartMetric[id] : metrics[0].key;

  view.innerHTML = `
    ${head}
    <div class="tiles">
      <div class="tile">
        <div class="label">Record</div>
        <div class="value">${bodyweight ? `${best.r} <small>reps</small>` : `${fmt(best.w)} <small>kg</small>`}</div>
        <div class="hint">${bodyweight ? 'au poids du corps' : `× ${best.r} reps`} · ${dfDay.format(new Date(bestW.date))}</div>
      </div>
      ${bodyweight ? `
      <div class="tile">
        <div class="label">Total reps (dernière)</div>
        <div class="value">${last.sets.reduce((a, s) => a + s.r, 0)}</div>
        <div class="hint">${plural(last.sets.length, 'série')}</div>
      </div>` : `
      <div class="tile">
        <div class="label">1RM estimé</div>
        <div class="value">${fmt(best1rm)} <small>kg</small></div>
        <div class="hint">formule d’Epley</div>
      </div>`}
      <div class="tile">
        <div class="label">Séances</div>
        <div class="value">${h.length}</div>
        <div class="hint">depuis le ${dfDay.format(new Date(first.date))}</div>
      </div>
      <div class="tile">
        <div class="label">Dernière fois</div>
        <div class="value" style="font-size:20px">${cap(relDay(last.workout.date))}</div>
        <div class="hint num">meilleure : ${fmtSet(bestSet(last.sets))}</div>
      </div>
    </div>

    <p class="section-title">Progression</p>
    <div class="card chart-card">
      <div class="segmented" role="group" aria-label="Mesure affichée">
        ${metrics.map(m => `<button type="button" data-action="metric" data-id="${id}" data-key="${m.key}" aria-pressed="${m.key === mKey}">${m.label}</button>`).join('')}
      </div>
      <div class="chart" id="chart"></div>
    </div>

    <p class="section-title">Historique</p>
    <ul class="list">
      ${[...h].reverse().map(x => {
        const b = bestSet(x.sets);
        const vol = volume(x.sets);
        return `
        <li><a class="hist-link" href="#/seance/${x.workout.id}">
          <div class="when"><b>${cap(fmtDate(x.workout.date))}</b><span class="muted">${esc(x.workout.name)}</span></div>
          <div class="chips">${x.sets.map(s => `<span class="chip ${s === b ? 'best' : ''}">${fmtSet(s)}</span>`).join('')}</div>
          <p class="muted small num" style="margin-top:6px">${plural(x.sets.length, 'série')} · ${bodyweight
            ? `${x.sets.reduce((a, s) => a + s.r, 0)} reps au total`
            : `volume ${fmt(vol)} kg · 1RM est. ${fmt(Math.max(...x.sets.map(e1rm)))} kg`}</p>
        </a></li>`;
      }).join('')}
    </ul>
  `;
  drawExerciseChart(id);
}

function drawExerciseChart(id) {
  const box = document.getElementById('chart');
  if (!box) return;
  const h = exerciseHistory(id);
  const bodyweight = h.flatMap(x => x.sets).every(s => !s.w);
  const metrics = metricsFor(bodyweight);
  const m = metrics.find(x => x.key === chartMetric[id]) || metrics[0];
  const pts = h.map(x => ({
    t: new Date(x.workout.date).getTime(),
    v: m.val(x.sets),
    note: fmtSet(bestSet(x.sets)),
    date: x.workout.date,
  }));
  drawChart(box, pts, m.fmt, m.label, !!m.int);
}

/* ---------------- Graphique SVG (une série) ---------------- */
function niceTicks(min, max, count = 4, integer = false) {
  const floor0 = min >= 0;
  if (min === max) { const pad = Math.abs(min) * 0.1 || 1; min -= pad; max += pad; }
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const err = raw / mag;
  let step = (err < 1.5 ? 1 : err < 3 ? 2 : err < 7 ? 5 : 10) * mag;
  if (integer) step = Math.max(1, Math.round(step));
  let lo = Math.floor(min / step) * step;
  if (floor0 && lo < 0) lo = 0;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return ticks;
}

const fmtTick = v => (Math.abs(v) >= 10000 ? `${nf1.format(v / 1000)}k` : nf1.format(v));

function drawChart(box, pts, fmtVal, label, integer = false) {
  if (pts.length < 2) {
    box.innerHTML = `<p class="chart-empty">${pts.length ? 'Encore une séance et la courbe apparaît 📈' : 'Pas encore de données'}</p>`;
    return;
  }
  const W = Math.max(260, box.clientWidth);
  box.dataset.w = W;
  const H = 210;
  const lastLbl = fmtVal(pts.at(-1).v);
  const m = { t: 16, r: Math.min(90, 14 + lastLbl.length * 7), b: 28, l: 40 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const vals = pts.map(p => p.v);
  const ticks = niceTicks(Math.min(...vals), Math.max(...vals), 4, integer);
  const y0 = ticks[0], y1 = ticks.at(-1);
  const t0 = pts[0].t, t1 = pts.at(-1).t;
  const X = t => m.l + (t1 === t0 ? iw / 2 : ((t - t0) / (t1 - t0)) * iw);
  const Y = v => m.t + ih - (y1 === y0 ? ih / 2 : ((v - y0) / (y1 - y0)) * ih);
  const P = pts.map(p => ({ ...p, x: X(p.t), y: Y(p.v) }));
  const line = P.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join('');
  const base = Y(y0).toFixed(1);
  const area = `${line}L${P.at(-1).x.toFixed(1)},${base}L${P[0].x.toFixed(1)},${base}Z`;
  const showDots = P.length <= 30;
  const lp = P.at(-1);

  box.innerHTML = `
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" tabindex="0" role="img"
      aria-label="${esc(label)} : de ${esc(fmtVal(pts[0].v))} le ${dfDay.format(new Date(pts[0].date))} à ${esc(lastLbl)} le ${dfDay.format(new Date(lp.date))}">
      <g class="grid">
        ${ticks.map((v, i) => `<line ${i === 0 ? 'class="axis"' : ''} x1="${m.l}" x2="${W - m.r + 4}" y1="${Y(v)}" y2="${Y(v)}"/>
          <text x="${m.l - 8}" y="${Y(v)}" text-anchor="end" dy="0.32em">${fmtTick(v)}</text>`).join('')}
      </g>
      <text x="${P[0].x}" y="${H - 8}" text-anchor="start">${dfDay.format(new Date(pts[0].date))}</text>
      <text x="${lp.x}" y="${H - 8}" text-anchor="end">${dfDay.format(new Date(lp.date))}</text>
      <path class="area" d="${area}"/>
      <path class="series" d="${line}"/>
      ${showDots ? P.map(p => `<circle class="pt" cx="${p.x}" cy="${p.y}" r="4"/>`).join('') : `<circle class="pt" cx="${lp.x}" cy="${lp.y}" r="4"/>`}
      <text class="end-label" x="${lp.x + 9}" y="${lp.y}" dy="0.32em">${esc(lastLbl)}</text>
      <line class="cross" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" visibility="hidden"/>
      <circle class="pt hl" r="6" visibility="hidden"/>
    </svg>
    <div class="chart-tip" hidden></div>`;

  const svgEl = box.querySelector('svg');
  const cross = svgEl.querySelector('.cross');
  const hl = svgEl.querySelector('.hl');
  const tip = box.querySelector('.chart-tip');
  let idx = -1;

  const show = i => {
    idx = Math.max(0, Math.min(P.length - 1, i));
    const p = P[idx];
    cross.setAttribute('x1', p.x); cross.setAttribute('x2', p.x);
    cross.setAttribute('visibility', 'visible');
    hl.setAttribute('cx', p.x); hl.setAttribute('cy', p.y);
    hl.setAttribute('visibility', 'visible');
    tip.innerHTML = `<b>${esc(fmtVal(p.v))}</b><br>${esc(cap(fmtDate(p.date)))}${p.note ? ` · ${esc(p.note)}` : ''}`;
    tip.hidden = false;
    const tw = tip.offsetWidth;
    tip.style.left = `${Math.max(tw / 2 + 2, Math.min(W - tw / 2 - 2, p.x))}px`;
    tip.style.top = `${p.y > 70 ? p.y - tip.offsetHeight - 12 : p.y + 14}px`;
  };
  const hide = () => {
    idx = -1;
    cross.setAttribute('visibility', 'hidden');
    hl.setAttribute('visibility', 'hidden');
    tip.hidden = true;
  };
  const nearest = e => {
    const r = svgEl.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    let bi = 0, bd = Infinity;
    P.forEach((p, i) => { const d = Math.abs(p.x - x); if (d < bd) { bd = d; bi = i; } });
    return bi;
  };
  svgEl.addEventListener('pointermove', e => show(nearest(e)));
  svgEl.addEventListener('pointerdown', e => show(nearest(e)));
  svgEl.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
  svgEl.addEventListener('blur', hide);
  svgEl.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { show(idx < 0 ? 0 : idx + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { show(idx < 0 ? P.length - 1 : idx - 1); e.preventDefault(); }
    else if (e.key === 'Escape') hide();
  });
}

/* =====================================================================
   Poids de corps
   ===================================================================== */
const sortedBodyweight = () => [...db.bodyweight].sort(byDate);
const fmtDelta = d => (Math.abs(d) < 0.05 ? '=' : `${d > 0 ? '+' : '−'}${fmt(Math.abs(d))} kg`);

function renderBodyweight() {
  const list = sortedBodyweight();
  const last = list.at(-1), first = list[0];
  const today = toDateInput(new Date().toISOString());
  // Évolution sur ~30 jours : pesée la plus récente datant d’au moins 30 jours
  const ref30 = last ? [...list].reverse().find(e => new Date(last.date) - new Date(e.date) >= 30 * 864e5) : null;

  view.innerHTML = `
    ${topbar('Poids de corps', { back: '#/bilan' })}
    <div class="card stack">
      <div class="bw-row">
        <label class="field grow"><span>Date</span>
          <input type="date" id="bw-date" value="${today}" max="${today}"></label>
        <label class="field bw-kg"><span>Poids (kg)</span>
          <input type="text" id="bw-kg" inputmode="decimal" autocomplete="off" enterkeyhint="done"
            placeholder="${last ? fmtInput(last.kg) : '75'}" data-enter="bw-add"></label>
      </div>
      <button type="button" class="btn btn-primary btn-block" data-action="bw-add">Enregistrer</button>
    </div>
    ${list.length ? `
    <div class="tiles" style="margin-top:12px">
      <div class="tile">
        <div class="label">Actuel</div>
        <div class="value">${fmt(last.kg)} <small>kg</small></div>
        <div class="hint">${cap(relDay(last.date))}</div>
      </div>
      <div class="tile">
        <div class="label">${ref30 ? 'Sur 30 jours' : 'Évolution'}</div>
        <div class="value">${list.length > 1 ? fmtDelta(last.kg - (ref30 || first).kg) : '–'}</div>
        <div class="hint">${list.length > 1 ? `depuis le ${dfDay.format(new Date((ref30 || first).date))}` : 'une seule pesée'}</div>
      </div>
    </div>
    <p class="section-title">Évolution</p>
    <div class="card chart-card"><div class="chart" id="chart"></div></div>
    <p class="section-title">Pesées (${list.length})</p>
    <ul class="list">
      ${[...list].reverse().map((e, k, arr) => {
        const prev = arr[k + 1];
        return `
        <li class="edit-row">
          <span class="name">${cap(fmtDate(e.date))}</span>
          <span class="list-value">${fmt(e.kg)} kg${prev ? `<small>${fmtDelta(e.kg - prev.kg)}</small>` : ''}</span>
          <button type="button" class="icon-btn danger" data-action="bw-remove" data-id="${e.id}" aria-label="Supprimer la pesée du ${esc(fmtDate(e.date))}">${I.trash}</button>
        </li>`;
      }).join('')}
    </ul>` : emptyState('Aucune pesée pour l’instant', 'Pèse-toi idéalement le matin, à jeun, pour suivre une tendance fiable.')}
  `;
  drawBodyweightChart();
}

function drawBodyweightChart() {
  const box = document.getElementById('chart');
  if (!box) return;
  const pts = sortedBodyweight().map(e => ({ t: new Date(e.date).getTime(), v: e.kg, note: '', date: e.date }));
  drawChart(box, pts, v => `${fmt(v)} kg`, 'Poids de corps');
}

/* =====================================================================
   Historique des séances
   ===================================================================== */
function renderHistory() {
  const ws = sortedWorkouts().reverse();
  view.innerHTML = `
    ${topbar('Historique', { sub: `${ws.length} séance${ws.length > 1 ? 's' : ''}` })}
    ${ws.length ? `<ul class="list">${ws.map(w => {
      const sets = w.entries.flatMap(validSets);
      const nEx = w.entries.filter(en => validSets(en).length).length;
      const vol = volume(sets);
      return `
        <li><a class="list-link ${tplAccent(w.templateId)}" href="#/seance/${w.id}">
          <span class="dot"></span>
          <span class="grow"><strong>${esc(w.name)}</strong> <span class="muted">· ${cap(fmtDate(w.date))}</span>
            <p class="num">${nEx} exercice${nEx > 1 ? 's' : ''} · ${sets.length} série${sets.length > 1 ? 's' : ''}${vol ? ` · ${fmt(vol)} kg` : ''}</p></span>
          <span class="list-value">${w.endedAt ? fmtDuration(new Date(w.endedAt) - new Date(w.date)) : 'en cours'}</span>
          ${I.chev}
        </a></li>`;
    }).join('')}</ul>`
    : emptyState('Aucune séance pour l’instant', 'Choisis Push, Pull ou Legs dans l’onglet Séances pour commencer.')}
  `;
}

/* =====================================================================
   Réglages : thème, sauvegarde
   ===================================================================== */
function renderSettings() {
  const t = db.settings.theme || 'auto';
  const nW = db.workouts.length;
  const nEx = Object.keys(db.exercises).length;
  const pls = db.settings.playlists;
  view.innerHTML = `
    ${topbar('Réglages')}
    <p class="section-title">Apparence</p>
    <div class="segmented" role="group" aria-label="Thème">
      ${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, l]) =>
        `<button type="button" data-action="theme" data-key="${k}" aria-pressed="${t === k}">${l}</button>`).join('')}
    </div>

    <p class="section-title">Musique · YouTube Music</p>
    <div class="card stack">
      <p class="small muted">Enregistre tes playlists : le bouton ${'<span class="inline-icon">' + I.music + '</span>'} en haut de la séance
        les ouvre directement dans l’appli YouTube Music.</p>
      ${pls.length ? `<ul class="list">${pls.map(p => `
        <li class="edit-row">
          <span class="name">${esc(p.name)}</span>
          <a class="icon-btn" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Ouvrir ${esc(p.name)}">${I.play}</a>
          <button type="button" class="icon-btn danger" data-action="playlist-remove" data-id="${p.id}" aria-label="Supprimer ${esc(p.name)}">${I.trash}</button>
        </li>`).join('')}</ul>` : ''}
      <label class="field"><span>Nom de la playlist</span>
        <input type="text" id="pl-name" maxlength="40" autocomplete="off" placeholder="Ex. Muscu énergie"></label>
      <label class="field"><span>Lien de la playlist</span>
        <input type="url" id="pl-url" inputmode="url" autocomplete="off" placeholder="https://music.youtube.com/playlist?list=…" data-enter="playlist-add"></label>
      <button type="button" class="btn btn-block" data-action="playlist-add">${I.plus} Ajouter la playlist</button>
      <p class="small muted">Pour copier le lien : dans YouTube Music, ouvre la playlist → <strong>Partager</strong> → <strong>Copier le lien</strong>.</p>
    </div>

    <p class="section-title">Sauvegarde</p>
    <div class="card stack">
      <p class="small muted">Tes données (${nW} séance${nW > 1 ? 's' : ''}, ${nEx} exercices) sont enregistrées uniquement sur ce téléphone.
        Exporte-les de temps en temps pour ne rien perdre.</p>
      <p class="small muted" id="persist-info"></p>
      <button type="button" class="btn btn-block" data-action="export">Exporter mes données</button>
      <button type="button" class="btn btn-block" data-action="import">Importer une sauvegarde</button>
      <input type="file" id="import-file" accept="application/json,.json" hidden>
    </div>

    <p class="section-title">Zone dangereuse</p>
    <button type="button" class="btn btn-ghost btn-danger btn-block" data-action="reset">Tout effacer et repartir de zéro</button>
    <p class="muted small" style="margin-top:20px;text-align:center">Muscu PPL · v${APP_VERSION}</p>
  `;
  navigator.storage?.persisted?.().then(p => {
    const el = document.getElementById('persist-info');
    if (el) el.textContent = p ? '✓ Stockage persistant activé.' : 'Astuce : ajoute l’app à l’écran d’accueil pour que le navigateur conserve les données.';
  }).catch(() => {});
}

async function exportData() {
  const json = JSON.stringify(db, null, 2);
  const name = `muscu-sauvegarde-${toDateInput(new Date().toISOString())}.json`;
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Sauvegarde Muscu' });
      return;
    }
  } catch (e) {
    if (e.name === 'AbortError') return;
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast('Sauvegarde téléchargée');
}

async function importData(file) {
  try {
    const d = JSON.parse(await file.text());
    if (!isValidData(d)) throw new Error('format');
    if (!confirm(`Remplacer les données actuelles par cette sauvegarde (${d.workouts.length} séances) ?`)) return;
    db = normalize(d);
    save();
    applyTheme();
    toast('Sauvegarde importée ✓');
    go('#/');
  } catch (e) {
    toast('Fichier invalide');
  }
}

/* =====================================================================
   Sélecteur d’exercice (dialog)
   ===================================================================== */
const picker = document.getElementById('picker');
const pickerInput = document.getElementById('picker-input');
const pickerList = document.getElementById('picker-list');
const pickerCreate = document.getElementById('picker-create');
const pickerKeep = document.getElementById('picker-keep');
let pickerCfg = null;

function openPicker(cfg) {
  pickerCfg = cfg;
  document.getElementById('picker-title').textContent = cfg.title || 'Ajouter un exercice';
  document.getElementById('picker-keep-wrap').hidden = !cfg.keepLabel;
  document.getElementById('picker-keep-label').textContent = cfg.keepLabel || '';
  pickerKeep.checked = !!cfg.keepDefault;
  pickerInput.value = '';
  renderPickerList();
  picker.showModal();
}

function renderPickerList() {
  const q = norm(pickerInput.value);
  const exclude = new Set(pickerCfg?.exclude || []);
  const all = Object.values(db.exercises);
  const items = all
    .filter(e => !exclude.has(e.id) && (!q || norm(e.name).includes(q)))
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  const exact = all.some(e => norm(e.name) === q);
  pickerCreate.hidden = !q || exact;
  pickerCreate.textContent = `Créer « ${pickerInput.value.trim()} »`;
  document.getElementById('picker-list-label').hidden = !items.length && !!q;
  pickerList.innerHTML = items.length
    ? items.map(e => {
      const tn = db.templates.filter(t => inTpl(t, e.id)).map(t => t.name).join(', ');
      return `<li><button type="button" data-pick="${e.id}"><span class="dot ${exAccent(e.id)}"></span>${esc(e.name)}${tn ? `<small>${esc(tn)}</small>` : ''}</button></li>`;
    }).join('')
    : `<li class="none">${q ? 'Aucun exercice existant ne correspond.' : 'Tous les exercices sont déjà dans la séance.'}</li>`;
}

function pick(exId) {
  const cfg = pickerCfg;
  const keep = pickerKeep.checked;
  picker.close();
  cfg?.onPick(exId, keep);
}

function createFromPicker() {
  const name = pickerInput.value.trim();
  if (!name) return;
  const id = uid();
  db.exercises[id] = { id, name };
  save();
  pick(id);
}

pickerInput.addEventListener('input', renderPickerList);
pickerInput.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  if (!pickerCreate.hidden) createFromPicker();
  else {
    const btns = pickerList.querySelectorAll('[data-pick]');
    if (btns.length === 1) pick(btns[0].dataset.pick);
  }
});
pickerCreate.addEventListener('click', createFromPicker);
pickerList.addEventListener('click', e => {
  const b = e.target.closest('[data-pick]');
  if (b) pick(b.dataset.pick);
});
picker.addEventListener('click', e => { if (e.target === picker) picker.close(); });
const musicDlg = document.getElementById('music');
musicDlg.addEventListener('click', e => {
  if (e.target === musicDlg || e.target.closest('a')) musicDlg.close();
});

/* =====================================================================
   Actions (délégation d’événements)
   ===================================================================== */
function renameExercise(exId) {
  const ex = getEx(exId);
  if (!ex) return;
  const name = prompt('Nouveau nom de l’exercice :', ex.name);
  if (name == null || !name.trim()) return;
  ex.name = name.trim();
  save();
  render();
}

const actions = {
  back: el => goBack(el.dataset.fallback || '#/'),

  /* Accueil / modèles */
  start: el => startWorkout(el.dataset.id),
  'edit-tpl': el => go(`#/modele/${el.dataset.id}`),
  'tpl-new': () => {
    const t = { id: uid(), name: 'Nouvelle séance', color: 'other', slots: [] };
    db.templates.push(t);
    save();
    go(`#/modele/${t.id}`);
    requestAnimationFrame(() => { const i = view.querySelector('[data-field="tpl-name"]'); i?.focus(); i?.select(); });
  },
  'slot-up': el => moveSlot(el, -1),
  'slot-down': el => moveSlot(el, 1),
  'variant-remove': el => {
    const t = getTpl(route.id);
    const slot = t.slots.find(sl => sl.id === el.closest('[data-slot-id]').dataset.slotId);
    const exId = el.closest('[data-ex-id]').dataset.exId;
    const others = slotVariants(slot).filter(x => x !== exId);
    const msg = others.length
      ? `Retirer l’équivalent « ${exName(exId)} » ?\nSon historique est conservé.`
      : `Retirer « ${exName(exId)} » de ${t.name} ?\nSon historique est conservé.`;
    if (!confirm(msg)) return;
    slot.exerciseIds = slot.exerciseIds.filter(x => x !== exId);
    if (slot.lastId === exId) slot.lastId = null;
    t.slots = t.slots.filter(sl => slotVariants(sl).length);
    save(); render();
  },
  'variant-add': el => {
    const t = getTpl(route.id);
    const slot = t.slots.find(sl => sl.id === el.closest('[data-slot-id]').dataset.slotId);
    openPicker({
      title: `Équivalent de ${exName(slotVariants(slot)[0])}`,
      exclude: tplExIds(t),
      onPick: exId => { slot.exerciseIds.push(exId); save(); render(); toast(`${exName(exId)} ajouté comme équivalent`); },
    });
  },
  'tpl-add': () => {
    const t = getTpl(route.id);
    openPicker({
      title: `Ajouter à ${t.name}`,
      exclude: tplExIds(t),
      onPick: exId => {
        t.slots.push({ id: uid(), lastId: null, exerciseIds: [exId] });
        save(); render(); toast(`${exName(exId)} ajouté`);
      },
    });
  },
  'tpl-delete': () => {
    const t = getTpl(route.id);
    if (!confirm(`Supprimer la séance type ${t.name} ?\nL’historique des séances déjà faites est conservé.`)) return;
    db.templates = db.templates.filter(x => x.id !== t.id);
    save();
    goBack('#/');
  },
  'ex-rename': el => renameExercise(el.dataset.id),
  'ex-delete': el => {
    const id = el.dataset.id;
    if (!confirm(`Supprimer définitivement « ${exName(id)} » ?`)) return;
    delete db.exercises[id];
    db.templates.forEach(t => {
      t.slots.forEach(sl => { sl.exerciseIds = sl.exerciseIds.filter(x => x !== id); });
      t.slots = t.slots.filter(sl => sl.exerciseIds.length);
    });
    db.workouts.forEach(w => { w.entries = w.entries.filter(en => en.exerciseId !== id); });
    save();
    goBack('#/bilan');
  },

  /* Séance */
  'set-check': el => {
    const { w, en, i, j } = setCtx(el);
    const s = en.sets[j];
    if (s.done) s.done = false;
    else {
      const ph = placeholderFor(en, j, lastPerf(en.exerciseId, w));
      if (s.r == null && ph.r != null) s.r = ph.r;
      if (s.w == null) s.w = ph.w ?? 0;
      if (!(s.r > 0)) {
        save();
        rerenderCard(w, i, `tr[data-set="${j}"] [data-field="r"]`);
        toast('Indique le nombre de répétitions');
        return;
      }
      s.done = true;
      restartRest(w); // fin de série → le chrono de repos repart de 0
    }
    save();
    rerenderCard(w, i);
  },
  variant: el => {
    const { w, en, i } = setCtx(el);
    const exId = el.dataset.id;
    if (en.exerciseId === exId) return;
    if (w.entries.some(x => x !== en && x.exerciseId === exId)) { toast('Déjà dans la séance'); return; }
    en.exerciseId = exId;
    // Rien de saisi : on repart du nombre de séries de la dernière fois sur cet équivalent
    if (!en.sets.some(s => s.w != null || s.r != null)) en.sets = initialSets(exId, w);
    const slot = getSlot(w.templateId, en.slotId);
    if (slot) slot.lastId = exId;
    save(); rerenderCard(w, i);
  },
  'ex-done': el => {
    const { w, en, i } = setCtx(el);
    if (en.doneAt) { en.doneAt = null; save(); rerenderCard(w, i); return; }
    en.doneAt = new Date().toISOString();
    save(); buzz();
    rerenderCard(w, i);
    const next = w.entries.findIndex((x, k) => k > i && !x.doneAt);
    if (next >= 0) view.querySelector(`[data-ex="${next}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
  'rest-reset': () => {
    const w = getWorkout(route.id);
    restartRest(w);
    save();
  },
  music: () => openMusicSheet(),
  'set-add': el => {
    const { w, en, i } = setCtx(el);
    en.sets.push({ w: null, r: null, done: false });
    save(); rerenderCard(w, i);
  },
  'set-del': el => {
    const { w, en, i } = setCtx(el);
    en.sets.pop();
    save(); rerenderCard(w, i);
  },
  'ex-remove': el => {
    const { w, en, i } = setCtx(el);
    if (validSets(en).length && !confirm(`Retirer « ${exName(en.exerciseId)} » et ses séries de cette séance ?`)) return;
    w.entries.splice(i, 1);
    save(); render();
  },
  'add-ex': () => {
    const w = getWorkout(route.id);
    const t = getTpl(w.templateId);
    openPicker({
      title: 'Ajouter à la séance',
      exclude: w.entries.map(en => en.exerciseId),
      keepLabel: t ? `L’ajouter aussi à la séance type ${t.name}` : '',
      keepDefault: false,
      onPick: (exId, keep) => {
        const entry = { exerciseId: exId, sets: initialSets(exId, w) };
        if (keep && t && !inTpl(t, exId)) {
          const slot = { id: uid(), lastId: exId, exerciseIds: [exId] };
          t.slots.push(slot);
          entry.slotId = slot.id;
        }
        w.entries.push(entry);
        save(); render();
        view.querySelector(`[data-ex="${w.entries.length - 1}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
    });
  },
  finish: () => {
    const w = getWorkout(route.id);
    if (!w.entries.some(en => validSets(en).length)) {
      if (!confirm('Aucune série renseignée. Abandonner cette séance ?')) return;
    }
    finishWorkout(w);
    location.replace('#/');
  },
  'delete-workout': () => {
    const w = getWorkout(route.id);
    if (!confirm(`Supprimer la séance ${w.name} du ${fmtDate(w.date)} ?`)) return;
    db.workouts = db.workouts.filter(x => x.id !== w.id);
    if (db.currentId === w.id) db.currentId = null;
    save();
    toast('Séance supprimée');
    goBack('#/historique');
  },

  /* Bilan */
  metric: el => {
    chartMetric[el.dataset.id] = el.dataset.key;
    el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el));
    drawExerciseChart(el.dataset.id);
  },

  /* Poids de corps */
  'bw-add': () => {
    const kgEl = view.querySelector('#bw-kg');
    const kg = parseNum(kgEl.value);
    if (!(kg >= 20 && kg <= 400)) { toast('Indique un poids valide (en kg)'); kgEl.focus(); return; }
    const dStr = view.querySelector('#bw-date').value || toDateInput(new Date().toISOString());
    const [y, m, d] = dStr.split('-').map(Number);
    const existing = db.bodyweight.find(e => toDateInput(e.date) === dStr);
    if (existing) existing.kg = kg;
    else db.bodyweight.push({ id: uid(), date: new Date(y, m - 1, d, 12).toISOString(), kg });
    save(); render();
    toast(existing ? 'Pesée de ce jour mise à jour' : 'Poids enregistré ✓');
  },
  'bw-remove': el => {
    const e = db.bodyweight.find(x => x.id === el.dataset.id);
    if (!e || !confirm(`Supprimer la pesée du ${fmtDate(e.date)} (${fmt(e.kg)} kg) ?`)) return;
    db.bodyweight = db.bodyweight.filter(x => x !== e);
    save(); render();
  },

  /* Musique */
  'playlist-add': () => {
    const nameEl = view.querySelector('#pl-name'), urlEl = view.querySelector('#pl-url');
    let url;
    try {
      url = new URL(urlEl.value.trim());
      if (!/^https?:$/.test(url.protocol)) throw new Error('protocole');
    } catch (e) { toast('Colle le lien de la playlist (https://…)'); urlEl.focus(); return; }
    const pls = db.settings.playlists;
    pls.push({ id: uid(), name: nameEl.value.trim() || `Playlist ${pls.length + 1}`, url: url.href });
    save(); render();
    toast('Playlist ajoutée 🎵');
  },
  'playlist-remove': el => {
    const p = db.settings.playlists.find(x => x.id === el.dataset.id);
    if (!p || !confirm(`Supprimer la playlist « ${p.name} » ?`)) return;
    db.settings.playlists = db.settings.playlists.filter(x => x !== p);
    save(); render();
  },

  /* Réglages */
  theme: el => { db.settings.theme = el.dataset.key; save(); applyTheme(); render(); },
  export: () => exportData(),
  import: () => document.getElementById('import-file')?.click(),
  reset: () => {
    if (!confirm('Effacer TOUTES les séances et exercices ?')) return;
    if (!confirm('Vraiment ? Cette action est irréversible.')) return;
    db = defaultData();
    save(); applyTheme();
    toast('Données réinitialisées');
    go('#/');
  },
};

function setCtx(el) {
  const w = getWorkout(route.id);
  const card = el.closest('[data-ex]');
  const i = +card.dataset.ex;
  const tr = el.closest('tr[data-set]');
  return { w, en: w.entries[i], i, j: tr ? +tr.dataset.set : -1, card };
}

function moveSlot(el, dir) {
  const t = getTpl(route.id);
  const slots = t.slots;
  const i = slots.findIndex(sl => sl.id === el.closest('[data-slot-id]').dataset.slotId), k = i + dir;
  if (i < 0 || k < 0 || k >= slots.length) return;
  [slots[i], slots[k]] = [slots[k], slots[i]];
  save(); render();
}

view.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el, e); }
});

view.addEventListener('input', e => {
  const inp = e.target;
  const field = inp.dataset.field;
  if (!field) return;
  if (field === 'w' || field === 'r') {
    const { w, en, j, card } = setCtx(inp);
    const v = parseNum(inp.value, field === 'r');
    en.sets[j][field] = v;
    save();
    refreshPlaceholders(card, w);
  } else if (field === 'tpl-name') {
    const t = getTpl(route.id);
    t.name = inp.value.trim() || 'Sans nom';
    save();
  }
});

view.addEventListener('change', e => {
  const inp = e.target;
  if (inp.dataset.field === 'wdate' && inp.value) {
    const w = getWorkout(route.id);
    const [y, mo, d] = inp.value.split('-').map(Number);
    const old = new Date(w.date);
    const dur = w.endedAt ? new Date(w.endedAt) - old : 0;
    const nd = new Date(y, mo - 1, d, old.getHours(), old.getMinutes());
    w.date = nd.toISOString();
    if (w.endedAt) w.endedAt = new Date(nd.getTime() + dur).toISOString();
    save();
    render();
    toast('Date modifiée');
  } else if (inp.id === 'import-file' && inp.files?.[0]) {
    importData(inp.files[0]);
    inp.value = '';
  }
});

// Valider le champ reps avec « Entrée » → passe à la série suivante
view.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.dataset.enter && actions[e.target.dataset.enter]) {
    e.preventDefault();
    actions[e.target.dataset.enter](e.target, e);
    return;
  }
  if (e.key !== 'Enter' || !e.target.dataset.field) return;
  const inputs = [...view.querySelectorAll('input[data-field="w"], input[data-field="r"]')];
  const k = inputs.indexOf(e.target);
  if (k >= 0) {
    e.preventDefault();
    if (inputs[k + 1]) inputs[k + 1].focus(); else e.target.blur();
  } else if (e.target.dataset.field === 'tpl-name') e.target.blur();
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // ne redessine que si la largeur change (la barre d’adresse mobile déclenche aussi « resize »)
    const box = document.getElementById('chart');
    if (box && +box.dataset.w !== Math.max(260, box.clientWidth)) {
      if (route.name === 'exercice') drawExerciseChart(route.id);
      else if (route.name === 'poids') drawBodyweightChart();
    }
  }, 150);
});

window.addEventListener('hashchange', onHashChange);

// Garde l’état à jour si l’app est ouverte dans plusieurs onglets
window.addEventListener('storage', e => {
  if (e.key === STORE_KEY && e.newValue) {
    try { db = normalize(JSON.parse(e.newValue)); render(); } catch (err) { /* ignore */ }
  }
});

/* ---------------- Démarrage ---------------- */
onHashChange();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(err => console.warn('SW', err));
}
navigator.storage?.persist?.().catch(() => {});
