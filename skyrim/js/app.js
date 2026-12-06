{
/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const wiki = w => 'https://en.uesp.net/wiki/' + encodeURI(String(w).replace(/ /g,'_')).replace(/\?/g,'%3F');
const wl = (w, label='UESP wiki') => `<a class="wl" href="${esc(wiki(w))}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
const dlcName = {DG:'Dawnguard', DB:'Dragonborn', HF:'Hearthfire', CC:'Creation Club', base:''};
const locById = Object.fromEntries(SK.locs.map(l => [l.id, l]));
const holdById = Object.fromEntries(SK.holds.map(h => [h.id, h]));

/* label stacked table cells for phones */
const labeller = new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } });
labeller.observe(document.body, { childList: true, subtree: true });

/* ---------- saved state (this browser only) ---------- */
const KEY = 'skyrim-companion-v1';
let S = { c:{}, notes:{}, mods:{}, perks:{} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} updateOverall(); };
const isOn = k => !!S.c[k];
const setOn = (k, v) => { if (v) S.c[k] = 1; else delete S.c[k]; save(); };

/* ---------- screenshots (IndexedDB) ---------- */
let dbp = null;
const db = () => dbp || (dbp = new Promise((res, rej) => {
  try { const r = indexedDB.open('skyrim-companion', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('shots');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  } catch (e) { rej(e); }
}));
const shotGet = k => db().then(d => new Promise(r => { const q = d.transaction('shots').objectStore('shots').get(k); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); })).catch(() => null);
const shotPut = (k, v) => db().then(d => new Promise(r => { const t = d.transaction('shots','readwrite'); t.objectStore('shots').put(v, k); t.oncomplete = r; t.onerror = r; })).catch(() => {});
const shotDel = k => db().then(d => new Promise(r => { const t = d.transaction('shots','readwrite'); t.objectStore('shots').delete(k); t.oncomplete = r; })).catch(() => {});
const shot = (k, label) => `<div class="shot" data-shot="${esc(k)}"><span class="sig">${esc(String(label).slice(0,1))}</span><button class="add" type="button" data-addshot="${esc(k)}">Add your screenshot</button></div>`;
function hydrateShots(root = document) {
  root.querySelectorAll('.shot[data-shot]:not([data-h])').forEach(el => {
    el.dataset.h = 1;
    shotGet(el.dataset.shot).then(v => { if (v) setShotEl(el, v); });
  });
}
function setShotEl(el, v) {
  el.classList.add('has'); let img = el.querySelector('img');
  if (!img) { img = document.createElement('img'); img.alt = 'Your screenshot'; el.prepend(img); }
  img.src = v; el.querySelector('.add').textContent = 'Replace';
}
let shotTarget = null;
$('#shotInput').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !shotTarget) return;
  const k = shotTarget, url = URL.createObjectURL(f), img = new Image();
  img.onload = () => {
    const sc = Math.min(1, 960 / img.width), c = document.createElement('canvas');
    c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    const data = c.toDataURL('image/jpeg', .82);
    shotPut(k, data).then(() => document.querySelectorAll(`.shot[data-shot="${CSS.escape(k)}"]`).forEach(el => setShotEl(el, data)));
  };
  img.src = url;
});

/* ---------- reusable bits ---------- */
const tick = (k, label) => `<input class="tick" type="checkbox" data-k="${esc(k)}" ${isOn(k) ? 'checked' : ''} aria-label="${esc(label)}">`;
const locTag = id => { const l = locById[id]; return l ? `<button class="tag loc" type="button" data-loc="${esc(id)}">${esc(l.n)}</button>` : ''; };
const dlcTag = d => d && dlcName[d] ? `<span class="tag dlc">${esc(dlcName[d])}</span>` : '';
const meter = (done, total, label = '') => {
  const p = total ? Math.round(done / total * 100) : 0;
  return `<div class="meter">${label ? esc(label) + ' ' : ''}<span class="bar"><i style="width:${p}%"></i></span><b>${done}</b>/${total}</div>`;
};
const count = keys => keys.filter(isOn).length;
const questKey = q => 'q:' + q.id;
const locKey = l => 'loc:' + l.id;

/* ---------- sections ---------- */
const SECTIONS = [
  ['map','Map'],['main-quests','Main quests'],['side-quests','Side quests'],['misc-quests','Misc quests'],
  ['followers','Followers'],['races','Races'],['daedra','Daedric Princes'],['divines','Nine Divines'],
  ['alchemy','Alchemy'],['enchanting','Enchanting'],['spells','Spells & shouts'],['perks','Perks'],
  ['smithing','Smithing'],['books','Books'],['uniques','Unique items'],['cc','Creation Club'],['mods','Mods'],['progress','Progress']
];
$('#nav').innerHTML = SECTIONS.map(([id, n]) => `<a href="#${id}" data-s="${id}">${esc(n)}</a>`).join('');
const R = {};
const ui = { cityQ: '', mapTypes: new Set(Object.keys(SK.locTypes)), mapUndOnly: false, qFilter: 'all', alcSrc: 'all', alcFx: '', alcQ: '', pot: ['', '', ''], spellSchool: 'All', spellSort: { k: 'lv', dir: 1 }, spellTab: 'spells', tree: 'Alchemy', smithTab: 'armor', bookKind: 'all', bookQ: '', encKind: 'all', search: '' };

/* ---------- map ---------- */
const TYPE_COL = { city:'#a3242a', town:'#c2683a', dungeon:'#5b4a7a', ruin:'#6b5a3e', dwemer:'#a07a2c', shrine:'#7a2f6b', fort:'#3f5a6e', mine:'#55606a', camp:'#3f7a6a', home:'#2a6a8e', guild:'#1f3f5a', stone:'#4f6a2a', farm:'#8a7a2a', offmap:'#888' };
const MW = 1600, MH = 1175, MAPK = MH / MW;
let vb = { x: 0, y: 0, w: MW, h: MH }, selLoc = null;
R.map = () => {
  const vis = SK.locs.filter(l => l.t !== 'offmap');
  const disc = count(vis.map(locKey));
  const off = SK.locs.filter(l => l.t === 'offmap');
  return `<div class="head"><div class="grow"><h1>Map of Skyrim</h1><p>Tap a pin for its description, quests and items. Mark places as discovered as you find them. Drag to pan, scroll or use the buttons to zoom. Zoom right in on a city to see its walls and buildings, then tap a building for the people inside. Positions follow Map Genie; Solstheim is in the top-left box. Use the chips to hide types you don't need.</p></div>${meter(disc, vis.length, 'Discovered')}</div>
  <div class="bar-controls" id="mapFilters">${Object.entries(SK.locTypes).filter(([t]) => t !== 'offmap').map(([t, n]) => `<button class="chip" type="button" data-mt="${t}" aria-pressed="${ui.mapTypes.has(t)}"><span style="color:${TYPE_COL[t]}">●</span> ${esc(n)}</button>`).join('')}
  <label class="tl"><input class="tick" type="checkbox" id="undOnly" ${ui.mapUndOnly ? 'checked' : ''}> Undiscovered only</label></div>
  <div class="mapwrap"><div class="map" id="map">
    <svg id="msvg" viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Map of Skyrim with location pins">
      <rect x="-4000" y="-4000" width="9600" height="9200" fill="#cdbb94"/>
      <image href="img/skyrim-map.webp" x="0" y="0" width="${MW}" height="${MH}" preserveAspectRatio="none"/>
      <g class="inset"><rect x="22" y="22" width="318" height="236" rx="10"/><text class="hl" x="181" y="48">SOLSTHEIM</text><text class="hl sub" x="181" y="248">inset, not to scale</text></g>
      <g id="plans"></g>
      <g id="pins"></g>
    </svg>
    <div class="mapbtns"><button type="button" id="zin" aria-label="Zoom in">+</button><button type="button" id="zout" aria-label="Zoom out">−</button><button type="button" id="zre" aria-label="Reset view" style="font-size:16px">⟲</button></div>
    <div class="legend"><span><i style="background:#f2f4f0;border:1.5px solid #0e1317"></i>Undiscovered</span><span><i style="background:#a3242a"></i>Discovered (colour = type)</span></div>
  </div>
  <p class="note">City plans (buildings and residents): ${SK.cities.map(c => `<a class="tag" href="#city-${c.id}" style="text-decoration:none">${esc(c.n)}</a>`).join(' ')}</p>
  <p class="note">Other realms: ${off.map(l => `<button class="tag loc" type="button" data-loc="${l.id}">${esc(l.n)}</button>`).join(' ')}</p></div>`;
};
const PLAN_W = 600, PLAN_H = 420, PLAN_S = .1, PLAN_AT = 340;
function drawPins() {
  const g = $('#pins'); if (!g) return;
  const z = MW / vb.w, k = Math.pow(z, .75), r = 11 / k, showLabel = t => t === 'city' || (z > 1.8 && (t === 'town' || t === 'home')) || z > 3.6;
  const plans = vb.w <= PLAN_AT ? SK.cities.filter(c => { const l = locById[c.id]; return l && l.x > vb.x - 40 && l.x < vb.x + vb.w + 40 && l.y > vb.y - 30 && l.y < vb.y + vb.h + 30; }) : [];
  const planIds = new Set(plans.map(c => c.id));
  $('#plans').innerHTML = plans.map(c => { const l = locById[c.id];
    return `<g class="plan" transform="translate(${l.x - PLAN_W * PLAN_S / 2} ${l.y - PLAN_H * PLAN_S / 2}) scale(${PLAN_S})">${planSVG(c.id).svg}<text class="ptitle" x="${PLAN_W / 2}" y="-14">${esc(c.n)}</text></g>`; }).join('');
  g.innerHTML = SK.locs.filter(l => l.t !== 'offmap' && !planIds.has(l.id) && ui.mapTypes.has(l.t) && (!ui.mapUndOnly || !isOn(locKey(l)))).map(l => {
    const d = isOn(locKey(l)), rr = l.t === 'city' ? r * 1.45 : l.t === 'town' ? r : r * .78;
    return `<g class="pin ${d ? '' : 'und'} ${selLoc === l.id ? 'sel' : ''}" data-pin="${l.id}" tabindex="0" role="button" aria-label="${esc(l.n)}${d ? ', discovered' : ''}">
      <circle cx="${l.x}" cy="${l.y}" r="${rr}" fill="${TYPE_COL[l.t]}"/>
      ${showLabel(l.t) ? `<text x="${l.x + rr + 4 / k}" y="${l.y + 6 / k}" style="font-size:${18 / k}px;stroke-width:${4 / k}px">${esc(l.n)}</text>` : ''}</g>`;
  }).join('');
}
function setVB() { const s = $('#msvg'); if (s) { s.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); drawPins(); } }
function zoom(f, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2) {
  const nw = Math.min(MW * 1.1, Math.max(36, vb.w * f)), q = nw / vb.w;
  vb = { x: cx - (cx - vb.x) * q, y: cy - (cy - vb.y) * q, w: nw, h: nw * MAPK }; setVB();
}
function bindMap() {
  const svg = $('#msvg'); if (!svg) return;
  setVB();
  $('#zin').onclick = () => zoom(.7); $('#zout').onclick = () => zoom(1 / .7);
  $('#zre').onclick = () => { vb = { x: 0, y: 0, w: MW, h: MH }; setVB(); };
  const toSvg = (cx, cy) => { const b = svg.getBoundingClientRect(), s = Math.max(vb.w / b.width, vb.h / b.height); return [vb.x + (cx - b.left - (b.width - vb.w / s) / 2) * s, vb.y + (cy - b.top - (b.height - vb.h / s) / 2) * s, s]; };
  svg.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = toSvg(e.clientX, e.clientY); zoom(e.deltaY > 0 ? 1.15 : 1 / 1.15, x, y); }, { passive: false });
  let drag = null; const pts = new Map();
  svg.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    const bl = e.target.closest('[data-bldg]');
    drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, moved: false, pin: e.target.closest('[data-pin]')?.dataset.pin, bldg: bl && [bl.dataset.city, bl.dataset.bldg], dist: null };
    if (pts.size === 2) { const [a, b] = [...pts.values()]; drag.dist = Math.hypot(a[0] - b[0], a[1] - b[1]); drag.w = vb.w; }
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && drag.dist) {
      const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const [x, y] = toSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); zoom(drag.w / (d / drag.dist) / vb.w, x, y); drag.moved = true; return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) { drag.moved = true; svg.setPointerCapture(e.pointerId); svg.classList.add('drag'); }
    const s = toSvg(0, 0)[2]; vb.x = drag.vx - dx * s; vb.y = drag.vy - dy * s; svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  });
  const end = e => {
    pts.delete(e.pointerId); if (!drag) return;
    if (!drag.moved && drag.pin) openLoc(drag.pin);
    else if (!drag.moved && drag.bldg) openBuilding(...drag.bldg);
    if (pts.size === 0) { drag = null; svg.classList.remove('drag'); drawPins(); }
  };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  svg.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const p = e.target.closest('[data-pin]'), bl = e.target.closest('[data-bldg]'); if (p) { e.preventDefault(); openLoc(p.dataset.pin); } else if (bl) { e.preventDefault(); openBuilding(bl.dataset.city, bl.dataset.bldg); } });
  $('#mapFilters').addEventListener('click', e => { const b = e.target.closest('[data-mt]'); if (!b) return; const t = b.dataset.mt; ui.mapTypes.has(t) ? ui.mapTypes.delete(t) : ui.mapTypes.add(t); b.setAttribute('aria-pressed', ui.mapTypes.has(t)); drawPins(); });
  $('#undOnly').onchange = e => { ui.mapUndOnly = e.target.checked; drawPins(); };
}
function focusLoc(id) {
  const l = locById[id]; if (!l || l.t === 'offmap') return;
  const w = cityById[id] ? 110 : 520; vb = { x: l.x - w / 2, y: l.y - w * MAPK / 2, w, h: w * MAPK }; setVB();
}

/* ---------- details panel ---------- */
function openPanel(html) { $('#panelBody').innerHTML = html; $('#panel').hidden = false; hydrateShots($('#panel')); $('#panel').scrollTop = 0; }
function closePanel() { $('#panel').hidden = true; selLoc = null; drawPins(); }
$('#panelClose').onclick = closePanel;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#panel').hidden) closePanel(); });
document.addEventListener('keydown', e => { const bl = e.target.closest?.('.cplan [data-bldg]'); if (bl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openBuilding(bl.dataset.city, bl.dataset.bldg); } });
function questRow(q) {
  return `<div class="row ${isOn(questKey(q)) ? 'done' : ''}" id="${esc(questKey(q).replace(':', '-'))}">${tick(questKey(q), 'Completed: ' + q.n)}
  <div class="body"><div class="t">${esc(q.n)}</div>${q.d ? `<div class="d">${esc(q.d)}</div>` : ''}
  <div class="meta">${q.loc.map(locTag).join('')}${q.it.map(i => `<span class="tag it">${esc(i)}</span>`).join('')}${wl(q.w)}</div></div></div>`;
}
function openLoc(id) {
  const l = locById[id]; if (!l) return;
  selLoc = id; drawPins();
  const qs = SK.quests.filter(q => q.loc.includes(id));
  const us = SK.uniques.filter(u => u.loc.includes(id));
  const fs = SK.followers.filter(f => f.loc.includes(id));
  const os = SK.ores.filter(o => o.loc.includes(id));
  const ps = SK.princes.filter(p => p.loc.includes(id));
  const k = locKey(l);
  openPanel(`${shot(k, l.n)}<div class="pb">
    <div><h2>${esc(l.n)}</h2><div class="meta"><span class="tag">${esc(SK.locTypes[l.t])}</span>${holdById[l.h] ? `<span class="tag">${esc(holdById[l.h].n)}</span>` : ''}</div></div>
    <p style="margin:0">${esc(l.d)}</p>
    <label class="tl">${tick(k, 'Discovered: ' + l.n)} Discovered</label>
    ${cityById[id] ? `<a class="btn pri" href="#city-${esc(id)}" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none">Open city plan: ${cityById[id].b.length} buildings, ${npcsIn(id).length} people</a>` : ''}
    <div>${wl(l.w || 'Skyrim:' + l.n, 'Read more on UESP')}</div>
    ${ps.length ? `<h3>Daedric Prince</h3><div>${ps.map(p => `<span class="tag">${esc(p.n)}</span>`).join(' ')}</div>` : ''}
    ${qs.length ? `<h3>Quests here (${count(qs.map(questKey))}/${qs.length} done)</h3><div class="mini">${qs.map(questRow).join('')}</div>` : ''}
    ${us.length ? `<h3>Unique items</h3><div class="mini">${us.map(u => `<div class="row">${tick('u:' + slug(u.n), 'Found: ' + u.n)}<div class="body"><div class="t">${esc(u.n)}</div><div class="d">${esc(u.t)} · ${esc(u.d)}</div></div></div>`).join('')}</div>` : ''}
    ${fs.length ? `<h3>Followers</h3><div class="meta">${fs.map(f => `<span class="tag">${esc(f.n)}</span>`).join('')}</div>` : ''}
    ${os.length ? `<h3>Ore</h3><div class="meta">${os.map(o => `<span class="tag it">${esc(o.n)}</span>`).join('')}</div>` : ''}
    <h3>Your notes</h3><textarea data-note="${esc(k)}" placeholder="Anything to remember about this place">${esc(S.notes[k] || '')}</textarea>
  </div>`);
}
document.addEventListener('input', e => { const n = e.target.closest('[data-note]'); if (n) { S.notes[n.dataset.note] = n.value; if (!n.value) delete S.notes[n.dataset.note]; save(); } });

/* ---------- city plans ---------- */
const cityById = Object.fromEntries(SK.cities.map(c => [c.id, c]));
const cityIdOf = n => SK.cities.find(c => c.n === n)?.id;
const AROUND = 'Around town';
const npcsIn = id => SK.npcs.filter(n => n.city === cityById[id].n);
const CAT_ORDER = ['Government', 'Guilds & temples', 'Inns', 'Shops', 'Houses', 'Other places', AROUND];
const CAT_COL = { 'Government': '#a3242a', 'Guilds & temples': '#1f3f5a', 'Inns': '#c2683a', 'Shops': '#a07a2c', 'Houses': '#6b4f36', 'Other places': '#55606a', [AROUND]: '#3f7a6a' };
/* Schematic walled plans. Shapes are a rough likeness of each city in a 600 x 420 frame;
   buildings are packed inside the walls, important ones nearest the keep. Not survey-accurate. */
const PLAN_SHAPES = {
  whiterun:  { wall: 'stone', pts: '300,28 420,48 520,118 560,218 520,318 420,384 300,400 180,384 80,318 40,218 80,118 180,48', keep: [300, 86], gate: [110, 350], inner: '205,40 395,40 440,150 160,150' },
  solitude:  { wall: 'stone', pts: '40,150 120,78 300,58 480,48 570,88 576,210 500,262 300,276 120,286 40,256', keep: [520, 130], gate: [44, 200], arch: true },
  windhelm:  { wall: 'stone', pts: '60,50 540,50 560,80 560,370 530,392 70,392 40,362 40,80', keep: [300, 88], gate: [560, 230], bridge: true },
  riften:    { wall: 'wood', pts: '48,62 552,62 562,372 38,372', keep: [300, 92], gate: [42, 300], canal: [205, 235] },
  markarth:  { wall: 'cliff', pts: '60,392 56,150 136,62 300,28 464,62 544,150 540,392', keep: [300, 66], gate: [300, 392] },
  ravenrock: { wall: 'stone', pts: '70,60 530,60 540,350 60,350', keep: [300, 96], gate: [300, 350] },
  dawnstar:  { wall: 'open', pts: '40,128 560,104 572,340 40,356', keep: [500, 150], gate: [300, 350], sea: 'top' },
  falkreath: { wall: 'open', pts: '60,86 540,86 540,338 60,338', keep: [450, 130], gate: [60, 212] },
  morthal:   { wall: 'open', pts: '80,76 520,76 520,344 80,344', keep: [300, 108], gate: [300, 344] },
  winterhold:{ wall: 'open', pts: '60,150 470,150 470,340 60,340', keep: [400, 196], gate: [60, 250], college: true }
};
const PLAN_ORDER = ['Government', 'Guilds & temples', 'Inns', 'Shops', 'Other places', 'Houses', AROUND];
function inPoly(x, y, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
const hashN = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const planCache = {};
function cityBuildings(cid) {
  const c = cityById[cid], ppl = npcsIn(cid);
  const bs = [...c.b, ...(ppl.some(n => !n.b) ? [{ n: AROUND, cat: AROUND, note: '' }] : [])];
  return CAT_ORDER.flatMap(cat => bs.filter(b => b.cat === cat)).map((b, i) => ({ ...b, no: i + 1 }));
}
function planSVG(cid) {
  if (planCache[cid]) return planCache[cid];
  const sh = PLAN_SHAPES[cid] || PLAN_SHAPES.falkreath, P = sh.pts.split(' ').map(p => p.split(',').map(Number));
  const list = cityBuildings(cid), houses = list.filter(b => b.cat !== AROUND);
  const area = Math.abs(P.reduce((a, p, i) => { const q = P[(i + 1) % P.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
  let cs = Math.min(74, Math.max(36, Math.sqrt(area / (houses.length * 2.1))));
  const sq = (sh.canal ? [PLAN_W * .5, sh.canal[1] + 44] : [(sh.gate[0] * 2 + sh.keep[0]) / 3, (sh.gate[1] * 2 + sh.keep[1]) / 3]);
  const free = (x, y) => { const h = cs * .46; if (sh.canal && y + h > sh.canal[0] - 4 && y - h < sh.canal[1] + 4) return false;
    return [[0, 0], [-h, -h], [h, -h], [-h, h], [h, h]].every(([dx, dy]) => inPoly(x + dx, y + dy, P)) && Math.hypot(x - sh.gate[0], y - sh.gate[1]) > cs * .9 && Math.hypot(x - sq[0], y - sq[1]) > cs * .95; };
  let cells = [];
  for (let tries = 0; tries < 12; tries++) {
    cells = []; for (let y = cs / 2; y < PLAN_H; y += cs) for (let x = cs / 2 + ((y / cs | 0) % 2) * cs * .25; x < PLAN_W; x += cs) if (free(x, y)) cells.push([x, y]);
    if (cells.length >= houses.length) break; cs *= .92;
  }
  const byKeep = [...cells].sort((a, b) => Math.hypot(a[0] - sh.keep[0], a[1] - sh.keep[1]) - Math.hypot(b[0] - sh.keep[0], b[1] - sh.keep[1]));
  const rank = c => PLAN_ORDER.indexOf(c);
  const order = [...houses].sort((a, b) => rank(a.cat) - rank(b.cat) || a.no - b.no);
  const taken = new Set(), pos = {};
  // important buildings hug the keep; houses fill from the gate side outwards so streets read naturally
  order.forEach(b => { const pool = b.cat === 'Houses' ? [...byKeep].reverse() : byKeep; const cell = pool.find(c => !taken.has(c)); if (!cell) return; taken.add(cell); pos[b.n] = cell; });
  const wallCls = 'wall ' + sh.wall;
  let svg = '';
  if (sh.sea === 'top') svg += `<path class="water" d="M-30 -30H630V${P[1][1] - 12}C450 ${P[1][1] + 10} 200 ${P[0][1] + 8} -30 ${P[0][1] - 6}Z"/>`;
  if (sh.arch) svg += `<path class="water" d="M-30 350C150 320 380 420 630 370V450H-30Z"/><path class="arch" d="M300 272C330 350 430 375 520 255L524 300C440 420 310 395 268 280Z"/>`;
  svg += `<polygon class="ground" points="${sh.pts}"/>`;
  if (sh.canal) svg += `<rect class="water" x="${P[3][0] + 4}" y="${sh.canal[0]}" width="${P[2][0] - P[3][0] - 8}" height="${sh.canal[1] - sh.canal[0]}"/>`;
  svg += `<path class="road" d="M${sh.gate[0]} ${sh.gate[1]}Q${sq[0]} ${sq[1]} ${sh.keep[0]} ${sh.keep[1]}"/>`;
  if (sh.inner) svg += `<polygon class="wall inner" points="${sh.inner}"/>`;
  svg += `<polygon class="${wallCls}" points="${sh.pts}"/>`;
  if (sh.wall === 'stone') svg += P.map(([x, y]) => `<rect class="tower" x="${x - 9}" y="${y - 9}" width="18" height="18" rx="2"/>`).join('');
  if (sh.bridge) svg += `<path class="bridgep" d="M560 214H640M560 246H640"/>`;
  if (sh.college) svg += `<path class="bridgep" d="M440 160L520 60M452 168L532 68"/><rect class="tower" x="500" y="20" width="70" height="56" rx="6"/>`;
  svg += `<g class="gate"><rect x="${sh.gate[0] - 15}" y="${sh.gate[1] - 9}" width="30" height="18" rx="3"/><text x="${sh.gate[0]}" y="${sh.gate[1] + 4}">GATE</text></g>`;
  const rect = b => { const [x, y] = pos[b.n], h = hashN(b.n), big = b.cat === 'Government' || b.cat === 'Guilds & temples';
    const w = cs * (big ? .9 : .62 + (h % 20) / 100), d = cs * (big ? .78 : .5 + ((h >> 5) % 18) / 100), rot = b.cat === 'Houses' ? ((h >> 9) % 25) - 12 : ((h >> 9) % 9) - 4;
    return `<g class="house" data-city="${cid}" data-bldg="${esc(b.n)}" tabindex="0" role="button" aria-label="${b.no}. ${esc(b.n)}" style="--c:${CAT_COL[b.cat]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})">
      <title>${b.no}. ${esc(b.n)}</title><rect x="${(-w / 2).toFixed(1)}" y="${(-d / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${d.toFixed(1)}" rx="2"/>
      <path class="ridge" d="M${(-w / 2 + 3).toFixed(1)} 0H${(w / 2 - 3).toFixed(1)}"/>${b.cat === 'Government' ? `<rect class="tw" x="${(w / 2 - 10).toFixed(1)}" y="${(-d / 2 - 6).toFixed(1)}" width="14" height="14" rx="2"/>` : ''}
      <text transform="rotate(${-rot})" y="${(cs * .1).toFixed(1)}" style="font-size:${Math.max(11, cs * .3).toFixed(1)}px">${b.no}</text></g>`; };
  svg += houses.filter(b => pos[b.n]).map(rect).join('');
  const ar = list.find(b => b.cat === AROUND);
  if (ar) svg += `<g class="house square" data-city="${cid}" data-bldg="${AROUND}" tabindex="0" role="button" aria-label="${ar.no}. ${AROUND}" transform="translate(${sq[0].toFixed(1)} ${sq[1].toFixed(1)})"><title>${ar.no}. ${AROUND}: people with no fixed building</title><circle r="${(cs * .42).toFixed(1)}"/><text y="${(cs * .1).toFixed(1)}" style="font-size:${Math.max(11, cs * .3).toFixed(1)}px">${ar.no}</text></g>`;
  return planCache[cid] = { svg, list, missing: houses.filter(b => !pos[b.n]).length };
}
R.city = () => {
  const id = location.hash.slice(6), c = cityById[id], ppl = npcsIn(id), q = ui.cityQ.toLowerCase();
  const plan = planSVG(id), bs = plan.list;
  const res = b => ppl.filter(n => (n.b || AROUND) === b.n);
  const match = b => !q || b.n.toLowerCase().includes(q) || res(b).some(n => n.n.toLowerCase().includes(q));
  const hits = q ? bs.filter(match).map(b => b.n) : [];
  return `<div class="head"><div class="grow"><p style="margin:0"><a href="#map">← Map</a> · <button class="tag loc" type="button" data-loc="${esc(id)}">${esc(c.n)} on the map</button></p><h1 style="margin-top:6px">${esc(c.n)}</h1>
    <p>Every building in ${esc(c.n)} and the ${ppl.length} named people who live or work there. Tap a building on the plan or in the list to see its residents with race, gender, level, class, factions, whether they are essential, whether they respawn, and their Ref ID and Base ID.</p></div>
    <div class="bar-controls" style="margin:0"><input class="txt" id="cityQ" type="search" placeholder="Find a building or person" value="${esc(ui.cityQ)}" aria-label="Find a building or person"></div></div>
  <figure class="planfig"><svg class="cplan ${q ? 'searching' : ''}" viewBox="-20 -10 ${PLAN_W + 60} ${PLAN_H + 30}" role="group" aria-label="Plan of ${esc(c.n)}">${plan.svg}</svg>
    <figcaption><span class="pkey">${PLAN_ORDER.filter(cat => bs.some(b => b.cat === cat)).map(cat => `<span><i style="background:${CAT_COL[cat]}"></i>${esc(cat)}</span>`).join('')}</span>
    Schematic plan: the walls and the number of buildings follow the city, but positions are arranged, not surveyed. Important buildings sit nearest the keep.${plan.missing ? ` ${plan.missing} building${plan.missing > 1 ? 's' : ''} did not fit and appear only in the list.` : ''}</figcaption></figure>
  <style>${hits.map(n => `.cplan [data-bldg="${n.replace(/["\\]/g, '')}"]`).join(',') || '.none'}{opacity:1!important;filter:drop-shadow(0 0 6px #fff)}</style>
  <div class="cityplan">${CAT_ORDER.map(cat => { const list = bs.filter(b => b.cat === cat && match(b)); if (!list.length) return '';
    return `<section><h2 style="font-size:18px;margin:14px 0 8px">${esc(cat)}</h2><div class="bldgs">${list.map(b => { const r = res(b);
      return `<button class="bldg" type="button" data-bldg="${esc(b.n)}" style="--c:${CAT_COL[cat]}"><span class="bno">${b.no}</span>
        <span class="bn">${esc(b.n)}</span><span class="note">${r.length ? r.length + (r.length === 1 ? ' person' : ' people') : 'No named residents'}${b.note ? ' · ' + esc(b.note) : ''}</span>
        ${q && r.some(n => n.n.toLowerCase().includes(q)) ? `<span class="note">Match: ${esc(r.filter(n => n.n.toLowerCase().includes(q)).map(n => n.n).join(', '))}</span>` : ''}</button>`; }).join('')}</div></section>`; }).join('') || '<div class="empty">Nothing matches.</div>'}</div>
  <p class="note" style="margin-top:16px">Building lists and NPC details from <a href="https://en.uesp.net/wiki/Skyrim:${esc(c.n.replace(/ /g, '_'))}" target="_blank" rel="noopener">UESP</a> (CC BY-SA 2.5). Generic guards and unnamed citizens are not listed. Form IDs starting xx come from a DLC; replace xx with its load-order number for console use.</p>`;
};
function openBuilding(cid, bname, focusName) {
  const c = cityById[cid], ppl = npcsIn(cid).filter(n => (n.b || AROUND) === bname), b = c.b.find(x => x.n === bname);
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
  openPanel(`<div class="pb"><div><h2>${esc(bname)}</h2><div class="meta"><span class="tag">${esc(b ? b.cat : AROUND)}</span><span class="tag">${esc(c.n)}</span>${bname !== AROUND ? wl('Skyrim:' + bname) : ''}</div></div>
    ${ppl.length ? `<p class="note" style="margin:0">${ppl.length} named ${ppl.length === 1 ? 'person' : 'people'}</p>` : '<p class="note">No named NPCs are listed for this building on UESP.</p>'}
    ${ppl.map(n => `<article class="npc ${n.n === focusName ? 'flash' : ''}" id="npc-${esc(slug(n.n))}"><h3 style="font-size:17px;margin:0;color:var(--ink);font-family:Cinzel,serif">${esc(n.n)}</h3>
      <dl>${row('Race', esc(n.race))}${row('Gender', esc(n.g))}${row('Level', esc(n.lv))}${row('Class', esc(n.cl))}${row('Essential', esc(n.ess))}${row('Respawns', esc(n.resp))}
      ${row('Ref ID', n.ref ? `<code>${esc(n.ref)}</code>` : '')}${row('Base ID', n.base ? `<code>${esc(n.base)}</code>` : '')}${row('Added by', esc(n.mod))}
      ${row('Factions', n.fac.length ? `<details><summary>${n.fac.length} faction${n.fac.length > 1 ? 's' : ''}</summary>${n.fac.map(f => esc(f)).join('<br>')}</details>` : '')}</dl>
      ${wl(n.w)}</article>`).join('')}</div>`);
  if (focusName) setTimeout(() => document.getElementById('npc-' + slug(focusName))?.scrollIntoView({ block: 'center' }), 50);
}

/* ---------- quests ---------- */
function questSection(cat, title, blurb) {
  const qs = SK.quests.filter(q => q.cat === cat);
  const groups = [...new Set(qs.map(q => q.g))];
  const f = ui.qFilter;
  const show = q => f === 'all' || (f === 'open' ? !isOn(questKey(q)) : isOn(questKey(q)));
  return `<div class="head"><div class="grow"><h1>${esc(title)}</h1><p>${esc(blurb)}</p></div>${meter(count(qs.map(questKey)), qs.length, 'Completed')}</div>
  <div class="bar-controls">${['all', 'open', 'done'].map(v => `<button class="chip" type="button" data-qf="${v}" aria-pressed="${f === v}">${{ all: 'All', open: 'Not completed', done: 'Completed' }[v]}</button>`).join('')}</div>
  ${groups.map(g => { const gq = qs.filter(q => q.g === g), vis = gq.filter(show);
    return `<section class="group"><header><h2>${esc(g)}</h2>${meter(count(gq.map(questKey)), gq.length)}</header>${vis.length ? vis.map(questRow).join('') : '<div class="empty">Nothing to show with this filter.</div>'}</section>`; }).join('')}`;
}
R['main-quests'] = () => questSection('main', 'Main quests', 'The Dragonborn story, plus the Dawnguard and Dragonborn DLC main lines. Tap a place to see it on the map.');
R['side-quests'] = () => questSection('side', 'Side quests', 'Faction questlines, Daedric quests and the major side quests.');
R['misc-quests'] = () => questSection('misc', 'Misc quests', 'Thanehoods, Hearthfire, collections, and the odd jobs of each town (the wiki keeps the full lists).');

/* ---------- people & powers ---------- */
R.followers = () => {
  const fs = SK.followers;
  return `<div class="head"><div class="grow"><h1>Followers</h1><p>Where to find each follower and how to recruit them. Tick the ones you have recruited.</p></div>${meter(count(fs.map(f => 'f:' + slug(f.n))), fs.length, 'Recruited')}</div>
  <div class="cards">${fs.map(f => { const k = 'f:' + slug(f.n); return `<article class="card" id="${esc(k.replace(':', '-'))}">${shot(k, f.n)}<div class="cb">
    <div class="ct"><h3>${esc(f.n)}</h3>${tick(k, 'Recruited: ' + f.n)}</div>
    <dl><dt>Race</dt><dd>${esc(f.race)}</dd><dt>Where</dt><dd>${esc(f.where)}</dd><dt>Recruit</dt><dd>${esc(f.how)}</dd></dl>
    <div class="foot2">${f.loc.map(locTag).join('')}${dlcTag(f.dlc)}${wl(f.w)}</div></div></article>`; }).join('')}</div>`;
};
R.races = () => `<div class="head"><div class="grow"><h1>Races</h1><p>The ten playable races, their racial powers and the skills they start strong in.</p></div></div>
  <div class="cards">${SK.races.map(r => `<article class="card">${shot('r:' + slug(r.n), r.n)}<div class="cb"><h3>${esc(r.n)}${r.aka ? ` <span class="note">(${esc(r.aka)})</span>` : ''}</h3><p>${esc(r.d)}</p>
    <dl><dt>Power</dt><dd>${esc(r.power)}</dd><dt>Skills</dt><dd>${esc(r.skills)}</dd></dl><div class="foot2">${wl(r.w)}</div></div></article>`).join('')}</div>`;
R.daedra = () => {
  const ps = SK.princes;
  return `<div class="head"><div class="grow"><h1>Daedric Princes</h1><p>Each Prince, their quest and the artifact it gives. Tick the quest when done.</p></div>${meter(ps.filter(p => { const q = SK.quests.find(x => x.n === p.q); return q && isOn(questKey(q)); }).length, ps.length, 'Quests done')}</div>
  <div class="cards">${ps.map(p => { const q = SK.quests.find(x => x.n === p.q); return `<article class="card">${shot('dp:' + slug(p.n), p.n)}<div class="cb">
    <div class="ct"><h3>${esc(p.n)}</h3>${q ? tick(questKey(q), 'Quest completed: ' + p.q) : ''}</div><p>${esc(p.d)}</p>
    <dl><dt>Sphere</dt><dd>${esc(p.sphere)}</dd><dt>Quest</dt><dd>${q ? `${esc(p.q)} · ${wl(q.w, 'quest')}` : esc(p.q)}</dd><dt>Artifact</dt><dd>${esc(p.art)}</dd></dl>
    <div class="foot2">${p.loc.map(locTag).join('')}${wl(p.w)}</div></div></article>`; }).join('')}</div>`;
};
R.divines = () => `<div class="head"><div class="grow"><h1>The Nine Divines</h1><p>The gods of the Empire, the blessing their shrines grant, and the quests and amulets tied to them.</p></div>${meter(count(SK.divines.map(d => 'dv:' + slug(d.n))), 9, 'Blessings received')}</div>
  <div class="cards">${SK.divines.map(d => { const k = 'dv:' + slug(d.n); return `<article class="card">${shot(k, d.n)}<div class="cb"><div class="ct"><h3>${esc(d.n)}</h3>${tick(k, 'Blessing received: ' + d.n)}</div><p>${esc(d.d)}</p>
    <dl><dt>Sphere</dt><dd>${esc(d.sphere)}</dd><dt>Shrine</dt><dd>${esc(d.bless)}</dd><dt>Quest / item</dt><dd>${esc(d.rel)}</dd></dl><div class="foot2">${wl(d.w)}</div></div></article>`; }).join('')}</div>`;

/* ---------- alchemy ---------- */
const ING = SK.ingredients, ingBy = Object.fromEntries(ING.map(i => [i.n, i]));
const ALL_FX = [...new Set(ING.flatMap(i => i.fx))].sort();
function brew(names) {
  const list = names.filter(Boolean).map(n => ingBy[n]); if (list.length < 2) return [];
  return ALL_FX.filter(e => list.filter(i => i.fx.includes(e)).length >= 2);
}
const fxChips = (fx, hit = []) => `<div class="fx">${fx.map(e => `<span class="${SK.isGood(e) ? '' : 'bad'} ${hit.includes(e) ? 'hit' : ''}">${esc(e)}</span>`).join('')}</div>`;
R.alchemy = () => {
  const opts = sel => `<option value="">Choose ingredient</option>` + ING.map(i => `<option ${i.n === sel ? 'selected' : ''}>${esc(i.n)}</option>`).join('');
  return `<div class="head"><div class="grow"><h1>Alchemy</h1><p>All ${ING.length} base, Dawnguard, Dragonborn and Hearthfire ingredients with their four effects. Tick what you have discovered, mix in the potion maker, or find recipes for an effect.</p></div>${meter(count(ING.map(i => 'i:' + slug(i.n))), ING.length, 'Collected')}</div>
  <div class="two" style="margin-bottom:16px">
    <div class="box"><h2>Potion maker</h2><p class="note">Pick two or three ingredients. Effects shared by at least two of them go into the potion.</p>
      <div style="display:grid;gap:8px">${[0, 1, 2].map(n => `<select data-pot="${n}" aria-label="Ingredient ${n + 1}">${opts(ui.pot[n])}</select>`).join('')}</div>
      <div class="result" id="potRes" style="margin-top:10px"></div></div>
    <div class="box"><h2>Recipe finder</h2><p class="note">Choose an effect to see every ingredient that has it and the best pairs.</p>
      <select id="recFx" aria-label="Effect"><option value="">Choose effect</option>${ALL_FX.map(e => `<option ${e === ui.alcFx ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
      <div class="result" id="recRes" style="margin-top:10px"></div></div>
  </div>
  <div class="bar-controls">${['all', 'base', 'DG', 'DB', 'HF'].map(s => `<button class="chip" type="button" data-src="${s}" aria-pressed="${ui.alcSrc === s}">${{ all: 'All', base: 'Base game', DG: 'Dawnguard', DB: 'Dragonborn', HF: 'Hearthfire' }[s]}</button>`).join('')}
    <input class="txt" id="alcQ" type="search" placeholder="Filter ingredients" value="${esc(ui.alcQ)}" aria-label="Filter ingredients"></div>
  <div class="tw"><table class="stack"><thead><tr><th>Have</th><th>Ingredient</th><th>Effects</th><th>Source</th><th>Wiki &amp; pictures</th></tr></thead><tbody id="ingBody"></tbody></table></div>
  <section class="group" style="margin-top:16px"><header><h2>Creation Club ingredients</h2></header>${SK.ccIngredients.map(c => `<div class="row"><div class="body"><div class="t">${esc(c.n)}</div><div class="d">${esc(c.d)}</div><div class="meta">${wl(c.w)}</div></div></div>`).join('')}
  <div class="row"><div class="body d">CC effects are not in this guide yet, so they are left out of the potion maker.</div></div></section>`;
};
function alchemyBind() {
  const draw = () => {
    const q = ui.alcQ.toLowerCase();
    const rows = ING.filter(i => (ui.alcSrc === 'all' || i.src === ui.alcSrc) && (!q || i.n.toLowerCase().includes(q) || i.fx.some(e => e.toLowerCase().includes(q))));
    $('#ingBody').innerHTML = rows.map(i => { const k = 'i:' + slug(i.n); return `<tr id="${esc(k.replace(':', '-'))}"><td class="c">${tick(k, 'Collected: ' + i.n)}</td><td><b>${esc(i.n)}</b></td><td>${fxChips(i.fx, ui.alcFx ? [ui.alcFx] : [])}</td><td>${esc(dlcName[i.src] || 'Base game')}</td><td>${wl((i.src === 'DG' ? 'Dawnguard:' : i.src === 'DB' ? 'Dragonborn:' : i.src === 'HF' ? 'Hearthfire:' : 'Skyrim:') + i.n, 'UESP')}</td></tr>`; }).join('') || '<tr><td colspan="5" class="empty">No ingredients match.</td></tr>';
    const fx = brew(ui.pot);
    $('#potRes').innerHTML = ui.pot.filter(Boolean).length < 2 ? '<span class="note">Pick at least two ingredients.</span>' : fx.length ? `<b>${fx.some(e => !SK.isGood(e)) && fx.some(SK.isGood) ? 'Mixed potion' : fx.every(SK.isGood) ? 'Potion' : 'Poison'}</b> with ${fx.length} effect${fx.length > 1 ? 's' : ''}:${fxChips(fx)}${ui.pot.filter(Boolean).some(n => !fx.some(e => ingBy[n].fx.includes(e))) ? '<p class="note">One ingredient adds nothing and will be wasted.</p>' : ''}` : '<span class="note">These ingredients share no effects. Nothing would be made.</span>';
    const e = ui.alcFx;
    if (!e) { $('#recRes').innerHTML = '<span class="note">No effect chosen.</span>'; return; }
    const has = ING.filter(i => i.fx.includes(e));
    const pairs = [];
    for (let a = 0; a < has.length; a++) for (let b = a + 1; b < has.length; b++) { const f = brew([has[a].n, has[b].n]); pairs.push([has[a].n, has[b].n, f]); }
    pairs.sort((x, y) => (y[2].filter(SK.isGood(e) ? SK.isGood : z => !SK.isGood(z)).length - y[2].length * .01) - (x[2].filter(SK.isGood(e) ? SK.isGood : z => !SK.isGood(z)).length - x[2].length * .01));
    $('#recRes').innerHTML = `<p style="margin:0 0 6px"><b>${has.length}</b> ingredients have ${esc(e)}: ${has.map(i => esc(i.n)).join(', ')}.</p><b>Strong pairs</b>${pairs.slice(0, 6).map(p => `<div style="margin-top:6px">${esc(p[0])} + ${esc(p[1])}${fxChips(p[2], [e])}</div>`).join('')}`;
  };
  document.querySelectorAll('[data-pot]').forEach(s => s.onchange = () => { ui.pot[+s.dataset.pot] = s.value; draw(); });
  $('#recFx').onchange = e => { ui.alcFx = e.target.value; draw(); };
  $('#alcQ').oninput = e => { ui.alcQ = e.target.value; draw(); };
  document.querySelectorAll('[data-src]').forEach(b => b.onclick = () => { ui.alcSrc = b.dataset.src; document.querySelectorAll('[data-src]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  draw();
}

/* ---------- enchanting ---------- */
R.enchanting = () => {
  const es = SK.enchants.filter(e => ui.encKind === 'all' || e.k === ui.encKind);
  return `<div class="head"><div class="grow"><h1>Enchanting</h1><p>Every enchantment you can learn by disenchanting, the slots it goes on, and what to disenchant. Tick the ones you have learnt.</p></div>${meter(count(SK.enchants.map(e => 'e:' + slug(e.n))), SK.enchants.length, 'Learnt')}</div>
  <div class="bar-controls">${['all', 'Weapon', 'Apparel'].map(k => `<button class="chip" type="button" data-ek="${k}" aria-pressed="${ui.encKind === k}">${k === 'all' ? 'All' : k}</button>`).join('')}</div>
  <div class="tw"><table class="stack"><thead><tr><th>Learnt</th><th>Enchantment</th><th>Type</th><th>Slots</th><th>Learn from</th><th>Wiki</th></tr></thead><tbody>
  ${es.map(e => { const k = 'e:' + slug(e.n); return `<tr id="${esc(k.replace(':', '-'))}"><td class="c">${tick(k, 'Learnt: ' + e.n)}</td><td><b>${esc(e.n)}</b></td><td>${esc(e.k)}</td><td>${esc(e.slots)}</td><td>${esc(e.d)}</td><td>${wl(e.w, 'UESP')}</td></tr>`; }).join('')}</tbody></table></div>`;
};

/* ---------- spells ---------- */
R.spells = () => {
  const tab = ui.spellTab, schools = ['All', 'Alteration', 'Conjuration', 'Destruction', 'Illusion', 'Restoration'], lv = ['Novice', 'Apprentice', 'Adept', 'Expert', 'Master'];
  const sk = ui.spellSort, val = {
    learnt: s => isOn('sp:' + slug(s.n)) ? 0 : 1, n: s => s.n, s: s => s.s, lv: s => lv.indexOf(s.lv),
    dlc: s => ['', 'DG', 'DB'].indexOf(s.dlc) };
  const cmp = (a, b) => { const x = val[sk.k](a), y = val[sk.k](b); return (x < y ? -1 : x > y ? 1 : 0) * sk.dir || lv.indexOf(a.lv) - lv.indexOf(b.lv) || a.s.localeCompare(b.s) || a.n.localeCompare(b.n); };
  const sp = SK.spells.filter(s => ui.spellSchool === 'All' || s.s === ui.spellSchool).sort(cmp);
  const th = (k, label) => `<th aria-sort="${sk.k === k ? (sk.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button class="sortb" type="button" data-sort="${k}">${label}<span aria-hidden="true">${sk.k === k ? (sk.dir > 0 ? ' ▲' : ' ▼') : ' ↕'}</span></button></th>`;
  return `<div class="head"><div class="grow"><h1>Spells & shouts</h1><p>Spells by school and level, and every dragon shout with its three words.</p></div>${tab === 'spells' ? meter(count(SK.spells.map(s => 'sp:' + slug(s.n))), SK.spells.length, 'Learnt') : meter(count(SK.shouts.map(s => 'sh:' + slug(s.n))), SK.shouts.length, 'Shouts unlocked')}</div>
  <div class="bar-controls"><button class="chip" type="button" data-st="spells" aria-pressed="${tab === 'spells'}">Spells</button><button class="chip" type="button" data-st="shouts" aria-pressed="${tab === 'shouts'}">Shouts</button>
  ${tab === 'spells' ? `<select id="school" aria-label="School">${schools.map(s => `<option ${s === ui.spellSchool ? 'selected' : ''}>${s}</option>`).join('')}</select>` : ''}</div>
  ${tab === 'spells' ? `<div class="tw"><table class="stack"><thead><tr>${th('learnt', 'Learnt')}${th('n', 'Spell')}${th('s', 'School')}${th('lv', 'Level')}${th('dlc', 'Game / DLC')}<th>Wiki</th></tr></thead><tbody>
    ${sp.map(s => { const k = 'sp:' + slug(s.n); return `<tr id="${esc(k.replace(':', '-'))}"><td class="c">${tick(k, 'Learnt: ' + s.n)}</td><td><b>${esc(s.n)}</b></td><td>${esc(s.s)}</td><td>${esc(s.lv)}</td><td>${esc(dlcName[s.dlc] || 'Base game')}</td><td>${wl((s.dlc === 'DG' ? 'Dawnguard:' : s.dlc === 'DB' ? 'Dragonborn:' : 'Skyrim:') + s.n, 'UESP')}</td></tr>`; }).join('')}</tbody></table></div>`
  : `<div class="tw"><table class="stack"><thead><tr><th>All 3 words</th><th>Shout</th><th>Words</th><th>Effect</th><th>Where to learn</th><th>Wiki</th></tr></thead><tbody>
    ${SK.shouts.map(s => { const k = 'sh:' + slug(s.n); return `<tr id="${esc(k.replace(':', '-'))}"><td class="c">${tick(k, 'All words learnt: ' + s.n)}</td><td><b>${esc(s.n)}</b> ${dlcTag(s.dlc)}</td><td><i>${esc(s.words)}</i></td><td>${esc(s.d)}</td><td>${esc(s.where)}<div class="meta">${s.loc.map(locTag).join('')}</div></td><td>${wl((s.dlc === 'DG' ? 'Dawnguard:' : s.dlc === 'DB' ? 'Dragonborn:' : 'Skyrim:') + s.n, 'UESP (all walls)')}</td></tr>`; }).join('')}</tbody></table></div>`}`;
};

/* ---------- perks ---------- */
const perkKey = (t, p) => t + '|' + p;
const spent = () => Object.values(S.perks).reduce((a, b) => a + b, 0);
R.perks = () => {
  const t = ui.tree, tree = SK.perkTrees[t], ord = !!S.mods.ordinator;
  const inTree = tree.reduce((a, p) => a + (S.perks[perkKey(t, p[0])] || 0), 0), maxTree = tree.reduce((a, p) => a + p[1], 0);
  return `<div class="head"><div class="grow"><h1>Perks</h1><p>Plan your build: tap the circles to take perk ranks. The game gives one perk point per level, plus a few from Legendary skills and the Oghma Infinium.</p></div>
    <div class="meter">Perk points spent <b>${spent()}</b> · reaches level <b>${spent() + 1}</b></div></div>
  <div class="bar-controls"><select id="tree" aria-label="Skill tree">${Object.entries(SK.skillGroup).map(([g, l]) => `<optgroup label="${g}">${l.map(s => `<option ${s === t ? 'selected' : ''}>${s}</option>`).join('')}</optgroup>`).join('')}</select>
    <label class="tl"><input class="tick" type="checkbox" id="ordT" ${ord ? 'checked' : ''}> Ordinator installed</label>
    <button class="btn sm" type="button" id="perkClear">Clear this tree</button> ${meter(inTree, maxTree, t)}</div>
  ${ord ? `<div class="ordbox"><h3>Ordinator: ${esc(t)}</h3><p style="margin:6px 0">${esc(SK.ordinator[t])}</p><h3 style="margin-top:10px">Confirmed Ordinator perks in this tree</h3>
    <div class="perks" style="margin:8px 0">${(SK.ordinatorPerks[t] || []).map(([n, req, r, fx]) => { const pk = 'ord:' + n, have = S.perks[perkKey(t, pk)] || 0; return `<div class="perk"><div><b>${esc(n)}</b> <span class="req">· needs ${esc(t)} ${req}${r > 1 ? `, ${r} ranks` : ''}</span></div><p class="note" style="margin:0">${esc(fx)}</p>
      <div class="pips">${Array.from({ length: r }, (_, i) => `<button class="pip ${i < have ? 'on' : ''}" type="button" data-perk="${esc(pk)}" data-r="${i + 1}" aria-label="${esc(n)} rank ${i + 1}" aria-pressed="${i < have}">${i + 1}</button>`).join('')}</div></div>`; }).join('')}</div>
    <p class="note" style="margin:0">Ordinator has about 470 perks; these two per tree are the ones its official description lists. The full tree is on the <a href="https://www.nexusmods.com/skyrimspecialedition/mods/1137" target="_blank" rel="noopener">Nexus page ↗</a>, which blocks automated reading, so paste it into the chat to add the rest. The vanilla planner below stays for reference.</p></div>` : ''}
  <div class="perks">${tree.map(([n, r, req]) => { const have = S.perks[perkKey(t, n)] || 0; return `<div class="perk"><div><b>${esc(n)}</b> <span class="req">· needs ${esc(t)} ${req}${r > 1 ? `, ${r} ranks` : ''}</span></div>
    <div class="pips">${Array.from({ length: r }, (_, i) => `<button class="pip ${i < have ? 'on' : ''}" type="button" data-perk="${esc(n)}" data-r="${i + 1}" aria-label="${esc(n)} rank ${i + 1}" aria-pressed="${i < have}">${i + 1}</button>`).join('')}</div>${wl('Skyrim:' + n, 'UESP')}</div>`; }).join('')}</div>`;
};
function perksBind() {
  $('#tree').onchange = e => { ui.tree = e.target.value; render(); };
  $('#ordT').onchange = e => { S.mods.ordinator = e.target.checked; save(); render(); };
  $('#perkClear').onclick = () => { SK.perkTrees[ui.tree].forEach(p => delete S.perks[perkKey(ui.tree, p[0])]); (SK.ordinatorPerks[ui.tree] || []).forEach(p => delete S.perks[perkKey(ui.tree, 'ord:' + p[0])]); save(); render(); };
  document.querySelectorAll('[data-perk]').forEach(b => b.onclick = () => {
    const k = perkKey(ui.tree, b.dataset.perk), r = +b.dataset.r, cur = S.perks[k] || 0;
    const nv = cur === r ? r - 1 : r; if (nv) S.perks[k] = nv; else delete S.perks[k]; save(); render();
  });
}

/* ---------- smithing ---------- */
R.smithing = () => {
  const tab = ui.smithTab;
  const pieces = SK.armorPieces, wtypes = SK.weaponTypes;
  const noShield = new Set(['Scaled', 'Steel Plate', 'Leather']), noBow = new Set(['Iron', 'Steel']);
  const hasA = (m, p) => !(p === 'Shield' && noShield.has(m.n)), hasW = (m, p) => !(p === 'Bow' && noBow.has(m.n));
  const armKeys = SK.materials.flatMap(m => pieces.filter(p => hasA(m, p)).map(p => 'sa:' + slug(m.n + ' ' + p)));
  const wKeys = SK.weaponMaterials.flatMap(m => wtypes.filter(p => hasW(m, p)).map(p => 'sw:' + slug(m.n + ' ' + p)));
  const head = `<div class="head"><div class="grow"><h1>Smithing</h1><p>What each material needs, which perk unlocks it, a checklist of every piece you have forged, and where to mine the ore.</p></div>
    ${tab === 'armor' ? meter(count(armKeys), armKeys.length, 'Armour forged') : tab === 'weapons' ? meter(count(wKeys), wKeys.length, 'Weapons forged') : ''}</div>
    <div class="bar-controls">${[['armor', 'Armour'], ['weapons', 'Weapons'], ['ore', 'Ore & mines']].map(([k, n]) => `<button class="chip" type="button" data-sm="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}</div>`;
  if (tab === 'ore') return head + `<div class="cards">${SK.ores.map(o => `<article class="card"><div class="cb"><h3>${esc(o.n)}</h3><p>${esc(o.d)}</p><dl><dt>Makes</dt><dd>${esc(o.gives)}</dd></dl><div class="foot2">${o.loc.map(locTag).join('') || '<span class="note">Scattered veins</span>'}${wl('Skyrim:' + o.n.replace(' Ore', ''))}</div></div></article>`).join('')}</div>`;
  const isA = tab === 'armor', mats = isA ? SK.materials : SK.weaponMaterials, cols = isA ? pieces : wtypes, pre = isA ? 'sa:' : 'sw:';
  const has = isA ? hasA : hasW;
  return head + `<div class="tw" style="margin-bottom:16px"><table class="stack"><thead><tr><th>Material</th>${isA ? '<th>Weight</th>' : ''}<th>Perk needed</th><th>Materials</th>${isA ? '<th>Improve with</th>' : ''}</tr></thead><tbody>
    ${mats.map(m => `<tr><td><b>${esc(m.n)}</b></td>${isA ? `<td>${esc(m.k)}</td>` : ''}<td>${esc(m.perk)}</td><td>${esc(m.mats)}</td>${isA ? `<td>${esc(m.imp)}</td>` : ''}</tr>`).join('')}</tbody></table></div>
    <p class="note">Exact counts per piece vary; open the UESP smithing page for each item's full recipe: ${wl('Skyrim:Smithing', 'Smithing on UESP')}</p>
    <h2 style="margin:16px 0 8px">${isA ? 'Armour' : 'Weapon'} checklist</h2>
    <div class="tw"><table class="grid-check"><thead><tr><th>Material</th>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>
    ${mats.map(m => `<tr><td><b>${esc(m.n)}</b></td>${cols.map(c => has(m, c) ? `<td>${tick(pre + slug(m.n + ' ' + c), m.n + ' ' + c)}</td>` : '<td class="na">—</td>').join('')}</tr>`).join('')}</tbody></table></div>`;
};

/* ---------- books ---------- */
R.books = () => {
  const kinds = ['all', 'Lore', 'Skill', 'Quest', 'DLC'], bq = ui.bookQ.toLowerCase();
  const bs = SK.books.filter(b => (ui.bookKind === 'all' || (ui.bookKind === 'DLC' ? b.dlc === 'DLC' : b.k.startsWith(ui.bookKind))) && (!bq || [b.n, b.k, b.a, b.d].some(x => x.toLowerCase().includes(bq))));
  return `<div class="head"><div class="grow"><h1>Books</h1><p>All ${SK.books.length} books found in Skyrim and its DLCs, including ${SK.books.filter(b => b.k.startsWith('Skill')).length} skill books, with author, description and form ID. Notes and letters are not included. Each title links to its full text on UESP and to readings you can listen to.</p></div>${meter(count(SK.books.map(b => 'b:' + slug(b.n))), SK.books.length, 'Read')}</div>
  <div class="bar-controls">${kinds.map(k => `<button class="chip" type="button" data-bk="${k}" aria-pressed="${ui.bookKind === k}">${k === 'all' ? 'All' : k === 'Skill' ? 'Skill books' : k === 'Quest' ? 'Quest books' : k === 'DLC' ? 'DLC books' : k}</button>`).join('')}
    <input class="txt" id="bookQ" type="search" placeholder="Filter by title, author, skill" value="${esc(ui.bookQ)}" aria-label="Filter books"> <span class="note">${bs.length} shown</span></div>
  <div class="tw"><table class="stack"><thead><tr><th>Read</th><th>Title</th><th>Author</th><th>Kind</th><th>About</th><th>Form ID</th><th>Read or listen</th></tr></thead><tbody>
  ${bs.map(b => { const k = 'b:' + slug(b.n); return `<tr id="${esc(k.replace(':', '-'))}"><td class="c">${tick(k, 'Read: ' + b.n)}</td><td><b>${esc(b.n)}</b>${b.dlc ? ' <span class="tag dlc">DLC</span>' : ''}</td><td>${esc(b.a)}</td><td>${esc(b.k)}</td><td>${esc(b.d)}</td><td><code>${esc(b.id)}</code></td><td>${wl(b.w, 'Text')} · <a class="wl" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Skyrim book club ' + b.n)}" target="_blank" rel="noopener">Book club reading ↗</a></td></tr>`; }).join('')}</tbody></table></div>
  <p class="note">Book list, authors, descriptions and form IDs from <a href="https://en.uesp.net/wiki/Skyrim:Books" target="_blank" rel="noopener">UESP</a> (CC BY-SA 2.5). Form IDs starting xx come from a DLC; replace xx with that DLC's load-order number for console use.</p>`;
};

/* ---------- unique items ---------- */
R.uniques = () => {
  const lotd = !!S.mods.lotd, us = SK.uniques;
  return `<div class="head"><div class="grow"><h1>Unique items</h1><p>Artifacts, named weapons and Dragon Priest masks: where they are and what they do.${lotd ? ' Legacy of the Dragonborn is on, so you can also tick items displayed in the museum.' : ''}</p></div>
    ${meter(count(us.map(u => 'u:' + slug(u.n))), us.length, 'Found')}${lotd ? meter(count(us.map(u => 'm:' + slug(u.n))), us.length, 'Displayed') : ''}</div>
  <div class="cards">${us.map(u => { const k = 'u:' + slug(u.n); return `<article class="card" id="${esc(k.replace(':', '-'))}">${shot(k, u.n)}<div class="cb">
    <div class="ct"><h3>${esc(u.n)}</h3>${tick(k, 'Found: ' + u.n)}</div><p>${esc(u.d)}</p>
    <dl><dt>Type</dt><dd>${esc(u.t)}</dd><dt>Where</dt><dd>${esc(u.where)}</dd></dl>
    ${lotd ? `<label class="tl">${tick('m:' + slug(u.n), 'Displayed in museum: ' + u.n)} Displayed in the museum</label>` : ''}
    <div class="foot2">${u.loc.map(locTag).join('')}${wl(u.w)}</div></div></article>`; }).join('')}</div>`;
};

/* ---------- creation club ---------- */
R.cc = () => {
  const F = SK.fishing, hs = SK.homes;
  return `<div class="head"><div class="grow"><h1>Creation Club</h1><p>Fishing and player homes, including the Hearthfire, Dragonborn and Anniversary Edition homes.</p></div></div>
  <div class="two"><div class="box"><h2>Fishing</h2><p>${esc(F.intro)}</p><ul>${F.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${wl('Skyrim:Fishing', 'Fishing on UESP')}</div>
  <div class="box"><h2>Fish caught ${meter(count(F.fish.map(f => 'fi:' + slug(f))), F.fish.length)}</h2><div class="perks" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr))">${F.fish.map(f => `<label class="tl">${tick('fi:' + slug(f), 'Caught: ' + f)} ${esc(f)}</label>`).join('')}</div><p class="note">Species list is a guide; check UESP for where each one lives.</p></div></div>
  <section class="group" style="margin-top:16px"><header><h2>Player homes</h2>${meter(count(hs.map(h => 'h:' + slug(h.n))), hs.length, 'Owned')}</header>
  ${hs.map(h => { const k = 'h:' + slug(h.n); return `<div class="row ${isOn(k) ? 'done' : ''}">${tick(k, 'Owned: ' + h.n)}<div class="body"><div class="t">${esc(h.n)} ${dlcTag(h.src)}</div><div class="d">${esc(h.where)} · ${esc(h.d)}</div><div class="meta">${h.loc.map(locTag).join('')}${wl(h.w)}</div></div></div>`; }).join('')}</section>`;
};

/* ---------- mods ---------- */
R.mods = () => `<div class="head"><div class="grow"><h1>Mod support</h1><p>Turn on the mods you play with. Each one adds its own checklist here, and Legacy of the Dragonborn adds museum tracking to Unique items. Ordinator is switched on from the Perks page.</p></div></div>
  <div class="cards">${SK.mods.map(m => { const on = !!S.mods[m.id]; return `<article class="card"><div class="cb">
    <div class="ct"><h3>${esc(m.n)}</h3><label class="tl"><input class="tick" type="checkbox" data-mod="${m.id}" ${on ? 'checked' : ''} aria-label="I use ${esc(m.n)}"> I use it</label></div>
    <p>${esc(m.d)}</p>
    ${on ? `<h3 style="font-size:15px;margin-top:6px">${esc(m.listName)} ${meter(count(m.list.map(x => 'mod:' + m.id + ':' + slug(x))), m.list.length)}</h3>
      <div>${m.list.map(x => `<label class="tl" style="display:flex">${tick('mod:' + m.id + ':' + slug(x), x)} ${esc(x)}</label>`).join('')}</div>` : ''}
    <div class="foot2"><a class="wl" href="${esc(m.url)}" target="_blank" rel="noopener">Nexus Mods page ↗</a></div></div></article>`; }).join('')}
  <article class="card"><div class="cb"><div class="ct"><h3>Ordinator - Perks of Skyrim</h3><label class="tl"><input class="tick" type="checkbox" data-mod="ordinator" ${S.mods.ordinator ? 'checked' : ''} aria-label="I use Ordinator"> I use it</label></div>
  <p>Perk overhaul with over 400 perks. When on, the Perks page shows what Ordinator changes in each tree.</p><div class="foot2"><a class="wl" href="#perks">Open Perks</a> <a class="wl" href="https://www.nexusmods.com/skyrimspecialedition/mods/1137" target="_blank" rel="noopener">Nexus Mods page ↗</a></div></div></article></div>`;

/* ---------- progress / backup ---------- */
function stats() {
  const vis = SK.locs.filter(l => l.t !== 'offmap');
  const rows = [
    ['map', 'Places discovered', vis.map(locKey)],
    ['main-quests', 'Main quests', SK.quests.filter(q => q.cat === 'main').map(questKey)],
    ['side-quests', 'Side quests', SK.quests.filter(q => q.cat === 'side').map(questKey)],
    ['misc-quests', 'Misc quests', SK.quests.filter(q => q.cat === 'misc').map(questKey)],
    ['followers', 'Followers recruited', SK.followers.map(f => 'f:' + slug(f.n))],
    ['divines', 'Blessings', SK.divines.map(d => 'dv:' + slug(d.n))],
    ['alchemy', 'Ingredients', ING.map(i => 'i:' + slug(i.n))],
    ['enchanting', 'Enchantments learnt', SK.enchants.map(e => 'e:' + slug(e.n))],
    ['spells', 'Spells learnt', SK.spells.map(s => 'sp:' + slug(s.n))],
    ['spells', 'Shouts unlocked', SK.shouts.map(s => 'sh:' + slug(s.n))],
    ['books', 'Books read', SK.books.map(b => 'b:' + slug(b.n))],
    ['uniques', 'Unique items found', SK.uniques.map(u => 'u:' + slug(u.n))],
    ['cc', 'Homes owned', SK.homes.map(h => 'h:' + slug(h.n))]
  ];
  return rows.map(([s, n, ks]) => ({ s, n, d: count(ks), t: ks.length }));
}
function updateOverall() {
  const st = stats(), d = st.reduce((a, b) => a + b.d, 0), t = st.reduce((a, b) => a + b.t, 0);
  $('#overall').innerHTML = `<b>${t ? Math.round(d / t * 100) : 0}%</b> complete`;
}
R.progress = () => `<div class="head"><div class="grow"><h1>Progress</h1><p>Your ticks, notes and perk plan are saved in this browser only. Copy a backup to move them to another device or browser.</p></div></div>
  <div class="stats">${stats().map(s => `<a href="#${s.s}"><b>${esc(s.n)}</b>${meter(s.d, s.t)}</a>`).join('')}</div>
  <div class="two" style="margin-top:16px"><div class="box"><h2>Backup</h2><p class="note">Copies your progress as text. Screenshots stay in this browser and are not included.</p>
    <textarea id="bk" readonly aria-label="Backup text">${esc(JSON.stringify(S))}</textarea><div style="display:flex;gap:8px;margin-top:8px"><button class="btn pri" type="button" id="copyBk">Copy backup</button><span id="copyMsg" class="note" aria-live="polite"></span></div></div>
  <div class="box"><h2>Restore</h2><p class="note">Paste a backup here. It replaces your current progress.</p><textarea id="rs" aria-label="Paste backup"></textarea>
    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn" type="button" id="doRs">Restore</button><button class="btn" type="button" id="doReset">Start a new playthrough</button><span id="rsMsg" class="note" aria-live="polite"></span></div></div></div>`;
function progressBind() {
  $('#copyBk').onclick = () => { const t = $('#bk'); navigator.clipboard?.writeText(t.value).then(() => $('#copyMsg').textContent = 'Copied.', () => { t.select(); $('#copyMsg').textContent = 'Select-all done: press Ctrl/Cmd+C.'; }) ?? (t.select(), $('#copyMsg').textContent = 'Press Ctrl/Cmd+C to copy.'); };
  $('#doRs').onclick = () => { try { const v = JSON.parse($('#rs').value); if (!v || typeof v.c !== 'object') throw 0; S = Object.assign({ c: {}, notes: {}, mods: {}, perks: {} }, v); save(); render(); $('#rsMsg').textContent = 'Restored.'; } catch (e) { $('#rsMsg').textContent = 'That is not a valid backup.'; } };
  let armed = false;
  $('#doReset').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Tap again to clear all ticks'; return; } S = { c: {}, notes: {}, mods: S.mods, perks: {} }; save(); render(); };
}

/* ---------- search ---------- */
function searchIndex() {
  const out = [];
  SK.locs.forEach(l => out.push({ n: l.n, k: 'Place', go: () => { location.hash = '#map'; setTimeout(() => { focusLoc(l.id); openLoc(l.id); }, 30); } }));
  SK.quests.forEach(q => out.push({ n: q.n, k: q.g + ' quest', go: () => goTo(q.cat + '-quests', questKey(q)) }));
  SK.followers.forEach(f => out.push({ n: f.n, k: 'Follower', go: () => goTo('followers', 'f:' + slug(f.n)) }));
  SK.races.forEach(r => out.push({ n: r.n, k: 'Race', go: () => goTo('races') }));
  SK.princes.forEach(p => out.push({ n: p.n, k: 'Daedric Prince', go: () => goTo('daedra') }));
  SK.divines.forEach(d => out.push({ n: d.n, k: 'Divine', go: () => goTo('divines') }));
  ING.forEach(i => out.push({ n: i.n, k: 'Ingredient', go: () => { ui.alcQ = i.n; goTo('alchemy', 'i:' + slug(i.n)); } }));
  ALL_FX.forEach(e => out.push({ n: e, k: 'Alchemy effect', go: () => { ui.alcFx = e; goTo('alchemy'); } }));
  SK.enchants.forEach(e => out.push({ n: e.n, k: 'Enchantment', go: () => { ui.encKind = 'all'; goTo('enchanting', 'e:' + slug(e.n)); } }));
  SK.spells.forEach(s => out.push({ n: s.n, k: s.s + ' spell', go: () => { ui.spellTab = 'spells'; ui.spellSchool = 'All'; goTo('spells', 'sp:' + slug(s.n)); } }));
  SK.shouts.forEach(s => out.push({ n: s.n + ' (' + s.words + ')', k: 'Shout', go: () => { ui.spellTab = 'shouts'; goTo('spells', 'sh:' + slug(s.n)); } }));
  Object.entries(SK.perkTrees).forEach(([t, ps]) => ps.forEach(p => out.push({ n: p[0], k: t + ' perk', go: () => { ui.tree = t; goTo('perks'); } })));
  SK.books.forEach(b => out.push({ n: b.n, k: 'Book', go: () => { ui.bookKind = 'all'; goTo('books', 'b:' + slug(b.n)); } }));
  SK.uniques.forEach(u => out.push({ n: u.n, k: 'Unique item', go: () => goTo('uniques', 'u:' + slug(u.n)) }));
  SK.homes.forEach(h => out.push({ n: h.n, k: 'Player home', go: () => goTo('cc') }));
  SK.mods.forEach(m => out.push({ n: m.n, k: 'Mod', go: () => goTo('mods') }));
  SK.npcs.forEach(n => out.push({ n: n.n, k: 'Resident of ' + n.city + (n.b ? ', ' + n.b : ''), go: () => { location.hash = '#city-' + cityIdOf(n.city); setTimeout(() => openBuilding(cityIdOf(n.city), n.b || AROUND, n.n), 60); } }));
  return out;
}
let IDX = null, results = [];
function goTo(sec, key) {
  if (location.hash !== '#' + sec) location.hash = '#' + sec; else render();
  if (key) setTimeout(() => { const el = document.getElementById(key.replace(':', '-')); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); } }, 60);
}
$('#searchForm').addEventListener('submit', e => { e.preventDefault(); ui.search = $('#q').value.trim(); if (location.hash !== '#search') location.hash = '#search'; else render(); });
$('#q').addEventListener('input', e => { ui.search = e.target.value.trim(); if (ui.search.length > 1) { if (location.hash !== '#search') location.hash = '#search'; else render(true); } });
R.search = () => {
  IDX = IDX || searchIndex();
  const q = ui.search.toLowerCase();
  results = q ? IDX.filter(r => r.n.toLowerCase().includes(q) || r.k.toLowerCase().includes(q)).slice(0, 80) : [];
  return `<div class="head"><div class="grow"><h1>Search</h1><p>${q ? `${results.length} result${results.length === 1 ? '' : 's'} for “${esc(ui.search)}”.` : 'Type in the search box above.'}</p></div></div>
  <section class="group">${results.map((r, i) => `<div class="row"><div class="body"><button class="tag" type="button" data-res="${i}" style="font-size:16px;min-height:36px">${esc(r.n)}</button> <span class="note">${esc(r.k)}</span></div></div>`).join('') || '<div class="empty">Nothing found.</div>'}</section>`;
};

/* ---------- render & events ---------- */
function current() { const h = location.hash.slice(1); if (h.startsWith('city-') && cityById[h.slice(5)]) return 'city'; return R[h] ? h : 'map'; }
function render(keepFocus) {
  const s = current();
  document.querySelectorAll('#nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.s === (s === 'city' ? 'map' : s)));
  $('#main').innerHTML = R[s]();
  document.title = (s === 'city' ? cityById[location.hash.slice(6)].n : SECTIONS.find(x => x[0] === s)?.[1] || 'Search') + ' · Skyrim Companion';
  if (s === 'map') bindMap();
  if (s === 'alchemy') alchemyBind();
  if (s === 'perks') perksBind();
  if (s === 'progress') progressBind();
  hydrateShots($('#main'));
  if (!keepFocus && s !== 'search') $('#nav a[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
window.addEventListener('hashchange', () => { if (current() !== 'map') $('#panel').hidden = true; if (current() === 'city') ui.cityQ = ''; render(); if (current() !== 'search') window.scrollTo(0, 0); });

document.addEventListener('change', e => {
  const t = e.target;
  if (t.matches('.tick[data-k]')) {
    setOn(t.dataset.k, t.checked);
    document.querySelectorAll(`.tick[data-k="${CSS.escape(t.dataset.k)}"]`).forEach(x => { x.checked = t.checked; x.closest('.row')?.classList.toggle('done', t.checked); });
    if (t.dataset.k.startsWith('loc:')) drawPins();
    const s = current();
    if (t.closest('#main') && s !== 'map' && s !== 'alchemy' && s !== 'search') { const y = window.scrollY; render(true); window.scrollTo(0, y); }
    else if (s === 'map') { const m = $('#main .meter'); if (m) { const vis = SK.locs.filter(l => l.t !== 'offmap'); m.outerHTML = meter(count(vis.map(locKey)), vis.length, 'Discovered'); } }
  }
  if (t.matches('[data-mod]')) { S.mods[t.dataset.mod] = t.checked; save(); const y = window.scrollY; render(true); window.scrollTo(0, y); }
});
document.addEventListener('click', e => {
  const t = e.target;
  const add = t.closest('[data-addshot]'); if (add) { shotTarget = add.dataset.addshot; $('#shotInput').click(); return; }
  const lc = t.closest('[data-loc]'); if (lc) { const id = lc.dataset.loc; if (current() !== 'map') { location.hash = '#map'; setTimeout(() => { focusLoc(id); openLoc(id); }, 40); } else { focusLoc(id); openLoc(id); } return; }
  const qf = t.closest('[data-qf]'); if (qf) { ui.qFilter = qf.dataset.qf; render(true); return; }
  const ek = t.closest('[data-ek]'); if (ek) { ui.encKind = ek.dataset.ek; render(true); return; }
  const so = t.closest('[data-sort]'); if (so) { const k = so.dataset.sort; ui.spellSort = ui.spellSort.k === k ? { k, dir: -ui.spellSort.dir } : { k, dir: 1 }; render(true); document.querySelector(`[data-sort="${k}"]`)?.focus(); return; }
  const st = t.closest('[data-st]'); if (st) { ui.spellTab = st.dataset.st; render(true); return; }
  const sm = t.closest('[data-sm]'); if (sm) { ui.smithTab = sm.dataset.sm; render(true); return; }
  const bk = t.closest('[data-bk]'); if (bk) { ui.bookKind = bk.dataset.bk; render(true); return; }
  const bl = t.closest('[data-bldg]'); if (bl && !bl.closest('#msvg')) { openBuilding(bl.dataset.city || location.hash.slice(6), bl.dataset.bldg); return; }
  const rs = t.closest('[data-res]'); if (rs) { results[+rs.dataset.res]?.go(); return; }
});
document.addEventListener('input', e => { if (e.target.id === 'cityQ') { ui.cityQ = e.target.value; const pos = e.target.selectionStart; render(true); const i = $('#cityQ'); i.focus(); i.setSelectionRange(pos, pos); } });
document.addEventListener('input', e => { if (e.target.id === 'bookQ') { ui.bookQ = e.target.value; const pos = e.target.selectionStart; render(true); const i = $('#bookQ'); i.focus(); i.setSelectionRange(pos, pos); } });
document.addEventListener('change', e => { if (e.target.id === 'school') { ui.spellSchool = e.target.value; render(true); } });

render();
updateOverall();
}
