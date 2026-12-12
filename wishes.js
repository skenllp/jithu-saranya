/* ════════════════════════════════════════
   WISHES WALL – "Words of Love"
   Firebase Cloud Firestore · collection: wedding_wishes
   Document: { name, message, createdAt (server timestamp), approved (bool) }
   New wishes are saved with approved:false and only appear on the wall once
   you flip approved → true in the Firebase Console (moderation).
   ════════════════════════════════════════ */
import { firebaseConfig, WISHES_COLLECTION } from './firebase-config.js';

const FIREBASE_VERSION = '10.14.1';
const FB = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

const NAME_MIN = 2,  NAME_MAX = 60;
const MSG_MIN  = 3,  MSG_MAX  = 500;
const COOLDOWN_MS = 20000;
const SAVE_TIMEOUT_MS = 15000;

const form      = document.getElementById('wishForm');
const nameInput = document.getElementById('wishName');
const msgInput  = document.getElementById('wishMsg');
const hpInput   = document.getElementById('wishWebsite');
const submitBtn = document.getElementById('wishSubmit');
const statusEl  = document.getElementById('wishStatus');
const countEl   = document.getElementById('wishCount');
const listEl    = document.getElementById('wishList');
if (!form || !listEl) throw new Error('Wishes Wall markup missing');

const isConfigured = Object.values(firebaseConfig).every(v => typeof v === 'string' && v && !v.includes('YOUR_'));
let db = null;
let fs = null;   // firebase-firestore module functions
if (isConfigured) {
  try {
    const [{ initializeApp }, firestore] = await Promise.all([
      import(`${FB}/firebase-app.js`),
      import(`${FB}/firebase-firestore.js`)
    ]);
    fs = firestore;
    db = fs.getFirestore(initializeApp(firebaseConfig));
  } catch (e) { console.error('Firebase failed to load:', e); }
} else {
  console.warn('[Wishes Wall] Firebase is not configured yet – edit firebase-config.js.');
}

/* ───────── helpers ───────── */
function setStatus(type, text) {
  statusEl.className = 'wish-status' + (type ? ` is-visible ${type}` : '');
  statusEl.textContent = text || '';
}
function setFieldError(fieldId, errId, text) {
  document.getElementById(fieldId).classList.toggle('has-error', !!text);
  document.getElementById(errId).textContent = text || '';
}
function setLoading(on) {
  submitBtn.disabled = on;
  submitBtn.classList.toggle('is-loading', on);
  submitBtn.querySelector('.wish-submit__label').textContent = on ? 'Sending…' : 'Send Wishes';
  nameInput.disabled = on; msgInput.disabled = on;
}
const clean = (v) => v.replace(/\s+/g, ' ').trim();
const cleanMsg = (v) => v.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

function validate() {
  const name = clean(nameInput.value);
  const message = cleanMsg(msgInput.value);
  let ok = true;

  if (name.length < NAME_MIN)      { setFieldError('fieldName', 'errName', 'Please enter your name.'); ok = false; }
  else if (name.length > NAME_MAX) { setFieldError('fieldName', 'errName', `Name can be at most ${NAME_MAX} characters.`); ok = false; }
  else setFieldError('fieldName', 'errName', '');

  if (message.length < MSG_MIN)      { setFieldError('fieldMsg', 'errMsg', 'Please write your wishes.'); ok = false; }
  else if (message.length > MSG_MAX) { setFieldError('fieldMsg', 'errMsg', `Wishes can be at most ${MSG_MAX} characters.`); ok = false; }
  else setFieldError('fieldMsg', 'errMsg', '');

  return ok ? { name, message } : null;
}

nameInput.addEventListener('input', () => { if (nameInput.value) setFieldError('fieldName', 'errName', ''); });
msgInput.addEventListener('input', () => {
  countEl.textContent = `${msgInput.value.length} / ${MSG_MAX}`;
  if (msgInput.value) setFieldError('fieldMsg', 'errMsg', '');
});

/* ───────── submit ───────── */
let lastSent = 0;
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  setStatus('', '');

  const data = validate();
  if (!data) return;

  // spam bots fill the hidden field – pretend it worked
  if (hpInput.value) { form.reset(); countEl.textContent = `0 / ${MSG_MAX}`; setStatus('success', 'Thank you for your beautiful wishes! 💐'); return; }

  if (!db) { setStatus('error', 'The Wishes Wall is not connected yet. Please try again a little later.'); return; }
  if (!navigator.onLine) { setStatus('error', 'You appear to be offline. Please check your connection and try again.'); return; }

  const wait = COOLDOWN_MS - (Date.now() - lastSent);
  if (wait > 0) { setStatus('error', `Thank you! Please wait ${Math.ceil(wait / 1000)} seconds before sending another message.`); return; }

  setLoading(true);
  try {
    const save = fs.addDoc(fs.collection(db, WISHES_COLLECTION), {
      name: data.name,
      message: data.message,
      createdAt: fs.serverTimestamp(),
      approved: false
    });
    const timeout = new Promise((_, rej) => setTimeout(() => rej({ code: 'timeout' }), SAVE_TIMEOUT_MS));
    await Promise.race([save, timeout]);

    lastSent = Date.now();
    form.reset();
    countEl.textContent = `0 / ${MSG_MAX}`;
    setStatus('success', 'Thank you! Your wishes have been sent with love. They will appear on the wall once they are approved.');
  } catch (err) {
    console.error('Send wishes failed:', err);
    const code = err && err.code;
    let msg = 'Sorry, we could not send your wishes. Please try again.';
    if (code === 'timeout' || code === 'unavailable') msg = 'The connection is slow or unavailable. Please check your internet and try again.';
    else if (code === 'permission-denied') msg = 'Sorry, your wishes could not be saved right now. Please try again later.';
    else if (code === 'resource-exhausted') msg = 'Too many messages right now. Please try again in a little while.';
    setStatus('error', msg);
  } finally {
    setLoading(false);
  }
});

/* ───────── live wall of approved wishes ───────── */
const seen = new Set();

function fmtDate(ts) {
  try {
    const d = ts && ts.toDate ? ts.toDate() : null;
    return d ? d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  } catch { return ''; }
}
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;     // textContent → no HTML injection
  return n;
}
function renderMessage(text) {
  listEl.replaceChildren(el('p', 'wish-empty', text));
}
function renderWishes(docs) {
  if (!docs.length) { renderMessage('Be the first to leave your blessings for the couple. 🪷'); return; }
  const frag = document.createDocumentFragment();
  docs.forEach((d, i) => {
    const w = d.data();
    const card = el('article', 'wish-card');
    if (seen.has(d.id)) card.style.animation = 'none';
    else card.style.animationDelay = `${Math.min(i, 8) * 0.08}s`;
    card.append(
      el('span', 'wish-quote', '“'),
      el('p', 'wish-msg', w.message || ''),
      el('div', 'wish-divider'),
      el('p', 'wish-name', w.name || 'A Well-wisher')
    );
    const date = fmtDate(w.createdAt);
    if (date) card.append(el('p', 'wish-date', date));
    frag.append(card);
    seen.add(d.id);
  });
  listEl.replaceChildren(frag);
}
const millis = (d) => { const t = d.data().createdAt; return t && t.toMillis ? t.toMillis() : Number.MAX_SAFE_INTEGER; };

function listen() {
  if (!db) { renderMessage('Heartfelt wishes from family and friends will appear here.'); return; }
  const col = fs.collection(db, WISHES_COLLECTION);

  const onError = (err) => {
    console.error('Wishes listener error:', err);
    renderMessage('Wishes could not be loaded right now. Please refresh in a moment.');
  };

  // Preferred: server-sorted (needs the composite index in firestore.indexes.json)
  const { query, where, orderBy, limit, onSnapshot } = fs;
  const ordered = query(col, where('approved', '==', true), orderBy('createdAt', 'desc'), limit(100));
  onSnapshot(ordered, (snap) => renderWishes(snap.docs), (err) => {
    if (err && err.code === 'failed-precondition') {
      // index not created yet → same query without orderBy, sorted in the browser
      console.warn('Composite index missing – falling back to client-side sort. See README.');
      const plain = query(col, where('approved', '==', true), limit(300));
      onSnapshot(plain, (snap) => renderWishes([...snap.docs].sort((a, b) => millis(b) - millis(a))), onError);
    } else onError(err);
  });
}
listen();
