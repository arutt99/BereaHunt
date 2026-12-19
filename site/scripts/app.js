import { actions, checkAnswer, decipher, keyedAlphabet, newState, position, puzzleOrder, restoreState, unlockedEvidence, visitedLocations, chapterOf } from './engine.js';
import { connectOffline, workerRequest } from './offline.js';
import { Persistence, SAVE_KEY } from './persistence.js';

// ---------- tiny DOM helper ----------
function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (k === 'html') node.innerHTML = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) if (kid !== null && kid !== undefined && kid !== false) node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  return node;
}
const btn = (label, onclick, cls = 'btn', attrs = {}) => h('button', { type: 'button', class: cls, onclick, ...attrs }, label);
const svg = markup => { const t = document.createElement('template'); t.innerHTML = markup.trim(); return t.content.firstChild; };

// ---------- app state ----------
history.scrollRestoration = 'manual';
const main = document.querySelector('#main');
const tabs = document.querySelector('#tabs');
const dialog = document.querySelector('#dialog');
const saveStatus = document.querySelector('#save-status');
let prep, model, state, store, latest;
let view = 'prep', fileTab = 'evidence';
let offline = { supported: false, ready: false, busy: false, message: 'Checking…' };
const feedback = {};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function conflict() {
  store.status = 'conflict';
  store.blocked = true;
  if (dialog.open) dialog.close();
  saveStatus.textContent = 'Paused';
  saveStatus.classList.add('warn');
  tabs.hidden = true;
  view = 'conflict';
  main.replaceChildren(h('section', { class: 'panel' }, h('h1', {}, 'Progress changed elsewhere'),
    h('p', {}, 'Another window changed this investigation. Play in one window at a time. Reload to use the latest save.'),
    btn('Reload saved progress', () => location.reload(), 'btn primary')));
  window.scrollTo(0, 0);
}

function save() {
  if (store.save(state)) {
    saveStatus.textContent = 'Saved';
    saveStatus.classList.remove('warn');
  } else if (store.status === 'conflict') conflict();
  else {
    saveStatus.textContent = 'Not saving!';
    saveStatus.classList.add('warn');
  }
}
function commit(next) { if (next === state) return; state = next; save(); }

function showDialog(title, body, buttons) {
  const box = document.querySelector('#dialog-body');
  box.replaceChildren(h('h2', { id: 'dialog-title' }, title), ...[].concat(body), h('div', { class: 'dialog-actions' }, ...buttons.map(([label, fn, cls]) => btn(label, () => { dialog.close(); fn?.(); }, cls || 'btn'))));
  dialog.showModal();
}

// Keep a separate reading position for each screen. Never apply the old
// answer form's pixel offset to a shorter result or to another puzzle.
const bookmarks = new Map();
let screen;
function go(next) {
  if (store.blocked) return;
  view = next;
  render();
  main.focus({ preventScroll: true });
}

function jump(selector) {
  const target = main.querySelector(selector);
  if (!target) return;
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  const align = () => {
    if (!target.isConnected) return;
    const head = document.querySelector('.masthead');
    const dock = main.querySelector('.objective');
    const inset = dock && getComputedStyle(dock).position === 'sticky'
      ? parseFloat(getComputedStyle(dock).top) + dock.offsetHeight
      : getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0;
    window.scrollBy(0, target.getBoundingClientRect().top - inset - 14);
  };
  align();
  // Account for the keyboard retracting, or fonts finishing their first load.
  requestAnimationFrame(align);
}

function objective(p, done, relevant) {
  const text = h('p', { id: 'task' }, p.objective);
  const toggle = btn('Task ▾', () => {
    text.hidden = !text.hidden;
    toggle.textContent = text.hidden ? 'Task ▸' : 'Task ▾';
    toggle.setAttribute('aria-expanded', String(!text.hidden));
  }, 'jump', { 'aria-expanded': 'true', 'aria-controls': 'task' });
  const bar = h('div', { class: 'jump-row' }, toggle,
    btn('Compare', () => compare(relevant), 'jump'),
    btn(done ? 'Result' : 'Answer', () => jump(done ? '.solved' : '.work'), 'jump'),
    !done && btn('Help', () => jump('.help-box'), 'jump'));
  const box = h('section', { class: 'objective', 'aria-label': 'Objective' }, bar, text);
  if (done) toggle.click();
  return box;
}

function compare(preferred) {
  const ids = [...new Set([...preferred, ...unlockedEvidence(model, state)])];
  const pane = n => {
    const select = h('select', { 'aria-label': 'Document ' + (n + 1) },
      ids.map(id => h('option', { value: id }, model.evidence[id].title)));
    select.selectedIndex = n % ids.length;
    const body = h('div', { class: 'reader', tabindex: '0' });
    const read = () => {
      const doc = renderEvidence(select.value);
      body.className = 'reader doc-' + model.evidence[select.value].kind;
      body.replaceChildren(doc.querySelector('.doc-body'));
      body.scrollTop = 0;
    };
    select.addEventListener('change', read);
    read();
    return h('section', { class: 'pane' }, select, body);
  };
  const box = document.querySelector('#dialog-body');
  box.replaceChildren(h('div', { class: 'compare' },
    h('div', { class: 'compare-head' }, h('h2', { id: 'dialog-title' }, 'Compare'),
      btn('Done', () => dialog.close(), 'btn primary')), pane(0), pane(1)));
  dialog.showModal();
}

// ---------- evidence rendering ----------
function sourceLine(src) {
  if (!src) return null;
  return h('p', { class: 'source' }, 'Source: ', h('a', { href: src.url, target: '_blank', rel: 'noopener' }, src.label));
}
function fictionTag(ev) { return h('span', { class: `tag ${ev.fictional ? 'tag-fiction' : 'tag-real'}` }, ev.fictional ? 'Case document' : 'Real history'); }

function renderBlock(b) {
  switch (b.t) {
    case 'p': return h('p', {}, b.x);
    case 'sig': return h('p', { class: 'sig' }, b.x);
    case 'head': return h('h4', {}, b.x);
    case 'sub': return h('h5', {}, b.x);
    case 'quote': return h('blockquote', {}, b.x);
    case 'hand': return h('p', { class: 'hand' }, b.x);
    case 'cipher': return h('p', { class: 'cipher', 'aria-label': 'Coded line' }, b.x);
    case 'date': return h('p', { class: 'l-date' }, b.x);
    case 'salute': return h('p', { class: 'l-salute' }, b.x);
    case 'line': return h('span', { class: 'l-line' }, b.x + ' ');
    case 'close': return h('p', { class: 'l-close' }, b.x);
    case 'sign': return h('p', { class: 'l-sign' }, b.x);
    case 'form': return h('div', { class: 'form' }, h('div', { class: 'form-head' }, b.head), h('dl', {}, ...b.rows.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
    case 'pin': return h('div', { class: 'pin' }, h('div', { class: 'pin-head' }, svg('<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>'), b.head), h('p', {}, b.x), h('p', { class: 'pin-src' }, b.source));
    case 'sketch': return fallsSketch();
    default: return h('p', {}, b.x || '');
  }
}
let sketchNumber = 0;
function fallsSketch() {
  const suffix = ++sketchNumber;
  return h('figure', { class: 'sketch' }, svg(`<svg viewBox="0 0 320 170" role="img" aria-label="Helen's sketch: a hard layer of sandstone on top, a softer layer of shale beneath it, water pouring over the edge, and broken blocks below.">
    <defs><pattern id="sh${suffix}" width="8" height="5" patternUnits="userSpaceOnUse"><path d="M0 4.5h8" stroke="currentColor" stroke-width=".7" opacity=".55"/></pattern>
    <pattern id="ss${suffix}" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M0 9.5h14M7 0v10" stroke="currentColor" stroke-width=".8" opacity=".5"/></pattern></defs>
    <path d="M8 40 H196 V72 H8Z" fill="url(#ss${suffix})" stroke="currentColor" stroke-width="1.6"/>
    <path d="M8 72 H170 Q160 98 172 128 H8Z" fill="url(#sh${suffix})" stroke="currentColor" stroke-width="1.6"/>
    <path d="M196 44 C214 60 214 110 220 150" fill="none" stroke="#3d78a8" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M8 34 H196" stroke="#3d78a8" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <path d="M226 150 l14 -10 l12 8 l-8 10z M250 156 l12 -8 l10 6 l-10 7z" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="M112 36 l-5 11 8 8 -4 19" fill="none" stroke="#3d78a8" stroke-width="3"/><text x="16" y="62" class="sk">A — hard</text><text x="16" y="104" class="sk">B — soft</text>
    <text x="228" y="40" class="sk">river</text><text x="236" y="136" class="sk">fallen</text>
    <path d="M178 86 l-14 0" stroke="currentColor" stroke-width="1.2" marker-end=""/><text x="182" y="90" class="sk sm">hollow?</text>
  </svg>`), h('figcaption', {}, 'Helen’s sketch (not to scale)'));
}

function noteSheet(ev) { return h('div', { class: 'letter-sheet note' }, ...(ev.blocks || []).map(renderBlock)); }
function storyParas(text) { return String(text).split(/\n\n+/).map(t => h('p', {}, t)); }

function renderEvidence(id, { open = false, fresh = false, inPuzzle = false } = {}) {
  const ev = model.evidence[id];
  if (!ev) return null;
  const body = h('div', { class: 'doc-body' });
  if (ev.caption) body.append(h('p', { class: 'caption' }, ev.caption));
  if (ev.kind === 'note') {
    body.append(noteSheet(ev));
  } else if (ev.kind === 'letter') {
    const lines = ev.blocks.filter(b => b.t === 'line');
    body.append(h('div', { class: 'letter-sheet' }, ...ev.blocks.filter(b => ['date', 'salute'].includes(b.t)).map(renderBlock), h('p', { class: 'l-body' }, lines.map(renderBlock)), ...ev.blocks.filter(b => ['close', 'sign'].includes(b.t)).map(renderBlock)));
  } else if (ev.kind === 'strips') {
    const [solvedBy] = Object.entries(model.puzzles).filter(([pid, p]) => p.input.type === 'strips' && p.evidence.includes(id) && state.done[pid]);
    const rebuilt = solvedBy && model.evidence[solvedBy[1].grants[0]];
    body.append(h('p', { class: 'muted' }, rebuilt ? `Rebuilt: see “${rebuilt.title}”.` : inPuzzle ? 'Use the puzzle board below to arrange the scraps.' : 'The scraps are on the puzzle board in the Case tab.'));
  } else {
    (ev.blocks || []).forEach(b => body.append(renderBlock(b)));
  }
  if (ev.source) body.append(sourceLine(ev.source));
  return h('details', { class: `doc doc-${ev.kind}${fresh ? ' fresh' : ''}`, open: open || null, id: `ev-${id}` },
    h('summary', {}, h('span', { class: 'doc-title' }, ev.title), fictionTag(ev)),
    body);
}

// ---------- puzzle inputs ----------
function draft(pid, init) { return state.drafts[pid] ??= init; }

function keywordInput(pid, p) {
  const d = draft(pid, { key: '' });
  const out = h('p', { class: 'decoded', 'aria-live': 'polite' });
  const strip = h('div', { class: 'alpha', 'aria-hidden': 'true' });
  const update = () => {
    const key = d.key.toUpperCase().replace(/[^A-Z]/g, '');
    const alpha = keyedAlphabet(key);
    strip.replaceChildren(h('div', { class: 'alpha-row' }, ...[...alpha].map((c, i) => h('span', { class: i < new Set(key).size ? 'k' : '' }, c))),
      h('div', { class: 'alpha-row' }, ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => h('span', {}, c))),
      h('p', { class: 'alpha-cap' }, 'Top row: Helen’s alphabet. Bottom row: what each letter means.'));
    out.textContent = key.length >= 2 ? decipher(p.input.cipher, key) : 'Type a key word to decode the line.';
  };
  const input = h('input', { id: `in-${pid}`, class: 'field mono', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', value: d.key, oninput: e => { d.key = e.target.value; update(); save(); } });
  update();
  return {
    node: h('div', { class: 'tool tool-keyword' }, h('p', { class: 'cipher big' }, p.input.cipher), h('label', { for: `in-${pid}`, class: 'label' }, p.input.label), input, h('p', { class: 'help' }, p.input.help), strip, h('div', { class: 'decoded-wrap' }, h('span', { class: 'label' }, 'Decoded'), out)),
    value: () => d.key,
  };
}

// Helen's transparent plate. A tap copies one letter. The investigators
// choose the starting column and direction, or type the reading themselves.
function plate(grid, field) {
  const board = h('div', { class: 'plate' }, ['#', 'N', 'E', 'S', 'W'].map(x => h('span', {}, x)));
  const set = v => {
    field.value = v;
    field.dispatchEvent(new Event('input'));
  };
  for (const [digit, row] of grid.entries()) {
    board.append(h('span', {}, digit));
    [...row].forEach((letter, n) => {
      const column = ['North','East','South','West'][n];
      const cell = btn(letter, () => {
        if (field.value.length < 4) set(field.value + letter);
      }, 'cell', { 'aria-label': digit + ' ' + column + ' ' + letter });
      board.append(cell);
    });
  }
  const reading = h('output', { class: 'reading' });
  function show() { reading.textContent = field.value.toUpperCase().padEnd(4, '·'); }
  show();
  field.addEventListener('input', show);
  return h('div', { class: 'plate-frame' },
    h('p', {class:'help'}, 'Tap four letters here or type below. The compass runs clockwise from north across the top.'),
    board, h('div', { class: 'plate-foot' }, reading, btn('Undo', () => set(field.value.slice(0,-1)), 'btn ghost small')));
}

// A contact print is 12 units wide. Reflection changes both physical features.
// Both the visual and the accessible ruler use the same coordinates.
function lightInput(pid, p) {
  const d = draft(pid, { sel: [], flipped: false });
  const choices = h('div', { class: 'stocks' });
  const surface = h('div', { class: 'light-table' });
  const ruler = h('div', { class: 'measurements', 'aria-live': 'polite' });
  const flip = btn('Flip upper print', () => { d.flipped = !d.flipped; paint(); save(); }, 'btn ghost', { disabled:true });
  const caption = h('p', { class:'light-caption' });
  const renderHalf = (half, top) => {
    const seam = half.edge.map((v,i) => [30 + 100*i, 111 - v*11]);
    const points = [[0, seam[0][1]], ...seam, [360, seam[3][1]]];
    const y = top ? 0 : 220;
    const outline = 'M0 ' + y + ' L' + points.map(x => x.join(' ')).join(' L') + ' L360 ' + y + ' Z';
    const id = top ? 'upper' : 'lower';
    const title = top ? (d.flipped ? 'FRONT' : 'BACK') : 'LOT 112';
    return `<g transform="translate(0 ${top ? 0 : 15})">
      <clipPath id="${id}"><path d="${outline}"/></clipPath>
      <path fill="${top ? '#f2d999' : '#efd398'}" stroke="#82643c" d="${outline}"/>
      <g clip-path="url(#${id})">
      ${Array.from({length:45}, (_,i) => `<path stroke="#876131" opacity=".12" d="M0 ${5*i} h360"/>`).join('')}
      ${half.wire.map(x => `<path stroke="#fff9cc" stroke-width="6" d="M${x*30} 0 v220"/>`).join('')}
      <text fill="#574022" x="180" y="${top ? 32 : 199}" font-size="15" text-anchor="middle" letter-spacing="4">${title}</text>
      </g></g>`;
  };
  function paint() {
    const active = p.input.options.find(o => o.id === d.sel[0]);
    flip.disabled = !active;
    flip.setAttribute('aria-pressed', String(d.flipped));
    for (const b of choices.children) b.setAttribute('aria-pressed', String(b.dataset.id === active?.id));
    const top = active && d.flipped ? {edge: [...active.edge].reverse(), wire: active.wire.map(x => 12-x).reverse()} : active;
    const lower = p.input.lower;
    caption.textContent = active ? active.label + (d.flipped ? ' · front' : ' · back') : 'Choose an upper print';
    surface.replaceChildren(svg(`<svg viewBox="0 0 360 235" aria-hidden="true">
      ${top ? renderHalf(top,true) : ''}${renderHalf(lower,false)}</svg>`));
    const describe = (label, a) => h('p', {}, h('strong', {}, label), ' · Tear ' + a.edge.join(' / ') + ' · Lines ' + a.wire.join(' / '));
    ruler.replaceChildren(h('p', {}, 'Read from left to right. Compare four edge heights, then the positions of three lines on a 12-unit ruler.'),
      ...(top ? [describe(caption.textContent,top)] : []), describe('Lot 112', lower));
  }
  for (const opt of p.input.options) choices.append(btn(opt.label, () => {
    d.sel = [opt.id]; paint(); save();
  }, 'btn stock', { 'data-id': opt.id }));
  paint();
  return { node: h('div', { class:'tool' }, choices, caption, surface,
    h('div', { class:'flip-line' }, flip), h('p', { class:'help' }, 'The gap keeps both edges visible. Switch prints to compare. The selected stock is your answer.'),
    h('details', {class:'why'}, h('summary', {}, 'Read exact measurements'), ruler)),
    value: () => d.sel[0] || '' };
}

function textInput(pid, p) {
  const d = draft(pid, { v: '' });
  const input = h('input', { id: `in-${pid}`, class: 'field', autocomplete: 'off', inputmode: p.input.inputmode || 'text', placeholder: p.input.placeholder || '', value: d.v, oninput: e => { d.v = e.target.value; save(); }, onkeydown: e => { if (e.key === 'Enter') submit(pid); } });
  return { node: h('div', { class: 'tool' }, p.input.grid && plate(p.input.grid,input), h('label', { for: `in-${pid}`, class: 'label' }, p.input.label || 'Answer'), input), value: () => d.v };
}

function choiceInput(pid, p, multi = false) {
  const d = draft(pid, { sel: [] });
  const wrap = h('div', { class: 'choices', role: multi ? 'group' : 'radiogroup', 'aria-label': p.objective });
  const paint = () => wrap.querySelectorAll('button').forEach(b => {
    const on = d.sel.includes(b.dataset.id);
    b.classList.toggle('on', on);
    b.setAttribute('aria-checked', String(on));
  });
  for (const o of p.input.options) {
    wrap.append(h('button', { type: 'button', class: 'choice', role: multi ? 'checkbox' : 'radio', 'data-id': o.id, onclick: () => {
      if (multi) d.sel = d.sel.includes(o.id) ? d.sel.filter(x => x !== o.id) : [...d.sel, o.id];
      else d.sel = [o.id];
      paint(); save();
    } }, h('span', { class: 'tick', 'aria-hidden': 'true' }), o.label));
  }
  paint();
  return { node: h('div', { class: 'tool' }, multi ? h('p', { class: 'help' }, 'Select all that apply.') : null, wrap), value: () => [...d.sel].sort().join(',') };
}

// Labels are tied to an actual feature of the section. Use the drawing or
// the full text key below it. Both edit the same draft, including after reload.
function fieldInput(pid, p) {
  const d = draft(pid, {seq:[]});
  const board = h('div', {class:'section-board'});
  const sketch = fallsSketch();
  sketch.querySelector('figcaption').remove();
  const overlay = h('div', {class:'annotations'});
  const key = h('div', {class:'field-key'});
  const trace = h('div', {class:'trace',role:'status'});
  const controls = [];
  const paint = () => {
    for (const b of controls) {
      const pos = d.seq.indexOf(b.dataset.id);
      b.setAttribute('aria-pressed', String(pos >= 0));
      b.disabled = pos < 0 && d.seq.length === p.input.use;
    }
    trace.textContent = Array.from({length:p.input.use}, (_,i)=>
      p.input.items.find(x=>x.id===d.seq[i])?.x[0] || '·').join('  ');
  };
  for (const item of p.input.items) {
    const choose = () => {
      const i = d.seq.indexOf(item.id);
      if (i >= 0) d.seq.splice(i, 1);
      else if (d.seq.length < p.input.use) d.seq.push(item.id);
      paint(); save();
    };
    const attrs = { 'data-id':item.id, 'aria-label':item.x };
    const row = btn(item.x,choose,'btn field-row',attrs);
    key.append(row);
    controls.push(row);
    if (item.point) {
      const [x,y] = item.point;
      const marker = btn(item.x[0],choose,'marker', { ...attrs, style:`left:${x}%;top:${y}%` });
      overlay.append(marker);
      controls.push(marker);
    }
  }
  board.append(sketch, overlay);
  paint();
  return { node:h('div', {class:'tool'},
    h('p',{class:'help'}, 'Trace the process by tapping letters on the section or lines in the key. Tap again to remove.'),
    board, h('div',{class:'plate-foot'},trace,
      btn('Clear',()=>{ d.seq=[]; paint(); save(); },'btn ghost small')), key),
    value:()=> d.seq.length === p.input.use ? d.seq.join(',') : '' };
}

function sequenceInput(pid, p, strips = false) {
  const items = p.input.items;
  const need = p.input.use || items.length;
  const d = draft(pid, { seq: [] });
  const wrap = h('div', { class: `tool tool-seq${strips ? ' strips' : ''}${p.input.layout === 'prints' ? ' prints' : ''}` });
  const render = () => {
    const placed = h('ol', { class: 'slots', 'aria-label': 'Your order' });
    for (let i = 0; i < need; i++) {
      const id = d.seq[i];
      const it = items.find(x => x.id === id);
      placed.append(h('li', { class: `slot${it ? ' filled' : ''}` }, it ? (strips ? stripNode(it, () => { d.seq.splice(i, 1); render(); save(); }) : btn([h('span', { class: 'n' }, i + 1), it.x], () => { d.seq.splice(i, 1); render(); save(); }, 'card-btn placed', { 'aria-label': `Remove step ${i + 1}: ${it.x}` })) : h('span', { class: 'empty' }, `${strips ? 'Scrap' : p.input.noun || 'Step'} ${i + 1}`)));
    }
    const pool = h('div', { class: 'pool', 'aria-label': 'Unplaced' });
    for (const it of items) if (!d.seq.includes(it.id)) pool.append(strips ? stripNode(it, () => { if (d.seq.length < need) { d.seq.push(it.id); render(); save(); } }) : btn(it.x, () => { if (d.seq.length < need) { d.seq.push(it.id); render(); save(); } }, 'card-btn'));
    wrap.replaceChildren(...[
      h('p', { class: 'help' }, strips ? `Tap scraps to lay them down from top to bottom (${need} of ${items.length}). Tap a placed scrap to take it back.` : `Tap ${need} cards in order. Tap a placed card to take it back.`),
      placed,
      pool.childNodes.length ? h('div', {}, h('p', { class: 'label' }, strips ? 'Loose scraps' : p.input.layout === 'prints' ? 'Unfiled prints' : 'Cards'), pool) : null,
      d.seq.length ? btn('Clear', () => { d.seq = []; render(); save(); }, 'btn ghost small') : null,
    ].filter(Boolean));
  };
  render();
  return { node: wrap, value: () => d.seq.length === need ? d.seq.join(',') : '' };
}
function edge(profile, side) {
  if (!profile) return side === 'top' ? '0% 0px, 100% 0px' : '100% 100%, 0% 100%';
  const pts = [];
  let seed = profile * 9301 + 49297;
  for (let x = 0; x <= 100; x += 5) { seed = (seed * 9301 + 49297) % 233280; pts.push([x, 2 + Math.round((seed / 233280) * 14)]); }
  if (side === 'top') return pts.map(([x, y]) => `${x}% ${y}px`).join(', ');
  return pts.reverse().map(([x, y]) => `${x}% calc(100% - ${16 - y}px)`).join(', ');
}
function stripNode(it, onclick) {
  return h('span', { class: 'strip-wrap' }, h('button', { type: 'button', class: `strip paper-${it.paper}`, onclick, style: `clip-path: polygon(${edge(it.top, 'top')}, ${edge(it.bottom, 'bottom')})`, 'aria-label': `Scrap: ${it.x}${it.paper === 'b' ? ' (yellow paper)' : ''}` }, h('span', {}, it.x)));
}

function classifyInput(pid, p) {
  const d = draft(pid, { pick: {} });
  const wrap = h('div', { class: 'tool classify' });
  const render = () => {
    wrap.replaceChildren(...p.input.items.map(it => h('div', { class: 'cl-row' },
      h('p', { class: 'cl-text' }, h('span', { class: 'cl-id' }, it.id.toUpperCase()), it.x),
      h('div', { class: 'seg', role: 'radiogroup', 'aria-label': `Line ${it.id.toUpperCase()}` }, ...p.input.options.map(o => h('button', { type: 'button', role: 'radio', 'aria-checked': String(d.pick[it.id] === o.id), class: `seg-btn${d.pick[it.id] === o.id ? ' on' : ''} seg-${o.id}`, onclick: () => { d.pick[it.id] = o.id; render(); save(); } }, o.label))))));
  };
  render();
  const node = p.input.guide ? h('div', {}, h('p', { class:'guide' }, p.input.guide), wrap) : wrap;
  return { node, value: () => p.input.items.every(it => d.pick[it.id]) ? p.input.items.map(it => `${it.id}:${d.pick[it.id]}`).sort().join(',') : '' };
}

function makeInput(pid, p) {
  switch (p.input.type) {
    case 'section': return fieldInput(pid, p);
    case 'light': return lightInput(pid, p);
    case 'keyword': return keywordInput(pid, p);
    case 'choice': case 'final': return choiceInput(pid, p);
    case 'multi': return choiceInput(pid, p, true);
    case 'order': return sequenceInput(pid, p);
    case 'strips': return sequenceInput(pid, p, true);
    case 'classify': return classifyInput(pid, p);
    default: return textInput(pid, p);
  }
}

let currentInput = null;
async function submit(pid) {
  const p = model.puzzles[pid];
  const value = currentInput?.value() ?? '';
  const run = async () => {
    const result = await checkAnswer(pid, p, value);
    if (store.blocked || state.done[pid] || position(model, state).puzzleId !== pid) return;
    if (result.empty) feedback[pid] = { kind: 'info', text: p.input.type === 'classify' ? 'Choose an answer for every line first.' : p.input.type === 'section' ? 'Trace four stages first.' : p.input.type === 'strips' || p.input.type === 'order' ? 'Fill all the spaces first.' : 'Enter an answer first.' };
    else if (result.correct) { feedback[pid] = null; commit(actions.solve(state, pid, 'solved')); celebrate(); }
    else feedback[pid] = { kind: 'miss', text: result.near || 'Not quite. Nothing is lost, so try again or take a hint.' };
    render();
    if (!result.correct) jump('.feedback');
  };
  if (p.input.type === 'final' && value) {
    const name = p.input.options.find(o => o.id === value)?.label;
    showDialog('Submit your finding?', [h('p', {}, `You are naming ${name}. If your finding doesn’t fit, you can try again.`)], [['Not yet', null, 'btn ghost'], ['Submit finding', run, 'btn primary']]);
  } else await run();
}

function celebrate() {
  if (reduceMotion) return;
  document.body.classList.remove('flash'); void document.body.offsetWidth; document.body.classList.add('flash');
}

// ---------- views ----------
function locationCard(loc, mode) {
  const L = model.locations[loc];
  return h('section', { class: 'place' },
    h('div', { class: 'place-head' }, h('span', { class: 'eyebrow' }, mode), h('h3', {}, L.name), h('p', { class: 'addr' }, L.address)),
    h('p', {}, L.arrival),
    h('p', {}, h('strong', {}, 'Walking: '), L.walk),
    L.notes?.length ? h('ul', { class: 'notes' }, L.notes.map(n => h('li', {}, n))) : null,
    h('a', { class: 'btn ghost map', href: L.mapUrl, target: '_blank', rel: 'noopener' }, 'Open in Maps ↗'));
}

function renderIntro(chapter) {
  const first = chapter.number === 1;
  return h('div', { class: 'intro' },
    h('div', { class: 'chapter-stamp', 'aria-hidden': 'true' }, h('span', {}, 'Chapter'), h('b', {}, chapter.number)),
    h('p', { class: 'eyebrow' }, `Chapter ${chapter.number} of ${model.chapters.length}`),
    h('h1', { class: 'chapter-title' }, chapter.title),
    chapter.intro ? h('div', { class: 'scene' }, storyParas(chapter.intro)) : null,
    chapter.brief ? h('section', { class: 'brief', 'aria-label': 'Your case' }, h('span', { class: 'obj-label' }, 'Your case'), [].concat(chapter.brief).map(t => h('p', {}, t))) : null,
    chapter.letter && model.evidence[chapter.letter] ? noteSheet(model.evidence[chapter.letter]) : null,
    chapter.aside ? h('p', { class: 'muted aside' }, chapter.aside) : null,
    first ? null : chapter.location ? locationCard(chapter.location, 'Go to') : h('section', { class: 'place' }, h('p', {}, 'No travel needed. Anywhere comfortable and safely stopped will do: a bench, a café, home. If you’re in the city lot, drive off first.')),
    !first && chapter.location ? h('p', { class: 'safety' }, 'Read the directions now, before you drive. Don’t use the game while moving.') : null,
    h('div', { class: 'actions' },
      btn(first ? 'Open the case folder' : chapter.location ? 'We’re here — open the chapter' : 'Open the last folder', () => { commit(actions.openChapter(state, chapter.id)); go('play'); }, 'btn primary big')),
    !first && chapter.location ? h('p', { class: 'muted center' }, 'Can’t get there, or it’s closed? Open the chapter anyway. Every clue here has a backup.') : null);
}

function renderPuzzle(pos) {
  const { chapter, puzzleId: pid, last } = pos;
  const p = model.puzzles[pid];
  const order = puzzleOrder(model);
  const n = order.indexOf(pid) + 1;
  const done = state.done[pid];
  const hintsShown = state.hints[pid] || 0;
  const evidence = unlockedEvidence(model, state);
  const relevant = [...new Set([...p.evidence, ...(state.refs[pid] || done ? (p.fallback || []) : [])])].filter(id => evidence.includes(id));
  const wrap = h('div', { class: 'puzzle' });

  wrap.append(
    h('div', { class: 'progress', 'aria-label': `Puzzle ${n} of ${order.length}` }, order.map((id, i) => h('span', { class: `dot${state.done[id] ? ' done' : ''}${i === n - 1 ? ' now' : ''}` }))),
    h('p', { class: 'eyebrow' }, `Chapter ${chapter.number} · ${chapter.title}`),
    h('h1', {}, p.title),
    objective(p, done, relevant));
  if (p.onSite && !done) wrap.append(h('div', { class: 'onsite' }, h('span', { class: 'obj-label' }, 'On site'), h('p', {}, p.onSite)));

  const evDoc = (id, i) => renderEvidence(id, { inPuzzle: !done, open: i === 0 || (p.fallback || []).includes(id) && state.refs[pid] && !done });
  const lead = p.focus ? relevant.filter((id, i) => i < p.focus || (p.fallback || []).includes(id)) : relevant;
  const rest = relevant.filter(id => !lead.includes(id));
  wrap.append(h('section', { class: 'evidence', 'aria-label': 'Relevant evidence' }, h('h2', { class: 'sect' }, 'Evidence on the table'),
    lead.map(evDoc),
    rest.length ? [h('h3', { class: 'sect sub' }, 'Also in the folder'), rest.map((id, i) => evDoc(id, lead.length + i))] : null));

  if (!done) {
    currentInput = makeInput(pid, p);
    const fb = feedback[pid];
    if (p.talk) wrap.append(h('aside', { class: 'talk' }, h('span', { class: 'obj-label' }, 'Compare notes'), h('p', {}, p.talk)));
    wrap.append(h('section', { class: 'work', 'aria-label': 'Your answer' }, h('h2', { class: 'sect' }, p.input.type === 'final' ? 'Your finding' : 'Work it out'), currentInput.node,
      fb ? h('p', { class: `feedback ${fb.kind}`, tabindex: '-1', role: 'status' }, fb.text) : h('p', { class: 'feedback', role: 'status' }),
      btn(p.input.type === 'final' ? 'Submit finding…' : 'Check answer', () => submit(pid), 'btn primary big')));

    const help = h('section', { class: 'help-box', 'aria-label': 'Help' }, h('h2', { class: 'sect' }, 'Help'),
      h('p', { class: 'muted' }, 'Help is free and never timed.'));
    p.hints.slice(0, hintsShown).forEach((t, i) => help.append(h('div', { class: i === hintsShown - 1 ? 'hint hint-latest' : 'hint' }, h('span', { class: 'hint-n' }, `Hint ${i + 1}`), h('p', {}, t))));
    const row = h('div', { class: 'help-row' });
    if (hintsShown < p.hints.length) row.append(btn(`Show hint ${hintsShown + 1} of ${p.hints.length}`, () => { commit(actions.hint(state, pid, p.hints.length)); render(); jump('.hint-latest'); }, 'btn ghost'));
    if (p.fallback && !state.refs[pid]) row.append(btn('Can’t access this clue', () => { commit(actions.reference(state, pid)); render(); for (const id of p.fallback) main.querySelector('#ev-' + id).open = true; jump('#ev-' + p.fallback[0]); }, 'btn ghost'));
    row.append(btn('Reveal answer…', () => showDialog('Reveal the answer?', [h('p', {}, 'You’ll see the answer and the full reasoning, then carry on. The story continues exactly the same.')], [['Keep trying', null, 'btn ghost'], ['Reveal', () => { commit(actions.solve(state, pid, 'revealed')); render(); }, 'btn danger']]), 'btn ghost'));
    help.append(row);
    if (p.fallback && state.refs[pid]) help.append(h('p', { class: 'muted' }, 'The backup reference is in the evidence above. It gives you everything the place would have. You still solve it yourselves.'));
    wrap.append(help);
  } else {
    const granted = p.grants.filter(id => model.evidence[id]);
    wrap.append(h('section', { class: `solved ${done}` },
      h('div', { class: 'stamp', role: 'status' }, done === 'solved' ? 'Solved' : 'Revealed'),
      h('p', { class: 'answer' }, h('span', { class: 'label' }, 'Answer'), p.reveal.answer),
      h('details', { class: 'why', open: done === 'revealed' || null }, h('summary', {}, 'How it works'), h('p', {}, p.reveal.why)),
      p.story ? h('div', { class: 'scene beat' }, storyParas(p.story)) : null,
      granted.length ? h('div', { class: 'new-ev' }, h('h2', { class: 'sect' }, 'New evidence'), granted.map(id => renderEvidence(id, { open: true, fresh: true }))) : null,
      last && chapter.outro ? h('div', { class: 'outro' }, h('p', { class: 'eyebrow' }, `Chapter ${chapter.number} complete`), h('p', {}, chapter.outro)) : null,
      btn(n === order.length ? 'Open the verdict' : last ? 'Next chapter →' : 'Continue →', () => { commit(actions.advance(model, state)); go('play'); }, 'btn primary big')));
  }
  return wrap;
}

function renderEnding() {
  const e = model.ending;
  const used = Object.values(state.hints).reduce((a, b) => a + b, 0);
  const revealed = Object.values(state.done).filter(v => v === 'revealed').length;
  return h('div', { class: 'ending' },
    h('div', { class: 'stamp big-stamp', 'aria-hidden': 'true' }, 'Case closed'),
    h('h1', {}, e.headline),
    e.short.map((t, i) => h('p', { class: i === e.short.length - 1 ? 'kicker' : '' }, t)),
    h('details', { class: 'full' }, h('summary', {}, 'Read the full case explanation'), e.full.map(s => h('section', {}, h('h3', {}, s.head), h('p', {}, s.x)))),
    h('p', { class: 'muted center' }, `Hints opened: ${used}. Answers revealed: ${revealed}. No score — just for your curiosity.`),
    h('div', { class: 'actions' }, btn('Browse the case file', () => go('file'), 'btn ghost')));
}

function renderFile() {
  const ids = unlockedEvidence(model, state);
  const tabsRow = h('div', { class: 'seg file-tabs', role: 'tablist' }, [['evidence', 'Evidence'], ['findings', 'Findings'], ['people', 'People'], ['places', 'Places']].map(([id, label]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(fileTab === id), class: `seg-btn${fileTab === id ? ' on' : ''}`, onclick: () => { fileTab = id; render(); } }, label)));
  let body;
  if (!state.started || !ids.length) body = h('p', { class: 'muted' }, 'The case file is sealed until you open the case.');
  else if (fileTab === 'findings') {
    const completed = puzzleOrder(model).filter(pid => state.done[pid]).reverse();
    body = completed.length ? h('div', { class: 'findings' }, completed.map(pid => {
      const p = model.puzzles[pid];
      return h('details', { class: 'panel', id: 'finding-' + pid },
        h('summary', {}, p.title), h('p', { class: 'eyebrow' }, state.done[pid]),
        h('p', {}, h('strong', {}, p.reveal.answer)), h('p', {}, p.reveal.why),
        p.story && h('div', { class: 'scene beat' }, storyParas(p.story)));
    })) : h('p', { class: 'muted' }, 'Your completed deductions and their explanations will appear here.');
  }
  else if (fileTab === 'people') body = h('div', { class: 'people' }, model.cast.map(c => h('div', { class: 'person' }, h('div', { class: 'avatar', 'aria-hidden': 'true' }, c.name.split(' ').filter(w => !w.endsWith('.')).map(w => w[0]).join('').slice(0, 2)), h('div', {}, h('h3', {}, c.name), h('p', {}, c.role)))), h('p', { class: 'muted' }, 'Everyone here is fictional.'));
  else if (fileTab === 'places') body = h('div', {}, visitedLocations(model, state).map(l => locationCard(l, 'Visited')), h('p', { class: 'muted' }, 'Places appear here once their chapter opens.'));
  else body = h('div', { class: 'evidence' }, btn('Compare documents', () => compare(ids.slice().reverse()), 'btn ghost big'), ids.slice().reverse().map(id => renderEvidence(id)));
  return h('div', { class: 'file' }, h('p', { class: 'eyebrow' }, 'Everything you’ve collected'), h('h1', {}, 'Case file'), tabsRow, body);
}

function renderPrep() {
  const started = state.started;
  const offlineBox = h('section', { class: `offline ${offline.ready ? 'ok' : ''}` },
    h('div', { class: 'offline-head' }, h('span', { class: 'light', 'aria-hidden': 'true' }), h('h2', {}, offline.ready ? 'Ready offline' : 'Not ready offline yet')),
    h('p', { role: 'status' }, offline.message),
    offline.supported ? h('div', { class: 'help-row' },
      btn(offline.ready ? 'Check again for updates' : 'Download for offline play', () => doDownload(), 'btn primary', { disabled: offline.busy || null }),
      btn('Check this phone', () => doCheck(), 'btn ghost', { disabled: offline.busy || null })) : null);
  const cover = h('div', { class: 'cover' },
    h('div', { class: 'folder-tab' }, 'Case No. 06-12'),
    h('div', { class: 'cover-stamp', 'aria-hidden': 'true' }, started ? 'Open' : 'Sealed'),
    h('p', { class: 'eyebrow' }, 'Confidential · for two'),
    h('h1', { class: 'cover-title' }, prep.coverTitle),
    h('p', { class: 'cover-line' }, prep.coverLine),
    h('p', {}, prep.intro));
  return h('div', { class: 'prep' }, cover,
    h('dl', { class: 'facts' }, prep.facts.map(f => [h('dt', {}, f.label), h('dd', {}, f.value)])),
    offlineBox,
    h('div', { class: 'actions' }, started
      ? btn('Return to the case', () => go('play'), 'btn primary big')
      : btn('Open the case', startCase, 'btn primary big'),
      !started ? h('p', { class: 'muted center' }, 'Only when you’re both at the start, drinks ordered.') : null),
    h('p', { class: 'muted center' }, model !== latest ? 'Your existing case is open in its original edition. Restart only if you want to erase it and play the new one.' : 'Edition ' + model.contentVersion),
    h('details', { class: 'panel', open: !offline.ready || null }, h('summary', {}, 'Install on the iPhone'), h('ol', {}, prep.install.map(t => h('li', {}, t))), h('p', { class: 'muted' }, prep.contextNote)),
    h('details', { class: 'panel' }, h('summary', {}, 'What to bring'), h('ul', {}, prep.bring.map(t => h('li', {}, t)))),
    h('details', { class: 'panel' }, h('summary', {}, 'Daylight & conditions'), h('p', {}, prep.daylight)),
    h('details', { class: 'panel' }, h('summary', {}, 'How it works'), h('ul', {}, prep.rules.map(t => h('li', {}, t)))),
    started ? h('details', { class: 'panel' }, h('summary', {}, 'Restart'), h('p', {}, 'Erase this phone’s progress and start the case from the beginning.'), btn('Restart the investigation…', confirmRestart, 'btn danger')) : null);
}

function restartCase() {
  const fresh = newState();
  if (!store.restart(fresh)) {
    if (store.status === 'conflict') return conflict();
    showDialog('Couldn’t restart', 'The save could not be replaced. Check storage and reopen the app.', [['Close']]);
    return;
  }
  location.reload();
}

function confirmRestart() {
  showDialog('Erase all progress?', [h('p', {}, 'This deletes your saved investigation on this phone. It can’t be undone.')],
    [['Cancel', null, 'btn ghost'], ['Erase and restart', restartCase, 'btn danger']]);
}

function startCase() {
  const begin = () => { commit(actions.start(state)); go('play'); };
  if (!offline.ready) showDialog('Not downloaded for offline play', [h('p', {}, 'Parts of the route may have weak signal. Download for offline play first, from the Home Screen app.')], [['Go back', null, 'btn ghost'], ['Start anyway', begin, 'btn primary']]);
  else begin();
}

function renderTabs() {
  tabs.replaceChildren();
  const items = state.started ? [['play', 'Case', '<path d="M4 5h16v14H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9h8M8 13h5" stroke="currentColor" stroke-width="2"/>'], ['file', 'File', '<path d="M3 7h7l2 2h9v10H3z" fill="none" stroke="currentColor" stroke-width="2"/>'], ['prep', 'Setup', '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="currentColor" stroke-width="2"/>']] : [];
  tabs.hidden = !items.length;
  for (const [id, label, icon] of items) tabs.append(h('button', { type: 'button', class: `tab${view === id ? ' on' : ''}`, 'aria-current': view === id ? 'page' : null, onclick: () => go(id) }, svg(`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${icon}</svg>`), h('span', {}, label)));
}

function render() {
  if (store.blocked) return;
  if (screen) bookmarks.set(screen, {
    y: window.scrollY,
    docs: new Map([...main.querySelectorAll('details[id]')].map(d => [d.id, d.open])),
    folded: main.querySelector('#task')?.hidden
  });
  renderTabs();
  let node;
  if (view === 'file') node = renderFile();
  else if (view === 'play' && state.started) {
    const pos = position(model, state);
    node = pos.kind === 'ending' ? renderEnding() : pos.kind === 'intro' ? renderIntro(pos.chapter) : renderPuzzle(pos);
    document.body.dataset.chapter = pos.chapter?.number || 'end';
  } else { view = 'prep'; node = renderPrep(); document.body.dataset.chapter = 'prep'; }
  main.replaceChildren(node);
  screen = view === 'play' ? [view, state.index, position(model, state).kind, !!node.querySelector('.solved')].join('/')
    : view === 'file' ? 'file/' + fileTab : view;
  const memory = bookmarks.get(screen);
  for (const doc of main.querySelectorAll('details[id]')) {
    if (memory?.docs.has(doc.id)) doc.open = memory.docs.get(doc.id);
  }
  const task = main.querySelector('#task');
  if (task && memory && task.hidden !== memory.folded) main.querySelector('.jump').click();
  window.scrollTo(0, memory?.y || 0);
  if (!memory && node.querySelector('.solved')) jump('.solved');
}

// ---------- offline ----------
function refreshSetup() {
  if (view !== 'prep' || store.blocked) return;
  const box = main.querySelector('.offline');
  if (box) box.replaceWith(renderPrep().querySelector('.offline'));
}
async function doCheck() {
  offline.busy = true; offline.message = 'Checking every file on this phone…'; refreshSetup();
  try {
    const r = await workerRequest('CHECK', d => { offline.message = `Checking… ${d.done} / ${d.total}`; refreshSetup(); });
    offline.ready = !!r.ready;
    offline.message = r.ready ? 'Every chapter, clue, hint and backup is saved on this phone. You can play with no signal.' : 'Not everything is saved yet. Connect to the internet and tap Download for offline play.';
    if (offline.ready && offline.pending) offline.message = offline.pending;
  } catch { offline.ready = false; offline.message = 'Couldn’t check. Open the app with a connection and try again.'; }
  offline.busy = false; refreshSetup();
}
async function doDownload() {
  offline.busy = true; offline.message = 'Downloading…'; refreshSetup();
  try {
    const r = await workerRequest('DOWNLOAD', d => { offline.message = d.phase === 'download' ? `Downloading… ${d.done} / ${d.total} files` : `Checking… ${d.done} / ${d.total}`; refreshSetup(); });
    offline.busy = false; await doCheck();
    const running = offline.pkg;
    if (!running && r?.id) offline.pkg = r.id; // first download: this page already runs that version
    if (offline.ready && running && r?.id && r.id !== running) {
      offline.message = offline.pending = 'Update downloaded. Close and reopen to use it. An open case keeps its original edition.';
      refreshSetup();
    }
    return;
  } catch { offline.message = 'The download didn’t finish. Your progress is safe. Check your connection and try again.'; }
  offline.busy = false; refreshSetup();
}

// ---------- boot ----------
async function boot() {
  const base = new URL('../', import.meta.url);
  [prep, model] = await Promise.all(['content/preparation.json', 'content/adventure.json'].map(p => fetch(new URL(p, base)).then(r => { if (!r.ok) throw Error(p); return r.json(); })));
  latest = model;
  let storage;
  try { storage = window.localStorage; } catch { /* play in memory with a warning */ }
  store = new Persistence(storage);
  // Keep the original puzzle order and unlocked evidence for existing players.
  const previous = store.read(raw => raw);
  if (previous?.v === 2 && previous.started) {
    model = await fetch(new URL('content/edition-2.json', base)).then(r => r.json());
    if (store.changed()) return conflict();
  }
  state = newState();
  if (store.status === 'saved') {
    try {
      if (!(previous?.v === 2 && previous.started === false && previous.index === 0 && model === latest))
        state = restoreState(model, previous);
    } catch (error) {
      store.blocked = true;
      store.status = error.message === 'INCOMPATIBLE_SAVE' ? 'incompatible' : 'corrupt';
    }
  }
  const checkWindow = () => { if (store.changed()) conflict(); };
  window.addEventListener('storage', e => { if (e.key === SAVE_KEY || e.key === null) checkWindow(); });
  window.addEventListener('pageshow', checkWindow);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkWindow(); });
  if (store.blocked) {
    main.replaceChildren(h('div', { class: 'prep' }, h('h1', {}, 'Saved progress can’t be read'), h('p', {}, 'This save is damaged or from another edition. Nothing has been deleted.'), btn('Start fresh…', confirmRestart, 'btn danger')));
    return;
  }
  view = state.started ? 'play' : 'prep';
  render();
  saveStatus.textContent = store.status === 'unavailable' ? 'Not saving!' : state.started ? 'Saved' : '';
  saveStatus.classList.toggle('warn', store.status === 'unavailable');
  try {
    await connectOffline();
    offline.supported = true;
    const s = await workerRequest('STATUS');
    offline.pkg = s.hasPackage ? s.id : null;
    if (s.hasPackage) await doCheck(); else { offline.message = 'Download once, with a good connection, then the whole case works without signal.'; refreshSetup(); }
  } catch {
    offline.message = 'Offline download isn’t available in this browser. Open the game from the Home Screen app on the iPhone.';
    refreshSetup();
  }
}
boot().catch(() => { main.replaceChildren(h('div', { class: 'prep' }, h('h1', {}, 'The case file didn’t load'), h('p', {}, 'Check your connection and reopen. Saved progress is untouched.'))); });
