{
const CATEGORIES = ['Distance', 'Cost', 'Weather', 'Beauty', 'Special places'];
const START_ROWS = 5;
const STORE = 'travel-destination';
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- small helpers ---------- */
function el(tag, props = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in e ? e[k] = v : e.setAttribute(k, v);
  e.append(...children);
  return e;
}
const button = (text, onclick, className = '') => el('button', { type: 'button', textContent: text, onclick, className });
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const roundToHalf = n => Math.round(n * 2) / 2;
const sum = list => list.reduce((a, b) => a + b, 0);

/* ---------- finding flags ---------- */
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^the /, '').replace(/^st /, 'saint ');
const codes = new Map();
for (const [code, name] of COUNTRIES) codes.set(norm(name), code);
for (const [code, names] of Object.entries(ALIASES)) for (const n of names) codes.set(norm(n), code);
// Also understand country names in the languages this browser is set to
for (const lang of navigator.languages || []) try {
  const local = new Intl.DisplayNames([lang], { type: 'region' });
  for (const [code] of COUNTRIES) if (code.length === 2) {
    const n = norm(local.of(code.toUpperCase()));
    if (n && !codes.has(n)) codes.set(n, code);
  }
} catch { /* language not supported */ }
const flagOf = name => codes.get(norm(name));

// Draws the flag undistorted, and continues its left and right edges to fill the wide box
const images = new Map();
function flagImage(code) {
  if (!images.has(code)) images.set(code, new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => { images.delete(code); no(); };
    img.src = `flags/${code}.svg`;
  }));
  return images.get(code);
}
async function drawFlag(view, code) {
  const { canvas, country } = view, scale = Math.min(devicePixelRatio || 1, 3);
  const W = Math.round(country.clientWidth * scale), H = Math.round(country.clientHeight * scale);
  const drawing = `${code} ${W} ${H}`;
  if (!code || !W || view.drawing === drawing) return;
  view.drawing = drawing;
  const img = await flagImage(code).catch(() => null);
  if (view.drawing !== drawing) return;   // the name or the size changed meanwhile
  if (!img) { view.drawing = ''; return; }
  const w = Math.round(H * 4 / 3), x = W - w - Math.round(56 * scale);
  const flat = el('canvas', { width: w, height: H });
  flat.getContext('2d').drawImage(img, 0, 0, w, H);
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  if (code === 'np') {   // Nepal's flag is not a rectangle, so its edges can't be continued
    g.fillStyle = '#fff';
    g.fillRect(0, 0, W, H);
  } else {
    g.drawImage(flat, 1, 0, 1, H, 0, 0, x + 1, H);
    g.drawImage(flat, w - 2, 0, 1, H, x + w - 1, 0, W - x - w + 1, H);
  }
  g.drawImage(flat, x, 0);
  // soft folds, like cloth
  const folds = g.createLinearGradient(0, 0, W, H * .6);
  for (let i = 0; i <= 12; i++) folds.addColorStop(i / 12, i % 2 ? 'rgb(255 255 255 / .13)' : 'rgb(30 40 50 / .13)');
  g.fillStyle = folds;
  g.fillRect(0, 0, W, H);
}
const sizes = new ResizeObserver(() => { for (const [row, v] of views) drawFlag(v, flagOf(row.name)); });

/* ---------- state ---------- */
const newRow = () => ({ name: '', scores: CATEGORIES.map(() => null), out: false });
const blank = () => Array.from({ length: START_ROWS }, newRow);
let state = { mode: 'solo', people: 2, rows: blank() };
try {
  const s = JSON.parse(localStorage.getItem(STORE));
  if (s && Array.isArray(s.rows) && s.rows.length) state = s;
} catch { /* nothing saved */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* storage off */ } };

let winner = null;      // the row being celebrated
let tied = [];          // rows sharing the highest score
let locked = false;     // true while a result is showing
let note = '';          // one-off message under the table

const named = () => state.rows.filter(r => r.name.trim());
const inPlay = () => named().filter(r => !r.out);
const isFull = r => r.scores.every(n => n !== null);
const total = r => sum(r.scores);
const ready = () => inPlay().length > 0 && inPlay().every(isFull);

/* ---------- facts about distance, cost and weather ---------- */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const NAMES = new Map(COUNTRIES);
const nameOf = code => (/^(Netherlands|Philippines|Bahamas|Maldives|Gambia|Comoros|Seychelles|Azores|United |US |British |DR |.*(Islands|Republic|Territory|Region)$)/.test(NAMES.get(code)) ? 'the ' : '') + NAMES.get(code);

function kilometres([lat1, lon1], [lat2, lon2]) {
  const r = Math.PI / 180;
  const h = Math.sin((lat2 - lat1) * r / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lon2 - lon1) * r / 2) ** 2;
  const km = 2 * 6371 * Math.asin(Math.sqrt(h));
  return km < 100 ? Math.round(km) : Math.round(km / 10) * 10;
}

// Each returns { value, short, long }, or { long } when there is nothing to show, or { need } when a setting is missing
const FACT = [
  function distance(code) {
    if (!state.home) return { need: 'home' };
    if (code === state.home) return { long: 'This is where you’re travelling from.' };
    const from = FACTS[state.home], to = FACTS[code], km = kilometres(from.at, to.at), short = `${km.toLocaleString('en')} km`;
    return { value: km, short, long: `${short} from ${from.city} to ${to.city}, in a straight line.` };
  },
  function cost(code) {
    if (!state.home) return { need: 'home' };
    if (code === state.home) return { long: 'This is where you’re travelling from.' };
    const here = FACTS[state.home].price, there = FACTS[code].price;
    if (!there || !here) return { long: `The World Bank has no recent prices for ${nameOf(there ? state.home : code)}.` };
    const year = ['2025', '2024', '2021'].find(y => y in here && y in there);
    if (!year) return { long: 'There are no prices from the same year to compare.' };
    const percent = Math.round((there[year] / here[year] - 1) * 100), home = nameOf(state.home);
    const whole = FACTS[code].priceOf ? ` This is the figure for all of ${nameOf(FACTS[code].priceOf)}.` : '';
    return {
      value: percent, short: percent === 0 ? 'same' : `${percent > 0 ? '+' : '−'}${Math.abs(percent)}%`,
      extra: year === '2025' ? '' : `in ${year}`,
      long: (percent === 0 ? `Everyday prices were about the same as in ${home} in ${year}.`
        : `Everyday prices were ${Math.abs(percent)}% ${percent > 0 ? 'higher' : 'lower'} than in ${home} in ${year}.`) + whole,
    };
  },
  function weather(code) {
    if (!Number.isInteger(state.month)) return { need: 'month' };
    const { city, high, rain } = FACTS[code], m = state.month;
    if (!high) return { long: `There are no weather measurements for ${city}.` };
    const t = `${high[m]}°C`.replace('-', '−'), days = `${rain[m]} rainy ${rain[m] === 1 ? 'day' : 'days'}`;
    return { value: high[m], short: t, extra: days, long: `${t} on an average ${MONTHS[m]} afternoon around ${city}, with ${days} in the month.` };
  },
];
function factFor(row, c) {
  const code = flagOf(row.name);
  return !FACT[c] ? null : code ? FACT[c](code) : { long: 'There is no information for this name.' };
}

function fillSelect(select, first, choices, onpick) {
  select.append(new Option(first, ''), ...choices.map(([value, text]) => new Option(text, value)));
  select.onchange = () => { onpick(select.value); save(); paint(); };
  return select;
}
const makeSelect = {
  home: select => fillSelect(select, 'choose a country', COUNTRIES, v => { state.home = v; }),
  month: select => fillSelect(select, 'choose a month', MONTHS.map((m, i) => [i, m]), v => { state.month = v === '' ? null : +v; }),
};
makeSelect.home($('home'));
makeSelect.month($('month'));

// The facts shown while scoring: this country in words, then all countries side by side
function factPanel(row, c) {
  const fact = factFor(row, c);
  if (!fact) return '';
  if (fact.need) {
    const select = makeSelect[fact.need](el('select', { id: 'ask-setting' })), pick = select.onchange;
    select.onchange = () => { pick(); drawAsk(); };
    return el('div', { className: 'facts' }, el('label', { htmlFor: 'ask-setting', textContent: fact.need === 'home' ? 'Where are you travelling from?' : 'When are you travelling?' }), select);
  }
  const all = inPlay().map(r => [r, factFor(r, c)]).filter(([, f]) => f.short).sort((a, b) => a[1].value - b[1].value);
  const panel = el('div', { className: 'facts' }, el('strong', { textContent: fact.long }));
  if (all.length > 1) panel.append(el('ul', {}, ...all.map(([r, f]) =>
    el('li', { className: r === row ? 'this' : '' }, el('span', { textContent: r.name.trim() }), el('span', { textContent: f.extra ? `${f.short}, ${f.extra}` : f.short })))));
  return panel;
}

/* ---------- the table ---------- */
$('head').append(...['Country', ...CATEGORIES, 'Total'].map(t => el('div', { role: 'columnheader', textContent: t })));
const views = new Map();   // row -> its elements

function build() {
  sizes.disconnect();
  views.clear();
  $('rows').replaceChildren(...state.rows.map(row => {
    const input = el('input', { placeholder: 'Country name', size: 1, autocomplete: 'off', spellcheck: false, role: 'combobox', 'aria-label': 'Country name', 'aria-controls': 'suggest', 'aria-expanded': 'false' });
    input.value = row.name;
    input.oninput = () => { row.name = input.value; note = ''; save(); paint(); suggest(row, input); };
    input.onkeydown = e => nameKeys(e, row, input);
    input.onblur = closeSuggest;
    const side = button('×', () => row.out ? putBack(row) : removeRow(row));
    const canvas = el('canvas', { 'aria-hidden': 'true' });
    const label = el('div', { className: 'name' }, input);
    const country = el('div', { className: 'country', role: 'rowheader' }, canvas, label, side);
    country.onclick = e => { if (e.target !== side) input.focus(); };
    sizes.observe(country);
    const scores = CATEGORIES.map((cat, c) => {
      const b = el('button', { type: 'button', className: 'score', 'data-l': cat, role: 'cell' }, el('span', { className: 'n' }), el('span', { className: 'fact' }));
      b.onclick = () => openBox(row, c);
      b.onkeydown = e => scoreKeys(e, row, c);
      return b;
    });
    const tot = el('div', { className: 'total', role: 'cell', 'data-l': 'Total' }, el('span', { className: 'n' }));
    const root = el('div', { className: 'row', role: 'row' }, country, ...scores, tot);
    views.set(row, { root, input, side, country, canvas, label, scores, tot });
    return root;
  }));
  paint();
}

function paint() {
  for (const [row, v] of views) {
    const name = row.name.trim(), code = flagOf(name);
    v.root.className = 'row';
    v.root.classList.toggle('named', !!name);
    v.root.classList.toggle('flag', !!code);
    v.root.classList.toggle('out', row.out);
    const best = winner ? row === winner : tied.includes(row);
    v.root.classList.toggle('win', locked && best);
    v.root.classList.toggle('lose', locked && !best);
    v.label.dataset.name = row.name || 'Country name';
    v.label.classList.toggle('long', row.name.length > 15);
    drawFlag(v, code);
    v.input.disabled = locked || row.out;
    v.side.textContent = row.out ? 'Put back' : '×';
    v.side.setAttribute('aria-label', `${row.out ? 'Put back' : 'Remove'} ${name || 'empty row'}`);
    v.scores.forEach((b, c) => {
      const fact = name && factFor(row, c)?.short || '';
      b.firstChild.textContent = row.scores[c] ?? '';
      b.lastChild.textContent = fact;
      b.disabled = locked || row.out;
      b.setAttribute('aria-label', `${name || 'No country yet'}, ${CATEGORIES[c]}: ${row.scores[c] ?? 'empty'}${fact && ` (${fact})`}`);
    });
    v.tot.firstChild.textContent = name && isFull(row) ? total(row) : '';
  }
  $('board').classList.toggle('locked', locked);
  $('tools').hidden = locked;
  $('settings').inert = $('trip').inert = locked;
  $('home').value = state.home || '';
  $('month').value = state.month ?? '';
  $('trip-hint').hidden = !!state.home && Number.isInteger(state.month);
  $('mode-solo').checked = state.mode === 'solo';
  $('mode-vote').checked = state.mode === 'vote';
  $('people-box').hidden = state.mode !== 'vote';
  if (document.activeElement !== $('people')) $('people').value = state.people;

  const left = sum(inPlay().map(r => r.scores.filter(n => n === null).length));
  $('show').disabled = !ready();
  $('show').textContent = state.rows.some(r => r.out) ? 'Show the next one' : 'Show the winner';
  $('status').textContent = note
    || (!named().length ? 'Start by writing a country name.'
      : !inPlay().length ? 'Every country is crossed off. Add another or put one back.'
      : left ? `${left} ${left === 1 ? 'box' : 'boxes'} left to fill in`
      : 'Everything is filled in.');
}

function addRow() {
  const row = newRow();
  state.rows.push(row);
  save(); build();
  views.get(row).input.focus();
}
function removeRow(row) {
  state.rows = state.rows.filter(r => r !== row);
  if (!state.rows.length) state.rows.push(newRow());
  save(); build();
}
function putBack(row) { row.out = false; note = ''; save(); paint(); }

/* ---------- country name suggestions ---------- */
let options = [], picked = -1, suggestFor = null;
function suggest(row, input) {
  const q = norm(input.value);
  const hits = q ? COUNTRIES.filter(([, n]) => ` ${norm(n)}`.includes(` ${q}`)) : [];
  // names that start with what was typed come first
  hits.sort((a, b) => norm(b[1]).startsWith(q) - norm(a[1]).startsWith(q));
  options = hits.slice(0, 6);
  picked = -1;
  if (!options.length || (options.length === 1 && norm(options[0][1]) === q)) return closeSuggest();
  suggestFor = { row, input };
  $('suggest').replaceChildren(...options.map(([code, name], i) =>
    el('li', { id: `option-${i}`, role: 'option', onmousedown: e => { e.preventDefault(); choose(i); } },
      el('img', { src: `flags/${code}.svg`, alt: '' }), name)));
  const box = input.closest('.country').getBoundingClientRect();
  Object.assign($('suggest').style, { left: `${box.left + scrollX}px`, top: `${box.bottom + scrollY}px`, width: `${box.width}px` });
  $('suggest').hidden = false;
  input.setAttribute('aria-expanded', 'true');
}
function closeSuggest() {
  $('suggest').hidden = true;
  options = [];
  suggestFor?.input.setAttribute('aria-expanded', 'false');
  suggestFor?.input.removeAttribute('aria-activedescendant');
}
function choose(i) {
  const { row, input } = suggestFor;
  row.name = input.value = options[i][1];
  closeSuggest(); save(); paint();
}
function nameKeys(e, row, input) {
  if (options.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault();
    picked = (picked + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
    [...$('suggest').children].forEach((li, i) => li.setAttribute('aria-selected', i === picked));
    input.setAttribute('aria-activedescendant', `option-${picked}`);
  } else if (e.key === 'Escape') closeSuggest();
  else if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault();
    if (options.length && picked >= 0) choose(picked);
    closeSuggest();
    if (!row.name.trim()) return;
    const next = state.rows[state.rows.indexOf(row) + 1];
    next ? views.get(next).input.focus() : addRow();
  }
}

/* ---------- filling in boxes ---------- */
function setScore(row, c, n) {
  row.scores[c] = n;
  note = '';
  save(); paint();
}
function nextEmpty(row, c) {
  const boxes = inPlay().flatMap(r => CATEGORIES.map((_, i) => [r, i]));
  const at = boxes.findIndex(([r, i]) => r === row && i === c);
  return [...boxes.slice(at + 1), ...boxes.slice(0, at)].find(([r, i]) => r.scores[i] === null);
}
// Reveal by itself once everything is filled in (one lone country is not a choice yet)
function revealIfDone() { if (!locked && ready() && named().length > 1) reveal(); }

function scoreKeys(e, row, c) {
  if (state.mode !== 'solo' || !row.name.trim() || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-5]$/.test(e.key)) {
    e.preventDefault();
    setScore(row, c, +e.key);
    const next = nextEmpty(row, c);
    next ? views.get(next[0]).scores[next[1]].focus() : revealIfDone();
  } else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); setScore(row, c, null); }
}

let ask = null;   // { row, c, votes, scored }
function openBox(row, c) {
  if (!row.name.trim()) return views.get(row).input.focus();
  ask = { row, c, votes: [], scored: false };
  drawAsk();
  if (!$('ask').open) $('ask').showModal();
}
function drawAsk() {
  const { row, c, votes } = ask, voting = state.mode === 'vote', people = state.people;
  $('ask-title').textContent = `${row.name.trim()}: ${CATEGORIES[c].toLowerCase()}`;
  const body = $('ask-body'), after = el('div', { className: 'after' });

  if (voting && votes.length === people) {
    const average = roundToHalf(sum(votes) / people);
    setScore(row, c, average);
    ask.scored = true;
    const next = nextEmpty(row, c);
    if (next) after.append(button('Next box', () => openBox(...next), 'gold'));
    after.append(button(next ? 'Back to the list' : 'Done', () => $('ask').close(), next ? '' : 'gold'));
    body.replaceChildren(el('p', { textContent: people > 1 ? 'Everyone has voted. The average is' : 'Your score is' }),
      el('div', { className: 'average', textContent: average }), after);
    after.firstChild.focus();
    return;
  }

  const drawn = performance.now();
  const pick = n => {
    if (voting && votes.length && performance.now() - drawn < 300) return;   // a double tap must not vote for the next person
    if (voting) { votes.push(n); drawAsk(); }
    else { setScore(row, c, n); $('ask').close(); }
  };
  const picks = el('div', { className: 'picks' }, ...[1, 2, 3, 4, 5].map(n => {
    const b = button(n, () => pick(n));
    if (!voting) b.setAttribute('aria-pressed', row.scores[c] === n);
    return b;
  }));
  if (voting && votes.length) after.append(button('Undo the last vote', () => { votes.pop(); drawAsk(); }));
  if (!votes.length && row.scores[c] !== null) after.append(button('Empty this box', () => { setScore(row, c, null); $('ask').close(); }));
  const who = !voting ? 'What do you think?'
    : votes.length ? `Pass it on to person ${votes.length + 1} of ${people}`
    : `Person 1 of ${people}, your turn`;
  body.replaceChildren(el('p', { textContent: who, 'aria-live': 'polite' }), factPanel(row, c), picks,
    el('div', { className: 'ends' }, el('span', { textContent: 'Horrible' }), el('span', { textContent: 'Great' })), after);
  picks.firstChild.focus();
}
$('ask').onkeydown = e => {
  if (/^[1-5]$/.test(e.key) && e.target.tagName !== 'SELECT') $('ask-body').querySelectorAll('.picks button')[e.key - 1]?.click();
};
$('ask').onclick = e => { if (e.target === $('ask') && !ask.votes.length) $('ask').close(); };
$('ask').onclose = () => { views.get(ask.row)?.scores[ask.c].focus(); revealIfDone(); };
$('ask-close').onclick = () => $('ask').close();

/* ---------- the result ---------- */
function reveal() {
  if (!ready()) return;
  const best = Math.max(...inPlay().map(total));
  tied = inPlay().filter(r => total(r) === best);
  winner = tied.length === 1 ? tied[0] : null;
  locked = true;
  showResult();
}
function showResult() {
  paint();
  const no = 'No, I don’t like this one';
  $('result-intro').textContent = winner ? 'And your country is…' : 'It’s a tie! Which one will it be?';
  $('result-name').textContent = winner ? `${winner.name.trim().toUpperCase()}!!!` : '';
  $('result-name').hidden = !winner;
  $('result-buttons').replaceChildren(...(winner
    ? [button('Yes, let’s go!', accept, 'gold'), button(no, reject)]
    : tied.map(r => button(r.name.trim(), () => { winner = r; showResult(); }, 'gold'))),
    button('Change the scores', backToList));
  $('result').hidden = false;
  if (winner) $('result-name').focus({ preventScroll: true });
  views.get(winner || tied[0]).root.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
}
function backToList() {
  locked = false; winner = null; tied = [];
  $('result').hidden = true;
  paint();
}
function reject() {
  winner.out = true;
  note = '';
  save(); backToList();
}
async function accept() {
  const name = winner.name.trim();
  $('result-intro').textContent = 'Have a wonderful trip to';
  $('result-buttons').replaceChildren();
  if (!calm.matches) await Promise.all([confetti(), fly()]);
  for (const r of state.rows) { r.scores.fill(null); r.out = false; }
  note = `You chose ${name}! The table is ready for a new decision.`;
  save(); backToList();
  $('board').classList.remove('flying');
  $('sky').replaceChildren();
}

/* ---------- confetti and the plane ---------- */
const animate = (ms, draw) => new Promise(done => {
  const start = performance.now();
  requestAnimationFrame(function step(now) {
    const t = clamp((now - start) / ms, 0, 1);
    draw(t, now - start);
    t < 1 ? requestAnimationFrame(step) : done();
  });
});

function confetti() {
  const W = innerWidth, H = innerHeight, scale = Math.min(devicePixelRatio || 1, 2);
  const canvas = el('canvas', { width: W * scale, height: H * scale });
  canvas.style.cssText = 'width:100%;height:100%';
  $('sky').append(canvas);
  const g = canvas.getContext('2d');
  const colors = ['#e3b23c', '#fbe6a2', '#ffffff', '#6fb9ea', '#343a40'];
  const bits = Array.from({ length: clamp(W / 5, 90, 240) | 0 }, (_, i) => ({
    x: Math.random() * W, y: -20 - Math.random() * H * 1.1, fall: H * (.36 + Math.random() * .2),
    size: 7 + Math.random() * 8, sway: 15 + Math.random() * 30, spin: 1 + Math.random() * 4, color: colors[i % colors.length],
  }));
  return animate(6000, (t, ms) => {
    const s = ms / 1000;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, W, H);
    g.globalAlpha = clamp((1 - t) * 6, 0, 1);
    for (const b of bits) {
      g.save();
      g.translate(b.x + Math.sin(s * 2 + b.y) * b.sway, b.y + b.fall * s);
      g.rotate(s * b.spin);
      g.scale(1, Math.cos(s * b.spin * 2));
      g.fillStyle = b.color;
      g.fillRect(-b.size / 2, -b.size / 3, b.size, b.size / 1.5);
      g.restore();
    }
  });
}

const PLANE = `<svg viewBox="0 0 900 330" width="100%" style="display:block">
  <defs>
    <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f4f9fd"/><stop offset="1" stop-color="#b9cfdf"/></linearGradient>
    <linearGradient id="wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f1f7"/><stop offset="1" stop-color="#93a6b4"/></linearGradient>
    <clipPath id="body"><path d="M30 128C120 118 200 112 300 112H740C810 112 868 142 884 172C878 198 820 216 740 216H330C210 214 100 176 30 146Z"/></clipPath>
  </defs>
  <path d="M470 124L390 40H424L570 124Z" fill="#a9bac7" stroke="#343a40" stroke-width="3" stroke-linejoin="round"/>
  <path d="M42 134L18 14H78L188 124Z" fill="#6fb9ea" stroke="#343a40" stroke-width="3" stroke-linejoin="round"/>
  <path d="M27 58H118L148 86H33Z" fill="#e3b23c"/>
  <g clip-path="url(#body)"><path d="M0 100H900V230H0Z" fill="url(#hull)"/><path d="M0 184C200 176 600 182 900 176V190C600 196 300 192 0 200Z" fill="#e3b23c"/><path d="M0 200C300 192 600 196 900 190V240H0Z" fill="#6fb9ea"/></g>
  <path d="M30 128C120 118 200 112 300 112H740C810 112 868 142 884 172C878 198 820 216 740 216H330C210 214 100 176 30 146Z" fill="none" stroke="#343a40" stroke-width="3"/>
  <path d="M806 134L842 150C848 153 850 157 846 158L806 156Z" fill="#343a40"/>
  <g fill="#343a40">${Array.from({ length: 24 }, (_, i) => i === 11 ? '' : `<rect x="${238 + i * 22}" y="140" width="11" height="16" rx="5"/>`).join('')}</g>
  <rect x="775" y="134" width="19" height="42" rx="4" fill="none" stroke="#343a40" stroke-width="2"/>
  <rect x="186" y="134" width="18" height="40" rx="4" fill="none" stroke="#343a40" stroke-width="2"/>
  <path d="M50 142L4 176H48L150 152Z" fill="url(#wing)" stroke="#343a40" stroke-width="3" stroke-linejoin="round"/>
  <path d="M442 226H524C540 230 544 262 524 268H442C428 260 428 234 442 226Z" fill="#fff" stroke="#343a40" stroke-width="3"/>
  <ellipse cx="526" cy="247" rx="9" ry="20" fill="#343a40"/>
  <path d="M400 192H560C540 214 400 300 300 316H262C300 280 360 220 400 192Z" fill="url(#wing)" stroke="#343a40" stroke-width="3" stroke-linejoin="round"/>
</svg>`;

// The plane crosses the screen; each number it passes is swept into a trail behind it.
function fly() {
  const W = innerWidth, H = innerHeight, width = clamp(W * .8, 420, 900), height = width * 330 / 900;
  const table = $('board').getBoundingClientRect();
  const visibleTop = Math.max(table.top, 0), visibleBottom = Math.min(table.bottom, H);
  const middle = clamp((visibleTop + visibleBottom) / 2, height / 2, H - height / 2);

  const numbers = [...$('rows').querySelectorAll('.n')].filter(e => e.textContent).map(e => {
    const r = e.getBoundingClientRect(), clone = el('b', { textContent: e.textContent });
    $('sky').append(clone);
    return { clone, x: r.left + r.width / 2 - 8, y: r.top + r.height / 2 - 12 };
  }).sort((a, b) => b.x - a.x);
  const gap = Math.min(26, 700 / (numbers.length || 1)), trail = numbers.length * gap;
  $('board').classList.add('flying');

  const plane = el('div', { innerHTML: PLANE });
  plane.style.width = `${width}px`;
  $('sky').append(plane);

  const from = -width - 40, to = W + trail + 80;
  return animate(clamp((to - from) * 2.6, 5000, 7500), (t, ms) => {
    const x = from + (to - from) * t, bob = Math.sin(ms / 500) * 8;
    plane.style.transform = `translate(${x}px,${middle - height / 2 + bob}px) rotate(-2deg)`;
    numbers.forEach((n, i) => {
      const p = clamp((x + width * .4 - n.x) / (width * .6), 0, 1), k = p * p * (3 - 2 * p);
      const tx = x - 30 - i * gap, ty = middle - 10 + Math.sin(ms / 220 - i * .5) * 22;
      n.clone.style.transform = `translate(${n.x + (tx - n.x) * k}px,${n.y + (ty - n.y) * k}px) rotate(${Math.sin(ms / 200 + i) * 20 * k}deg)`;
    });
  });
}

/* ---------- buttons ---------- */
$('settings').onsubmit = e => e.preventDefault();
for (const m of ['solo', 'vote']) $(`mode-${m}`).onchange = () => { state.mode = m; save(); paint(); };
function setPeople(n) { state.people = clamp(Math.round(n) || 1, 1, 99); save(); }
$('people').oninput = e => { if (+e.target.value) setPeople(+e.target.value); };
$('people').onblur = e => { e.target.value = state.people; };
$('fewer').onclick = () => { setPeople(state.people - 1); paint(); };
$('more').onclick = () => { setPeople(state.people + 1); paint(); };
$('add').onclick = addRow;
$('show').onclick = reveal;
let sure = 0;
$('reset').onclick = () => {
  clearTimeout(sure);
  if (sure) {
    sure = 0; $('reset').textContent = 'Start over';
    state.rows = blank(); note = '';
    save(); build();
  } else {
    $('reset').textContent = 'Really erase everything?';
    sure = setTimeout(() => { sure = 0; $('reset').textContent = 'Start over'; }, 4000);
  }
};
addEventListener('keydown', e => {
  if (e.key === 'Escape' && locked && $('result-buttons').children.length) backToList();
});

/* ---------- installing on a phone ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
let installer = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; $('install').hidden = false; });
addEventListener('appinstalled', () => { $('install').hidden = true; });
$('install').onclick = () => { installer?.prompt(); installer = null; $('install').hidden = true; };

build();
}
