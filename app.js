{
const CATEGORIES = ['Distance', 'Cost', 'Weather', 'Beauty', 'Special places'];
const ICONS = [
  '<circle cx="6" cy="23" r="3"/><path d="M9 23h9a5 5 0 0 0 0-10h-6a4.5 4.5 0 0 1 0-9h7M17 1l4 3-4 3"/>',
  '<circle cx="15" cy="15" r="12"/><path d="M19.5 10.500a6 6 0 1 0 0 9M7.5 13.500h8M7.5 17h7"/>',
  '<circle cx="11" cy="10" r="5"/><path d="M11 1v1M2 10h1M4.6 3.6l.8.8M17.4 3.6l-.8.8M10 25h12a4.5 4.5 0 0 0 .5-9 6.5 6.5 0 0 0-12.3 1.200A4 4 0 0 0 10 25z"/>',
  '<path d="M1 25l9-15 5 8 3.5-5L28 25z"/><circle cx="21" cy="6" r="3"/>',
  '<path d="M15 28C8 20 5 16 5 11.500a10 10 0 0 1 20 0C25 16 22 20 15 28z"/><path d="M15 7l1.5 3 3.3.5-2.4 2.3.6 3.200-3-1.5-3 1.5.6-3.200-2.4-2.3 3.3-.5z"/>',
];
const icon = c => `<svg viewBox="0 0 30 30">${ICONS[c]}</svg>`;
const START_ROWS = 4;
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
// A city's code is "@" and its name. Its facts, places and landscapes are stored under that code.
const SIGNS = Array.from({ length: 92 }, (_, i) => String.fromCharCode(35 + i)).filter(s => !'\\`|$'.includes(s)).join('');
const cities = CITIES.split('\n').map(line => {
  const [name, place, lat, lon, signs = '', others = ''] = line.split('|'), [country, kind] = place.split('~'), code = `@${name}`, n = [...signs].map(s => SIGNS.indexOf(s));
  FACTS[code] = { city: name, country, kind, at: [+lat, +lon], high: signs && n.slice(0, 12).map(t => t - 40), rain: n.slice(12) };
  return { name, code, country, keys: [name, ...others.split(';').filter(Boolean)].map(norm) };
});
for (const { code, keys } of cities) for (const k of keys) if (!codes.has(k)) codes.set(k, code);
const codeOf = name => codes.get(norm(name));
const countryOf = code => FACTS[code]?.country ?? code;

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
const nameOf = code => (/^(Netherlands|Philippines|Bahamas|Maldives|Gambia|Comoros|Seychelles|Azores|United |US |British |DR |.*(Islands|Republic|Territory|Region)$)/.test(NAMES.get(code)) ? 'the ' : '') + (NAMES.get(code) ?? FACTS[code].city);

function kilometres([lat1, lon1], [lat2, lon2]) {
  const r = Math.PI / 180;
  const h = Math.sin((lat2 - lat1) * r / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lon2 - lon1) * r / 2) ** 2;
  const km = 2 * 6371 * Math.asin(Math.sqrt(h));
  return km < 100 ? Math.round(km) : Math.round(km / 10) * 10;
}

// Each returns { value, short, long } or { short, panel }, or { long } when there is nothing to show, or { need } when a setting is missing
const FACT = [
  function distance(code) {
    if (!state.home) return { need: 'home' };
    if (code === state.home) return { long: 'This is where you’re travelling from.' };
    const from = FACTS[state.home], to = FACTS[code], km = kilometres(from.at, to.at);
    if (!km) return { long: `This is where you’re travelling from.` };
    const short = `${km.toLocaleString('en')} km`;
    return { value: km, short, long: `${short} from ${from.city} to ${to.city}, in a straight line.` };
  },
  function cost(code) {
    if (!state.home) return { need: 'home' };
    if (code === state.home) return { long: 'This is where you’re travelling from.' };
    const country = countryOf(code), isCity = country !== code;
    if (country === state.home) return { value: 0, short: 'same', long: `${nameOf(code)} is in the country you’re travelling from, and there are no separate prices for places within a country.` };
    const here = FACTS[state.home].price, there = FACTS[country].price;
    if (!there || !here) return { long: `The World Bank has no recent prices for ${nameOf(there ? state.home : country)}.` };
    const year = ['2025', '2024', '2021'].find(y => y in here && y in there);
    if (!year) return { long: 'There are no prices from the same year to compare.' };
    const percent = Math.round((there[year] / here[year] - 1) * 100), home = nameOf(state.home);
    const area = FACTS[country].priceOf ?? (isCity && country);
    const whole = area ? ` This is the figure for all of ${nameOf(area)}.${isCity ? ' Prices can differ within a country.' : ''}` : '';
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
    return { value: high[m], rain: rain[m], short: t, extra: days, long: `${t} on an average ${MONTHS[m]} afternoon around ${city}, with ${days} in the month.` };
  },
  function beauty(code) {
    if (!LANDSCAPES[code]) {
      const country = countryOf(code);
      return { short: '', panel: () => [
        el('strong', { textContent: `Main landscapes of ${nameOf(country)}` }),
        el('ul', { className: 'views' }, ...LANDSCAPES[country].map(([text]) => el('li', { textContent: text }))),
        el('div', { className: 'advice', textContent: `We have no separate list for ${nameOf(code)}.` }),
      ] };
    }
    return { short: 'scenery', kinds: LANDSCAPES[code].map(([, kinds]) => kinds), panel: () => [
      el('strong', { textContent: countryOf(code) === code || FACTS[code].kind ? 'Main landscapes' : `Landscapes in and around ${nameOf(code)}` }),
      el('ul', { className: 'views' }, ...LANDSCAPES[code].map(([text, kinds]) => el('li', { textContent: text, className: state.advise && isLiked(3, kinds) ? 'liked' : '' }))),
    ] };
  },
  function special(code) {
    const places = PLACES[code];
    if (!places) {
      const search = `${FACTS[code].city.split(',')[0]} ${NAMES.get(countryOf(code))}`;
      return { short: '', panel: () => [
        el('strong', { textContent: `We have no ideas for ${nameOf(code)} yet.` }),
        el('a', { href: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(search)}`, target: '_blank', rel: 'noopener', textContent: 'Look it up on Wikipedia' }),
      ] };
    }
    return { short: `${places.length} ${places.length === 1 ? 'idea' : 'ideas'}`, kinds: places.map(p => p[4]), panel: () => [
      el('strong', { textContent: 'Some places to see' }),
      el('ul', { className: 'places' }, ...places.map(([name, page, about, heritage, kinds]) => el('li', { className: state.advise && isLiked(4, kinds) ? 'liked' : '' },
        el('a', { href: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.replaceAll(' ', '_'))}`, target: '_blank', rel: 'noopener', textContent: name }),
        heritage ? el('b', { textContent: 'World Heritage' }) : '',
        about ? el('span', { textContent: about }) : ''))),
    ] };
  },
];
function factFor(row, c) {
  const code = codeOf(row.name);
  return !FACT[c] ? null : code ? FACT[c](code) : { long: 'There is no information for this name.' };
}

const landLabel = code => FACTS[code].kind ? `${FACTS[code].kind} in ${nameOf(countryOf(code))}` : FACTS[code].city.includes(', ') ? '' : NAMES.get(countryOf(code));   // "Valencia, Venezuela" already says it

/* ---------- suggested scores ---------- */
// What people can say they like, per category. The letters are the kinds in places.js.
const TASTES = {
  2: { h: 'Hot', w: 'Warm', c: 'Cool', s: 'Cold and snow', r: 'Rain is fine' },
  3: { m: 'Mountains and canyons', b: 'Beaches and coast', f: 'Forests', w: 'Lakes and rivers', d: 'Deserts and savanna', g: 'Green hills and fields' },
  4: { n: 'Nature', o: 'Old towns', c: 'Castles and ruins', r: 'Religious buildings', u: 'Museums', l: 'Landmarks' },
};
const likes = c => state.likes?.[c] ?? '';
const isLiked = (c, kinds) => [...kinds].some(k => likes(c).includes(k));
function likeBoxes(c, onpick) {
  return el('div', { className: 'likes', role: 'group', 'aria-label': `What do you like? ${CATEGORIES[c]}` }, ...Object.entries(TASTES[c]).map(([k, name]) => {
    const box = el('input', { type: 'checkbox', checked: likes(c).includes(k) });
    box.dataset.kind = k;
    box.onchange = () => {
      state.likes = { ...state.likes, [c]: likes(c).replace(k, '') + (box.checked ? k : '') };
      filled = [];
      save(); paint(); onpick?.();
    };
    return el('label', {}, box, el('span', { textContent: name }));
  }));
}
const inWords = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
// No match is a middling 3, not a 1: the short lists can't show everything a country has.
function tasteAdvice(c, kinds) {
  if (!likes(c)) return null;
  const n = kinds.filter(k => isLiked(c, k)).length;
  if (!n) return [3, 'nothing listed here matches what you like, but there may be more to see'];
  const liked = Object.entries(TASTES[c]).filter(([k]) => likes(c).includes(k) && kinds.some(x => x.includes(k))).map(([, name]) => name.toLowerCase());
  return [n === 1 ? 4 : 5, `you like ${inWords(liked)}`];
}

// Fixed rules, also explained at the bottom of the page. Each returns [score, reason].
// Afternoon temperatures that suit each taste. With nothing ticked, warm is what people are taken to like.
const SUITS = { h: [28, 36], w: [20, 28], c: [10, 19], s: [-99, 2] };
const LIKED = { h: 'hot', w: 'warm', c: 'cool', s: 'cold' };
const MUCH = { 4: 'a little ', 3: '', 2: 'much ', 1: 'far ' };
function weatherAdvice({ value: t, rain }) {
  const ticked = [...likes(2)].filter(k => SUITS[k]);
  // 5 inside the range, then a point less for each step away from it
  const [score, kind, side] = (ticked.length ? ticked : ['w']).map(k => {
    const [low, high] = SUITS[k], gap = Math.max(low - t, t - high, 0), steps = t < low ? [4, 9, 15] : [3, 6, 10];
    return [gap ? 4 - steps.filter(s => gap > s).length : 5, k, t < low ? 'colder' : 'warmer'];
  }).sort((a, b) => b[0] - a[0])[0];
  const feel = t < 5 ? 'cold' : t < 11 ? 'chilly' : t < 16 ? 'cool' : t < 20 ? 'mild' : t <= 28 ? 'pleasantly warm' : t <= 31 ? 'quite hot' : t <= 34 ? 'hot' : t <= 38 ? 'very hot' : 'extremely hot';
  const why = !ticked.length ? `it’s ${feel}` : score === 5 ? `you like it ${LIKED[kind]}` : `it’s ${MUCH[score]}${side} than you like`;
  if (kind === 's' && score === 5) return rain < 4 ? [4, `${why}, but it’s too dry for much new snow`] : [5, `${why}, and it’s cold enough for snow`];
  if (likes(2).includes('r')) return [score, why];
  if (rain >= 16) return [Math.max(1, score - 1), score === 5 || !ticked.length ? `${why}, but it rains often` : `${why}, and it rains often`];
  return [score, !ticked.length ? `${why} and not too rainy` : score === 5 ? `${why} and it’s not too rainy` : why];
}
const ADVICE = [
  ({ value: km }) => km <= 1000 ? [5, 'it’s close by'] : km <= 2500 ? [4, 'it’s fairly close'] : km <= 5000 ? [3, 'it’s a medium distance']
    : km <= 9000 ? [2, 'it’s far away'] : [1, 'it’s very far away'],
  ({ value: percent }) => percent <= -40 ? [5, 'it’s much cheaper than home'] : percent <= -15 ? [4, 'it’s cheaper than home'] : percent < 15 ? [3, 'prices are similar to home']
    : percent < 40 ? [2, 'it’s more expensive than home'] : [1, 'it’s much more expensive than home'],
  weatherAdvice,
];
function adviceFor(row, c) {
  if (!state.advise) return null;
  const fact = factFor(row, c);
  if (fact?.kinds) return tasteAdvice(c, fact.kinds);
  if (!ADVICE[c]) return null;
  return fact.value === undefined ? null : ADVICE[c](fact);
}
let filled = [];   // boxes just filled with suggestions, so that can be undone
const unfilled = () => inPlay().flatMap(row => CATEGORIES.map((_, c) => ({ row, c, n: row.scores[c] === null ? adviceFor(row, c)?.[0] : null }))).filter(b => b.n);
function fillSuggestions() {
  if (filled.length) {
    for (const { row, c, n } of filled) if (row.scores[c] === n) row.scores[c] = null;
    filled = [];
  } else {
    filled = unfilled();
    for (const { row, c, n } of filled) row.scores[c] = n;
  }
  if (sorted && sorted.column !== 0) sorted = null;
  note = '';
  save(); paint();
  if (filled.length) revealIfDone();
}
$('advise').onchange = e => { state.advise = e.target.checked; filled = []; save(); paint(); };
$('fill').onclick = fillSuggestions;
for (const c in TASTES) $(`likes-${c}`).append(el('b', { textContent: CATEGORIES[c] }), likeBoxes(c));
if (!likes(2) || !likes(3) || !likes(4)) $('likes').open = true;

function fillSelect(select, first, choices, onpick) {
  select.append(new Option(first, ''), ...choices.map(([value, text]) => new Option(text, value)));
  select.onchange = () => { onpick(select.value); filled = []; save(); paint(); };
  return select;
}
const makeSelect = {
  home: select => fillSelect(select, 'choose a country', COUNTRIES, v => { state.home = v; }),
  month: select => fillSelect(select, 'choose a month', MONTHS.map((m, i) => [i, m]), v => { state.month = v === '' ? null : +v; }),
};
makeSelect.home($('home'));
makeSelect.month($('month'));

// The facts shown while scoring: this country in words, then all countries side by side
const adviceLine = ([score, reason]) => el('div', { className: 'advice', textContent: `Suggested score: ${score}, because ${reason}.` });
function factPanel(row, c) {
  const fact = factFor(row, c);
  if (!fact) return '';
  if (fact.need) {
    const select = makeSelect[fact.need](el('select', { id: 'ask-setting' })), pick = select.onchange;
    select.onchange = () => { pick(); drawAsk(); };
    return el('div', { className: 'facts' }, el('label', { htmlFor: 'ask-setting', textContent: fact.need === 'home' ? 'Where are you travelling from?' : 'When are you travelling?' }), select);
  }
  if (fact.panel && !fact.kinds) return el('div', { className: 'facts' }, ...fact.panel());
  if (fact.panel) {
    const taste = adviceFor(row, c), panel = el('div', { className: 'facts' }, ...fact.panel());
    if (taste) panel.append(adviceLine(taste));
    else if (state.advise) panel.append(el('div', { className: 'advice', textContent: 'What do you like? Tick it to get a suggested score.' }));
    if (state.advise && (!taste || ask.ticking)) {
      ask.ticking = true;   // keep the boxes in view after the first tick
      panel.append(likeBoxes(c, () => {
        const kind = document.activeElement.dataset.kind;
        drawAsk();
        $('ask').querySelector(`[data-kind="${kind}"]`)?.focus();
      }));
    }
    return panel;
  }
  const all = inPlay().map(r => [r, factFor(r, c)]).filter(([, f]) => f.value !== undefined).sort((a, b) => a[1].value - b[1].value);
  const panel = el('div', { className: 'facts' }, el('strong', { textContent: fact.long }));
  const advice = adviceFor(row, c);
  if (advice) panel.append(adviceLine(advice));
  if (all.length > 1) panel.append(el('ul', {}, ...all.map(([r, f]) =>
    el('li', { className: r === row ? 'this' : '' }, el('span', { textContent: r.name.trim() }), el('span', { textContent: f.extra ? `${f.short}, ${f.extra}` : f.short })))));
  return panel;
}

/* ---------- the table ---------- */
const COLUMNS = ['Destination', ...CATEGORIES, 'Total'];
$('head').append(...COLUMNS.map((name, i) => {
  const b = button(name, () => sortBy(i));
  if (CATEGORIES[i - 1]) b.insertAdjacentHTML('afterbegin', icon(i - 1));
  return el('div', { role: 'columnheader' }, b);
}));
$('sort').append(new Option('choose', ''), ...COLUMNS.map((name, i) => new Option(name, i)));
$('sort').onchange = e => { if (e.target.value) sortBy(+e.target.value, false); };
$('reverse').onclick = () => { if (sorted) sortBy(sorted.column, !sorted.reversed); };
const views = new Map();   // row -> its elements

/* ---------- sorting ---------- */
let sorted = null;   // { column, reversed } while the rows are still in that order
// Near, cheap and warm come first when scores are equal, or cold if that is what people like
const BETTER = [() => -1, () => -1, () => state.advise && /[cs]/.test(likes(2)) && !/[hw]/.test(likes(2)) ? -1 : 1];

// Sorts once, so rows don't jump around while people are scoring.
// A to Z or highest score first; choosing the same column again reverses it.
function sortBy(column, reversed = sorted?.column === column && !sorted.reversed) {
  const c = column - 1, way = reversed ? -1 : 1;
  const score = r => column === COLUMNS.length - 1 ? (isFull(r) ? total(r) : null) : r.scores[c];
  const fact = r => { const v = factFor(r, c)?.value; return v === undefined ? null : v * BETTER[c](); };
  // Boxes with nothing in them go last in both directions
  const high = (a, b) => a === b ? 0 : a === null ? 1 : b === null ? -1 : (b - a) * way;
  const before = new Map([...views].map(([r, v]) => [r, v.root.offsetTop]));
  state.rows.sort((a, b) => !b.name.trim() - !a.name.trim() ? !a.name.trim() - !b.name.trim()
    : column === 0 ? a.name.trim().localeCompare(b.name.trim()) * way
    : high(score(a), score(b)) || high(fact(a), fact(b)));
  $('rows').append(...state.rows.map(r => views.get(r).root));
  sorted = { column, reversed };
  save(); paint();
  if (!calm.matches) for (const [r, v] of views) {
    const move = before.get(r) - v.root.offsetTop;
    if (move) v.root.animate([{ transform: `translateY(${move}px)` }, { transform: 'none' }], { duration: 350, easing: 'ease-out' });
  }
}

function build() {
  views.clear();
  $('rows').replaceChildren(...state.rows.map(row => {
    const input = el('input', { placeholder: 'Country or city', size: 1, autocomplete: 'off', spellcheck: false, role: 'combobox', 'aria-label': 'Country or city', 'aria-controls': 'suggest', 'aria-expanded': 'false' });
    input.value = row.name;
    input.oninput = () => { row.name = input.value; note = ''; sorted = null; save(); paint(); suggest(row, input); };
    input.onkeydown = e => nameKeys(e, row, input);
    input.onblur = closeSuggest;
    const side = button('×', () => row.out ? putBack(row) : removeRow(row));
    const flag = el('div', { className: 'flagbox' });
    const where = el('span', { className: 'where' });
    const label = el('div', { className: 'name' }, input, where);
    const country = el('div', { className: 'country', role: 'rowheader' }, flag, label, side);
    country.onclick = e => { if (e.target !== side) input.focus(); };
    const scores = CATEGORIES.map((cat, c) => {
      const b = el('button', { type: 'button', className: 'score', 'data-l': cat, role: 'cell' }, el('span', { className: 'n' }), el('span', { className: 'fact' }));
      b.onclick = () => openBox(row, c);
      b.onkeydown = e => scoreKeys(e, row, c);
      return b;
    });
    const tot = el('div', { className: 'total', role: 'cell', 'data-l': 'Total' }, el('span', { className: 'n' }));
    const root = el('div', { className: 'row', role: 'row' }, country, ...scores, tot, el('div', { className: 'shine', role: 'presentation' }));
    views.set(row, { root, input, side, country, flag, label, where, scores, tot });
    return root;
  }));
  paint();
}

function paint() {
  for (const [row, v] of views) {
    const name = row.name.trim(), code = codeOf(name), land = code && countryOf(code);
    v.root.className = 'row';
    v.root.classList.toggle('named', !!name);
    v.root.classList.toggle('flag', !!code);
    v.root.classList.toggle('out', row.out);
    const best = winner ? row === winner : tied.includes(row);
    v.root.classList.toggle('win', locked && best);
    v.root.classList.toggle('lose', locked && !best);
    v.label.classList.toggle('long', row.name.length > 12);
    v.label.classList.toggle('longest', row.name.length > 17);
    v.flag.style.backgroundImage = code ? `url(flags/${land}.svg)` : '';
    v.where.textContent = code && land !== code ? landLabel(code) : '';
    v.input.disabled = locked || row.out;
    v.side.textContent = row.out ? 'Put back' : '×';
    v.side.setAttribute('aria-label', `${row.out ? 'Put back' : 'Remove'} ${name || 'empty row'}`);
    v.scores.forEach((b, c) => {
      const fact = name && factFor(row, c)?.short || '';
      b.firstChild.textContent = row.scores[c] ?? '';
      b.lastChild.textContent = fact;
      const advice = name && row.scores[c] === null && adviceFor(row, c);
      b.firstChild.dataset.hint = advice ? advice[0] : '+';
      b.classList.toggle('hinted', !!advice);
      b.style.setProperty('--s', row.scores[c] ?? 0);
      b.classList.toggle('high', row.scores[c] >= 4);
      b.disabled = locked || row.out;
      b.setAttribute('aria-label', `${name || 'Empty row'}, ${CATEGORIES[c]}: ${row.scores[c] ?? 'empty'}${fact && ` (${fact})`}${advice ? `, suggested ${advice[0]}` : ''}`);
    });
    v.tot.firstChild.textContent = name && isFull(row) ? total(row) : '';
  }
  $('board').classList.toggle('locked', locked);
  $('tools').hidden = locked;
  $('settings').inert = $('head').inert = $('sort-box').inert = locked;
  $('sort-box').hidden = named().length < 2;
  $('sort').value = sorted ? sorted.column : '';
  $('reverse').disabled = !sorted;
  [...$('head').children].forEach((h, i) =>
    h.setAttribute('aria-sort', sorted?.column !== i ? 'none' : (i === 0) !== sorted.reversed ? 'ascending' : 'descending'));
  $('home').value = state.home || '';
  $('month').value = state.month ?? '';
  $('trip-hint').hidden = !!state.home && Number.isInteger(state.month);
  $('mode-solo').checked = state.mode === 'solo';
  $('mode-vote').checked = state.mode === 'vote';
  $('advise').checked = !!state.advise;
  $('likes').hidden = !state.advise;
  for (const c in TASTES) for (const box of $(`likes-${c}`).querySelectorAll('input')) box.checked = likes(c).includes(box.dataset.kind);
  $('fill').hidden = !state.advise;
  $('fill').disabled = !filled.length && !unfilled().length;
  $('fill').textContent = filled.length ? 'Undo the suggested scores' : 'Use the suggested scores';
  $('people-box').hidden = state.mode !== 'vote';
  if (document.activeElement !== $('people')) $('people').value = state.people;

  const left = sum(inPlay().map(r => r.scores.filter(n => n === null).length));
  $('show').disabled = !ready();
  $('show').textContent = state.rows.some(r => r.out) ? 'Show the next one' : 'Show the winner';
  $('status').textContent = note
    || (!named().length ? 'Start by writing the name of a country, city or island.'
      : !inPlay().length ? 'Everything is crossed off. Add another or put one back.'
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
  filled = filled.filter(b => b.row !== row);
  if (!state.rows.length) state.rows.push(newRow());
  save(); build();
}
function putBack(row) { row.out = false; note = ''; save(); paint(); }

/* ---------- name suggestions ---------- */
let options = [], picked = -1, suggestFor = null;
function suggest(row, input) {
  const q = norm(input.value);
  const hits = q ? COUNTRIES.filter(([, n]) => ` ${norm(n)}`.includes(` ${q}`)) : [];
  // names that start with what was typed come first
  hits.sort((a, b) => norm(b[1]).startsWith(q) - norm(a[1]).startsWith(q));
  // then cities, the popular and big ones first; other names, such as Den Haag, need three letters
  const found = q.length < 2 ? [] : cities.filter(t => t.keys.some((k, i) => (i === 0 || q.length > 2) && k.startsWith(q)))
    .sort((a, b) => b.keys[0].startsWith(q) - a.keys[0].startsWith(q));
  const room = Math.max(3, 7 - hits.length);
  options = [...hits.slice(0, found.length ? 4 : 6), ...found.slice(0, room).map(t => [t.country, t.name, landLabel(t.code)])];
  picked = -1;
  if (!options.length || (options.length === 1 && norm(options[0][1]) === q)) return closeSuggest();
  suggestFor = { row, input };
  $('suggest').replaceChildren(...options.map(([code, name, land], i) =>
    el('li', { id: `option-${i}`, role: 'option', onmousedown: e => { e.preventDefault(); choose(i); } },
      el('img', { src: `flags/${code}.svg`, alt: '' }), el('span', {}, name, land ? el('small', { textContent: land }) : ''))));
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
  filled = filled.filter(b => b.row !== row || b.c !== c);
  if (sorted && sorted.column !== 0) sorted = null;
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
  $('ask-icon').innerHTML = icon(c);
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
  const advice = adviceFor(row, c);
  const picks = el('div', { className: 'picks' }, ...[1, 2, 3, 4, 5].map(n => {
    const b = button(n, () => pick(n));
    b.style.setProperty('--s', n);
    if (advice?.[0] === n) { b.classList.add('hint'); b.setAttribute('aria-label', `${n}, suggested`); }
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
  $('result-intro').textContent = winner ? `And your ${NAMES.has(codeOf(winner.name)) ? 'country' : 'destination'} is…` : 'It’s a tie! Which one will it be?';
  $('result-name').textContent = winner ? `${winner.name.trim().toUpperCase()}!!!` : '';
  // rough width of the longest word in letter heights, so that it always fits on one line
  if (winner) $('result-name').style.setProperty('--wide', Math.max(...winner.name.trim().split(/[\s-]+/).map(w => w.length)) * .7 + .9);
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
  filled = [];
  if (sorted?.column !== 0) sorted = null;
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
  const colors = ['#ffd046', '#f4593b', '#ffffff', '#1379a9', '#ff9f66'];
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
  <path d="M470 124L390 40H424L570 124Z" fill="#a9bac7" stroke="#0a2a42" stroke-width="3" stroke-linejoin="round"/>
  <path d="M42 134L18 14H78L188 124Z" fill="#f4593b" stroke="#0a2a42" stroke-width="3" stroke-linejoin="round"/>
  <path d="M27 58H118L148 86H33Z" fill="#ffd046"/>
  <g clip-path="url(#body)"><path d="M0 100H900V230H0Z" fill="url(#hull)"/><path d="M0 184C200 176 600 182 900 176V190C600 196 300 192 0 200Z" fill="#ffd046"/><path d="M0 200C300 192 600 196 900 190V240H0Z" fill="#f4593b"/></g>
  <path d="M30 128C120 118 200 112 300 112H740C810 112 868 142 884 172C878 198 820 216 740 216H330C210 214 100 176 30 146Z" fill="none" stroke="#0a2a42" stroke-width="3"/>
  <path d="M806 134L842 150C848 153 850 157 846 158L806 156Z" fill="#0a2a42"/>
  <g fill="#0a2a42">${Array.from({ length: 24 }, (_, i) => i === 11 ? '' : `<rect x="${238 + i * 22}" y="140" width="11" height="16" rx="5"/>`).join('')}</g>
  <rect x="775" y="134" width="19" height="42" rx="4" fill="none" stroke="#0a2a42" stroke-width="2"/>
  <rect x="186" y="134" width="18" height="40" rx="4" fill="none" stroke="#0a2a42" stroke-width="2"/>
  <path d="M50 142L4 176H48L150 152Z" fill="url(#wing)" stroke="#0a2a42" stroke-width="3" stroke-linejoin="round"/>
  <path d="M442 226H524C540 230 544 262 524 268H442C428 260 428 234 442 226Z" fill="#fff" stroke="#0a2a42" stroke-width="3"/>
  <ellipse cx="526" cy="247" rx="9" ry="20" fill="#0a2a42"/>
  <path d="M400 192H560C540 214 400 300 300 316H262C300 280 360 220 400 192Z" fill="url(#wing)" stroke="#0a2a42" stroke-width="3" stroke-linejoin="round"/>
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
    return { clone, x: r.left + r.width / 2 - 17, y: r.top + r.height / 2 - 16 };
  }).sort((a, b) => b.x - a.x);
  const gap = Math.min(38, 900 / (numbers.length || 1)), trail = numbers.length * gap;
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
    state.rows = blank(); filled = []; note = ''; sorted = null;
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
