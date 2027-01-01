'use strict';
/* Huayu Cards: make your own Mandarin flashcard decks, study them, and take a TOCFL A1-style quiz.
   Everyone makes a simple account (username + password) and their decks are saved under it, so when they
   come back and log in, their own decks are there. By default accounts live in the browser on that device.
   If js/firebase-config.js is filled in, accounts and decks are stored online (Firebase) and follow people to any device.
   Starter decks come from js/data.js. */

const KEY = 'huayu-cards-v2';
const uid = () => Math.random().toString(36).slice(2, 9);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = id => document.getElementById(id);
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- saved data ---------- */
// decks: [{ id, name, src?, words: [{ id, zh, py, en, ex, s }] }]   s: 1 = remembered, 0 = don't remember, undefined = not studied
let decks = [];
let storageKey = KEY;          // becomes KEY + '-' + user id after login, so accounts never mix on one browser
let auth = null, cloud = null, user = null, pushTimer = null;
const needAuth = () => typeof FIREBASE_CONFIG !== 'undefined' && !!FIREBASE_CONFIG && typeof firebase !== 'undefined';
function loadLocal() { try { decks = JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch (e) { decks = []; } }
const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(decks)); } catch (e) {} if (cloud) pushCloud(); else setStatus('Saved on this device'); };
function setStatus(t, bad) { const s = $('status'); if (s) { s.textContent = t; s.style.color = bad ? '#F0B46A' : ''; } }
function pushCloud(now) {
  if (!cloud || !user) return;
  setStatus('Saving…'); clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    cloud.collection('users').doc(user.uid).set({ decks: JSON.stringify(decks), updated: Date.now() })
      .then(() => setStatus('Saved to your account'))
      .catch(() => setStatus('Not saved yet (offline?)', true));
  }, now ? 0 : 700);
}

const app = { view: 'decks', deckId: null, draft: null, filter: 'all', confirm: false, session: null, quiz: null, quizDeck: null, qcfg: { listen: true, read: true, n: 10 }, dir: 'zh', shuffle: true };
const deckOf = id => decks.find(d => d.id === id);
const cnt = d => ({ n: d.words.length, k: d.words.filter(w => w.s === 1).length, l: d.words.filter(w => w.s === 0).length });
const go = (v, extra = {}) => { Object.assign(app, { view: v, confirm: false }, extra); render(); window.scrollTo(0, 0); };
$('home').onclick = () => { if (!user) return; go('decks'); };

function render() {
  const views = { auth: vAuth, decks: vDecks, deck: vDeck, edit: vEdit, study: vStudy, quizsetup: vQuizSetup, quiz: vQuiz, quizres: vQuizRes, reading: vReading, read: vRead, readadd: vReadAdd, import: vImport };
  views[app.view]($('app'));
}

/* ---------- home: my decks + starter decks ---------- */
const lvlList = () => [{ key: 'Novice 1', prefix: 'TOCFL A1 · ', decks: STARTER_DECKS, note: 'the beginner (Novice 1, A1) level' }]
  .concat(typeof LEVEL_DECKS !== 'undefined' ? LEVEL_DECKS.map(l => ({ key: l.level, prefix: l.level + ' · ', decks: l.decks, note: l.level === 'Novice 2' ? 'the Novice 2 level (after Novice 1)' : 'the Level 1 level (after Novice 2)' })) : []);
const allStarters = () => lvlList().flatMap(l => l.decks.map(d => Object.assign({}, d, { prefix: l.prefix })));
function addStarter(s, prefix = 'TOCFL A1 · ') {
  decks.push({ id: uid(), name: prefix + s.name, src: s.id, words: s.words.map(([zh, py, en, ex]) => ({ id: uid(), zh, py, en, ex })) });
}
function vDecks(el) {
  const have = new Set(decks.map(d => d.src).filter(Boolean));
  const lv = lvlList(), cur = lv.find(l => l.key === app.lvl) || lv[0], total = cur.decks.reduce((n, s) => n + s.words.length, 0);
  el.innerHTML = `
  ${tabs('decks')}${app.notice ? `<p class="msg err">${esc(app.notice)}</p>` : ''}
  ${todayPanel()}
  <div class="top"><div class="grow"><h2>My decks</h2><p class="lead">Make a deck, type in your own words, save it, then study it with flashcards.</p></div></div>
  <div class="decks">${decks.map(d => { const c = cnt(d); return `<button class="deck" data-id="${d.id}"><b>${esc(d.name)}</b>
    <div class="bar"><i class="g" style="width:${c.n ? c.k / c.n * 100 : 0}%"></i><i class="o" style="width:${c.n ? c.l / c.n * 100 : 0}%"></i></div>
    <div class="meta">${c.n} words · ${c.k} remembered · ${c.l} don't remember</div></button>`; }).join('')}
    <button class="deck new" id="newdeck">+ New deck</button></div>
  ${decks.length ? '' : '<div class="empty">You have no decks yet. Make your own with "+ New deck", or add a TOCFL A1 starter deck below.</div>'}

  ${typeof MY_DECKS !== 'undefined' && MY_DECKS.length ? `<div class="section"><div class="top"><div class="grow"><h2>My word lists</h2><p class="lead">Lists that came with this app. Add one to your decks to study it.</p></div></div>
  <div class="decks">${MY_DECKS.map(s => `<div class="deck st"><div><b>${esc(s.name)}</b><div class="desc">${esc(s.desc || '')}</div></div>
    <div class="eg">${s.words.slice(0, 4).map(w => esc(w[0])).join(' · ')}</div>
    <div class="row" style="justify-content:space-between"><span class="meta">${s.words.length} words</span>
    <button class="sm" data-addmy="${s.id}" ${have.has(s.id) ? 'disabled' : ''}>${have.has(s.id) ? 'Added' : 'Add to my decks'}</button></div></div>`).join('')}</div></div>` : ''}

  <div class="section"><div class="top"><div class="grow"><h2>Starter decks</h2>
    <p class="lead">Pick a level, then add the topics you want to your decks. Each word has an example sentence. These are based on ${cur.note} and are not the official word list.</p></div></div>
    <div class="chips" style="margin-top:0">${lv.map(l => `<button class="chip" data-lvl="${esc(l.key)}" aria-pressed="${l.key === cur.key}">${esc(l.key)} (${l.decks.reduce((n, s) => n + s.words.length, 0)} words)</button>`).join('')}</div>
    <div class="row" style="margin:6px 0 12px"><span class="meta">${total} words in ${cur.decks.length} topics</span><button class="btn" id="addall" ${cur.decks.every(s => have.has(s.id)) ? 'disabled' : ''}>Add all topics</button></div>
  <div class="decks">${cur.decks.map(s => `<div class="deck st"><div><b>${esc(s.name)}</b><div class="desc">${esc(s.desc)}</div></div>
    <div class="eg">${s.words.slice(0, 4).map(w => esc(w[0])).join(' · ')}</div>
    <div class="row" style="justify-content:space-between"><span class="meta">${s.words.length} words</span>
    <button class="sm" data-add="${s.id}" ${have.has(s.id) ? 'disabled' : ''}>${have.has(s.id) ? 'Added' : 'Add to my decks'}</button></div></div>`).join('')}</div>
  <div class="panel"><h3>TOCFL-style practice test</h3><p>Listening and reading questions made from all the words in the level you picked above. Your results are not saved to your decks.</p>
    <button class="btn p" id="mix">Start practice test</button></div></div>

  <div class="panel"><h3>Use it as an app</h3><p>You can add Huayu Cards to your phone like a normal app. It also works without internet after you have opened it once.</p>
    <details><summary style="cursor:pointer;font-size:14px">How to install</summary>
    <p style="margin-top:8px"><b>Android (Chrome):</b> tap the ⋮ menu, then “Install app” or “Add to Home screen”. You may also see an “Install app” button at the top of this page.</p>
    <p><b>iPhone / iPad (Safari):</b> tap the Share button, then “Add to Home Screen”.</p>
    <p><b>Computer (Chrome or Edge):</b> click the install icon at the right end of the address bar.</p></details></div>

  <div class="panel"><h3>Import a shared deck</h3><p>A friend sent you a link or a code? Paste it here to add their deck to your account. (Or just open the link.)</p>
    <textarea id="impt" rows="2" placeholder="Paste a share link or code"></textarea>
    <div class="row" style="margin-top:8px"><button class="sm" id="impb">Import</button><span class="msg err" id="impm"></span></div></div>

  <div class="panel"><h3>Back up your decks</h3><p>Your decks are saved in this browser only. Copy a backup now and then, and paste it back here to restore it on another device.</p>
    <div class="row"><button class="sm" id="bk">Copy backup</button><span class="msg" id="bkm"></span></div>
    <details style="margin-top:10px"><summary style="cursor:pointer;font-size:14px">Restore from a backup</summary>
      <p style="margin-top:8px">This replaces all decks in this browser.</p><textarea id="rs" placeholder="Paste a backup here"></textarea>
      <div class="row" style="margin-top:8px"><button class="sm" id="rsb">Restore</button><span class="msg" id="rsm"></span></div></details></div>`;

  app.notice = null; wireTabs(); wireToday();
  el.querySelectorAll('.deck[data-id]').forEach(b => b.onclick = () => go('deck', { deckId: b.dataset.id, filter: 'all' }));
  $('impb').onclick = async () => { try { app.imp = await parseCode($('impt').value); go('import'); } catch (e) { $('impm').textContent = e.message; } };
  $('newdeck').onclick = () => go('edit', { draft: { id: null, name: '', rows: Array.from({ length: 10 }, () => ({ zh: '', py: '', en: '', ex: '' })) } });
  el.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { app.lvl = b.dataset.lvl; render(); });
  el.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const x = allStarters().find(s => s.id === b.dataset.add); addStarter(x, x.prefix); save(); render(); });
  el.querySelectorAll('[data-addmy]').forEach(b => b.onclick = () => { addStarter(MY_DECKS.find(s => s.id === b.dataset.addmy), ''); save(); render(); });
  $('addall').onclick = () => { cur.decks.filter(s => !have.has(s.id)).forEach(x => addStarter(x, cur.prefix)); save(); render(); };
  $('mix').onclick = () => {
    const words = cur.decks.flatMap(s => s.words.map(([zh, py, en, ex]) => ({ id: uid(), zh, py, en, ex })));
    app.quizDeck = { id: '__mix', name: cur.key + ' (all topics)', words };
    go('quizsetup');
  };
  $('bk').onclick = async () => {
    const t = JSON.stringify(decks);
    try { await navigator.clipboard.writeText(t); $('bkm').className = 'msg ok'; $('bkm').textContent = 'Backup copied.'; }
    catch (e) { $('rs').value = t; $('bkm').className = 'msg'; $('bkm').textContent = 'Copy was blocked. The backup is in the restore box: select it and copy.'; el.querySelector('details').open = true; }
  };
  $('rsb').onclick = () => {
    try { const x = JSON.parse($('rs').value); if (!Array.isArray(x) || !x.every(d => d && d.name && Array.isArray(d.words))) throw 0; decks = x; save(); go('decks'); }
    catch (e) { $('rsm').className = 'msg err'; $('rsm').textContent = 'That does not look like a backup.'; }
  };
}

/* ---------- deck page ---------- */
function vDeck(el) {
  const d = deckOf(app.deckId); if (!d) return go('decks');
  const c = cnt(d), f = app.filter;
  const list = d.words.filter(w => f === 'all' || (f === 'learn' && w.s === 0) || (f === 'known' && w.s === 1) || (f === 'new' && w.s === undefined));
  el.innerHTML = `<button class="link" id="back">← All decks</button>
  <div class="top"><div class="grow"><h2>${esc(d.name)}</h2></div></div>
  <div class="stats"><div><b>${c.n}</b><span>words</span></div><div><b>${c.k}</b><span>remembered</span></div><div><b>${c.l}</b><span>don't remember</span></div><div><b>${c.n - c.k - c.l}</b><span>not studied</span></div></div>
  <div class="row"><button class="btn p" id="sa" ${c.n ? '' : 'disabled'}>Study all cards</button>
    <button class="btn" id="sl" ${c.l ? '' : 'disabled'}>Study "Don't remember" (${c.l})</button>
    <button class="btn" id="tq" ${c.n >= 4 ? '' : 'disabled'} title="${c.n >= 4 ? '' : 'Add at least 4 words'}">TOCFL A1-style quiz</button>
    <button class="btn" id="rdg" ${c.n >= 4 ? '' : 'disabled'} title="${c.n >= 4 ? '' : 'Add at least 4 words'}">Reading practice</button>
    <button class="btn" id="shr" ${c.n ? '' : 'disabled'}>Share deck</button>
    <button class="btn" id="ed">Edit deck</button>
    <button class="btn d" id="del">${app.confirm ? 'Click again to delete' : 'Delete'}</button></div>
  <div id="sharebox"></div>
  <div class="row" style="margin-top:12px"><div class="seg"><button id="d-zh" aria-pressed="${app.dir === 'zh'}">中文 → English</button><button id="d-en" aria-pressed="${app.dir === 'en'}">English → 中文</button></div>
    <label style="font-size:14px;color:var(--muted)"><input type="checkbox" id="sh" ${app.shuffle ? 'checked' : ''}> Shuffle</label></div>
  <div class="chips">${[['all', 'All', c.n], ['learn', "Don't remember", c.l], ['known', 'Remembered', c.k], ['new', 'Not studied', c.n - c.k - c.l]].map(([k, l, n]) => `<button class="chip" data-f="${k}" aria-pressed="${f === k}">${l} (${n})</button>`).join('')}</div>
  ${list.length ? list.map(w => `<div class="wi"><span class="zh">${esc(w.zh)}</span><span class="m"><div class="py">${esc(w.py)}</div><div class="en">${esc(w.en)}</div></span>
    <span class="act">${w.s === 1 ? '<span class="badge k">Remembered</span>' : w.s === 0 ? '<span class="badge d">Don\'t remember</span>' : ''}
    <button class="sm" data-w="${w.id}" data-s="${w.s === 0 ? 1 : 0}">${w.s === 0 ? 'Remembered' : "Don't remember"}</button></span></div>`).join('') : '<div class="empty">No words here yet.</div>'}`;
  $('back').onclick = () => go('decks');
  $('rdg').onclick = () => { const g = genDeckReading(d); if (!g) { $('sharebox').innerHTML = '<p class="msg err">Add a few more words (with example sentences if you can) to make a reading.</p>'; return; } app.genR = g; go('read', { rid: '__deck', trans: false, answers: {}, readFrom: d.id }); };
  $('shr').onclick = () => openShare(d);
  $('sa').onclick = () => startStudy(d.words.map(w => w.id));
  $('sl').onclick = () => startStudy(d.words.filter(w => w.s === 0).map(w => w.id));
  $('tq').onclick = () => { app.quizDeck = d; go('quizsetup'); };
  $('ed').onclick = () => go('edit', { draft: { id: d.id, name: d.name, rows: d.words.map(w => ({ ...w })) } });
  $('del').onclick = () => { if (!app.confirm) { app.confirm = true; render(); return; } decks = decks.filter(x => x.id !== d.id); save(); go('decks'); };
  $('d-zh').onclick = () => { app.dir = 'zh'; render(); }; $('d-en').onclick = () => { app.dir = 'en'; render(); };
  $('sh').onchange = e => { app.shuffle = e.target.checked; };
  el.querySelectorAll('.chip').forEach(b => b.onclick = () => { app.filter = b.dataset.f; render(); });
  el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const w = d.words.find(x => x.id === b.dataset.w); w.s = +b.dataset.s; save(); render(); });
}

/* ---------- deck editor ---------- */
const blank = () => ({ zh: '', py: '', en: '', ex: '' });
function vEdit(el) {
  const dr = app.draft;
  el.innerHTML = `<button class="link" id="back">← Cancel</button>
  <div class="top"><div class="grow"><h2>${dr.id ? 'Edit deck' : 'New deck'}</h2><p class="lead">Type the words you want to learn. Chinese and meaning are required. Pinyin and example are optional. An example can be written as: 中文句子 | pinyin | English.</p></div></div>
  <input type="text" class="name" id="nm" placeholder="Deck name, for example “Lesson 3”" value="${esc(dr.name)}" aria-label="Deck name">
  <div class="cols"><span>Chinese</span><span>Pinyin</span><span>Meaning</span><span>Example</span><span></span></div>
  <div id="rows">${dr.rows.map((r, i) => rowHTML(r, i)).join('')}</div>
  <div class="row" style="margin-top:6px"><button class="sm" id="add">+ Add row</button><button class="sm" id="add5">+ Add 5 rows</button></div>
  <div class="panel"><h3>Paste many words at once</h3><p>One word per line, separated by commas: Chinese, pinyin, meaning, example (optional).</p>
    <textarea id="bulk" placeholder="你好, nǐ hǎo, hello&#10;謝謝, xièxie, thank you"></textarea>
    <div class="row" style="margin-top:8px"><button class="sm" id="bulkb">Add these words</button></div></div>
  <div class="savebar"><button class="btn p" id="save">Save deck</button><span class="msg" id="m"></span></div>`;
  $('back').onclick = () => go(dr.id ? 'deck' : 'decks', { deckId: dr.id });
  $('nm').oninput = e => { dr.name = e.target.value; };
  bindRows();
  $('add').onclick = () => { dr.rows.push(blank()); redrawRows(true); };
  $('add5').onclick = () => { for (let i = 0; i < 5; i++) dr.rows.push(blank()); redrawRows(true); };
  $('bulkb').onclick = () => {
    const lines = $('bulk').value.split('\n').map(l => l.trim()).filter(Boolean);
    const add = lines.map(l => { const p = l.split(/\s*[,，\t]\s*/); return { zh: p[0] || '', py: p[1] || '', en: p[2] || '', ex: p.slice(3).join(', ') }; });
    if (!add.length) return;
    dr.rows = dr.rows.filter(r => r.zh || r.py || r.en || r.ex).concat(add); $('bulk').value = ''; redrawRows(true);
    $('m').className = 'msg ok'; $('m').textContent = add.length + ' words added. Press Save deck when you are done.';
  };
  $('save').onclick = () => {
    const words = dr.rows.filter(r => r.zh.trim() || r.en.trim());
    const bad = words.find(r => !r.zh.trim() || !r.en.trim());
    const m = $('m'); m.className = 'msg err';
    if (!dr.name.trim()) { m.textContent = 'Give the deck a name.'; $('nm').focus(); return; }
    if (!words.length) { m.textContent = 'Add at least one word.'; return; }
    if (bad) { m.textContent = 'Each word needs both Chinese and a meaning. Check the rows that are half empty.'; return; }
    const clean = words.map(r => ({ id: r.id || uid(), zh: r.zh.trim(), py: r.py.trim(), en: r.en.trim(), ex: (r.ex || '').trim(), s: r.s }));
    let target;
    if (dr.id) { target = deckOf(dr.id); target.name = dr.name.trim(); target.words = clean; }
    else { target = { id: uid(), name: dr.name.trim(), words: clean }; decks.push(target); }
    save(); go('deck', { deckId: target.id, filter: 'all' });
  };
}
const rowHTML = (r, i) => `<div class="er" data-i="${i}"><input type="text" class="zh" data-k="zh" placeholder="你好" value="${esc(r.zh)}" aria-label="Chinese"><input type="text" class="py" data-k="py" placeholder="nǐ hǎo" value="${esc(r.py)}" aria-label="Pinyin"><input type="text" class="en" data-k="en" placeholder="hello" value="${esc(r.en)}" aria-label="Meaning"><input type="text" class="ex" data-k="ex" placeholder="你好嗎? | Nǐ hǎo ma? | How are you?" value="${esc(r.ex || '')}" aria-label="Example"><button class="x" data-rm="${i}" aria-label="Remove row">×</button></div>`;
function bindRows() {
  const dr = app.draft;
  $('rows').querySelectorAll('input').forEach(inp => inp.oninput = () => { dr.rows[+inp.closest('.er').dataset.i][inp.dataset.k] = inp.value; });
  $('rows').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { dr.rows.splice(+b.dataset.rm, 1); if (!dr.rows.length) dr.rows.push(blank()); redrawRows(); });
}
function redrawRows(focusLast) {
  $('rows').innerHTML = app.draft.rows.map((r, i) => rowHTML(r, i)).join(''); bindRows();
  if (focusLast) { const l = $('rows').querySelectorAll('.er'); const t = l[l.length - 1]; if (t) t.querySelector('input').focus(); }
}

/* ---------- flashcard study ---------- */
function startStudy(ids) {
  if (!ids.length) return;
  app.session = { ids: app.shuffle ? shuf(ids) : ids, idx: 0, flipped: false, rem: [], miss: [], round: (app.session && app.session.again) ? app.session.round + 1 : 1 };
  app.view = 'study'; render(); window.scrollTo(0, 0);
}
function vStudy(el) {
  const s = app.session, d = deckOf(app.deckId);
  if (s.idx >= s.ids.length) {
    el.innerHTML = `<div class="sum"><div class="big">${s.miss.length ? 'Nice work' : '太好了！'}</div>
    <p class="lead" style="margin:6px auto">${s.miss.length ? 'Cards you missed stay in your "Don\'t remember" pile.' : 'You remembered every card in this round.'}</p>
    <div class="two"><div><b style="color:var(--good)">${s.rem.length}</b>remembered</div><div><b style="color:var(--bad)">${s.miss.length}</b>don't remember</div></div>
    <div class="row" style="justify-content:center">${s.miss.length ? `<button class="btn p" id="again">Practice the ${s.miss.length} I missed</button>` : ''}<button class="btn" id="fin">Back to deck</button></div></div>`;
    if (s.miss.length) $('again').onclick = () => { app.session.again = true; startStudy(s.miss.slice()); };
    $('fin').onclick = () => { app.session = null; go('deck', { deckId: d.id, filter: s.miss.length ? 'learn' : 'all' }); };
    return;
  }
  const w = d.words.find(x => x.id === s.ids[s.idx]);
  const zh = `<div class="hanzi ${w.zh.length > 3 ? 's' : ''}">${esc(w.zh)}</div>`, en = `<div class="eng">${esc(w.en)}</div>`;
  const ex = w.ex ? `<div class="exs">${esc(w.ex).replace(/ \| /g, '\n')}</div>` : '';
  el.innerHTML = `<button class="link" id="quit">← Stop studying</button>
  <div class="prog"><span>${s.idx + 1} / ${s.ids.length}${s.round > 1 ? ' · round ' + s.round : ''}</span><div class="track"><div class="fill" style="width:${s.idx / s.ids.length * 100}%"></div></div><span>${esc(d.name)}</span></div>
  <div class="stage"><button class="card ${s.flipped ? 'flip' : ''}" id="card" aria-label="Flashcard. Press to flip.">
   <div class="face"><span class="tag">${app.dir === 'zh' ? 'Chinese' : 'English'}</span>${app.dir === 'zh' ? zh : en}<span class="hint">Tap to flip</span></div>
   <div class="face back"><span class="tag">Answer</span>${zh}${w.py ? `<div class="cpy">${esc(w.py)}</div>` : ''}<div class="eng" style="font-size:22px">${esc(w.en)}</div>${ex}</div></button></div>
  <div class="nav3"><button class="no" id="no">Don't remember (1)</button><button class="yes" id="yes">Remembered (2)</button></div>
  <p class="msg" style="text-align:center;color:var(--muted);margin-top:10px">Space flips the card.</p>`;
  $('quit').onclick = () => { app.session = null; go('deck', { deckId: d.id }); };
  $('card').onclick = flip; $('no').onclick = () => mark(false); $('yes').onclick = () => mark(true);
}
function flip() { const s = app.session; if (!s) return; s.flipped = !s.flipped; $('card').classList.toggle('flip', s.flipped); }
function mark(ok) {
  const s = app.session, d = deckOf(app.deckId); if (!s || s.idx >= s.ids.length) return;
  const w = d.words.find(x => x.id === s.ids[s.idx]); w.s = ok ? 1 : 0; bump(); (ok ? s.rem : s.miss).push(w.id);
  s.idx++; s.flipped = false; save(); render();
}
document.addEventListener('keydown', e => {
  if (app.view !== 'study' || !app.session || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (app.session.idx >= app.session.ids.length) return;
  if (e.code === 'Space') { e.preventDefault(); flip(); } else if (e.key === '1') mark(false); else if (e.key === '2') mark(true);
});

function leaveQuiz(){try{speechSynthesis.cancel()}catch(e){}app.quiz=null;if(app.quizDeck&&app.quizDeck.id==='__mix')go('decks');else go('deck')}
/* ---------- TOCFL A1-style quiz ----------
   Setup (listening / reading / count), one question at a time with A to D choices, then a results review. */
const parts=w=>{const p=(w.ex||'').split(' | ').map(x=>x.trim());return {zh:p[0]||'',py:p[1]||'',en:p[2]||''}};
const variants=w=>w.zh.split('/').map(x=>x.trim()).filter(Boolean);
const blankOf=w=>{const s=parts(w).zh;const v=variants(w).find(x=>s.includes(x));return v?{s,v}:null};
function pick(list,n,bad){const out=[];for(const x of shuf(list)){if(out.length>=n)break;if(bad(x,out))continue;out.push(x)}return out}
function makeQ(type,w,W){
  const others=W.filter(x=>x.id!==w.id);
  const zhOpts=(filterFn)=>{
    const d=pick(others,3,(x,o)=>(filterFn&&!filterFn(x))||x.zh===w.zh||o.some(y=>y.zh===x.zh));
    if(d.length<3)return null;
    return shuf([{t:w.zh,c:true,zh:true},...d.map(x=>({t:x.zh,c:false,zh:true}))]);
  };
  const enOpts=(key,correct)=>{
    const d=pick(others.filter(x=>key(x)),3,(x,o)=>key(x)===correct||o.some(y=>key(y)===key(x)));
    if(d.length<3)return null;
    return shuf([{t:correct,c:true},...d.map(x=>({t:key(x),c:false}))]);
  };
  const p=parts(w);
  if(type==='L1'){const o=zhOpts();return o&&{type,sec:'Listening',kind:'Listen and choose the word you hear.',audio:variants(w)[0],opts:o,wid:w.id}}
  if(type==='L2'){if(!p.en||!p.zh)return null;const o=enOpts(x=>parts(x).en,p.en);return o&&{type,sec:'Listening',kind:'Listen to the sentence and choose the meaning.',audio:p.zh,opts:o,wid:w.id}}
  if(type==='R1'){const b=blankOf(w);if(!b)return null;
    const o=zhOpts(x=>!b.s.includes(variants(x)[0]||'§'));return o&&{type,sec:'Reading',kind:'Choose the best word to fill in the blank.',blank:b,opts:o,wid:w.id}}
  if(type==='R2'){if(!p.en||!p.zh)return null;const o=enOpts(x=>parts(x).en,p.en);return o&&{type,sec:'Reading',kind:'Read the sentence and choose the meaning.',sent:p.zh,opts:o,wid:w.id}}
  if(type==='R3'){const o=enOpts(x=>x.en,w.en);return o&&{type,sec:'Reading',kind:'Choose the meaning of this word.',word:w.zh,opts:o,wid:w.id}}
  return null;
}
function genQuiz(d,cfg){
  const W=d.words,qs=[];
  const nL=cfg.listen&&cfg.read?Math.ceil(cfg.n/2):cfg.listen?cfg.n:0, nR=cfg.n-nL;
  const build=(count,types)=>{
    let pool=shuf(W),pi=0,ti=0,guard=0;
    while(count>0&&guard++<400){
      if(pi>=pool.length){pool=shuf(W);pi=0}
      const w=pool[pi++];
      for(let k=0;k<types.length;k++){const q=makeQ(types[(ti+k)%types.length],w,W);if(q){qs.push(q);ti++;count--;break}}
    }
  };
  if(nL)build(nL,['L1','L2']);
  if(nR)build(nR,['R1','R2','R3']);
  qs.forEach(q=>{q.ans=null});
  return qs;
}
function vQuizSetup(el){
  const d=app.quizDeck,c=app.qcfg,ok=d.words.length>=4;
  el.innerHTML=`<button class="link" id="back">← ${esc(d.name)}</button>
  <div class="top"><div class="grow"><h2>TOCFL A1-style quiz</h2><p class="lead">Practice in the style of the TOCFL Band A listening and reading sections. Questions come from the words and example sentences in this deck.</p></div></div>
  <div class="panel" style="margin-top:0">
    <label style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><input type="checkbox" id="qL" ${c.listen?'checked':''}><span><b>Listening</b><br><span style="color:var(--muted);font-size:14px">You hear a word or a sentence and choose the answer. Needs sound on.</span></span></label>
    <label style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><input type="checkbox" id="qR" ${c.read?'checked':''}><span><b>Reading</b><br><span style="color:var(--muted);font-size:14px">Fill in the blank, read a sentence, or pick the meaning of a word.</span></span></label>
    <label style="font-size:15px">Number of questions <select id="qn" style="font:15px var(--f-body);padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);margin-left:6px">${[10,20,30].map(n=>`<option ${c.n===n?'selected':''}>${n}</option>`).join('')}</select></label>
  </div>
  <div class="panel" id="voicepanel"></div>
  ${ok?'':'<p class="msg err" style="margin-top:10px">This deck needs at least 4 words to make a quiz.</p>'}
  <div class="row" style="margin-top:14px"><button class="btn p" id="go" ${ok?'':'disabled'}>Start quiz</button><span class="msg err" id="m"></span></div>
  <p class="note">All questions have four choices, A to D. You can go back and change answers until you press Finish. This is practice only, not an official test or score.</p>`;
  $('back').onclick=leaveQuiz;fillVoice();
  $('go').onclick=()=>{
    c.listen=$('qL').checked;c.read=$('qR').checked;c.n=+$('qn').value;
    if(!c.listen&&!c.read){$('m').textContent='Choose Listening, Reading, or both.';return}
    const qs=genQuiz(d,c);
    if(!qs.length){$('m').textContent='Could not make questions from this deck. Add more words with different meanings.';return}
    app.quiz={qs,i:0,warn:false,t0:Date.now()};go('quiz');
  };
}
function vQuiz(el){
  const d=app.quizDeck,z=app.quiz,q=z.qs[z.i],N=z.qs.length;
  const letters='ABCD';
  let prompt='';
  if(q.audio)prompt=`<button class="play" id="play">▶ Play sound</button>`;
  else if(q.blank){const i=q.blank.s.indexOf(q.blank.v);prompt=`<div class="sent">${esc(q.blank.s.slice(0,i))}<span class="blank">&nbsp;&nbsp;&nbsp;</span>${esc(q.blank.s.slice(i+q.blank.v.length))}</div>`}
  else if(q.sent)prompt=`<div class="sent">${esc(q.sent)}</div>`;
  else prompt=`<div class="big">${esc(q.word)}</div>`;
  const left=z.qs.filter(x=>x.ans===null).length;
  el.innerHTML=`<button class="link" id="quit">← Stop quiz</button>
  <div class="prog"><span>Question ${z.i+1} of ${N}</span><div class="track"><div class="fill" style="width:${(N-left)/N*100}%"></div></div><span>${N-left} answered</span></div>
  <div class="sec">${q.sec}</div>
  <div class="qbox"><div class="kind">${q.kind}</div>${prompt}</div>
  <div class="opts">${q.opts.map((o,k)=>`<button class="opt ${o.zh?'zhopt':''}" data-k="${k}" aria-pressed="${q.ans===k}"><span class="l">${letters[k]}</span><span class="t">${esc(o.t)}</span></button>`).join('')}</div>
  <div class="dots">${z.qs.map((x,k)=>`<button class="dot ${x.ans!==null?'done':''} ${k===z.i?'cur':''}" data-j="${k}" aria-label="Question ${k+1}">${k+1}</button>`).join('')}</div>
  <div class="qnav"><button class="btn" id="pv" ${z.i?'':'disabled'}>← Back</button>
    ${z.i<N-1?'<button class="btn p" id="nx">Next →</button>':'<button class="btn p" id="fin">Finish</button>'}</div>
  <p class="msg err" id="warn" style="margin-top:10px">${z.warn?left+' question'+(left>1?'s are':' is')+' not answered. Press Finish again to submit anyway.':''}</p>
  <p class="note">Keys: A to D choose an answer, arrow keys move between questions.</p>`;
  $('quit').onclick=leaveQuiz;
  if($('play')){$('play').onclick=()=>speak(q.audio,turnGender(z.i));setTimeout(()=>speak(q.audio,turnGender(z.i)),250)}
  el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{q.ans=+b.dataset.k;z.warn=false;render()});
  el.querySelectorAll('.dot').forEach(b=>b.onclick=()=>{z.i=+b.dataset.j;z.warn=false;render()});
  $('pv').onclick=()=>{z.i--;render()};
  if($('nx'))$('nx').onclick=()=>{z.i++;render()};
  if($('fin'))$('fin').onclick=()=>{if(left&&!z.warn){z.warn=true;render();return}finishQuiz()};
}
function finishQuiz(){
  const z=app.quiz,d=app.quizDeck;
  z.secs=Date.now()-z.t0;
  if(d.id!=='__mix')z.qs.forEach(q=>{if(!q.opts[q.ans]||!q.opts[q.ans].c){const w=d.words.find(x=>x.id===q.wid);if(w)w.s=0}});
  save();go('quizres');
}
function vQuizRes(el){
  const z=app.quiz,d=app.quizDeck,mix=d.id==='__mix';
  const ok=q=>q.ans!==null&&q.opts[q.ans].c;
  const sc=s=>{const a=z.qs.filter(q=>!s||q.sec===s);return [a.filter(ok).length,a.length]};
  const [t,n]=sc(),[l,ln]=sc('Listening'),[r,rn]=sc('Reading');
  const pct=Math.round(t/n*100);
  const verdict=pct>=80?'Strong. You are ready for more words.':pct>=60?'Good progress. Review the missed words.':(mix?'Keep practicing.':'Keep practicing. The missed words are in your "Don\'t remember" pile.');
  const mins=Math.max(1,Math.round(z.secs/60000));
  const missed=[...new Set(z.qs.filter(q=>!ok(q)).map(q=>q.wid))];
  el.innerHTML=`<div class="top"><div class="grow"><h2>Quiz results</h2><p class="lead">${verdict}</p></div></div>
  <div class="res"><div class="box"><b>${t} / ${n}</b><span>total · ${pct}%</span></div>
   ${ln?`<div class="box"><b>${l} / ${ln}</b><span>listening</span></div>`:''}${rn?`<div class="box"><b>${r} / ${rn}</b><span>reading</span></div>`:''}
   <div class="box"><b>${mins} min</b><span>time</span></div></div>
  <div class="row" style="margin-bottom:16px">${missed.length&&!mix?`<button class="btn p" id="sm">Study the ${missed.length} missed word${missed.length>1?'s':''}</button>`:''}<button class="btn" id="again">New quiz</button><button class="btn" id="fin">Back to deck</button></div>
  <h3 style="margin-bottom:8px">Review</h3>
  ${z.qs.map((q,i)=>{const c=q.opts.find(o=>o.c),u=q.ans!==null?q.opts[q.ans]:null;
    const what=q.audio?`<button class="sm" data-p="${i}">▶ Play</button> ${q.type==='L2'?'<span class="z">'+esc(q.audio)+'</span>':''}`:q.blank?`<span class="z">${esc(q.blank.s)}</span>`:q.sent?`<span class="z">${esc(q.sent)}</span>`:`<span class="z">${esc(q.word)}</span>`;
    return `<div class="rv ${ok(q)?'ok':'no'}"><div class="tg">${i+1}. ${q.sec} · ${ok(q)?'Correct':'Wrong'}</div><div>${what}</div>
     <div>Correct answer: <b>${esc(c.t)}</b>${ok(q)?'':` · Your answer: ${u?esc(u.t):'none'}`}</div></div>`}).join('')}`;
  el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>speak(z.qs[+b.dataset.p].audio,turnGender(+b.dataset.p)));
  if($('sm'))$('sm').onclick=()=>{app.quiz=null;app.view='deck';startStudy(missed)};
  $('again').onclick=()=>{app.quiz=null;go('quizsetup')};
  $('fin').onclick=()=>{app.quiz=null;if(mix)go('decks');else go('deck',{filter:missed.length?'learn':'all'})};
}
document.addEventListener('keydown',e=>{
  if(app.view!=='quiz'||!app.quiz||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  const z=app.quiz,q=z.qs[z.i],k='abcd'.indexOf(e.key.toLowerCase());
  if(k>=0&&k<q.opts.length){q.ans=k;z.warn=false;render()}
  else if(e.key==='ArrowRight'&&z.i<z.qs.length-1){z.i++;render()}
  else if(e.key==='ArrowLeft'&&z.i>0){z.i--;render()}
});


/* ---------- accounts ---------- */
const AUTH_ERRORS = {
  'auth/invalid-credential': 'Wrong email or password.', 'auth/wrong-password': 'Wrong email or password.', 'auth/user-not-found': 'Wrong email or password.',
  'auth/email-already-in-use': 'That email already has an account. Try logging in.', 'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/invalid-email': 'That email address does not look right.', 'auth/network-request-failed': 'No internet connection. Try again.',
  'auth/too-many-requests': 'Too many tries. Wait a minute and try again.', 'auth/missing-password': 'Enter your password.'
};
// Simple accounts kept in this browser (used when Firebase is not set up).
const ACC_KEY = 'huayu-accounts-v1', SES_KEY = 'huayu-session-v1';
const getAcc = () => { try { return JSON.parse(localStorage.getItem(ACC_KEY) || '{}'); } catch (e) { return {}; } };
const setAcc = x => { try { localStorage.setItem(ACC_KEY, JSON.stringify(x)); } catch (e) {} };
async function hashPw(pw, salt) {
  const data = salt + ':' + pw;
  try { if (window.crypto && crypto.subtle) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); } } catch (e) {}
  let h = 5381; for (const c of data) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return 'x' + h;
}
async function localAuth(mode, name, pw) {
  const key = name.trim().toLowerCase();
  if (!key) throw new Error('Type a username.');
  const acc = getAcc();
  if (mode === 'up') {
    if (acc[key]) throw new Error('That username is already used on this device. Try logging in.');
    if (pw.length < 4) throw new Error('Use a password with at least 4 characters.');
    const salt = uid() + uid(), id = uid() + uid();
    const first = Object.keys(acc).length === 0;
    acc[key] = { name: name.trim(), id, salt, hash: await hashPw(pw, salt) }; setAcc(acc);
    if (first) { try { const old = localStorage.getItem(KEY); if (old) localStorage.setItem(KEY + '-' + id, old); } catch (e) {} }   // keep decks made before accounts existed
  } else {
    const a = acc[key];
    if (!a || a.hash !== await hashPw(pw, a.salt)) throw new Error('Wrong username or password.');
  }
  signInLocal(key);
}
function signInLocal(key) {
  const a = getAcc()[key]; user = { uid: a.id, email: a.name };
  try { localStorage.setItem(SES_KEY, key); } catch (e) {}
  storageKey = KEY + '-' + a.id; loadLocal(); updateHeader(); setStatus('Saved on this device'); loadRd(); afterLogin();
}
function signOutLocal() {
  try { localStorage.removeItem(SES_KEY); } catch (e) {}
  user = null; decks = []; storageKey = KEY; app.session = null; app.quiz = null; app.authMode = 'in'; updateHeader(); app.view = 'auth'; render();
}
function vAuth(el) {
  const mode = app.authMode || 'in', online = !!cloud;
  el.innerHTML = `<div class="authbox"><h2>${mode === 'in' ? 'Log in' : 'Create an account'}</h2>${app.pendingShare ? '<p class="msg ok">A friend shared a deck with you. Log in or create an account and you can add it.</p>' : ''}
  <p class="lead">${mode === 'in' ? 'Log in to get your own decks back.' : 'Pick a username and a password. Your decks will be saved under your account, and they will be here when you come back.'}</p>
  <form id="af"><label>${online ? 'Email' : 'Username'}<input type="${online ? 'email' : 'text'}" id="em" autocomplete="${online ? 'email' : 'username'}" autocapitalize="none" required></label>
  <label>Password<input type="password" id="pw" minlength="${online ? 6 : 4}" autocomplete="${mode === 'in' ? 'current-password' : 'new-password'}" required></label>
  <button class="btn p" type="submit" id="sub">${mode === 'in' ? 'Log in' : 'Create account'}</button></form>
  <div class="msg" id="am" role="status"></div>
  <p style="font-size:14px;color:var(--muted)"><button class="link2" id="sw" type="button">${mode === 'in' ? 'New here? Create an account' : 'Already have an account? Log in'}</button>${online && mode === 'in' ? ' · <button class="link2" id="fp" type="button">Forgot password</button>' : ''}</p>
  ${online ? '' : '<p class="meta" style="font-size:13px;color:var(--muted)">Accounts are saved in this browser on this device. Log in from the same browser to see your decks. There is no password reset, so remember your password.</p>'}</div>`;
  const msg = (t, ok) => { $('am').className = 'msg ' + (ok ? 'ok' : 'err'); $('am').textContent = t; };
  $('sw').onclick = () => { app.authMode = mode === 'in' ? 'up' : 'in'; render(); };
  if ($('fp')) $('fp').onclick = () => {
    const em = $('em').value.trim(); if (!em) return msg('Type your email first, then press Forgot password.');
    auth.sendPasswordResetEmail(em).then(() => msg('Password reset email sent. Check your inbox.', true)).catch(e => msg(AUTH_ERRORS[e.code] || 'Something went wrong. Try again.'));
  };
  $('af').onsubmit = ev => {
    ev.preventDefault(); $('sub').disabled = true; msg('');
    const em = $('em').value.trim(), pw = $('pw').value;
    const run = online ? (mode === 'in' ? auth.signInWithEmailAndPassword(em, pw) : auth.createUserWithEmailAndPassword(em, pw)) : localAuth(mode, em, pw);
    Promise.resolve(run).catch(e => { msg(AUTH_ERRORS[e.code] || e.message || 'Something went wrong. Try again.'); $('sub').disabled = false; });
  };
}
function updateHeader() {
  const who = $('who'), out = $('logout');
  if (who) who.textContent = user ? user.email : '';
  if (out) out.hidden = !user;
  if (!user) setStatus('');
}
function boot() {
  if (!needAuth()) {                                           // simple accounts on this device
    $('logout').onclick = signOutLocal;
    const k = (() => { try { return localStorage.getItem(SES_KEY); } catch (e) { return null; } })();
    if (k && getAcc()[k]) { signInLocal(k); return; }
    app.view = 'auth'; render(); return;
  }
  firebase.initializeApp(FIREBASE_CONFIG);                      // online accounts (optional)
  auth = firebase.auth(); cloud = firebase.firestore();
  $('logout').onclick = () => { try { auth.signOut(); } catch (e) {} };
  app.view = 'auth'; render();
  auth.onAuthStateChanged(async u => {
    user = u; updateHeader();
    if (!u) { decks = []; storageKey = KEY; app.session = null; app.quiz = null; app.authMode = 'in'; app.view = 'auth'; render(); return; }
    storageKey = KEY + '-' + u.uid; loadLocal();
    try {
      const snap = await cloud.collection('users').doc(u.uid).get();
      if (snap.exists) { decks = JSON.parse(snap.data().decks || '[]'); try { localStorage.setItem(storageKey, JSON.stringify(decks)); } catch (e) {} setStatus('Saved to your account'); }
      else pushCloud(true);
    } catch (e) { setStatus('Offline: showing the copy saved on this device', true); }
    loadRd(); afterLogin();
  });
}

/* ========== Extras: theme, daily word, streak, confetti ========== */
(function () {   // little icon in the browser tab
  try { const l = document.createElement('link'); l.rel = 'icon'; l.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#B3261E"/><text x="32" y="47" font-size="40" font-family="serif" font-weight="900" text-anchor="middle" fill="#fff">華</text></svg>'); document.head.appendChild(l); } catch (e) {}
})();
const THEME_KEY = 'huayu-theme-v1';
function applyTheme(t) { if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme'); }
function curTheme() { return document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'); }
(function () {
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch (e) {}
  const r = document.querySelector('.hdr-r'); if (!r) return;
  const b = document.createElement('button'); b.className = 'hbtn'; b.id = 'themebtn'; b.setAttribute('aria-label', 'Switch light or dark mode');
  const paint = () => { b.textContent = curTheme() === 'dark' ? '☀' : '🌙'; };
  b.onclick = () => { const n = curTheme() === 'dark' ? 'light' : 'dark'; applyTheme(n); try { localStorage.setItem(THEME_KEY, n); } catch (e) {} paint(); };
  paint(); r.insertBefore(b, r.firstChild);
})();
const dayStr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const streakKey = () => 'huayu-streak-' + storageKey;
function getStreak() { const z = { last: '', n: 0, c: 0, total: 0 }; try { return Object.assign(z, JSON.parse(localStorage.getItem(streakKey()) || '{}')); } catch (e) { return z; } }
function bump(k = 1) {      // call when the person studies something
  const s = getStreak(), t = dayStr(new Date());
  if (s.last !== t) { const y = new Date(); y.setDate(y.getDate() - 1); s.n = s.last === dayStr(y) ? s.n + 1 : 1; s.last = t; s.c = 0; }
  s.c += k; s.total += k; try { localStorage.setItem(streakKey(), JSON.stringify(s)); } catch (e) {}
}
const PHRASES = [['加油！', 'Jiāyóu!', 'Keep going!'], ['慢慢來，比較快。', 'Mànmàn lái, bǐjiào kuài.', 'Slow and steady is faster.'], ['有志者事竟成。', 'Yǒu zhì zhě shì jìng chéng.', 'Where there is a will, there is a way.'],
  ['每天進步一點點。', 'Měitiān jìnbù yìdiǎndiǎn.', 'Improve a little every day.'], ['學無止境。', 'Xué wú zhǐjìng.', 'Learning has no end.'], ['熟能生巧。', 'Shú néng shēng qiǎo.', 'Practice makes perfect.'],
  ['千里之行，始於足下。', 'Qiān lǐ zhī xíng, shǐ yú zúxià.', 'A journey of a thousand miles begins with a single step.']];
function todayWord() {
  const mine = decks.flatMap(d => d.words).filter(w => w.zh && w.en);
  const pool = mine.length >= 5 ? mine.map(w => [w.zh, w.py, w.en, w.ex]) : allStarters().flatMap(s => s.words);
  const t = new Date(), n = t.getFullYear() * 400 + t.getMonth() * 31 + t.getDate();
  return { w: pool[n % pool.length], p: PHRASES[n % PHRASES.length] };
}
function todayPanel() {
  const { w, p } = todayWord(), s = getStreak(), y = new Date(); y.setDate(y.getDate() - 1);
  const live = s.last === dayStr(new Date()) || s.last === dayStr(y), n = live ? s.n : 0, today = s.last === dayStr(new Date()) ? s.c : 0;
  const ex = (w[3] || '').split('|').map(x => x.trim());
  return `<div class="today"><div class="tw"><span class="tl">Word of the day</span><div class="tzh">${esc(w[0])}</div><div class="tpy">${esc(w[1])}</div><div class="ten">${esc(w[2])}</div>${ex[0] ? `<div class="tex">${esc(ex[0])}${ex[2] ? ' · ' + esc(ex[2]) : ''}</div>` : ''}
    <button class="sm" id="wotd" data-t="${esc(ex[0] || w[0])}" style="margin-top:8px">🔊 Listen</button></div>
    <div class="tr"><div class="streak"><b>🔥 ${n}</b><span>day streak</span></div><div class="streak"><b>${today}</b><span>cards today</span></div><div class="streak"><b>${s.total}</b><span>all time</span></div></div>
    <div class="phr"><span class="pz">${esc(p[0])}</span> <span class="pp">${esc(p[1])}</span> <span class="pe">${esc(p[2])}</span></div></div>`;
}
function wireToday() { const b = $('wotd'); if (b) b.onclick = () => speak(b.dataset.t); }
function confetti() {
  try {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 40; i++) { const s = document.createElement('span'); s.textContent = ['🎉', '✨', '🌸', '🧧', '⭐'][i % 5]; s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = Math.random() * .8 + 's'; s.style.fontSize = 16 + Math.random() * 14 + 'px'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3500);
  } catch (e) {}
}

/* ========== Chinese voice (listening) ========== */
const VKEY = 'huayu-voice-v1';
let vpref = { uri: '', rate: 0.8 };
try { Object.assign(vpref, JSON.parse(localStorage.getItem(VKEY) || '{}')); } catch (e) {}
const savePref = () => { try { localStorage.setItem(VKEY, JSON.stringify(vpref)); } catch (e) {} };
function zhVoices() { try { return speechSynthesis.getVoices().filter(v => /^zh|cmn|chinese|mandarin/i.test(v.lang + ' ' + v.name)); } catch (e) { return []; } }
function vScore(v) {
  const s = (v.lang + ' ' + v.name).toLowerCase(); let n = 0;
  if (/zh[-_]tw|taiwan|hant|hanhan|meijia|yating|zhiwei/.test(s)) n += 100; else if (/zh[-_]cn|cmn[-_]cn|mainland|hans|xiaoxiao|huihui|ting-ting/.test(s)) n += 60; else n += 30;
  if (/hk|hong kong|cantonese|yue|sinji|tingting-hk/.test(s)) n -= 200;
  if (/natural|online|neural/.test(s)) n += 30;
  if (/google|microsoft|apple/.test(s)) n += 5;
  return n;
}
function vGender(v) {
  const s = (v.name + ' ' + v.voiceURI).toLowerCase();
  if (/hsiaochen|hsiaoyu|hanhan|yating|meijia|mei-jia|sin-?ji|ting-?ting|xiaoxiao|xiaoyi|huihui|yaoyao|xiaochen|xiaoni|female|woman|google.*(國語|普通話|mandarin|taiwan)/.test(s)) return 'f';
  if (/yunjhe|zhiwei|kangkang|yunxi|yunyang|yunjian|danny|\bmale\b|\bman\b|男/.test(s)) return 'm';
  return '';
}
function pickVoice(g) {                       // g = 'f' (woman), 'm' (man) or nothing (best overall)
  const vs = zhVoices(), best = list => list.slice().sort((a, b) => vScore(b) - vScore(a))[0] || null;
  if (g) {
    const f = vs.find(v => v.voiceURI === vpref[g]); if (f) return f;
    const mine = vs.filter(v => vGender(v) === g); if (mine.length) return best(mine);
    return null;
  }
  if (vpref.uri) { const f = vs.find(v => v.voiceURI === vpref.uri); if (f) return f; }
  return best(vs);
}
const hasBoth = () => !!pickVoice('f') && !!pickVoice('m');
function mkUtter(text, g) {
  const u = new SpeechSynthesisUtterance(text), v = (g && pickVoice(g)) || pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'zh-TW';
  u.rate = vpref.rate || 0.8; return u;
}
const turnGender = i => (vpref.mix !== false && hasBoth()) ? (i % 2 ? 'm' : 'f') : undefined;   // woman, man, woman, man ... like a listening test
function speak(text, g) { try { speechSynthesis.cancel(); speechSynthesis.speak(mkUtter(text, g)); } catch (e) {} }
function speakList(list, onend, alt) {
  try {
    speechSynthesis.cancel();
    list.forEach((t, i) => { const u = mkUtter(t, alt ? turnGender(i) : undefined); if (i === list.length - 1 && onend) { u.onend = onend; u.onerror = onend; } speechSynthesis.speak(u); });
  } catch (e) { if (onend) onend(); }
}
function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} }
function fillVoice() {
  const el = $('voicepanel'); if (!el) return;
  const vs = zhVoices().sort((a, b) => vScore(b) - vScore(a));
  const rates = [['Slow', 0.6], ['Normal', 0.8], ['Fast', 1]];
  const sel = (id, g, label) => { const cur = pickVoice(g); return `<label class="vl">${label}<select id="${id}" class="sel"><option value="">Automatic${cur ? ' (' + esc(cur.name) + ')' : ' (none found)'}</option>${vs.map(v => `<option value="${esc(v.voiceURI)}" ${vpref[g] === v.voiceURI ? 'selected' : ''}>${esc(v.name)} · ${esc(v.lang)}${vGender(v) === 'f' ? ' · woman' : vGender(v) === 'm' ? ' · man' : ''}</option>`).join('')}</select></label>`; };
  el.innerHTML = `<h3>Chinese voices</h3>
  ${vs.length ? `<p>Pick a woman and a man voice. Taiwan Mandarin (zh-TW) is best. The listening quiz and the reading “Listen” buttons can alternate between the two, like the TOCFL listening test.</p>
    <div class="vgrid">${sel('vf', 'f', '👩 Woman voice')}${sel('vm', 'm', '👨 Man voice')}</div>
    ${hasBoth() ? '' : '<p class="note">This device has no separate man (or woman) Chinese voice, so both will sound the same. On a computer, Microsoft Edge has Taiwan Mandarin voices for both (for example HsiaoChen and YunJhe).</p>'}
    <label class="vl" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="vmix" ${vpref.mix !== false ? 'checked' : ''}> Alternate woman and man voices</label>
    <div class="row"><div class="seg">${rates.map(([l, r]) => `<button data-r="${r}" aria-pressed="${Math.abs((vpref.rate || .8) - r) < .01}">${l}</button>`).join('')}</div>
    <button class="sm" id="vtf">▶ Woman</button><button class="sm" id="vtm">▶ Man</button></div>`
  : `<p class="msg err">No Chinese voice was found on this device, so the sound may be wrong or silent.</p>
    <p>How to get one: <b>Android</b>: Settings › Text-to-speech › Google › install Chinese (Taiwan). <b>iPhone/iPad</b>: Settings › Accessibility › Spoken Content › Voices › Chinese › Taiwan. <b>Windows</b>: Settings › Time &amp; language › Speech › add Chinese (Traditional, Taiwan). <b>Easiest on a computer:</b> open this page in Microsoft Edge, which has natural Taiwan Mandarin voices for a woman and a man. Then reload.</p>
    <button class="sm" id="vtf">▶ Test voice</button>`}
  <p class="note">These voices are made by your device or browser. They are computer voices, not recordings of real people, so quality depends on your device. A single character with several readings can sound wrong, so words and sentences are the most reliable.</p>`;
  const T = '你好，我是學生。很高興認識你。';
  if ($('vf')) $('vf').onchange = e => { vpref.f = e.target.value; savePref(); fillVoice(); speak(T, 'f'); };
  if ($('vm')) $('vm').onchange = e => { vpref.m = e.target.value; savePref(); fillVoice(); speak(T, 'm'); };
  if ($('vmix')) $('vmix').onchange = e => { vpref.mix = e.target.checked; savePref(); };
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { vpref.rate = +b.dataset.r; savePref(); fillVoice(); });
  if ($('vtf')) $('vtf').onclick = () => speak(T, 'f');
  if ($('vtm')) $('vtm').onclick = () => speak(T, 'm');
}
try { speechSynthesis.addEventListener('voiceschanged', fillVoice); } catch (e) {}

/* ========== Sharing decks ========== */
const b64u = {
  enc: bytes => { let s = ''; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec: s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
};
async function gzip(bytes, mode) {
  const st = new Blob([bytes]).stream().pipeThrough(new (mode === 'c' ? CompressionStream : DecompressionStream)('gzip'));
  return new Uint8Array(await new Response(st).arrayBuffer());
}
const STARTER_PREFIX = 'TOCFL A1 · ';
function isUnchangedStarter(d) {
  const s = d.src && allStarters().find(x => x.id === d.src);
  return !!s && d.name === s.prefix + s.name && d.words.length === s.words.length && d.words.every((w, i) => w.zh === s.words[i][0] && w.py === s.words[i][1] && w.en === s.words[i][2] && (w.ex || '') === (s.words[i][3] || ''));
}
async function makeCode(d) {
  if (isUnchangedStarter(d)) return 's1.' + d.src;
  const bytes = new TextEncoder().encode(JSON.stringify([d.name, d.words.map(w => [w.zh, w.py || '', w.en || '', w.ex || ''])]));
  if (typeof CompressionStream !== 'undefined') { try { return 'c1.' + b64u.enc(await gzip(bytes, 'c')); } catch (e) {} }
  return 'p1.' + b64u.enc(bytes);
}
function cleanShared(name, rows) {
  const t = (x, n) => String(x ?? '').slice(0, n);
  if (!Array.isArray(rows) || !rows.length) throw new Error('empty');
  if (rows.length > 2000) throw new Error('That deck is too big (over 2000 words).');
  const words = rows.map(r => ({ id: uid(), zh: t(r[0], 200), py: t(r[1], 200), en: t(r[2], 300), ex: t(r[3], 500) })).filter(w => w.zh || w.en);
  if (!words.length) throw new Error('empty');
  return { name: t(name, 100) || 'Shared deck', words };
}
async function parseCode(raw) {
  let c = String(raw || '').trim();
  const m = c.match(/share=([^&\s]+)/); if (m) c = decodeURIComponent(m[1]);
  c = c.replace(/\s+/g, '');
  const bad = new Error('That code or link does not look right. Ask your friend to share it again.');
  try {
    if (c.startsWith('s1.')) {
      const s = allStarters().find(x => x.id === c.slice(3)); if (!s) throw bad;
      return { name: s.prefix + s.name, words: s.words.map(([zh, py, en, ex]) => ({ id: uid(), zh, py, en, ex })) };
    }
    let bytes;
    if (c.startsWith('c1.')) { if (typeof DecompressionStream === 'undefined') throw new Error('This browser is too old to open that link. Try Chrome, Edge, Safari or Firefox.'); bytes = await gzip(b64u.dec(c.slice(3)), 'd'); }
    else if (c.startsWith('p1.')) bytes = b64u.dec(c.slice(3));
    else throw bad;
    if (bytes.length > 2e6) throw new Error('That deck is too big.');
    const [name, rows] = JSON.parse(new TextDecoder().decode(bytes));
    return cleanShared(name, rows);
  } catch (e) { throw e === bad || /too|older|browser/.test(e.message) ? e : bad; }
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
  const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = 0; document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok;
}
async function openShare(d) {
  const box = $('sharebox'); if (!box) return;
  box.innerHTML = '<p class="note">Making your link…</p>';
  const code = await makeCode(d), link = location.href.split('#')[0] + '#share=' + code;
  box.innerHTML = `<div class="panel" style="margin-top:12px"><h3>Share “${esc(d.name)}”</h3>
    <p>Send this link to a friend. When they open it and log in, they can add a copy of this deck to their own account. Your progress is not shared, only the words.</p>
    <textarea id="slink" readonly rows="3">${esc(link)}</textarea>
    ${link.length > 8000 ? '<p class="msg err">This link is very long. Some chat apps may cut it off. If so, use “Copy code” or split the deck into smaller decks.</p>' : ''}
    <div class="row" style="margin-top:8px">${navigator.share ? '<button class="btn p" id="sh1">Share…</button>' : ''}<button class="btn ${navigator.share ? '' : 'p'}" id="sh2">Copy link</button><button class="btn" id="sh3">Copy code</button><span class="msg ok" id="shm"></span></div></div>`;
  $('slink').onclick = () => $('slink').select();
  const done = ok => { $('shm').textContent = ok ? 'Copied!' : 'Could not copy. Select the link and copy it by hand.'; };
  $('sh2').onclick = async () => done(await copyText(link));
  $('sh3').onclick = async () => done(await copyText(code));
  if ($('sh1')) $('sh1').onclick = () => navigator.share({ title: 'Huayu Cards deck: ' + d.name, text: 'Here is a Mandarin vocab deck for you:', url: link }).catch(() => {});
}
// shared link opened: remember it until the person is logged in
const hashShare = () => { const m = location.hash.match(/share=([^&]+)/); return m ? decodeURIComponent(m[1]) : null; };
app.pendingShare = hashShare();
async function afterLogin() {
  if (!app.pendingShare) return go('decks');
  const raw = app.pendingShare; app.pendingShare = null;
  try { go('import', { imp: await parseCode(raw) }); }
  catch (e) { app.notice = e.message; go('decks'); }
  try { history.replaceState(null, '', location.href.split('#')[0]); } catch (e) {}
}
window.addEventListener('hashchange', () => { const s = hashShare(); if (!s) return; app.pendingShare = s; if (user) afterLogin(); else { app.view = 'auth'; render(); } });
function vImport(el) {
  const p = app.imp; if (!p) return go('decks');
  el.innerHTML = `<button class="link" id="back">← Cancel</button>
  <div class="top"><div class="grow"><h2>Add shared deck</h2><p class="lead">A friend shared this deck with you. Add it to your own decks?</p></div></div>
  <div class="panel" style="margin-top:0"><h3>${esc(p.name)}</h3><p>${p.words.length} words</p>
  ${p.words.slice(0, 8).map(w => `<div class="wi"><span class="zh">${esc(w.zh)}</span><span class="m"><div class="py">${esc(w.py)}</div><div class="en">${esc(w.en)}</div></span></div>`).join('')}
  ${p.words.length > 8 ? `<p class="note">…and ${p.words.length - 8} more.</p>` : ''}
  <div class="row" style="margin-top:12px"><button class="btn p" id="ok">Add to my decks</button><button class="btn" id="no">Cancel</button></div></div>`;
  $('back').onclick = $('no').onclick = () => { app.imp = null; go('decks'); };
  $('ok').onclick = () => { const d = { id: uid(), name: p.name, words: p.words.map(w => ({ ...w, id: uid() })) }; decks.push(d); save(); app.imp = null; go('deck', { deckId: d.id, filter: 'all' }); };
}

/* ========== Reading passages ========== */
/* ========== Reading practice made from a deck ========== */
function genDeckReading(d) {
  const W = d.words.filter(w => w.zh && w.en);
  if (W.length < 4) return null;
  const parse = w => { const p = (w.ex || '').split('|').map(x => x.trim()); return { zh: p[0] || '', py: p[1] || '', en: p[2] || '' }; };
  const withEx = shuf(W.filter(w => parse(w).zh.length >= 2)), noEx = shuf(W.filter(w => parse(w).zh.length < 2));
  const MAXS = 8, items = [];
  withEx.slice(0, MAXS).forEach(w => { const e = parse(w); items.push({ w, zh: e.zh, py: e.py, en: e.en, real: true }); });
  let filled = 0;
  while (items.length < Math.min(MAXS, 6) && noEx.length) {                    // not enough examples: simple sentences from the word itself
    const w = noEx.shift(); filled++;
    items.push({ w, zh: `我學了一個新詞：「${w.zh}」。`, py: w.py ? `Wǒ xué le yí ge xīn cí: “${w.py}”.` : '', en: `I learned a new word: “${w.zh}”, which means “${w.en}”.`, real: false });
  }
  if (items.length < 3) return null;
  const order = shuf(items), paras = [];
  for (let i = 0; i < order.length; i += 3) paras.push(order.slice(i, i + 3).map(x => [x.zh, x.py, x.en]));
  if (paras.length > 1 && paras[paras.length - 1].length === 1) paras[paras.length - 2].push(paras.pop()[0]);
  // questions
  const pool = [], ens = [...new Set(W.map(w => parse(w).en).filter(Boolean))];
  const opts = (right, others, n = 3) => { const o = shuf([...new Set(others.filter(x => x && x !== right))]).slice(0, n); if (o.length < n) return null; const all = shuf([right, ...o]); return [all, all.indexOf(right)]; };
  items.forEach(it => {
    if (it.real && it.en) {
      const r = opts(it.en, ens.filter(e => e !== it.en)); if (r) pool.push({ t: 'a', q: [`這句話是什麼意思？ 「${it.zh}」`, 'What does this sentence mean?', r[0], r[1]] });
    }
    if (it.real && it.zh.includes(it.w.zh) && it.w.zh.length <= 6) {
      const r = opts(it.w.zh, W.map(x => x.zh).filter(z => !it.zh.includes(z))); if (r) pool.push({ t: 'c', q: [`請選出正確的詞： ${it.zh.replace(it.w.zh, '＿＿＿')}`, 'Choose the word that fits the blank.', r[0], r[1]] });
    }
    const m = opts(it.w.en, W.map(x => x.en)); if (m) pool.push({ t: 'b', q: [`文章裡的「${it.w.zh}」是什麼意思？`, `In the passage, what does “${it.w.zh}” mean?`, m[0], m[1]] });
    const z = opts(it.w.zh, W.map(x => x.zh)); if (z) pool.push({ t: 'd', q: [`哪一個詞的意思是「${it.w.en}」？`, `Which word means “${it.w.en}”?`, z[0], z[1]] });
  });
  // mix the question types and keep at most 10
  const by = { a: shuf(pool.filter(p => p.t === 'a')), c: shuf(pool.filter(p => p.t === 'c')), b: shuf(pool.filter(p => p.t === 'b')), d: shuf(pool.filter(p => p.t === 'd')) };
  const qs = [];
  while (qs.length < 10 && (by.a.length || by.c.length || by.b.length || by.d.length)) for (const k of ['a', 'c', 'b', 'd']) if (by[k].length && qs.length < 10) qs.push(by[k].shift().q);
  return { id: '__deck', gen: true, title: d.name, en: 'Reading practice · made from your deck', paras, qs,
    note: filled ? 'Some words in this deck have no example sentence, so a simple sentence was made for them. Add an example sentence to each word to get a more natural reading.' : '' };
}

let rd = { rate: {}, custom: [] };
const rdKey = () => 'huayu-reading-' + storageKey;
function loadRd() { try { rd = Object.assign({ rate: {}, custom: [] }, JSON.parse(localStorage.getItem(rdKey()) || '{}')); } catch (e) { rd = { rate: {}, custom: [] }; } }
const saveRd = () => { try { localStorage.setItem(rdKey(), JSON.stringify(rd)); } catch (e) {} };
const allReadings = () => rd.custom.concat(typeof READINGS !== 'undefined' ? READINGS : []);
const DAY = 864e5, RATES = [['Again', 0], ['Hard', 1], ['Good', 3], ['Easy', 7]];
function rdStatus(id) {
  const r = rd.rate[id]; if (!r) return ['New', 'n'];
  if (Date.now() >= r.due) return ['Due', 'd'];
  const days = Math.ceil((r.due - Date.now()) / DAY); return ['Review in ' + days + 'd', 'k'];
}
function tabs(active) {
  return `<div class="seg tabs"><button id="t-decks" aria-pressed="${active === 'decks'}">Decks</button><button id="t-read" aria-pressed="${active === 'read'}">Reading</button></div>`;
}
function wireTabs() { if ($('t-decks')) $('t-decks').onclick = () => go('decks'); if ($('t-read')) $('t-read').onclick = () => { loadRd(); go('reading'); }; }
function vReading(el) {
  const list = allReadings();
  el.innerHTML = `${tabs('read')}
  <div class="top"><div class="grow"><h2>Reading</h2><p class="lead">Short passages with large text. Tap Translate to see pinyin and English, tap Listen to hear them, then rate how it felt.</p></div></div>
  <div class="decks">${list.map(r => { const [t, c] = rdStatus(r.id); return `<button class="deck" data-r="${r.id}"><b class="rzh2">${esc(r.title)}</b>
    <div class="meta">${esc(r.en || '')}${r.level ? ' · ' + esc(r.level) : ''}${r.custom ? ' · yours' : ''}</div><div style="margin-top:8px"><span class="badge ${c}">${t}</span></div></button>`; }).join('')}
    <button class="deck new" id="addr">+ Add your own paragraph</button></div>
  ${rd.custom.length ? `<p class="note">Your own paragraphs: ${rd.custom.map(r => `<button class="link2" data-del="${r.id}">${app.rdel === r.id ? 'Click again to delete' : 'Delete'} “${esc(r.title)}”</button>`).join(' · ')}</p>` : ''}`;
  wireTabs();
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => go('read', { rid: b.dataset.r, trans: false, answers: {} }));
  $('addr').onclick = () => go('readadd');
  el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    if (app.rdel !== b.dataset.del) { app.rdel = b.dataset.del; return render(); }
    rd.custom = rd.custom.filter(r => r.id !== b.dataset.del); delete rd.rate[b.dataset.del]; app.rdel = null; saveRd(); render();
  });
}
function vReadAdd(el) {
  el.innerHTML = `<button class="link" id="back">← Reading</button>
  <div class="top"><div class="grow"><h2>Add your own paragraph</h2><p class="lead">Paste any Chinese text, for example from a lesson. Leave a blank line between paragraphs. The English translation is optional.</p></div></div>
  <div class="panel" style="margin-top:0"><label style="font-size:14px;color:var(--muted)">Title</label><input type="text" id="rt" placeholder="自己做飯" maxlength="60">
  <label style="font-size:14px;color:var(--muted);display:block;margin-top:10px">Chinese text</label><textarea id="rz" rows="8" placeholder="Paste the Chinese text here"></textarea>
  <label style="font-size:14px;color:var(--muted);display:block;margin-top:10px">English translation (optional, same paragraphs)</label><textarea id="re" rows="5"></textarea>
  <p class="note">Pinyin is not made automatically for your own paragraphs. Translate will show your English.</p>
  <div class="row" style="margin-top:10px"><button class="btn p" id="rs">Save paragraph</button><span class="msg err" id="rm"></span></div></div>`;
  $('back').onclick = () => go('reading');
  $('rs').onclick = () => {
    const title = $('rt').value.trim() || '我的段落', zh = $('rz').value.trim();
    if (!zh) { $('rm').textContent = 'Paste some Chinese text first.'; return; }
    const split = s => s.split(/\n\s*\n/).map(x => x.trim().replace(/\s*\n\s*/g, '')).filter(Boolean);
    const zp = split(zh), ep = split($('re').value);
    const paras = zp.map((p, i) => { const ss = p.match(/[^。！？!?]+[。！？!?]*/g) || [p]; return ss.map((s, j) => [s.trim(), '', j === 0 ? (ep[i] || '') : '']); });
    rd.custom.unshift({ id: 'c' + uid(), title, en: 'Your paragraph', custom: true, paras, qs: [] }); saveRd(); go('reading');
  };
}
function vRead(el) {
  const r = app.rid === '__deck' ? app.genR : allReadings().find(x => x.id === app.rid); if (!r) return go('reading');
  const T = app.trans, zhP = r.paras.map(p => p.map(s => s[0])), zhAll = zhP.flat();
  const body = r.paras.map((p, i) => `<div class="rpara"><div class="rhead"><button class="sm" data-pl="${i}" aria-label="Listen to paragraph ${i + 1}">🔊 Listen</button></div>` +
    (T ? p.map(s => `<div class="rsent"><div class="rzh sn" data-t="${esc(s[0])}">${esc(s[0])}</div>${s[1] ? `<div class="rpy">${esc(s[1])}</div>` : ''}${s[2] ? `<div class="ren">${esc(s[2])}</div>` : ''}</div>`).join('')
       : `<p class="rzh">${p.map(s => `<span class="sn" data-t="${esc(s[0])}">${esc(s[0])}</span>`).join('')}</p>`) + `</div>`).join('');
  const nq = (r.qs || []).length, na = Object.keys(app.answers).length;
  const score = (r.qs || []).filter((q, i) => app.answers[i] === q[3]).length;
  const qz = nq ? `<div class="panel" id="rquiz"><h3>Check your understanding</h3>${r.qs.map((q, qi) => { const a = app.answers[qi], done = a !== undefined;
    return `<div class="rq"><div class="rzh3">${qi + 1}. ${esc(q[0])}</div>${T || r.gen ? `<div class="ren">${esc(q[1])}</div>` : ''}<div style="display:grid;gap:6px;margin-top:6px">${q[2].map((o, oi) => `<button class="opt zhopt" data-q="${qi}" data-o="${oi}" ${done ? 'disabled' : ''} style="${done && oi === q[3] ? 'border-color:var(--good);background:var(--good-bg);opacity:1' : done && a === oi ? 'border-color:var(--bad);background:var(--bad-bg);opacity:1' : ''}"><span class="l">${'ABCD'[oi]}</span><span class="t" style="font-size:18px">${esc(o)}</span>${done && oi === q[3] ? '<b style="margin-left:auto;color:var(--good)">✓</b>' : done && a === oi ? '<b style="margin-left:auto;color:var(--bad)">✗</b>' : ''}</button>`).join('')}</div>
      ${done ? (a === q[3] ? '<p class="fb ok">✓ Correct!</p>' : `<p class="fb no">✗ Not quite. The correct answer is <b>${'ABCD'[q[3]]}. ${esc(q[2][q[3]])}</b>.</p>`) : ''}</div>`; }).join('')}
    ${na === nq ? `<div class="fbtotal"><b>You got ${score} out of ${nq} correct.</b> ${score === nq ? 'Perfect! 太棒了！' : score >= nq / 2 ? 'Good job! Read it again and try for a perfect score.' : 'Keep going. Read the passage once more and try again.'}<div class="row" style="margin-top:8px"><button class="sm" id="rretry">Try the questions again</button></div></div>` : `<p class="note">${na} of ${nq} answered. Pick an answer to see if it is right.</p>`}</div>` : '';
  el.innerHTML = `<div class="rbar"><button class="sm" id="rx" aria-label="Close">✕</button><div class="rtitle"><b>${esc(r.title)}</b><span>${esc(r.en || '')}${r.level ? ' · ' + esc(r.level) : ''}</span></div>
    <button class="sm" id="rtr" aria-pressed="${!!T}">${T ? 'Hide translation' : '文A Translate'}</button></div>
  <div class="row" style="margin:10px 0"><button class="btn" id="rall">🔊 Listen to all</button><button class="btn" id="rstop">■ Stop</button></div>
  ${body}${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}${qz}
  <details class="panel"><summary style="cursor:pointer;font-size:14px">Voice settings</summary><div id="voicepanel" style="margin-top:10px"></div></details>
  <div class="ratebar">${r.gen ? `<div class="row" style="justify-content:center"><button class="btn p" id="rnew">New passage</button><button class="btn" id="rbk">Back to deck</button></div>` : `<div class="note" id="rrm" style="margin:0 0 6px;text-align:center">How well did you understand this?</div><div class="rates">${RATES.map(([l, d]) => `<button data-rt="${d}" class="r-${l.toLowerCase()}">${l}<small>${d ? d + 'd' : 'now'}</small></button>`).join('')}</div>`}</div>`;
  fillVoice();
  const backDeck = () => { stopSpeak(); go('deck', { deckId: app.readFrom, filter: 'all' }); };
  $('rx').onclick = () => { if (r.gen) return backDeck(); stopSpeak(); go('reading'); };
  if ($('rbk')) $('rbk').onclick = backDeck;
  if ($('rnew')) $('rnew').onclick = () => { stopSpeak(); app.genR = genDeckReading(deckOf(app.readFrom)) || app.genR; app.answers = {}; render(); window.scrollTo(0, 0); };
  $('rtr').onclick = () => { app.trans = !app.trans; render(); };
  $('rall').onclick = () => speakList(zhAll, null, true);
  $('rstop').onclick = stopSpeak;
  el.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => speakList(zhP[+b.dataset.pl], null, true));
  el.querySelectorAll('.sn').forEach(s => s.onclick = () => speak(s.dataset.t));
  el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { app.answers[+b.dataset.q] = +b.dataset.o; bump(); const done = Object.keys(app.answers).length === nq && r.qs.every((q, i) => app.answers[i] === q[3]); const y = window.scrollY; render(); window.scrollTo(0, y); if (done) confetti(); });
  if ($('rretry')) $('rretry').onclick = () => { app.answers = {}; render(); $('rquiz').scrollIntoView(); };
  el.querySelectorAll('[data-rt]').forEach(b => b.onclick = () => {
    const d = +b.dataset.rt; rd.rate[r.id] = { r: d, t: Date.now(), due: Date.now() + d * DAY }; saveRd(); bump(3); stopSpeak(); go('reading');
  });
}


/* ========== Install as an app + offline ========== */
(function () {
  try {
    const head = document.head, add = (tag, attrs) => { const n = document.createElement(tag); Object.keys(attrs).forEach(k => n.setAttribute(k, attrs[k])); head.appendChild(n); };
    if (!document.querySelector('link[rel="manifest"]')) add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
    if (!document.querySelector('meta[name="theme-color"]')) add('meta', { name: 'theme-color', content: '#12303D' });
    if (!document.querySelector('link[rel="apple-touch-icon"]')) add('link', { rel: 'apple-touch-icon', href: 'apple-touch-icon.png' });
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  } catch (e) {}
  let ev = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); ev = e;
    const r = document.querySelector('.hdr-r'); if (!r || $('installbtn')) return;
    const b = document.createElement('button'); b.className = 'hbtn'; b.id = 'installbtn'; b.textContent = 'Install app';
    b.onclick = () => { ev.prompt(); ev.userChoice.finally(() => { ev = null; b.remove(); }); };
    r.insertBefore(b, r.firstChild);
  });
  window.addEventListener('appinstalled', () => { const b = $('installbtn'); if (b) b.remove(); });
})();

boot();
