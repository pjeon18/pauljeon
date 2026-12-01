// Homework Helper — interactive prototype.
// One file on purpose: state, router, art, and the four activities in the order they are taught.
// Order: Build a question → Show your try → Coins → Teach Robo (review).

// ---------- state ----------
const S = {
  grade: 5, coins: 12, catches: 0, hints: 0, answers: 0, tries: 0,
  done: { build: false, lock: false, coins: false, robo: false },
  level: 1, good: 0, onboarded: false, allowance: 12, guess: {},
  name: 'Sam', request: null, hintsOnly: { coins: false }, gate: false,
};
const ORDER = ['build', 'lock', 'coins', 'robo'];
const GOOD_NEED = 2;   // good questions per asking level
function goodQuestion() { S.good++; if (S.good % GOOD_NEED === 0 && S.level < 3) { S.level++; setTimeout(() => toast(`Asking Level ${S.level}!`), 600); } }
const nextActivity = () => ORDER.find(k => !S.done[k]) || null;

// ---------- art ----------
const C = { ink: '#1E1B2E', ink2: '#7A7790', blue: '#3C6DFF', purple: '#8B5CF6', orange: '#FF7A1A', orangeD: '#DB6A17', green: '#22C55E', coin: '#FFC43D', coinD: '#E9A400', teal: '#14B8A6', amber: '#F59E0B', pink: '#EC4899', line: '#E6E3DC' };
const robo = (mood = 'wave', size = 96) => {
  const face = mood === 'confused'
    ? `<g class="eye"><circle cx="60" cy="80" r="11" fill="#fff"/><circle cx="62" cy="82" r="5" fill="${C.ink}"/></g><path d="M90 74l18-6" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M60 104q10-10 20 0t20 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>`
    : mood === 'happy'
    ? `<path d="M50 84q10-14 20 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M90 84q10-14 20 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M60 98q20 18 40 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`
    : mood === 'think'
    ? `<g class="eye"><circle cx="60" cy="82" r="11" fill="#fff"/><circle cx="64" cy="80" r="5" fill="${C.ink}"/></g><g class="eye"><circle cx="100" cy="82" r="11" fill="#fff"/><circle cx="104" cy="80" r="5" fill="${C.ink}"/></g><path d="M66 102h28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`
    : `<g class="eye"><circle cx="60" cy="82" r="11" fill="#fff"/><circle cx="62" cy="84" r="5" fill="${C.ink}"/></g><g class="eye"><circle cx="100" cy="82" r="11" fill="#fff"/><circle cx="102" cy="84" r="5" fill="${C.ink}"/></g><path d="M62 100q18 14 36 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  return `<svg class="robo ${mood}" width="${size}" height="${size}" viewBox="0 0 160 160" fill="none"><g class="antenna"><rect x="74" y="10" width="12" height="26" rx="6" fill="${C.orange}"/><circle cx="80" cy="12" r="10" fill="${mood === 'happy' ? C.coin : C.orange}"/></g><rect x="22" y="36" width="116" height="100" rx="34" fill="${C.orange}"/><rect x="36" y="52" width="88" height="66" rx="24" fill="${C.orangeD}"/>${face}<rect x="8" y="76" width="14" height="30" rx="7" fill="${C.orange}"/><rect x="138" y="76" width="14" height="30" rx="7" fill="${C.orange}"/></svg>`;
};
const coin = (s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="19" fill="${C.coinD}"/><circle cx="20" cy="17" r="16" fill="${C.coin}"/><path d="M20 8l2.8 6 6.6.6-5 4.4 1.5 6.5L20 22l-5.9 3.5 1.5-6.5-5-4.4 6.6-.6z" fill="${C.coinD}"/></svg>`;
const jar = (n, max = 12) => {
  let rows = '';
  for (let i = 0; i < max / 2; i++) { const y = 160 - i * 16, off = (i % 2) * 10 - 5; rows += `<g class="coinrow ${i < Math.ceil(n / 2) ? '' : 'gone'}" data-i="${i}"><ellipse cx="${100 + off}" cy="${y}" rx="44" ry="11" fill="${C.coinD}"/><ellipse cx="${100 + off}" cy="${y - 5}" rx="44" ry="11" fill="${C.coin}"/></g>`; }
  return `<svg class="jar" viewBox="0 0 200 200" fill="none"><rect x="40" y="46" width="120" height="134" rx="30" fill="#EAF8EE"/>${rows}<rect x="40" y="46" width="120" height="134" rx="30" stroke="${C.green}" stroke-width="8"/><rect x="58" y="20" width="84" height="30" rx="12" fill="${C.green}"/></svg>`;
};
const lock = (open) => `<svg class="lock ${open ? 'open' : ''}" viewBox="0 0 180 180" fill="none"><path class="shackle" d="M58 86V62c0-18 14-32 32-32s32 14 32 32v24" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/><rect x="38" y="78" width="104" height="80" rx="24" fill="${C.blue}"/><rect x="46" y="86" width="88" height="64" rx="18" fill="#2C50BD"/><circle cx="90" cy="112" r="11" fill="#fff"/><rect x="85" y="116" width="10" height="20" rx="5" fill="#fff"/></svg>`;
// help icons, drawn in Robo's grammar: a tinted tile, chunky two-tone shapes, white details
const bulbIcon = `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="20" fill="#FFF4D6"/><path d="M32 11a15 15 0 00-8.5 27.4V44h17v-5.6A15 15 0 0032 11z" fill="${C.coin}"/><rect x="24" y="46" width="16" height="7" rx="3.5" fill="${C.coinD}"/><path d="M27 29q5-6 10 0" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>`;
const stairsIcon = `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="20" fill="#E6F9EC"/><rect x="10" y="38" width="14" height="14" rx="5" fill="${C.green}"/><rect x="25" y="26" width="14" height="26" rx="5" fill="${C.green}"/><rect x="40" y="14" width="14" height="38" rx="5" fill="${C.green}"/><circle cx="17" cy="31" r="3.5" fill="#fff"/><circle cx="32" cy="19" r="3.5" fill="#fff"/><circle cx="47" cy="7.5" r="3.5" fill="#fff"/></svg>`;
const answerIcon = `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="20" fill="#F4F2EC"/><rect x="11" y="18" width="38" height="30" rx="10" fill="${C.ink}"/><path d="M22 29h16M22 37h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="18" r="9" fill="${C.coinD}"/><circle cx="48" cy="16.5" r="7" fill="${C.coin}"/></svg>`;
const handIcon = `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="20" fill="#FFEEDF"/><rect x="18" y="26" width="28" height="24" rx="10" fill="${C.orange}"/><rect x="20" y="12" width="7" height="22" rx="3.5" fill="${C.orange}"/><rect x="29" y="9" width="7" height="24" rx="3.5" fill="${C.orange}"/><rect x="38" y="12" width="7" height="22" rx="3.5" fill="${C.orange}"/><path d="M26 40q6 6 12 0" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>`;
const tick = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7l3 3 5-6" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const backIcon = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 4l-6 6 6 6" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const blocksIcon = `<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="8" width="52" height="16" rx="6" fill="${C.teal}"/><rect x="6" y="26" width="52" height="16" rx="6" fill="${C.amber}"/><rect x="6" y="44" width="52" height="16" rx="6" fill="${C.pink}"/></svg>`;
const lockIcon = `<svg viewBox="0 0 180 180" fill="none"><path d="M58 86V62c0-18 14-32 32-32s32 14 32 32v24" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/><rect x="38" y="78" width="104" height="80" rx="24" fill="${C.blue}"/><circle cx="90" cy="112" r="11" fill="#fff"/><rect x="85" y="116" width="10" height="20" rx="5" fill="#fff"/></svg>`;

// ---------- problems: one per activity, hints written to teach, not to tell ----------
const Q = {
  build: { q: '3/4 + 1/8', answer: '7/8', options: ['4/12', '7/8', '4/8', '7/12'],
    hint1: 'Fractions only add when the bottom numbers match. 4 and 8 are different. What could 4 turn into?',
    hint2: '3/4 is the same as 6/8. Now both bottoms are 8, so add the tops.',
    teacher: 'Think about what 4 needs to become so both fractions have the same bottom. Then add only the tops.',
    steps: [
      { a: ['3', '4'], op: '+', b: ['1', '8'], hl: 'bot', note: 'The bottoms are 4 and 8. Not the same!' },
      { a: ['6', '8'], op: '+', b: ['1', '8'], hl: 'a', note: 'Multiply 3/4 top and bottom by 2. Now both bottoms are 8!' },
      { a: ['6', '8'], op: '+', b: ['1', '8'], hl: 'top', note: 'Same bottoms. Now add the tops only. Never add the bottoms!' },
    ] },
  lock: { q: '2/3 − 1/6', answer: '1/2', options: ['1/3', '1/2', '1/9', '5/6'],
    hint1: 'Same rule as before: make the bottoms match. 2/3 is the same as 4/6.',
    hint2: '4/6 − 1/6 = 3/6. Can 3/6 be written a simpler way?',
    steps: [
      { a: ['2', '3'], op: '−', b: ['1', '6'], hl: 'bot', note: 'The bottoms are 3 and 6. Not the same!' },
      { a: ['4', '6'], op: '−', b: ['1', '6'], hl: 'a', note: 'Multiply 2/3 top and bottom by 2. Now both bottoms are 6!' },
      { a: ['4', '6'], op: '−', b: ['1', '6'], hl: 'top', note: 'Same bottoms. Take away the tops only. The bottom stays 6!' },
    ] },
  coins: { q: '5/6 − 1/3', answer: '1/2', options: ['4/3', '1/2', '2/3', '1/6'],
    hint1: '1/3 is the same as 2/6. Now both bottoms are 6.',
    hint2: '5/6 − 2/6 = 3/6, which is 1/2.',
    walk: ['Both bottoms need to match. The smaller one, 3, fits into 6.', '1/3 becomes 2/6.', 'Now 5/6 − 2/6. Take 2 from 5.', 'That is 3/6. Half of 6 is 3, so it is 1/2.'],
    full: '5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2',
    steps: [
      { a: ['5', '6'], op: '−', b: ['1', '3'], hl: 'bot', note: 'The bottoms are 6 and 3. Not the same!' },
      { a: ['5', '6'], op: '−', b: ['2', '6'], hl: 'b', note: 'Multiply 1/3 top and bottom by 2. Now both bottoms are 6!' },
      { a: ['5', '6'], op: '−', b: ['2', '6'], hl: 'top', note: 'Same bottoms. Take away the tops only. The bottom stays 6!' },
    ] },
};
const ROBO_REVIEW = [
  { q: '3/4 + 1/8', steps: ['Add the tops. 3 + 1 = 4', 'Add the bottoms. 4 + 8 = 12', 'So it is 4/12'], wrong: 1, fixes: ['Make the bottoms match first', 'Add the tops twice', 'Multiply the bottoms'], fix: 0, right: '6/8 + 1/8 = 7/8' },
  { q: '2/3 − 1/6', steps: ['2/3 is the same as 4/6', '4/6 − 1/6 = 3/6', '3/6 is the same as 1/3'], wrong: 2, fixes: ['3/6 is 1/2, half of 6 is 3', 'Subtract the bottoms too', 'Flip the fraction'], fix: 0, right: '3/6 = 1/2' },
  { q: '5/6 − 1/3', steps: ['1/3 is the same as 2/6', '5/6 − 2/6 = 7/6', '7/6 is more than 1'], wrong: 1, fixes: ['5 − 2 is 3, so it is 3/6', 'Add the tops instead', 'Keep the bottoms different'], fix: 0, right: '5/6 − 2/6 = 3/6 = 1/2' },
];

// ---------- the work, line by line: fraction stacks with the part that matters lit up ----------
const frac = (t, b, hl) => `<span class="frac"><b class="${hl === 'top' || hl === 'all' ? 'hl' : ''}">${t}</b><i></i><b class="${hl === 'bot' || hl === 'all' ? 'hl' : ''}">${b}</b></span>`;
function work(key, color, all = false) {
  const P = Q[key]; if (!P.steps) return '';
  return `<div class="work ${color}">${P.steps.map((st, i) => {
    const hA = st.hl === 'a' ? 'all' : st.hl === 'bot' || st.hl === 'top' ? st.hl : '';
    const hB = st.hl === 'b' ? 'all' : st.hl === 'bot' || st.hl === 'top' ? st.hl : '';
    return `<div class="line ${all ? 'in' : ''}"><span class="n">${i + 1}</span><span class="eq">${frac(st.a[0], st.a[1], hA)}<em>${st.op}</em>${frac(st.b[0], st.b[1], hB)}</span><span class="note">${st.note}</span></div>`;
  }).join('')}</div>`;
}
async function revealWork(el) { const lines = el.querySelectorAll('.work .line'); for (const l of lines) { l.classList.add('in'); l.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); await sleep(900); } }

// ---------- tiny dom + router ----------
const $ = (sel, root = document) => root.querySelector(sel);
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const screens = $('#screens');
let current = null;
function go(render, dir = 'right') {
  const el = h(`<div class="screen enter-${dir}"></div>`);
  render(el);
  const old = current;
  screens.appendChild(el);
  void el.offsetHeight;   // commit the start position, then let the transition run (a timer, so a background tab still moves)
  setTimeout(() => {
    el.classList.remove(`enter-${dir}`);
    if (old) { old.classList.add(dir === 'right' ? 'leave-left' : dir === 'left' ? 'leave-right' : 'leave-fade'); setTimeout(() => old.remove(), 460); }
  }, 30);
  current = el;
  wirePress(el);
  const body = $('.body', el);
  if (body) { const more = () => el.classList.toggle('more', body.scrollHeight - body.clientHeight - body.scrollTop > 8); body.addEventListener('scroll', more, { passive: true }); setTimeout(more, 60); setTimeout(more, 600); new ResizeObserver(more).observe(body); }
}
function wirePress(root) { root.querySelectorAll('.btn, .choice, .chip, .tool, .step, .row').forEach(b => b.addEventListener('pointerdown', () => b.classList.add('pressed'), { passive: true })); root.addEventListener('pointerup', () => root.querySelectorAll('.pressed').forEach(b => b.classList.remove('pressed'))); root.addEventListener('pointercancel', () => root.querySelectorAll('.pressed').forEach(b => b.classList.remove('pressed'))); }
function toast(msg, ms = 1600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), ms); }
function burst(x, y, colors = [C.orange, C.coin, C.green, C.blue, C.purple]) {
  const b = $('#burst'); const r = b.getBoundingClientRect();
  for (let i = 0; i < 18; i++) { const p = h(`<i></i>`); p.style.background = colors[i % colors.length]; p.style.left = (x - r.left) + 'px'; p.style.top = (y - r.top) + 'px'; b.appendChild(p);
    const a = (i / 18) * Math.PI * 2, d = 70 + Math.random() * 70;
    p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 40}px) scale(.4) rotate(${Math.random() * 300}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }).onfinish = () => p.remove(); }
}
// confetti: rectangles and dots with a little gravity, popped from a point
function confetti(x, y, n = 28, colors = [C.orange, C.coin, C.green, C.blue, C.purple, C.pink]) {
  const b = $('#burst'); const r = b.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const p = h(`<i></i>`); const dot = Math.random() < .35; const sz = 6 + Math.random() * 7;
    p.style.cssText = `background:${colors[i % colors.length]};left:${x - r.left}px;top:${y - r.top}px;width:${sz}px;height:${dot ? sz : sz * 1.6}px;border-radius:${dot ? '50%' : '2px'}`;
    b.appendChild(p);
    const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.3, d = 90 + Math.random() * 110, dx = Math.cos(a) * d, dy = Math.sin(a) * d;
    p.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1, offset: 0 },
      { transform: `translate(${dx * .7}px, ${dy * .9}px) rotate(${Math.random() * 300 - 150}deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${dx}px, ${dy + 160}px) rotate(${Math.random() * 600 - 300}deg)`, opacity: 0, offset: 1 },
    ], { duration: 1000 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = () => p.remove();
  }
}
// Robo celebrates: a quick hop (rise fast, hang, land) with confetti popping from him
function celebrate(scope, big = false) {
  const rb = scope.querySelector('.robo'); if (!rb) return;
  rb.classList.remove('hop'); void rb.offsetWidth; rb.classList.add('hop');
  const r = rb.getBoundingClientRect();
  setTimeout(() => confetti(r.left + r.width / 2, r.top + r.height * .35, big ? 44 : 26), 120);
  if (big) setTimeout(() => confetti(r.left + r.width / 2, r.top + r.height * .35, 30), 650);
}
function topbar(title, onBack, extra = '') { const t = h(`<div class="topbar"><button class="back">${backIcon}</button><span class="title">${title}</span>${extra}</div>`); $('.back', t).onclick = onBack; return t; }
function steps(i, n) { return `<div class="steps">${Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>`; }
function say(text, mood = 'wave', tint = '') { return `<div class="say rise">${robo(mood)}<div class="bubble ${tint}">${text}</div></div>`; }
// where you are inside an activity: Ask, Hint, Answer
function prog(stage, color) { return `<div class="prog ${color}">${['Ask', 'Hint', 'Answer'].map((l, i) => `<span class="${i < stage ? 'done' : i === stage ? 'on' : ''}"><i></i>${l}</span>`).join('')}</div>`; }
// the first rule, in every activity: a guess before any help. Any guess counts, even a wrong one.
function guessStrip(key) { const P = Q[key]; return `<div class="card guess" id="guess"><div class="q">${P.q} = ?</div><div class="ask">Your guess first. Any guess counts.</div><div class="grid2">${P.options.map(o => `<div class="chip sm" data-g="${o}">${o}</div>`).join('')}</div></div>`; }
function wireGuess(el, key, after) {
  const g = $('#guess', el); if (!g) return;
  g.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    if (S.guess[key]) return; S.guess[key] = c.dataset.g; S.tries++;
    g.querySelectorAll('.chip').forEach(x => x !== c && x.classList.add('dim')); c.classList.add('sel');
    el.querySelectorAll('.wait').forEach(w => w.classList.remove('wait'));
    after(c.dataset.g === Q[key].answer);
  });
}
function coinPill() { return `<span class="coinpill" id="coinpill">${coin(26)}<b>${S.coins}</b></span>`; }
function bumpCoins(delta, fromEl) {
  S.coins = Math.max(0, Math.min(S.allowance + 8, S.coins + delta));   // the jar holds extra coins earned from catches
  const pill = $('#coinpill'); if (!pill) return;
  if (fromEl) { const a = fromEl.getBoundingClientRect(), b = pill.getBoundingClientRect(), ph = $('#phone').getBoundingClientRect();
    for (let i = 0; i < Math.min(Math.abs(delta), 5); i++) { const f = h(`<div class="fly">${coin(32)}</div>`); f.style.left = (a.left + a.width / 2 - ph.left - 16) + 'px'; f.style.top = (a.top + a.height / 2 - ph.top - 16) + 'px'; $('#phone').appendChild(f);
      setTimeout(() => { f.style.transform = `translate(${b.left - a.left - a.width / 2 + b.width / 2}px, ${b.top - a.top - a.height / 2 + b.height / 2}px) scale(.6)`; f.style.opacity = '0'; }, 40 + i * 70); setTimeout(() => f.remove(), 900 + i * 70); } }
  setTimeout(() => { $('b', pill).textContent = S.coins; pill.classList.add('bump'); setTimeout(() => pill.classList.remove('bump'), 350); }, fromEl ? 600 : 0);
}
async function typeInto(el, text, speed = 14) { el.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>'; await sleep(700); el.textContent = ''; for (const ch of text) { el.textContent += ch; await sleep(speed); } }

// ---------- shared: the answer step ----------
// After help, the student answers the question. Wrong answers get the second hint. Right answers celebrate.
function answerStep(key, opts) {
  const P = Q[key]; let sel = null, tries = 0;
  go(el => {
    el.innerHTML = `${topbar('Your turn', () => go(opts.back, 'left')).outerHTML}
      <div class="body">${prog(2, opts.color)}
        <div class="card"><div class="q">${P.q} = ?</div>${S.guess[key] ? `<span class="tag was">Your guess was ${S.guess[key]}</span>` : ''}</div>
        <div class="reply" style="background:var(--${opts.color}-t)"><div class="who" style="color:var(--${opts.color}-d)">${robo('think', 28)} ${opts.label || 'The hint'}</div><div class="text">${opts.hintShown}</div>${opts.bought ? '' : work(key, opts.color, true)}</div>
        <div class="grid2" id="opts">${P.options.map(o => `<div class="chip" data-v="${o}">${o}</div>`).join('')}</div>
        <div id="more"></div>
      </div>
      <div class="foot"><button class="btn locked" id="check">Pick an answer!</button></div><div class="home"></div>`;
    $('.topbar', el).replaceWith(topbar('Your turn', () => go(opts.back, 'left')));
    const check = $('#check', el);
    el.querySelectorAll('.chip').forEach(c => c.onclick = () => { if (c.classList.contains('wrong')) return; el.querySelectorAll('.chip').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c; check.className = `btn ${opts.color}`; check.textContent = 'Check'; });
    check.onclick = () => {
      if (!sel) return; tries++;
      if (sel.dataset.v === P.answer) {
        sel.classList.remove('sel'); sel.classList.add('right'); el.querySelectorAll('.chip').forEach(x => { if (x !== sel) x.classList.add('dim'); });
        const r = sel.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
        check.className = 'btn green'; check.textContent = tries === 1 ? 'First try!' : 'That\'s it!';
        $('#more', el).innerHTML = say(opts.bought ? `${P.answer}! You bought it, but you still picked it out. Next time, try a hint first!` : `${P.answer}! You did it with a hint, not an answer. That counts!`, 'happy', 'green');
        setTimeout(() => { celebrate($('#more', el)); $('#more', el).scrollIntoView({ behavior: 'smooth', block: 'end' }); }, 80);
        check.onclick = () => opts.done();
      } else {
        sel.classList.remove('sel'); sel.classList.add('wrong'); const was = sel; sel = null; check.className = 'btn locked'; check.textContent = 'Pick an answer!';
        $('.robo', el).classList.add('sad'); setTimeout(() => $('.robo', el).classList.remove('sad'), 500);
        if (tries === 1) { $('#more', el).innerHTML = say(`Not that one! Here's one more hint: ${P.hint2}`, 'think'); S.hints++; }
        else $('#more', el).innerHTML = say('Not yet! Look at the hint again and try another.', 'think');
        $('#more', el).scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    };
  });
}
// the end of every activity: what you did, said plainly, then straight into the next one
function completeStep(key, lines, next) {
  S.done[key] = true;
  const nxt = nextActivity();
  const names = { build: 'Build a question', lock: 'Show your try', coins: 'Coins', robo: 'Teach Robo' };
  const col = { build: 'purple', lock: 'blue', coins: 'green', robo: 'orange' }[key];
  go(el => {
    el.innerHTML = `<div class="body" style="padding-top:12px">
      <div class="hero ${col}" style="min-height:240px">${robo('happy', 170)}</div>
      <h1 class="rise">${{ build: 'You did it!', lock: 'Nice work!', coins: 'Smart choice!', robo: 'You rock!' }[key]}</h1>
      <div class="done-list">${lines.map(l => `<div class="check"><i>${tick}</i>${l}</div>`).join('')}</div>
    </div>
    <div class="foot"><button class="btn ${col}" id="next">${nxt ? 'Next: ' + names[nxt] : 'See my week!'}</button><button class="btn ghost" id="homeb">Home</button></div><div class="home"></div>`;
    setTimeout(() => celebrate($('.hero', el), true), 350);
    el.querySelectorAll('.done-list .check').forEach((c, i) => setTimeout(() => { c.classList.add('in', 'on'); }, 350 + i * 220));
    $('#next', el).onclick = () => nxt ? ACT[nxt]() : go(recap);
    $('#homeb', el).onclick = () => go(home, 'left');
  }, 'fade');
}

// ---------- onboarding: short, every rule by doing ----------
function onboard1() {
  go(el => {
    el.innerHTML = `<div class="body" style="padding-top:12px">
      <div class="hero orange" style="min-height:300px">${robo('wave', 220)}</div>
      <h1 class="big rise">Hi! I'm Robo.</h1>
      <p class="rise d1">I help with homework. I don't do it for you!</p></div>
      <div class="foot"><button class="btn orange" id="student">I'm a student</button><button class="btn ghost" id="parent">I'm a grown-up</button></div><div class="home"></div>`;
    $('#student', el).onclick = () => onboard2(); $('#parent', el).onclick = () => go(grownups);
  }, 'fade');
}
function onboard2() {
  go(el => {
    el.innerHTML = `<div class="body">${steps(0, 3)}<h1>What should I call you?</h1>
      <div class="input name"><input id="nm" maxlength="14" placeholder="Your name" autocomplete="off" spellcheck="false"></div>
      <h1>What grade?</h1>
      <div class="grid3" id="g">${[3, 4, 5, 6, 7, 8].map(n => `<div class="chip grade ${n === S.grade ? 'sel' : ''}" data-g="${n}">${n}</div>`).join('')}</div></div>
      <div class="foot"><button class="btn orange" id="next">Next</button></div><div class="home"></div>`;
    el.querySelectorAll('.grade').forEach(c => c.onclick = () => { el.querySelectorAll('.grade').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); S.grade = +c.dataset.g; S.level = S.grade >= 7 ? 3 : 1; });
    const nm = $('#nm', el);
    $('#next', el).onclick = () => { const v = nm.value.trim(); if (v) S.name = v[0].toUpperCase() + v.slice(1); onboard3(); };
    nm.addEventListener('keydown', e => { if (e.key === 'Enter') { nm.blur(); $('#next', el).click(); } });
    setTimeout(() => nm.focus(), 450);
  });
}
function onboard3() {
  go(el => {
    el.innerHTML = `<div class="body">${steps(1, 3)}
      ${say('Let\'s try one together. Take a guess!')}
      <div class="card"><div class="q">6 × 7 = ?</div></div>
      <div class="grid3" id="g">${['36', '42', '48'].map(n => `<div class="chip" data-v="${n}">${n}</div>`).join('')}</div>
      <p style="text-align:center">Any guess counts, even a wrong one!</p>
      <div id="after"></div></div>
      <div class="foot"><button class="btn locked" id="next">Pick a guess</button></div><div class="home"></div>`;
    el.querySelectorAll('.chip').forEach(c => c.onclick = async () => {
      if (el.dataset.tried) return; el.dataset.tried = 1; c.classList.add('sel');
      const after = $('#after', el);
      after.innerHTML = `<div class="hero blue rise" style="min-height:200px">${lock(false)}</div><p class="ink rise d1" style="text-align:center;font-size:26px">You tried! Now try asking.</p>`;
      await sleep(500); $('.lock', after).classList.add('open'); celebrate(el);
      const b = $('#next', el); b.className = 'btn blue'; b.textContent = 'Next'; b.onclick = () => onboard4();
      after.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  });
}
function onboard4() {
  go(el => {
    el.innerHTML = `<div class="body">${steps(2, 3)}
      <h1>That's the rule: try first, then ask!</h1>
      <div class="hero coin" style="min-height:200px"><div style="display:flex;align-items:center;gap:16px">${jar(12)}<div><div style="font:600 26px var(--disp)">12 coins</div><small>every Monday</small></div></div></div>
      <div class="rows">
        <div class="row"><span class="grow">A hint</span><span class="pill free">Free</span></div>
        <div class="row"><span class="grow">Just the answer</span><span class="pill">${coin(22)} 5</span></div>
        <div class="row"><span class="grow">Catch a Robo slip</span><span class="pill">${coin(22)} +2</span></div>
      </div>
      ${say('Four things to do today. Let\'s start by building a question!', 'happy')}</div>
      <div class="foot"><button class="btn orange" id="next">Let's go</button></div><div class="home"></div>`;
    $('#next', el).onclick = () => { S.onboarded = true; go(home); };
  });
}

// ---------- home: the hub ----------
function home(el) {
  const nxt = nextActivity();
  const tool = (key, n, label, icon, tint) => `<div class="tool ${tint} ${S.done[key] ? 'done' : ''} ${key === nxt ? 'next' : ''}" data-k="${key}"><span class="n">${S.done[key] ? tick : key === nxt ? 'Start' : n}</span>${icon}${label}</div>`;
  el.innerHTML = `<div class="body">
    <div class="topbar" style="justify-content:space-between;margin-bottom:0"><h1>Hi, ${S.name}</h1>${coinPill()}</div>
    <div class="card today"><div class="rowline"><b style="font:600 22px var(--disp)">Today · fractions</b><span class="tag">${Object.values(S.done).filter(Boolean).length} of 4</span></div><div class="segs">${ORDER.map(k => `<i class="${S.done[k] ? 'on' : ''}"></i>`).join('')}</div></div>
    <div class="tools">
      ${tool('build', 1, 'Build a question', `<div style="width:56px;height:56px">${blocksIcon}</div>`, 'card tint-purple')}
      ${tool('lock', 2, 'Show your try', `<div style="width:56px;height:56px">${lockIcon}</div>`, 'card tint-blue')}
      ${tool('coins', 3, 'Coins', `<div style="width:56px;height:56px">${jar(S.coins).replace('class="jar"', 'class="jar" style="width:56px;height:56px"')}</div>`, 'card tint-green')}
      ${tool('robo', 4, 'Teach Robo', robo('happy', 56), 'card tint-orange')}
    </div>
    <div class="rows soon">
      <div class="row lockrow"><span class="grow">Tomorrow · decimals</span>${lockIconSmall()}</div>
      <div class="row lockrow"><span class="grow">Wednesday · percents</span>${lockIconSmall()}</div>
    </div>
    ${nxt ? `<div class="card"><div class="rowline"><b style="font:600 20px var(--disp)">Asking · Level ${S.level}</b><span class="tag">${S.level === 1 ? 'Blocks' : S.level === 2 ? 'Blocks + a line' : 'Your words'}</span></div>${S.level < 3 ? `<div class="meter"><div class="track"><i style="width:${(S.good % GOOD_NEED) / GOOD_NEED * 100}%"></i></div><small>${GOOD_NEED - (S.good % GOOD_NEED)} more good question${GOOD_NEED - (S.good % GOOD_NEED) === 1 ? '' : 's'}</small></div>` : ''}</div>` : say('All four done! Check out your week.', 'happy')}
  </div>
  <div class="tabs"><button class="on">Today</button><button id="tabWeek">This week</button><button id="tabGrown">Grown-ups</button></div><div class="home"></div>`;
  el.querySelectorAll('.tool').forEach(t => t.onclick = () => ACT[t.dataset.k]());
  el.querySelectorAll('.lockrow').forEach(r => r.onclick = () => { toast('Come back tomorrow!'); r.classList.add('nope'); setTimeout(() => r.classList.remove('nope'), 500); });
  $('#tabWeek', el).onclick = () => go(recap, 'fade'); $('#tabGrown', el).onclick = () => go(grownups, 'fade');
}

// ---------- activity 1: build a question (real drag) ----------
const BLOCKS = [['who', 'Be my teacher'], ['how', 'Give me a hint'], ['how', 'Explain the idea'], ['how', 'Check my step'], ['rule', 'Don\'t tell the answer'], ['how', 'Show an example']];
function actBuild() {
  const P = Q.build; let placed = [];
  go(el => {
    el.appendChild(topbar('Build a question', () => go(home, 'left')));
    el.insertAdjacentHTML('beforeend', `<div class="body">
      ${prog(0, 'purple')}
      ${guessStrip('build')}
      ${say('Now build your question! Drag the blocks up here.', 'wave', 'purple')}
      <div class="zone wait" id="zone"><div class="hint">Drag blocks here</div></div>
      <div class="sentence" id="sentence"></div>
      <div class="palette wait" id="pal">${BLOCKS.map(([k, l], i) => `<div class="block ${k}" data-k="${k}" data-i="${i}">${l}</div>`).join('')}</div>
    </div>
    <div class="foot"><button class="btn locked" id="ask">Drag a block up first</button></div><div class="home"></div>`);
    const zone = $('#zone', el), pal = $('#pal', el), ask = $('#ask', el), sentence = $('#sentence', el);
    if (S.guess.build) el.querySelectorAll('.wait').forEach(w => w.classList.remove('wait'));
    wireGuess(el, 'build', right => { $('.say .bubble', el).textContent = right ? 'That might be right! Let\'s make sure you know why.' : 'Now build your question! Drag the blocks up here.'; $('.block.rule', pal).classList.add('glow'); setTimeout(() => { const bd = $('.body', el); bd.scrollTo({ top: bd.scrollHeight, behavior: 'smooth' }); }, 350); });
    if (S.guess.build) $('.block.rule', pal).classList.add('glow');
    const refresh = () => {
      placed = [...zone.querySelectorAll('.block')];
      zone.classList.toggle('has', placed.length > 0);
      sentence.textContent = placed.length ? placed.map(b => b.textContent).join('. ') + '.' : '';
      const hasRule = placed.some(b => b.dataset.k === 'rule');
      if (!placed.length) { ask.className = 'btn locked'; ask.textContent = 'Drag a block up first'; }
      else if (!hasRule) { ask.className = 'btn locked'; ask.textContent = 'Add a rule block so I can\'t spoil it'; $('.block.rule', el)?.classList.add('glow'); }
      else { ask.className = 'btn purple'; ask.textContent = 'Ask!'; $('.block.rule', el)?.classList.remove('glow'); }
    };
    // drag: a block lifts under the pointer, the zone lights up, releasing over it snaps it in.
    // A quick tap (no real movement) also moves the block, so nobody is stuck if dragging is hard.
    const inZone = (x, y) => { const z = zone.getBoundingClientRect(); return x > z.left && x < z.right && y > z.top && y < z.bottom; };
    const startDrag = (b, e) => {
      e.preventDefault();
      const r = b.getBoundingClientRect(), ghost = b.cloneNode(true); ghost.classList.add('ghost'); ghost.classList.remove('glow');
      const sx = e.clientX, sy = e.clientY, t0 = Date.now(); let moved = false;
      b.after(ghost); b.classList.add('drag'); b.classList.remove('glow'); document.body.appendChild(b);
      b.style.width = r.width + 'px'; const ox = sx - r.left, oy = sy - r.top;
      const place = (x, y) => { b.style.left = (x - ox) + 'px'; b.style.top = (y - oy) + 'px'; zone.classList.toggle('over', inZone(x, y)); };
      place(sx, sy);
      const move = (ev) => { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) moved = true; place(ev.clientX, ev.clientY); };
      const up = (ev) => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        const tap = !moved && Date.now() - t0 < 300;
        const over = tap ? ghost.parentElement !== zone : inZone(ev.clientX, ev.clientY);
        zone.classList.remove('over');
        b.classList.remove('drag'); b.style.cssText = ''; b.classList.add('land'); setTimeout(() => b.classList.remove('land'), 400);
        ghost.replaceWith(b);
        if (over && b.parentElement !== zone) zone.appendChild(b); else if (!over && b.parentElement === zone) pal.appendChild(b);
        refresh();
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    el.querySelectorAll('.block').forEach(b => b.addEventListener('pointerdown', e => startDrag(b, e)));
    ask.onclick = () => { if (ask.classList.contains('locked')) return; goodQuestion(); buildReply(placed.map(b => b.textContent)); };
  });
}
function buildReply(blocks) {
  const P = Q.build;
  go(async el => {
    el.appendChild(topbar('Build a question', () => actBuild()));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(1, 'purple')}
      <div class="card tint-purple"><small>You asked</small><div style="font:500 21px/1.3 var(--disp)">${blocks.join('. ')}.</div></div>
      <div class="reply"><div class="who">${robo('think', 28)} Teacher</div><div class="text" id="t"></div></div>
      <div id="after"></div></div>
      <div class="foot"><button class="btn locked" id="next">Robo is thinking</button></div><div class="home"></div>`);
    const text = blocks.includes('Give me a hint') ? P.hint1 : P.teacher;
    await typeInto($('#t', el), text); S.hints++;
    $('#after', el).innerHTML = work('build', 'purple'); await revealWork(el);
    $('#after', el).insertAdjacentHTML('beforeend', say('No answer in there, just enough to get you going. Now you try!', 'happy', 'purple'));
    const b = $('#next', el); b.className = 'btn purple'; b.textContent = 'My turn!'; b.onclick = () => answerStep('build', { hintShown: text, color: 'purple', back: el => buildReply(blocks), done: () => completeStep('build', ['You built a question with a rule in it.', 'The hint didn\'t give the answer.', 'You answered it yourself!']) });
  });
}

// ---------- activity 2: show your try (the lock) ----------
function actLock() {
  const P = Q.lock;
  go(el => {
    el.appendChild(topbar('Show your try', () => go(home, 'left')));
    el.insertAdjacentHTML('beforeend', `<div class="body">
      ${prog(0, 'blue')}
      <div class="card"><div class="q">${P.q} = ?</div></div>
      <div class="hero blue" style="min-height:200px">${lock(false)}</div>
      ${say('Before you ask, show me one thing you tried!', 'wave', 'blue')}</div>
      <div class="foot"><button class="btn locked" id="send">${lockIconSmall()} Ask</button><button class="btn blue" id="show">Show my try</button></div><div class="home"></div>`);
    $('#show', el).onclick = () => lockTry();
    $('#send', el).onclick = () => { toast('Show me one thing you tried first!'); $('.lock', el).classList.add('shake'); setTimeout(() => $('.lock', el).classList.remove('shake'), 500); };
  });
}
const lockIconSmall = () => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M7 11V8a5 5 0 0110 0v3" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><rect x="4" y="10" width="16" height="12" rx="4" fill="currentColor"/></svg>`;
function lockTry() {
  const P = Q.lock; const NEED = 8;
  go(el => {
    el.appendChild(topbar('Show your try', () => actLock()));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(0, 'blue')}
      <div class="card"><div class="q" style="font-size:28px">${P.q} = ?</div></div>
      <h2>Where did you get stuck?</h2>
      <div class="input"><textarea id="ta" placeholder="I tried… and then I got stuck because…"></textarea></div>
      <div class="meter"><div class="track"><i id="bar"></i></div><small id="cnt">0 of ${NEED} words</small></div>
      <div class="hero blue" style="min-height:160px">${lock(false)}</div></div>
      <div class="foot"><button class="btn locked" id="send">${lockIconSmall()} Ask</button><button class="btn ghost" id="fill">Type it for me (demo)</button></div><div class="home"></div>`);
    const ta = $('#ta', el), bar = $('#bar', el), cnt = $('#cnt', el), send = $('#send', el), lk = $('.lock', el);
    let open = false;
    const update = () => {
      const n = ta.value.trim().split(/\s+/).filter(Boolean).length; const k = Math.min(1, n / NEED);
      bar.style.width = (k * 100) + '%'; bar.classList.toggle('full', k >= 1); cnt.textContent = k >= 1 ? 'That\'s enough!' : `${n} of ${NEED} words`;
      if (k >= 1 && !open) { open = true; if (!el.dataset.counted) { el.dataset.counted = 1; S.tries++; } lk.classList.add('open'); send.className = 'btn blue'; send.innerHTML = 'Ask!'; toast('You tried! Now try asking.'); }
      if (k < 1 && open) { open = false; lk.classList.remove('open'); send.className = 'btn locked'; send.innerHTML = lockIconSmall() + ' Ask'; }
    };
    ta.addEventListener('input', update);
    $('#fill', el).onclick = async () => { const s = 'I made both bottoms 6 and got 4/6 but I don\'t know what to do with the 1/6'; ta.value = ''; for (const ch of s) { ta.value += ch; update(); await sleep(18); } };
    send.onclick = () => { if (!open) { toast('Show me one thing you tried first!'); return; } lockAsk(ta.value.trim()); };
    setTimeout(() => ta.focus(), 500);
  });
}
function lockAsk(tried) {
  const P = Q.lock;
  // Level 1 and 2: blocks are suggested; Level 3: the question is in their words with a live checklist
  go(el => {
    el.appendChild(topbar('Show your try', () => lockTry()));
    const text = `${tried}. Can you give me a hint without telling me the answer?`;
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(0, 'blue')}
      <h2>Your question</h2>
      <div class="input"><textarea id="ta">${text}</textarea></div>
      <div class="card tint-blue" id="checks">
        <div class="check" data-r="tried"><i>${tick}</i>Says what you tried</div>
        <div class="check" data-r="hint"><i>${tick}</i>Asks for a hint</div>
        <div class="check" data-r="noans"><i>${tick}</i>Doesn't ask for the answer</div>
      </div>
      <div id="after"></div></div>
      <div class="foot"><button class="btn blue" id="ask">Ask!</button></div><div class="home"></div>`);
    const ta = $('#ta', el), ask = $('#ask', el);
    const rules = { tried: v => /\b(tried|did|made|got|think|added|subtracted|multiplied|changed|wrote|put|found|turned|used|started|first|then|stuck)\b/i.test(v), hint: v => /\b(hint|help|explain|how|why|clue|tip)\b/i.test(v), noans: v => !/\b(what is the answer|what's the answer|just tell me|give me the answer|tell me the answer|solve it for me|do it for me)\b/i.test(v) };
    const update = () => { let ok = 0; for (const [k, f] of Object.entries(rules)) { const on = f(ta.value); $(`.check[data-r=${k}]`, el).classList.toggle('on', on); if (on) ok++; } ask.className = ok === 3 ? 'btn blue' : 'btn locked'; ask.textContent = ok === 3 ? 'Ask!' : 'Fix your question first'; return ok; };
    ta.addEventListener('input', update); update();
    ask.onclick = () => { if (ask.classList.contains('locked')) return; goodQuestion(); lockReply(); };
  });
}
function lockReply() {
  const P = Q.lock;
  go(async el => {
    el.appendChild(topbar('Show your try', () => go(home, 'left')));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(1, 'blue')}
      <div class="reply" style="background:var(--blue-t)"><div class="who" style="color:var(--blue-d)">${robo('think', 28)} Teacher</div><div class="text" id="t"></div></div>
      <div id="after"></div></div>
      <div class="foot"><button class="btn locked" id="next">Robo is thinking</button></div><div class="home"></div>`);
    await typeInto($('#t', el), P.hint1); S.hints++;
    $('#after', el).innerHTML = work('lock', 'blue'); await revealWork(el);
    $('#after', el).insertAdjacentHTML('beforeend', say('You told me what you tried, so my hint starts right where you stopped. Now you try!', 'happy', 'blue'));
    const b = $('#next', el); b.className = 'btn blue'; b.textContent = 'My turn!'; b.onclick = () => answerStep('lock', { hintShown: P.hint1, color: 'blue', back: () => lockReply(), done: () => completeStep('lock', ['You tried before you asked.', 'Your question said where you were stuck.', 'You finished it with a hint!']) });
  });
}

// ---------- activity 3: coins ----------
function actCoins() {
  const P = Q.coins;
  go(el => {
    el.appendChild(topbar('Coins', () => go(home, 'left'), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">
      ${prog(0, 'green')}
      ${guessStrip('coins')}
      <h2 class="wait">What kind of help?</h2>
      <div class="choice wait" data-k="hint">${bulbIcon}<span class="grow">A hint</span><span class="pill free">Free</span></div>
      <div class="choice wait" data-k="walk">${stairsIcon}<span class="grow">Walk me through it</span><span class="pill free">Free</span></div>
      ${S.hintsOnly.coins
        ? `<div class="choice wait off" data-k="answer">${answerIcon}<span class="grow">Just the answer</span><span class="pill off">Hints only</span></div>`
        : `<div class="choice wait" data-k="answer">${answerIcon}<span class="grow">Just the answer</span><span class="pill">${coin(22)} 5</span></div>`}
      ${say(S.hintsOnly.coins ? 'Your teacher made this one hints only!' : 'Hints are free! Buying the answer costs coins. Pick one!', 'wave', 'green')}</div><div class="home"></div>`);
    if (S.guess.coins) el.querySelectorAll('.wait').forEach(w => w.classList.remove('wait'));
    wireGuess(el, 'coins', () => setTimeout(() => { const bd = $('.body', el); bd.scrollTo({ top: bd.scrollHeight, behavior: 'smooth' }); }, 350));
    el.querySelectorAll('.choice').forEach(c => c.onclick = () => {
      if (c.classList.contains('wait')) { toast('Take a guess first!'); return; }
      if (c.classList.contains('off')) { toast('Your teacher made this one hints only!'); return; }
      if (c.dataset.k === 'answer' && S.coins < 5) { coinsOut(); return; }
      ({ hint: coinsHint, walk: coinsWalk, answer: coinsSpend })[c.dataset.k]();
    });
  });
}
// the jar can't cover an answer: no wall, no money. A free hint, or ask a grown-up (lands on the parent tab).
function coinsOut() {
  go(el => {
    el.appendChild(topbar('Coins', () => actCoins(), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">
      <h1>Not enough coins!</h1>
      <div class="hero coin" style="min-height:220px"><div style="display:flex;align-items:center;gap:16px">${jar(S.coins)}<div><div style="font:600 34px var(--disp)">${S.coins}</div><small>an answer costs 5</small></div></div></div>
      ${S.request === 'sent' ? say('Your grown-up got your note! Until then, hints are free.', 'wave', 'green') : say('Hints are still free! Or ask a grown-up for five more.', 'think', 'green')}</div>
      <div class="foot"><button class="btn green" id="hint">Try a free hint</button>${S.request === 'sent' ? '' : '<button class="btn ghost" id="ask">Ask a grown-up for 5</button>'}</div><div class="home"></div>`);
    $('#hint', el).onclick = () => coinsHint();
    const ask = $('#ask', el); if (ask) ask.onclick = () => { S.request = 'sent'; ask.className = 'btn locked'; ask.textContent = 'Sent'; toast('Sent to your grown-up!'); $('.say', el).outerHTML = say('Your grown-up got your note! Until then, hints are free.', 'wave', 'green'); };
  });
}
function coinsHint() {
  const P = Q.coins;
  go(async el => {
    el.appendChild(topbar('Coins', () => actCoins(), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(1, 'green')}<div class="reply" style="background:var(--green-t)"><div class="who" style="color:var(--green-d)">${robo('think', 28)} Teacher · free</div><div class="text" id="t"></div></div><div id="after"></div></div>
      <div class="foot"><button class="btn locked" id="next">Robo is thinking</button></div><div class="home"></div>`);
    await typeInto($('#t', el), P.hint1); S.hints++;
    $('#after', el).innerHTML = work('coins', 'green'); await revealWork(el);
    $('#after', el).insertAdjacentHTML('beforeend', say('That was free! Your jar is still full. Now you try!', 'happy', 'green'));
    const b = $('#next', el); b.className = 'btn green'; b.textContent = 'My turn!'; b.onclick = () => answerStep('coins', { hintShown: P.hint1, color: 'green', back: () => coinsHint(), done: () => completeStep('coins', ['You picked the free help.', 'All 12 coins are still yours.', 'You answered it yourself!']) });
  });
}
function coinsWalk() {
  const P = Q.coins; let i = 0;
  go(el => {
    el.appendChild(topbar('Coins', () => actCoins(), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(1, 'green')}<div class="card"><div class="q" style="font-size:28px">${P.q} = ?</div></div><div class="rows" id="steps"></div><div id="after"></div></div>
      <div class="foot"><button class="btn green" id="next">Next step</button></div><div class="home"></div>`);
    const stepsEl = $('#steps', el), b = $('#next', el);
    const show = () => { const r = h(`<div class="row rise" style="cursor:default"><i style="width:34px;height:34px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;font:600 16px var(--disp)">${i + 1}</i><span class="grow">${P.walk[i]}</span></div>`); stepsEl.appendChild(r); i++;
      if (i === P.walk.length - 1) { b.textContent = 'Last step'; }
      if (i === P.walk.length) { b.textContent = 'My turn!'; S.hints++; $('#after', el).innerHTML = say('Still free! You did every step with me. Now you try!', 'happy', 'green'); b.onclick = () => answerStep('coins', { hintShown: P.walk.slice(0, 3).join(' '), color: 'green', back: () => coinsWalk(), done: () => completeStep('coins', ['You chose the walk-through.', 'Every step was yours to read.', 'All 12 coins are still yours!']) }); } };
    show(); b.onclick = () => { if (i < P.walk.length) show(); };
  });
}
function coinsSpend() {
  const P = Q.coins;
  go(el => {
    el.appendChild(topbar('Coins', () => actCoins(), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(0, 'green')}
      <h1>Spend 5 coins on the answer?</h1>
      <div class="hero coin" style="min-height:240px"><div style="display:flex;flex-direction:column;align-items:center;gap:6px">${jar(S.coins)}<div style="display:flex;align-items:center;gap:14px;font:600 34px var(--disp)"><span style="color:var(--ink2)">${S.coins}</span><span style="color:var(--ink2)">→</span><span id="left">${Math.max(0, S.coins - 5)} left</span></div></div></div>
      ${say('You can! But a free hint gets you there too.', 'think', 'green')}</div>
      <div class="foot"><button class="btn green" id="hint">Try a free hint first</button><button class="btn ghost" id="spend">Spend 5 coins</button></div><div class="home"></div>`);
    $('#hint', el).onclick = () => coinsHint();
    $('#spend', el).onclick = async () => {
      if (S.coins < 5) { coinsOut(); return; }
      const rows = [...el.querySelectorAll('.coinrow')].filter(r => !r.classList.contains('gone')).reverse();
      for (let k = 0; k < 3; k++) { rows[k]?.classList.add('gone'); await sleep(120); }
      bumpCoins(-5, $('.jar', el)); S.answers++; await sleep(700); coinsAnswer();
    };
  });
}
function coinsAnswer() {
  const P = Q.coins;
  go(async el => {
    el.appendChild(topbar('Coins', () => go(home, 'left'), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">${prog(1, 'green')}<div class="reply" style="background:var(--coin-t)"><div class="who" style="color:var(--coin-d)">${robo('think', 28)} Answer · 5 coins</div><div class="text" id="t"></div></div><div id="after"></div></div>
      <div class="foot"><button class="btn locked" id="next">Robo is thinking</button></div><div class="home"></div>`);
    await typeInto($('#t', el), P.full);
    $('#after', el).innerHTML = say('You bought it! Now show me you get it.', 'think');
    const b = $('#next', el); b.className = 'btn green'; b.textContent = 'My turn!'; b.onclick = () => answerStep('coins', { hintShown: P.full, label: 'The answer you bought', bought: true, color: 'green', back: () => coinsAnswer(), done: () => completeStep('coins', ['You paid 5 coins for the answer.', 'That was allowed, and it was counted.', `${S.coins} coins left this week.`]) });
  });
}

// ---------- activity 4: teach Robo (the review) ----------
function actRobo(i = 0) {
  const R = ROBO_REVIEW[i];
  go(el => {
    el.appendChild(topbar(`Teach Robo · ${i + 1} of ${ROBO_REVIEW.length}`, () => go(home, 'left'), coinPill()));
    el.insertAdjacentHTML('beforeend', `<div class="body">
      <div class="say">${robo('confused', 110)}<div class="bubble">I tried ${R.q}. Did I get it right?</div></div>
      <div class="rows" id="steps">${R.steps.map((s, k) => `<div class="step" data-k="${k}"><i>${k + 1}</i><span>${s}</span></div>`).join('')}</div>
      <p id="prompt" style="text-align:center">Tap the step that went wrong!</p>
      <div id="after"></div></div>
      <div class="foot" style="display:none"><button class="btn orange" id="next"></button></div><div class="home"></div>`);
    const b = $('#next', el);
    el.querySelectorAll('.step').forEach(st => st.onclick = () => {
      if (el.dataset.found) return;
      if (+st.dataset.k === R.wrong) {
        el.dataset.found = 1; st.classList.add('wrong'); el.querySelectorAll('.step').forEach(x => { if (x !== st) x.classList.add('ok'); });
        $('#prompt', el).textContent = 'What should I do instead?';
        $('#after', el).innerHTML = `<div class="rows" id="fixes">${R.fixes.map((f, k) => `<div class="choice rise" data-f="${k}" style="font-size:20px"><span class="grow">${f}</span></div>`).join('')}</div>`;
        $('#after', el).scrollIntoView({ behavior: 'smooth', block: 'end' });
        el.querySelectorAll('#fixes .choice').forEach(c => c.onclick = () => {
          if (+c.dataset.f === R.fix) {
            el.querySelectorAll('#fixes .choice').forEach(x => x !== c && x.classList.add('dim')); c.style.background = 'var(--green-t)'; c.style.boxShadow = 'inset 0 0 0 3px var(--green), 0 5px 0 var(--green-t)';
            const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
            $('.say', el).outerHTML = say(`Ohh! ${R.right}. Thanks, teacher! Here's 2 coins!`, 'happy');
            S.catches++; setTimeout(() => celebrate($('.say', el)), 60); setTimeout(() => bumpCoins(2, c), 500);
            $('.foot', el).style.display = ''; b.className = 'btn orange rise'; b.textContent = i + 1 < ROBO_REVIEW.length ? 'Next problem' : 'Done for today';
            b.onclick = () => i + 1 < ROBO_REVIEW.length ? actRobo(i + 1) : completeStep('robo', ['You checked all three of my tries.', `You caught ${S.catches} slips!`, 'Each catch earned you coins!']);
          } else { c.classList.add('dim'); c.style.animation = 'shake .45s'; setTimeout(() => c.style.animation = '', 500); toast('Not that one, I\'d still be wrong!'); }
        });
      } else { st.classList.add('nope'); setTimeout(() => st.classList.remove('nope'), 500); toast('That step is fine! Look again.'); }
    });
  });
}

const ACT = { build: actBuild, lock: actLock, coins: actCoins, robo: () => actRobo(0) };

// ---------- this week + grown-ups ----------
// one honest sentence about the week, in the second person for the student, by name for a grown-up
function weekSentence(who = 'You') {
  const you = who === 'You', n = S.hints + S.answers + S.catches;
  if (n === 0 && S.tries > 0) return you ? 'You tried on your own! No help asked yet.' : `${who} tried on their own. No help asked yet.`;
  if (n === 0) return you ? 'Nothing here yet! Start with Build a question.' : `${who} hasn't started this week.`;
  if (S.answers === 0) return `${who} asked for hints, never answers. That's the habit!`;
  if (S.hints > S.answers) return `${who} asked for hints more than answers. That's the habit!`;
  if (S.hints === S.answers) return you ? 'Half hints, half answers this week. Try a hint first next time!' : `Half hints, half answers from ${who} this week.`;
  return you ? 'You bought more answers than hints this week. Try a hint first next time!' : `${who} bought more answers than hints this week.`;
}
function recap(el) {
  el.appendChild(topbar('This week', () => go(home, 'left'), coinPill()));
  el.insertAdjacentHTML('beforeend', `<div class="body"><p class="ink">${weekSentence()}</p>
    <div class="stats"><div class="stat" style="background:var(--green-t)"><b>${S.hints}</b><small>hints</small></div><div class="stat" style="background:var(--coin-t)"><b>${S.answers}</b><small>answers bought</small></div><div class="stat" style="background:var(--orange-t)"><b>${S.catches}</b><small>Robo slips caught</small></div><div class="stat" style="background:var(--sand)"><b>${S.tries}</b><small>tries before asking</small></div></div>
    <div class="card"><div class="rowline"><b style="font:600 20px var(--disp)">Asking · Level ${S.level}</b><span class="tag">${S.good} good questions</span></div></div></div><div class="home"></div>`);
}
// the grown-up gate: hold, don't tap. A child's quick tap gets nowhere; a parent holds for a second.
function gate(el) {
  el.appendChild(topbar('Grown-ups', () => S.onboarded ? go(home, 'left') : onboard1()));
  el.insertAdjacentHTML('beforeend', `<div class="body"><h1>For grown-ups.</h1>
    <div class="hero orange" style="min-height:220px">${handIcon.replace('width="56" height="56"', 'width="150" height="150"')}</div>
    <p>Hold the button until it fills.</p></div>
    <div class="foot"><button class="btn hold" id="hold"><i></i><span>Hold to open</span></button></div><div class="home"></div>`);
  const b = $('#hold', el); let t = null;
  const start = (e) => { e.preventDefault(); b.classList.add('holding'); t = setTimeout(() => { S.gate = true; b.classList.add('opened'); $('span', b).textContent = 'Open'; setTimeout(() => go(grownups), 250); }, 1100); };
  const stop = () => { if (!t) return; clearTimeout(t); t = null; if (!S.gate) { b.classList.remove('holding'); } };
  b.addEventListener('pointerdown', start); b.addEventListener('pointerup', stop); b.addEventListener('pointerleave', stop); b.addEventListener('pointercancel', stop);
}
function grownups(el) {
  if (!S.gate) return gate(el);
  el.appendChild(topbar('Grown-ups', () => S.onboarded ? go(home, 'left') : onboard1()));
  el.insertAdjacentHTML('beforeend', `<div class="body"><h1>Who's looking?</h1>
    <div class="choice who" id="p" style="background:var(--green-t)">${S.request === 'sent' ? '<i class="dot"></i>' : ''}<span class="grow">A parent</span></div>
    <div class="choice who" id="t" style="background:var(--blue-t)"><span class="grow">A teacher</span></div>
    <p>Grown-ups see habits, never the questions.</p></div><div class="home"></div>`);
  $('#p', el).onclick = () => go(parent); $('#t', el).onclick = () => go(teacher);
}
function parent(el) {
  el.appendChild(topbar('Grown-ups', () => go(grownups, 'left')));
  const req = S.request === 'sent' ? `<div class="card tint-coin req"><div class="rowline"><b style="font:600 22px var(--disp)">${S.name} asked for 5 coins</b></div><small>The jar is at ${S.coins}. Hints stay free either way.</small><div class="grid2" style="margin-top:6px"><button class="btn green" id="give" style="min-height:56px;font-size:19px">Give 5</button><button class="btn ghost" id="deny" style="min-height:56px;font-size:19px">Not this week</button></div></div>` : '';
  el.insertAdjacentHTML('beforeend', `<div class="body"><h1>A parent</h1>${req}
    <div class="card tint-green"><small>Coins every Monday</small><div class="stepper"><button id="minus">−</button><div class="v">${coin(40)}<span id="al">${S.allowance}</span></div><button id="plus">+</button></div><small>An answer costs 5. Hints are always free. Changes start next Monday.</small></div>
    <div class="card"><small>${S.name} this week</small><p class="ink" style="font-size:20px">${weekSentence(S.name)}</p>${[['Hints', S.hints], ['Answers bought', S.answers], ['Robo slips caught', S.catches], ['Tries before asking', S.tries]].map(([k, v]) => `<div class="rowline"><span>${k}</span><b>${v}</b></div>`).join('')}</div></div>
    <div class="foot"><button class="btn green" id="save">Save</button></div><div class="home"></div>`);
  $('#minus', el).onclick = () => { S.allowance = Math.max(4, S.allowance - 1); $('#al', el).textContent = S.allowance; }; $('#plus', el).onclick = () => { S.allowance = Math.min(20, S.allowance + 1); $('#al', el).textContent = S.allowance; };
  const settle = (msg) => { toast(msg); const r = $('.req', el); r.style.transition = 'opacity .3s, transform .3s'; r.style.opacity = '0'; r.style.transform = 'scale(.96)'; setTimeout(() => r.remove(), 320); };
  const give = $('#give', el); if (give) give.onclick = () => { S.request = 'given'; S.coins += 5; settle(`${S.name} has 5 more coins.`); };
  const deny = $('#deny', el); if (deny) deny.onclick = () => { S.request = 'no'; settle('Okay. Hints are still free.'); };
  $('#save', el).onclick = () => { toast('Saved'); setTimeout(() => go(S.onboarded ? home : grownups, 'left'), 500); };
}
const ASSIGN = [{ q: '3/4 + 1/8 = ?', sub: 'Math', key: 'build', fixed: true }, { q: '2/3 − 1/6 = ?', sub: 'Math', key: 'lock', fixed: true }, { q: '5/6 − 1/3 = ?', sub: 'Math', key: 'coins' }];
function teacher(el, tab = 'class') {
  const T = (k, l) => `<button class="${tab === k ? 'on' : ''}" data-t="${k}">${l}</button>`;
  const roster = [['Ava', 7, 1, 5], ['Ben', 4, 3, 2], ['Dana', 9, 0, 6], ['Eli', 5, 2, 3], ['Jo', 6, 1, 4], [S.name, S.hints, S.answers, S.catches]].sort((a, b) => a[0].localeCompare(b[0]));
  const body = tab === 'class' ? `<h1>Room 12</h1><p class="ink">This week the class asked for hints 4 times more than answers.</p>
      <div class="stats"><div class="stat" style="background:var(--green-t)"><b>84</b><small>hints</small></div><div class="stat" style="background:var(--coin-t)"><b>21</b><small>answers bought</small></div><div class="stat" style="background:var(--orange-t)"><b>63</b><small>Robo slips caught</small></div><div class="stat" style="background:var(--sand)"><b>2.4</b><small>tries before asking</small></div></div>
      <div class="say">${robo('happy', 72)}<div class="bubble" style="font-size:18px">Every student has the same four numbers. Nobody is ranked.</div></div>`
    : tab === 'students' ? `<div class="rowline"><h1>Students</h1><span class="tag">A to Z</span></div>
      <div class="rows">${roster.map(([n, a, b, c]) => `<div class="row" style="cursor:default;${n === S.name ? 'box-shadow:inset 0 0 0 2.5px var(--ink)' : ''}"><span class="grow">${n}</span>${[[a, 'hints'], [b, 'answers'], [c, 'caught']].map(([v, l]) => `<span style="display:flex;flex-direction:column;align-items:center;width:52px"><b style="font:600 20px var(--disp)">${v}</b><small style="font-size:11px">${l}</small></span>`).join('')}</div>`).join('')}</div><small style="text-align:center">Same numbers for everyone. No ranking.</small>`
    : `<h1>Tomorrow</h1><p>Tap a problem to allow or block buying the answer.</p>
      <div class="rows" id="assign">${ASSIGN.map((a, i) => { const only = a.fixed || S.hintsOnly[a.key]; return `<div class="row ${a.fixed ? 'fixed' : ''}" data-i="${i}"><span class="grow" style="display:flex;flex-direction:column"><b>${a.q}</b><small>${a.sub}</small></span><span class="pill ${only ? 'off' : 'free'}">${only ? 'Hints only' : 'Answer allowed'}</span></div>`; }).join('')}</div>
      <div class="say">${robo('happy', 56)}<div class="bubble" style="font-size:16px">Robo checks every problem after help. You can't turn that off.</div></div>`;
  el.appendChild(topbar('A teacher', () => go(grownups, 'left')));
  el.insertAdjacentHTML('beforeend', `<div class="body">${body}</div><div class="tabs">${T('class', 'Class')}${T('students', 'Students')}${T('assign', 'Assign')}</div><div class="home"></div>`);
  el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => go(e => teacher(e, b.dataset.t), 'fade'));
  el.querySelectorAll('#assign .row').forEach(r => r.onclick = () => {
    const a = ASSIGN[+r.dataset.i];
    if (a.fixed) { toast('That one is always hints only.'); return; }
    S.hintsOnly[a.key] = !S.hintsOnly[a.key]; const only = S.hintsOnly[a.key];
    const p = $('.pill', r); p.className = `pill ${only ? 'off' : 'free'}`; p.textContent = only ? 'Hints only' : 'Answer allowed'; p.classList.add('pop'); setTimeout(() => p.classList.remove('pop'), 400);
    toast(only ? `${S.name} can't buy that answer tomorrow.` : 'Buying the answer is allowed again.');
  });
}

// ---------- boot ----------
const params = new URLSearchParams(location.search);
if (params.has('coins')) S.coins = Math.max(0, Math.min(20, +params.get('coins') || 0));   // ?coins=3 to test the empty jar
if (params.has('home')) { S.onboarded = true; go(home, 'fade'); } else onboard1();
window.HH = { S, go, home, ACT, grownups, parent, teacher, recap };
