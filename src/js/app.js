// BankLearn app logic. Plain JavaScript, no framework, fully offline.
// Every balance, account and transaction here is fictional practice data kept on the device.
import { UI, LESSONS, QUIZ, BANKS, NETWORKS, PEOPLE, SHOPS } from '../data/content.js';

/* ---------- Saved state ---------- */
const KEY = 'banklearn.v1';
const PIN = '1234'; // practice PIN, shown to the learner on purpose
const START = { bank: 50000, wallet: 5000 };
const defaults = () => ({
  lang: 'en', size: 'normal', hc: false, rm: false, hideBal: false,
  bank: START.bank, wallet: START.wallet, acct: '0123456789', walletNo: '08012345678',
  tx: [], done: [], quizBest: null, quizLast: null
});
const load = () => {
  try { return { ...defaults(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return defaults(); }
};
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } };

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const view = $('#view');
const t = (k, v = {}) => String(UI[S.lang][k] ?? UI.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const L = o => (o && (o[S.lang] ?? o.en)) || '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const naira = n => '₦' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const money = n => (S.hideBal ? '₦ ••••' : naira(n));
const ref = () => 'BL' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);
const pick = (list, digits) => list[[...String(digits)].reduce((a, d) => a + Number(d) * 7, 0) % list.length];
const nameFor = digits => pick(PEOPLE, digits);
const shopFor = digits => pick(SHOPS, digits);
const when = iso => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' +
    d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};

const P = {
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  book: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  atm: '<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 7h10M7 11h5M6 21h12M9 15v6M15 15v6"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  wallet: '<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l12-4v4"/><circle cx="16.5" cy="13.5" r="1.3"/>',
  send: '<path d="M4 12h14M13 6l6 6-6 6"/>',
  signal: '<path d="M5 20v-4M10 20v-8M15 20V8M20 20V4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  recv: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  shop: '<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>',
  play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
  pause: '<path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor"/>',
  stop: '<rect x="6" y="6" width="12" height="12" fill="currentColor"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 3v5h5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  back: '<path d="M15 5 8 12l7 7"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => el.classList.remove('on'), 2600);
}

function ask(text) {
  return new Promise(res => {
    const d = $('#dlg');
    $('#dlg-text').textContent = text;
    $('#dlg-yes').textContent = t('yes');
    $('#dlg-no').textContent = t('no');
    d.hidden = false;
    $('#dlg-no').focus();
    const done = ok => { d.hidden = true; $('#dlg-yes').onclick = $('#dlg-no').onclick = null; res(ok); };
    $('#dlg-yes').onclick = () => done(true);
    $('#dlg-no').onclick = () => done(false);
  });
}

function addTx(tx) {
  S.tx.unshift({ id: ref(), at: new Date().toISOString(), fee: 0, ...tx });
  S.tx = S.tx.slice(0, 300);
  save();
}

/* ---------- Validation (PRD 8 and 12) ---------- */
function parseAmount(raw) {
  const s = String(raw ?? '').replace(/[,\s₦]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
  return Number(s);
}
function checkAmount(raw, { balance, max, fee = 0, step = 0 }) {
  const a = parseAmount(raw);
  if (!(a > 0)) return t('errAmount');
  if (step && a % step) return t('atmMultiple');
  if (max && a > max) return step ? t('atmMax') : t('errMax', { max: naira(max) });
  if (a + fee > balance) return t('errFunds');
  return '';
}

/* ---------- Router ---------- */
const TABS = [['home', 'home'], ['learn', 'book'], ['quiz', 'quiz'], ['history', 'clock'], ['app-settings', 'gear']];
let current = '';
let acts = {};

function route() {
  const h = location.hash.slice(1) || 'home';
  const name = /^lesson-\d+$/.test(h) ? 'lesson' : (SCREENS[h] ? h : 'home');
  const changed = h !== current;
  if (changed) { resetScreens(); stopAudio(); }
  current = h;
  render(name, h, changed);
}

function render(name = null, h = current, changed = false) {
  name = name || (/^lesson-\d+$/.test(h) ? 'lesson' : (SCREENS[h] ? h : 'home'));
  acts = {};
  applyPrefs();
  view.innerHTML = `<div class="${changed ? 'fade' : ''}">${SCREENS[name](h)}</div>`;
  const tab = name === 'lesson' ? 'learn' : (TABS.some(x => x[0] === h) ? h : 'home');
  $('#tabs').innerHTML = TABS.map(([k, i]) =>
    `<a href="#${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(i)}<span>${t(k === 'app-settings' ? 'settings' : k)}</span></a>`).join('');
  if (changed) { scrollTo(0, 0); view.focus({ preventScroll: true }); }
  const run = after; after = [];
  run.forEach(f => { try { f(); } catch { /* focus is best effort */ } });
}
let after = [];
const rerender = fn => { if (fn) after.push(fn); render(); };

function applyPrefs() {
  const r = document.documentElement;
  r.lang = S.lang;
  r.classList.toggle('t-large', S.size === 'large');
  r.classList.toggle('t-xlarge', S.size === 'xlarge');
  r.classList.toggle('hc', !!S.hc);
  r.classList.toggle('rm', !!S.rm);
  $('#banner').textContent = t('banner');
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)));
}

// Event delegation: data-act="name" calls acts[name](element)
view.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && acts[el.dataset.act]) { e.preventDefault(); acts[el.dataset.act](el); }
});
view.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (acts[f.dataset.form]) acts[f.dataset.form](f);
});
view.addEventListener('input', e => { if (acts.input) acts.input(e.target); });
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.lang; save(); rerender(); }));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#dlg').hidden) $('#dlg-no').click();
  else if (acts.key && !e.target.closest('input,select,textarea')) acts.key(e);
});
addEventListener('hashchange', route);

/* ---------- Home ---------- */
function home() {
  const tiles = [
    ['atm', 'atm', 'atmSub', 'atm', ''],
    ['bank', 'bank', 'bankSub', 'phone', 'b'],
    ['wallet', 'wallet', 'walletSub', 'wallet', ''],
    ['learn', 'lessons', 'lessonsSub', 'book', 'b'],
    ['quiz', 'quiz', 'quizSub', 'quiz', ''],
    ['history', 'history', 'historySub', 'clock', 'b']
  ];
  const pct = Math.round(S.done.length / LESSONS.length * 100);
  acts.eye = () => { S.hideBal = !S.hideBal; save(); rerender(); };
  return `
  <section class="hero">
    <h1>${t('hello')}</h1>
    <p>${t('homeLead')}</p>
    <div class="bal">
      <div><small>${t('bankBal')}</small><b>${money(S.bank)}</b></div>
      <div><small>${t('walletBal')}</small><b>${money(S.wallet)}</b></div>
    </div>
    <p style="margin:12px 0 0"><button class="eye" data-act="eye">${S.hideBal ? t('show') : t('hide')}</button></p>
  </section>
  <p class="note">${t('practicePin')}</p>
  <div class="tiles">
    ${tiles.map(([href, title, sub, i, c]) => `<a class="tile ${c}" href="#${href}"><span class="ic">${ic(i)}</span><b>${t(title)}</b><span>${t(sub)}</span></a>`).join('')}
  </div>
  <div class="stats">
    <div class="card"><small>${t('lessonsDone')}</small><b>${S.done.length} / ${LESSONS.length}</b>
      <div class="meter" role="img" aria-label="${pct}%"><i style="width:${pct}%"></i></div></div>
    <div class="card"><small>${t('bestScore')}</small><b>${S.quizBest == null ? '–' : `${S.quizBest} / ${QUIZ.length}`}</b></div>
  </div>
  <p class="hint" style="text-align:center;margin-top:18px">${t('tagline')}</p>`;
}

/* ---------- ATM simulation (PRD 5.1) ---------- */
let A;
const atmReset = () => { A = { step: 'welcome', tries: 3, buf: '', msg: '', acct: '', amt: 0, ref: '' }; };
const ENTRY = { pin: 4, wamount: 6, tacct: 10, tamount: 7 };

function atm() {
  acts.atm = el => atmDo(el.dataset.v);
  acts.key = e => {
    if (/^\d$/.test(e.key)) atmDo('d' + e.key);
    else if (e.key === 'Backspace') atmDo('back');
    else if (e.key === 'Enter') atmDo('enter');
    else if (e.key === 'Escape') atmDo('cancel');
    else return;
    e.preventDefault();
  };
  const o = (v, label) => `<button type="button" data-act="atm" data-v="${v}">${label}</button>`;
  const msg = A.msg ? `<p class="msg" role="alert">${esc(A.msg)}</p>` : '';
  const entry = v => `<p class="big" aria-live="polite">${v || '&nbsp;'}</p>`;
  let s = '';
  switch (A.step) {
    case 'welcome': s = `<h2>${t('atmWelcome')}</h2><p>${t('insertCard')}</p><p>${t('practicePin')}</p>`; break;
    case 'reading': s = `<h2>${t('reading')}</h2>`; break;
    case 'pin':
      s = `<h2>${t('enterPin')}</h2>
        <div class="dots" role="img" aria-label="${A.buf.length} / 4">${[0, 1, 2, 3].map(i => `<i class="${i < A.buf.length ? 'f' : ''}"></i>`).join('')}</div>
        ${msg}<p style="font-size:.85rem;opacity:.9">${t('pinHint')}</p><p style="font-size:.85rem;opacity:.9">${t('keypadHelp')}</p>`;
      break;
    case 'retained': s = `<h2>${t('cardRetained')}</h2><div class="opts">${o('restart', t('startAgain'))}</div>`; break;
    case 'menu':
      s = `<h2>${t('chooseService')}</h2><div class="opts">
        ${o('balance', t('balanceEnq'))}${o('withdraw', t('withdraw'))}${o('transfer', t('transfer'))}${o('statement', t('miniStatement'))}
        ${o('cancel', t('cancel'))}</div>`;
      break;
    case 'balance':
      s = `<h2>${t('availBal')}</h2><p class="big">${naira(S.bank)}</p><div class="opts">${o('menu', t('back'))}${o('cancel', t('cancel'))}</div>`;
      break;
    case 'withdraw':
      s = `<h2>${t('withdraw')}</h2>${msg}<div class="opts">
        ${[1000, 2000, 5000, 10000, 20000].map(a => o('w' + a, naira(a))).join('')}${o('other', t('otherAmount'))}
        ${o('menu', t('back'))}${o('cancel', t('cancel'))}</div>`;
      break;
    case 'wamount': case 'tamount':
      s = `<h2>${t('enterAmount')}</h2>${entry(A.buf ? naira(A.buf) : '₦')}${msg}<p style="font-size:.85rem">${A.step === 'wamount' ? t('atmMultiple') : ''}</p>
        <div class="opts">${o('enter', t('enter'))}${o('cancel', t('cancel'))}</div>`;
      break;
    case 'counting': s = `<h2>${t('counting')}</h2>`; break;
    case 'cash':
      s = `<h2>${t('takeCash')}</h2><div class="cash" aria-hidden="true"><i></i><i></i><i></i></div>
        <p>${naira(A.amt)} · ${t('newBalance')}: ${naira(S.bank)}</p><p>${t('ref')}: ${A.ref}</p>
        <p>${t('anotherTx')}</p><div class="opts">${o('menu', t('yes'))}${o('cancel', t('no'))}</div>`;
      break;
    case 'tacct':
      s = `<h2>${t('enterAcct')}</h2>${entry(A.buf)}${msg}<div class="opts">${o('enter', t('enter'))}${o('cancel', t('cancel'))}</div>`;
      break;
    case 'tconfirm':
      s = `<h2>${t('review')}</h2><p>${esc(t('confirmTransfer', { a: naira(A.amt), name: nameFor(A.acct) }))}</p>
        <p style="font-size:.9rem">${t('acctNo')}: ${A.acct}</p><p style="font-size:.85rem">${t('checkName')}</p>
        <div class="opts">${o('tyes', t('yes'))}${o('menu', t('no'))}</div>`;
      break;
    case 'tdone':
      s = `<h2>${t('success')}</h2><p>${naira(A.amt)} → ${esc(nameFor(A.acct))}</p><p>${t('ref')}: ${A.ref}</p>
        <p>${t('newBalance')}: ${naira(S.bank)}</p><p>${t('anotherTx')}</p><div class="opts">${o('menu', t('yes'))}${o('cancel', t('no'))}</div>`;
      break;
    case 'statement': {
      const rows = S.tx.filter(x => x.acc === 'bank').slice(0, 5);
      s = `<h2>${t('lastTx')}</h2>${rows.length ? `<table class="stmt">${rows.map(x =>
        `<tr><td>${when(x.at)}</td><td>${esc(t(x.type))}</td><td>${x.dir === 'in' ? '+' : '-'}${naira(x.amt + x.fee)}</td></tr>`).join('')}</table>`
        : `<p>${t('noTx')}</p>`}<p>${t('availBal')}: ${naira(S.bank)}</p><div class="opts">${o('menu', t('back'))}${o('cancel', t('cancel'))}</div>`;
      break;
    }
    case 'eject': s = `<h2>${t('takeCard')}</h2><p>${t('rememberCard')}</p><div class="opts">${o('restart', t('done'))}</div>`; break;
  }
  const cardIn = !['welcome', 'eject', 'retained'].includes(A.step);
  const cardSlot = A.step === 'welcome'
    ? `<button class="cardbtn" data-act="atm" data-v="insert" aria-label="${t('insertCard')}">BankLearn<small>${t('practiceTag')} · 0000 1234</small></button>`
    : A.step === 'eject' ? `<button class="cardbtn" data-act="atm" data-v="restart" aria-label="${t('takeCard')}">BankLearn<small>${t('practiceTag')} · 0000 1234</small></button>` : '';
  const key = (v, label, c = '') => `<button type="button" class="${c}" data-act="atm" data-v="${v}">${label}</button>`;
  return `
  <a class="back" href="#home">${ic('back')} ${t('home')}</a>
  <h1>${t('atm')}</h1>
  <div class="atm">
    <div class="atm-top"><span>BankLearn ATM</span><i>${t('simulated')}</i></div>
    <div class="screen" aria-live="polite">${s}</div>
    <div class="slots">
      <div class="slot">${cardIn ? '▮ ' : ''}Card</div>
      <div class="slot">Cash</div>
    </div>
    ${cardSlot}
    <div class="keypad" role="group" aria-label="Keypad" style="margin-top:14px">
      ${key('d1', 1)}${key('d2', 2)}${key('d3', 3)}${key('cancel', t('cancel'), 'k-c side')}
      ${key('d4', 4)}${key('d5', 5)}${key('d6', 6)}${key('back', t('clear'), 'k-x side')}
      ${key('d7', 7)}${key('d8', 8)}${key('d9', 9)}${key('enter', t('enter'), 'k-e side')}
      <span></span>${key('d0', 0)}<span></span>
    </div>
  </div>`;
}

function atmGo(step, extra = {}) { Object.assign(A, { step, buf: '', msg: '' }, extra); rerender(); }

function atmDo(v) {
  const st = A.step;
  if (v === 'insert' && st === 'welcome') {
    const c = $('.cardbtn');
    if (c) c.classList.add('in');
    A.step = 'reading';
    $('.screen').innerHTML = `<h2>${t('reading')}</h2>`;
    setTimeout(() => { if (current === 'atm' && A.step === 'reading') atmGo('pin'); }, S.rm ? 50 : 900);
    return;
  }
  if (v === 'restart') return atmGo('welcome', { tries: 3 });
  if (v === 'cancel') return ['welcome', 'retained', 'eject'].includes(st) ? null : atmGo('eject');
  if (v === 'menu' && !['welcome', 'pin', 'retained', 'eject', 'reading'].includes(st)) return atmGo('menu');

  if (v.startsWith('d') && ENTRY[st]) {
    if (A.buf.length < ENTRY[st]) { A.buf += v.slice(1); A.msg = ''; rerender(); }
    return;
  }
  if (v === 'back' && ENTRY[st]) { A.buf = A.buf.slice(0, -1); rerender(); return; }

  if (st === 'pin' && v === 'enter') {
    if (A.buf === PIN) return atmGo('menu');
    A.tries -= 1;
    if (A.tries <= 0) return atmGo('retained');
    return atmGo('pin', { msg: t('wrongPin', { n: A.tries }) });
  }
  if (st === 'menu') {
    if (v === 'balance') return atmGo('balance');
    if (v === 'withdraw') return atmGo('withdraw');
    if (v === 'transfer') return atmGo('tacct');
    if (v === 'statement') return atmGo('statement');
  }
  if (st === 'withdraw' && v === 'other') return atmGo('wamount');
  if ((st === 'withdraw' && /^w\d+$/.test(v)) || (st === 'wamount' && v === 'enter')) {
    const raw = st === 'withdraw' ? v.slice(1) : A.buf;
    const err = checkAmount(raw, { balance: S.bank, max: 40000, step: 500 });
    if (err) { A.msg = err; A.buf = ''; rerender(); return; }
    const amt = parseAmount(raw);
    S.bank -= amt;
    addTx({ ch: 'atm', acc: 'bank', type: 'withdraw', to: 'ATM', amt, dir: 'out' });
    atmGo('counting', { amt, ref: S.tx[0].id });
    setTimeout(() => { if (current === 'atm' && A.step === 'counting') atmGo('cash'); }, S.rm ? 50 : 1300);
    return;
  }
  if (st === 'tacct' && v === 'enter') {
    if (!/^\d{10}$/.test(A.buf)) { A.msg = t('errAcct'); rerender(); return; }
    return atmGo('tamount', { acct: A.buf });
  }
  if (st === 'tamount' && v === 'enter') {
    const err = checkAmount(A.buf, { balance: S.bank, max: 200000 });
    if (err) { A.msg = err; A.buf = ''; rerender(); return; }
    return atmGo('tconfirm', { amt: parseAmount(A.buf) });
  }
  if (st === 'tconfirm' && v === 'tyes') {
    if (A.amt > S.bank) return atmGo('menu');
    S.bank -= A.amt;
    addTx({ ch: 'atm', acc: 'bank', type: 'transfer', to: `${nameFor(A.acct)} · ${A.acct}`, amt: A.amt, dir: 'out' });
    return atmGo('tdone', { ref: S.tx[0].id });
  }
}

/* ---------- Guided flows for mobile banking and wallet (PRD 5.2, 5.3) ---------- */
const amountField = quick => ({ id: 'amt', type: 'amount', label: 'amount', quick });
const KINDS = {
  transfer: { app: 'bank', acc: 'bank', icon: 'send', title: 'transfer', fee: 10, max: 200000,
    fields: [
      { id: 'bankName', type: 'select', label: 'recipientBank', options: () => BANKS.map(b => [b, b]) },
      { id: 'acct', type: 'digits', len: 10, label: 'acctNo', lookup: nameFor },
      amountField([1000, 5000, 10000]),
      { id: 'note', type: 'text', label: 'narration', optional: true }],
    to: f => `${nameFor(f.acct)} · ${f.bankName} · ${f.acct}`, txType: () => 'transfer' },
  airtime: { app: 'bank', acc: 'bank', icon: 'signal', title: 'airtime', max: 20000,
    fields: [
      { id: 'net', type: 'select', label: 'network', options: () => NETWORKS.map(n => [n, n]) },
      { id: 'phone', type: 'phone', label: 'phone' },
      amountField([100, 200, 500, 1000])],
    to: f => `${f.net} · ${f.phone}`, txType: () => 'airtime' },
  bills: { app: 'bank', acc: 'bank', icon: 'bolt', title: 'bills', max: 100000,
    fields: [
      { id: 'bill', type: 'select', label: 'billType', options: () => ['electricity', 'tv', 'water'].map(k => [k, t(k)]) },
      { id: 'meter', type: 'digits', len: 11, label: 'meterNo' },
      amountField([2000, 5000, 10000])],
    to: f => f.meter, txType: f => f.bill },
  topup: { app: 'wallet', acc: 'wallet', from: 'bank', icon: 'plus', title: 'addMoney', max: 100000,
    fields: [amountField([1000, 2000, 5000])],
    to: () => t('fromBank'), txType: () => 'addMoney' },
  send: { app: 'wallet', acc: 'wallet', icon: 'send', title: 'sendMoney', max: 100000,
    fields: [{ id: 'phone', type: 'phone', label: 'phone', lookup: nameFor }, amountField([500, 1000, 2000])],
    to: f => `${nameFor(f.phone)} · ${f.phone}`, txType: () => 'sendMoney' },
  pay: { app: 'wallet', acc: 'wallet', icon: 'shop', title: 'payShop', max: 100000,
    fields: [{ id: 'code', type: 'digits', len: 6, label: 'shopCode', lookup: shopFor }, amountField([200, 500, 1500])],
    to: f => `${shopFor(f.code)} · ${f.code}`, txType: () => 'payShop' }
};

let F = null; // the flow in progress
const flowReset = () => { F = null; };
const source = k => S[k.from || k.acc];

function validate(k, f) {
  const e = {};
  for (const fd of k.fields) {
    const v = String(f[fd.id] ?? '').trim();
    if (fd.optional) continue;
    if (fd.type === 'select' && !v) e[fd.id] = t('errChoose');
    else if (fd.type === 'digits' && !new RegExp(`^\\d{${fd.len}}$`).test(v)) e[fd.id] = fd.len === 10 ? t('errAcct') : t('errDigits', { n: fd.len });
    else if (fd.type === 'phone' && !/^0\d{10}$/.test(v)) e[fd.id] = t('errPhone');
    else if (fd.type === 'amount') { const m = checkAmount(v, { balance: source(k), max: k.max, fee: k.fee || 0 }); if (m) e[fd.id] = m; }
  }
  return e;
}

function fieldHtml(fd, f, err) {
  const v = esc(f[fd.id] ?? '');
  const id = 'f-' + fd.id;
  const inv = err[fd.id] ? ` aria-invalid="true" aria-describedby="${id}-e"` : '';
  let input;
  if (fd.type === 'select') {
    input = `<select id="${id}" name="${fd.id}"${inv}><option value="">${t('choose')}</option>${fd.options().map(([val, lab]) =>
      `<option value="${esc(val)}" ${val === f[fd.id] ? 'selected' : ''}>${esc(lab)}</option>`).join('')}</select>`;
  } else if (fd.type === 'amount') {
    input = `<input id="${id}" name="amt" inputmode="decimal" autocomplete="off" placeholder="0" value="${v}"${inv}>
      <div class="chips" style="margin-top:8px">${fd.quick.map(q => `<button type="button" data-act="quick" data-v="${q}">${naira(q)}</button>`).join('')}</div>`;
  } else {
    const max = fd.type === 'phone' ? 11 : fd.len || 60;
    const mode = fd.type === 'text' ? 'text' : 'numeric';
    input = `<input id="${id}" name="${fd.id}" inputmode="${mode}" maxlength="${max}" autocomplete="off" value="${v}"${inv}>`;
  }
  const look = fd.lookup ? `<div class="namecheck" id="${id}-name" aria-live="polite" ${lookupOk(fd, f[fd.id]) ? '' : 'hidden'}>${lookupOk(fd, f[fd.id]) ? esc(lookupText(fd, f[fd.id])) : ''}</div>` : '';
  return `<label for="${id}">${t(fd.label)}</label>${input}${look}${err[fd.id] ? `<p class="err" id="${id}-e">${esc(err[fd.id])}</p>` : ''}`;
}
const lookupOk = (fd, v) => (fd.type === 'phone' ? /^0\d{10}$/ : new RegExp(`^\\d{${fd.len}}$`)).test(String(v ?? ''));
const lookupText = (fd, v) => `${fd.label === 'shopCode' ? t('shopName') : t('acctName')}: ${fd.lookup(v)} ✓`;

function readForm(form) {
  for (const el of form.elements) if (el.name) F.f[el.name] = el.value.trim();
}

function flowScreen() {
  const k = KINDS[F.kind];
  const head = `<button class="back" data-act="flowBack">${ic('back')} ${t('back')}</button><h1>${t(k.title)}</h1>`;
  acts.flowBack = () => {
    if (F.step === 'form' || F.step === 'done') flowReset();
    else F.step = F.step === 'pin' ? 'review' : 'form';
    rerender();
  };
  if (F.step === 'form') {
    acts.quick = el => { $('#f-amt').value = el.dataset.v; F.f.amt = el.dataset.v; };
    acts.input = el => {
      const fd = k.fields.find(x => 'f-' + x.id === el.id);
      if (!fd || !fd.lookup) return;
      const box = $('#' + el.id + '-name');
      const ok = lookupOk(fd, el.value.trim());
      box.hidden = !ok;
      box.textContent = ok ? lookupText(fd, el.value.trim()) : '';
    };
    acts.flowForm = form => {
      readForm(form);
      F.err = validate(k, F.f);
      if (Object.keys(F.err).length) { rerender(() => $('[aria-invalid="true"]')?.focus()); return; }
      F.step = 'review'; rerender();
    };
    const extra = k.fields.some(x => x.label === 'acctNo') ? `<p class="note" style="margin-top:14px">${t('checkName')}</p>` : '';
    return `${head}<p class="hint">${k.from ? t('fromBank') + ': ' + money(S.bank) : `${t(k.acc === 'bank' ? 'bankBal' : 'walletBal')}: ${money(source(k))}`}</p>
      <form data-form="flowForm" novalidate>${k.fields.map(fd => fieldHtml(fd, F.f, F.err)).join('')}${extra}
      <button class="btn block" style="margin-top:18px">${t('continue')}</button></form>`;
  }
  const amt = parseAmount(F.f.amt);
  const rows = [[t('type'), t(k.txType(F.f))], [t('to'), k.to(F.f)], [t('amount'), naira(amt)]];
  if (k.fee) rows.push([t('fee'), naira(k.fee)]);
  if (F.f.note) rows.push([t('narration'), F.f.note]);
  const kv = r => `<dl class="kv">${r.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  if (F.step === 'review') {
    acts.toPin = () => { F.step = 'pin'; F.pinErr = ''; rerender(() => $('#pin')?.focus()); };
    return `${head}<div class="card"><h2>${t('review')}</h2>${kv(rows)}<p class="note">${t('reviewHint')}</p>
      <div class="row"><button class="btn ghost" data-act="flowBack">${t('back')}</button><button class="btn" data-act="toPin">${t('continue')}</button></div></div>`;
  }
  if (F.step === 'pin') {
    acts.pinForm = form => {
      if (form.elements.pin.value !== PIN) { F.pinErr = t('errPin'); rerender(() => $('#pin')?.focus()); return; }
      // Validate again just before money moves.
      const e = validate(k, F.f);
      if (Object.keys(e).length) { F.err = e; F.step = 'form'; rerender(); return; }
      const fee = k.fee || 0;
      const type = k.txType(F.f);
      if (k.from) {
        S[k.from] -= amt; S[k.acc] += amt;
        addTx({ ch: 'bank', acc: 'bank', type: 'addMoney', to: t('walletBal') + ' · ' + S.walletNo, amt, dir: 'out' });
        addTx({ ch: 'wallet', acc: 'wallet', type: 'addMoney', to: t('bankBal') + ' · ' + S.acct, amt, dir: 'in' });
      } else {
        S[k.acc] -= amt + fee;
        addTx({ ch: k.app, acc: k.acc, type, to: k.to(F.f), amt, fee, dir: 'out' });
      }
      F.receipt = { ref: S.tx[0].id, rows, token: type === 'electricity' ? Array.from({ length: 5 }, () => String(Math.floor(1000 + Math.random() * 9000))).join('-') : '' };
      F.step = 'done'; rerender();
    };
    return `${head}<form class="card" data-form="pinForm" novalidate><h2>${t('confirmPin')}</h2>
      <p class="hint">${t('practicePin')}</p>
      <label for="pin">PIN</label><input id="pin" name="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" ${F.pinErr ? 'aria-invalid="true"' : ''}>
      ${F.pinErr ? `<p class="err" role="alert">${esc(F.pinErr)}</p>` : ''}
      <button class="btn block" style="margin-top:16px">${t('confirm')}</button></form>`;
  }
  // done
  acts.finish = () => { flowReset(); rerender(); };
  const r = F.receipt;
  return `<div class="card receipt" role="status"><div class="tick">${ic('check')}</div><h1>${t('success')}</h1>
    <p class="amt">${naira(amt)}</p>
    ${kv([...r.rows, [t('ref'), r.ref], [t('newBalance'), naira(S[k.acc])]])}
    ${r.token ? `<p><b>${t('token')}</b><br><span class="token">${r.token}</span></p>` : ''}
    <p class="hint">${t('simulated')} · ${t('practiceTag')}</p>
    <button class="btn block" data-act="finish">${t('done')}</button></div>`;
}

function startFlow(kind) { F = { kind, step: 'form', f: {}, err: {} }; rerender(() => $('#view input, #view select')?.focus()); }

function txList(list, empty = t('noTx')) {
  if (!list.length) return `<p class="empty">${empty}</p>`;
  return `<ul class="tx">${list.map(x => `<li>
    <span class="ic ${x.dir}" aria-hidden="true">${x.dir === 'in' ? '+' : '−'}</span>
    <span><b>${esc(t(x.type))}<span class="tag">${t('practiceTag')}</span></b><small>${esc(x.to || '')} · ${when(x.at)}</small></span>
    <span class="v ${x.dir}">${x.dir === 'in' ? '+' : '−'}${naira(x.amt + (x.fee || 0))}</span></li>`).join('')}</ul>`;
}

/* ---------- Mobile banking ---------- */
function bank() {
  if (F && KINDS[F.kind].app === 'bank') return flowScreen();
  acts.go = el => startFlow(el.dataset.v);
  acts.eye = () => { S.hideBal = !S.hideBal; save(); rerender(); };
  acts.hist = () => { location.hash = 'history'; };
  const act = (v, i, l) => `<button type="button" data-act="go" data-v="${v}"><span class="ic">${ic(i)}</span>${t(l)}</button>`;
  return `
  <a class="back" href="#home">${ic('back')} ${t('home')}</a>
  <section class="app-hero">
    <small>${t('bankTitle')}</small>
    <div class="amt">${money(S.bank)} <button class="eye" data-act="eye">${S.hideBal ? t('show') : t('hide')}</button></div>
    <div class="meta"><span>${t('acctNo')}: ${S.acct}</span><span>${t('simulated')}</span></div>
  </section>
  <div class="actions">
    ${act('transfer', 'send', 'transfer')}${act('airtime', 'signal', 'airtime')}${act('bills', 'bolt', 'bills')}
    <button type="button" data-act="hist"><span class="ic">${ic('list')}</span>${t('history')}</button>
  </div>
  <div class="section-h"><h2>${t('recent')}</h2><a href="#history">${t('seeAll')}</a></div>
  ${txList(S.tx.filter(x => x.acc === 'bank').slice(0, 5))}`;
}

/* ---------- Mobile wallet ---------- */
let W = { recv: false };
function wallet() {
  if (F && KINDS[F.kind].app === 'wallet') return flowScreen();
  acts.go = el => { if (el.dataset.v === 'recv') { W.recv = true; rerender(); } else startFlow(el.dataset.v); };
  acts.eye = () => { S.hideBal = !S.hideBal; save(); rerender(); };
  if (W.recv) {
    acts.flowBack = () => { W.recv = false; rerender(); };
    acts.sim = () => {
      const who = PEOPLE[Math.floor(Math.random() * PEOPLE.length)];
      S.wallet += 2000;
      addTx({ ch: 'wallet', acc: 'wallet', type: 'receivedTx', to: who, amt: 2000, dir: 'in' });
      toast(t('received', { a: naira(2000), name: who }));
      rerender();
    };
    return `<button class="back" data-act="flowBack">${ic('back')} ${t('back')}</button><h1>${t('receive')}</h1>
      <div class="card" style="text-align:center"><p class="hint">${t('walletNo')}</p>
      <p style="font-size:2rem;font-weight:800;letter-spacing:.06em;color:var(--blue)">${S.walletNo}</p>
      <p class="note">${t('receiveHint')}</p>
      <button class="btn blue block" data-act="sim">${t('simReceive')}</button></div>
      <p class="hint">${t('walletBal')}: ${money(S.wallet)}</p>`;
  }
  const act = (v, i, l) => `<button type="button" data-act="go" data-v="${v}"><span class="ic">${ic(i)}</span>${t(l)}</button>`;
  return `<div class="wallet-page">
  <a class="back" href="#home">${ic('back')} ${t('home')}</a>
  <section class="app-hero wallet-hero">
    <small>${t('walletBal')}</small>
    <div class="amt">${money(S.wallet)} <button class="eye" data-act="eye">${S.hideBal ? t('show') : t('hide')}</button></div>
    <div class="meta"><span>${t('walletNo')}: ${S.walletNo}</span><span>${t('simulated')}</span></div>
  </section>
  <div class="actions">
    ${act('topup', 'plus', 'addMoney')}${act('send', 'send', 'send')}${act('recv', 'recv', 'receive')}${act('pay', 'shop', 'payShop')}
  </div>
  <div class="section-h"><h2>${t('recent')}</h2><a href="#history">${t('seeAll')}</a></div>
  ${txList(S.tx.filter(x => x.acc === 'wallet').slice(0, 5))}</div>`;
}

/* ---------- History ---------- */
let H = 'all';
function history() {
  acts.filter = el => { H = el.dataset.v; rerender(); };
  acts.reset = async () => {
    if (!(await ask(t('confirmReset')))) return;
    Object.assign(S, { bank: START.bank, wallet: START.wallet, tx: [] }); save(); rerender();
  };
  const list = S.tx.filter(x => H === 'all' || x.ch === H);
  const chip = (v, l) => `<button type="button" data-act="filter" data-v="${v}" aria-pressed="${H === v}">${l}</button>`;
  return `<h1>${t('history')}</h1>
    <div class="bal card" style="margin:0 0 14px">
      <div style="padding:0"><small class="hint">${t('bankBal')}</small><b style="display:block;font-size:1.2rem">${money(S.bank)}</b></div>
      <div style="padding:0"><small class="hint">${t('walletBal')}</small><b style="display:block;font-size:1.2rem">${money(S.wallet)}</b></div>
    </div>
    <div class="chips" role="group" aria-label="Filter">${chip('all', t('all'))}${chip('atm', 'ATM')}${chip('bank', t('bank'))}${chip('wallet', t('wallet'))}</div>
    ${txList(list)}
    <button class="btn ghost block" style="margin-top:18px" data-act="reset">${t('resetMoney')}</button>`;
}

/* ---------- Lessons and audio (PRD 5.4, 6) ---------- */
const player = new Audio();
let audioMsg = '';
function stopAudio() { player.pause(); try { player.currentTime = 0; } catch { /* not loaded */ } audioMsg = ''; }
function showNoAudio() { audioMsg = t('noAudio'); const h = $('#audio-msg'); if (h) h.textContent = audioMsg; }
player.addEventListener('error', showNoAudio);

function learn() {
  return `<h1>${t('lessons')}</h1><p class="hint">${t('lessonsSub')}</p>
  <ol class="lessons">${LESSONS.map(l => `<li><a href="#lesson-${l.id}">
    <span class="n">${l.id}</span><span><b>${esc(L(l.title))}</b><small>${t('lessonOf', { n: l.id })}</small></span>
    ${S.done.includes(l.id) ? `<span class="ok" aria-label="${t('completed')}">${ic('check')}</span>` : '<span></span>'}</a></li>`).join('')}</ol>`;
}

function lesson(h) {
  const id = Number(h.split('-')[1]);
  const l = LESSONS.find(x => x.id === id) || LESSONS[0];
  const src = `audio/${S.lang}/lesson-${l.id}.mp3`;
  acts.play = () => {
    audioMsg = '';
    if (!player.src.endsWith(src)) player.src = src;
    player.play().catch(showNoAudio);
  };
  acts.pause = () => player.pause();
  acts.stop = () => stopAudio();
  acts.replay = () => { audioMsg = ''; if (!player.src.endsWith(src)) player.src = src; try { player.currentTime = 0; } catch { /* */ } player.play().catch(showNoAudio); };
  acts.done = () => {
    if (!S.done.includes(l.id)) S.done.push(l.id);
    save(); toast(t('completed') + ' ✓'); rerender();
  };
  const nxt = LESSONS.find(x => x.id === l.id + 1);
  const isDone = S.done.includes(l.id);
  const ab = (a, i) => `<button type="button" data-act="${a}" aria-label="${t(a === 'play' ? 'listen' : a)}">${ic(i)} ${t(a === 'play' ? 'listen' : a)}</button>`;
  return `<a class="back" href="#learn">${ic('back')} ${t('allLessons')}</a>
    <p class="hint" style="margin:0">${t('lessonOf', { n: l.id })} / ${LESSONS.length}</p>
    <h1>${esc(L(l.title))}</h1>
    <div class="audio" role="group" aria-label="${t('listen')}">${ab('play', 'play')}${ab('pause', 'pause')}${ab('stop', 'stop')}${ab('replay', 'replay')}
      <p class="hint" id="audio-msg" aria-live="polite">${esc(audioMsg)}</p></div>
    <ul class="points">${l.points.map(p => `<li>${esc(L(p))}</li>`).join('')}</ul>
    <div class="example"><b>${t('example')}</b><br>${esc(L(l.example))}</div>
    <div class="row" style="margin-top:16px">
      <button class="btn ${isDone ? 'ghost' : ''}" data-act="done" ${isDone ? 'disabled' : ''}>${isDone ? '✓ ' + t('completed') : t('markDone')}</button>
      ${l.sim ? `<a class="btn blue" href="#${l.sim}">${t('tryIt')}</a>` : ''}
    </div>
    ${nxt ? `<p style="margin-top:14px"><a class="btn ghost block" href="#lesson-${nxt.id}">${t('nextLesson')}: ${esc(L(nxt.title))}</a></p>`
      : `<p style="margin-top:14px"><a class="btn ghost block" href="#quiz">${t('start')}</a></p>`}`;
}

/* ---------- Quiz (PRD 5.5) ---------- */
let Q;
const quizReset = () => { Q = { i: -1, picks: [] }; };
function quiz() {
  acts.start = () => { Q = { i: 0, picks: [] }; rerender(); };
  acts.pick = el => { if (Q.picks[Q.i] == null) { Q.picks[Q.i] = Number(el.dataset.v); rerender(() => $('#q-next')?.focus()); } };
  acts.next = () => {
    Q.i += 1;
    if (Q.i >= QUIZ.length) {
      const score = Q.picks.filter((p, i) => p === QUIZ[i].a).length;
      S.quizLast = score; S.quizBest = Math.max(S.quizBest ?? 0, score); save();
    }
    rerender();
  };
  if (Q.i < 0) {
    return `<h1>${t('quiz')}</h1><div class="card"><p>${t('quizIntro')}</p>
      ${S.quizLast != null ? `<p class="hint">${t('lastScore')}: ${S.quizLast} / ${QUIZ.length} · ${t('bestScore')}: ${S.quizBest} / ${QUIZ.length}</p>` : ''}
      <button class="btn block" data-act="start">${t('start')}</button></div>`;
  }
  if (Q.i >= QUIZ.length) {
    const score = Q.picks.filter((p, i) => p === QUIZ[i].a).length;
    const wrong = QUIZ.map((q, i) => ({ q, p: Q.picks[i] })).filter(x => x.p !== x.q.a);
    return `<h1>${t('quiz')}</h1><div class="card" style="text-align:center"><p class="scorebig">${score} / ${QUIZ.length}</p>
      <p><b>${t('score', { s: score, t: QUIZ.length })}</b></p>${!wrong.length ? `<p>${t('perfect')}</p>` : ''}
      <div class="row"><button class="btn" data-act="start">${t('retry')}</button><a class="btn ghost" href="#learn">${t('lessons')}</a></div></div>
      ${wrong.length ? `<h2>${t('reviewQs')}</h2>${wrong.map(({ q, p }) => `<div class="card"><p><b>${esc(L(q.q))}</b></p>
        <p class="err" style="margin:0">${t('yourAns')}: ${esc(L(q.o[p]))}</p>
        <p style="color:var(--green2);font-weight:700;margin:4px 0 8px">${t('rightAns')}: ${esc(L(q.o[q.a]))}</p>
        <p class="hint" style="margin:0">${esc(L(q.why))}</p></div>`).join('')}` : ''}`;
  }
  const q = QUIZ[Q.i];
  const p = Q.picks[Q.i];
  const answered = p != null;
  return `<h1>${t('quiz')}</h1>
    <p class="hint" style="margin:0">${t('question', { n: Q.i + 1, t: QUIZ.length })}</p>
    <div class="progress"><i style="width:${(Q.i + (answered ? 1 : 0)) / QUIZ.length * 100}%"></i></div>
    <h2>${esc(L(q.q))}</h2>
    <div class="q-opts">${q.o.map((o, i) => `<button type="button" data-act="pick" data-v="${i}" ${answered ? 'disabled' : ''}
      class="${answered && i === q.a ? 'right' : answered && i === p ? 'bad' : ''}">${esc(L(o))}</button>`).join('')}</div>
    ${answered ? `<div class="feedback ${p === q.a ? 'ok' : 'no'}" role="status"><b>${p === q.a ? t('correct') : t('wrong')}</b>${esc(L(q.why))}</div>
      <button class="btn block" id="q-next" data-act="next">${Q.i + 1 < QUIZ.length ? t('next') : t('finish')}</button>` : ''}`;
}

/* ---------- Settings (PRD 6) ---------- */
function settings() {
  acts.set = el => {
    const [k, v] = el.dataset.v.split(':');
    S[k] = v === 'true' ? true : v === 'false' ? false : v;
    save(); rerender(() => $(`[data-v="${el.dataset.v}"]`)?.focus());
  };
  acts.toggle = el => { const k = el.dataset.v; S[k] = !S[k]; save(); rerender(() => $(`[data-v="${k}"]`)?.focus()); };
  acts.resetAll = async () => {
    if (!(await ask(t('confirmResetAll')))) return;
    const { lang, size, hc, rm } = S;
    S = { ...defaults(), lang, size, hc, rm }; save(); rerender();
  };
  const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" data-act="set" data-v="${k}:${v}" aria-pressed="${String(S[k]) === v}">${l}</button>`).join('')}</div>`;
  const sw = (k, l) => `<div class="set"><span id="l-${k}">${t(l)}</span><button type="button" class="switch" role="switch" aria-labelledby="l-${k}" aria-checked="${!!S[k]}" data-act="toggle" data-v="${k}"></button></div>`;
  return `<h1>${t('settings')}</h1>
    <div class="card">
      <div class="set"><span>${t('language')}</span>${seg('lang', [['en', 'English'], ['ha', 'Hausa']])}</div>
      <div class="set"><span>${t('textSize')}</span>${seg('size', [['normal', t('normal')], ['large', t('large')], ['xlarge', t('xlarge')]])}</div>
      ${sw('hc', 'contrast')}${sw('rm', 'motion')}
    </div>
    <p class="note">${t('practicePin')}</p>
    <div class="card"><h2>${t('about')}</h2><p>${t('aboutText')}</p><p class="hint" style="margin:0">${t('tagline')}</p></div>
    <button class="btn ghost block" data-act="resetAll">${t('resetAll')}</button>
    <p class="hint" style="text-align:center;margin-top:14px">BankLearn 1.0</p>`;
}

/* ---------- Boot ---------- */
const SCREENS = { home, atm, bank, wallet, learn, lesson, quiz, history, 'app-settings': settings };
function resetScreens() { atmReset(); flowReset(); quizReset(); W = { recv: false }; }
resetScreens();
route();
