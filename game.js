'use strict';
/* Snowball Showdown - Merry Christmas from your GCLS IT Unit */
const FONT_URL = 'fonts/PressStart2P-Regular.woff2';
const SPRITES = [
  { name: 'Mark A.', src: 'sprites/mark-a.png' },
  { name: 'Mikel', src: 'sprites/mikel.png' },
  { name: 'Bryson', src: 'sprites/bryson.png' },
  { name: 'Savannah', src: 'sprites/savannah.png' },
  { name: 'Mark K.', src: 'sprites/mark-k.png' },
  { name: 'Jerry', src: 'sprites/jerry.png' },
  { name: 'Brian', src: 'sprites/brian.png' },
  { name: 'Shawn', src: 'sprites/shawn.png' },
  { name: 'Mary', src: 'sprites/mary.png' },
  { name: 'Ahmad', src: 'sprites/ahmad.png' },
  { name: 'Doug', src: 'sprites/doug.png' },
];

const W = 320, H = 180;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d', { alpha: false }); // every frame paints the full background
cv.width = W; cv.height = H;
ctx.imageSmoothingEnabled = false;
const cursorCv = document.getElementById('cursor');
cursorCv.width = W; cursorCv.height = H;
const cursorCtx = cursorCv.getContext('2d');

function fit() {
  const s0 = Math.min(innerWidth / W, innerHeight / H);
  const s = s0 >= 2 ? Math.floor(s0) : s0;
  cv.style.width = (W * s) + 'px';
  cv.style.height = (H * s) + 'px';
  document.getElementById('stage').style.setProperty('--px', s + 'px'); // lets HTML overlays size themselves in game pixels
}
addEventListener('resize', fit); fit();

const C = {
  bg: '#0f1830', red: '#d62839', green: '#3ddc84', yellow: '#ffd23f', blue: '#4da3ff', lred: '#ff4d4d',
  white: '#ffffff', snow: '#eef4ff', snow2: '#d3def2', snow3: '#b9c6de', outline: '#14142a', dark: '#0c1224',
  rackA: '#26314f', rackB: '#34416a', rackC: '#1b2440', harbor: '#0d84c7', harborD: '#0a6aa1',
  gray1: '#5b6478', gray2: '#525b6e', gray3: '#3f4659', gar1: '#1f6b3a', gar2: '#2e8b4a'
};
const LIGHTS = [C.lred, C.green, C.blue, C.yellow];

const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const pick = arr => arr[(Math.random() * arr.length) | 0];
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; }
function R(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), w, h); }
// each radius/colour is drawn pixel by pixel once, then reused as an image
const discCache = new Map();
function disc(g, cx, cy, r, col) {
  if (r < 0) return;
  const key = r + '|' + col;
  let c = discCache.get(key);
  if (!c) {
    let dg; [c, dg] = mk(2 * r + 1, 2 * r + 1);
    dg.fillStyle = col;
    const rr = r * r + r * 0.8;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= rr) dg.fillRect(r + dx, r + dy, 1, 1);
    discCache.set(key, c);
  }
  g.drawImage(c, cx - r, cy - r);
}
// small LRU for text images: live values like the score add a new entry on every change
function cacheGet(map, key) { const v = map.get(key); if (v) { map.delete(key); map.set(key, v); } return v; }
function cachePut(map, key, v, max = 200) { map.set(key, v); if (map.size > max) map.delete(map.keys().next().value); return v; }

/* ---------- tiny 3x5 pixel font ---------- */
const F3 = {
  'A':['.#.','#.#','###','#.#','#.#'],'B':['##.','#.#','##.','#.#','##.'],'C':['.##','#..','#..','#..','.##'],
  'D':['##.','#.#','#.#','#.#','##.'],'E':['###','#..','##.','#..','###'],'F':['###','#..','##.','#..','#..'],
  'G':['.##','#..','#.#','#.#','.##'],'H':['#.#','#.#','###','#.#','#.#'],'I':['###','.#.','.#.','.#.','###'],
  'J':['..#','..#','..#','#.#','.#.'],'K':['#.#','#.#','##.','#.#','#.#'],'L':['#..','#..','#..','#..','###'],
  'M':['#...#','##.##','#.#.#','#...#','#...#'],'N':['#..#','##.#','#.##','#..#','#..#'],'O':['.#.','#.#','#.#','#.#','.#.'],
  'P':['##.','#.#','##.','#..','#..'],'Q':['.#.','#.#','#.#','##.','.##'],'R':['##.','#.#','##.','#.#','#.#'],
  'S':['.##','#..','.#.','..#','##.'],'T':['###','.#.','.#.','.#.','.#.'],'U':['#.#','#.#','#.#','#.#','###'],
  'V':['#.#','#.#','#.#','#.#','.#.'],'W':['#...#','#...#','#.#.#','##.##','#...#'],'X':['#.#','#.#','.#.','#.#','#.#'],
  'Y':['#.#','#.#','.#.','.#.','.#.'],'Z':['###','..#','.#.','#..','###'],
  '0':['###','#.#','#.#','#.#','###'],'1':['.#.','##.','.#.','.#.','###'],'2':['##.','..#','.#.','#..','###'],
  '3':['##.','..#','.#.','..#','##.'],'4':['#.#','#.#','###','..#','..#'],'5':['###','#..','##.','..#','##.'],
  '6':['.##','#..','###','#.#','###'],'7':['###','..#','.#.','.#.','.#.'],'8':['###','#.#','###','#.#','###'],
  '9':['###','#.#','###','..#','##.'],' ':['..','..','..','..','..'],'.':['.','.','.','.','#'],',':['.','.','.','#','#'],
  '!':['#','#','#','.','#'],'?':['##.','..#','.#.','...','.#.'],':':['.','#','.','#','.'],"'":['#','#','.','.','.'],
  '-':['...','...','###','...','...'],'+':['...','.#.','###','.#.','...'],'/':['..#','..#','.#.','#..','#..'],
  '%':['#.#','..#','.#.','#..','#.#'],'(':['.#','#.','#.','#.','.#'],')':['#.','.#','.#','.#','#.'],
  '*':['...','#.#','.#.','#.#','...'],'=':['...','###','...','###','...']
};
const smallCache = new Map();
function smallImg(str, col) {
  const key = str + '|' + col;
  let c = cacheGet(smallCache, key); if (c) return c;
  str = str.toUpperCase();
  const glyphs = [...str].map(ch => F3[ch] || F3[' ']);
  const w = Math.max(1, glyphs.reduce((s, gl) => s + gl[0].length + 1, 0) - 1);
  const [cc, g] = mk(w, 5); g.fillStyle = col;
  let x = 0;
  for (const gl of glyphs) { for (let y = 0; y < 5; y++) for (let i = 0; i < gl[y].length; i++) if (gl[y][i] === '#') g.fillRect(x + i, y, 1, 1); x += gl[0].length + 1; }
  return cachePut(smallCache, key, cc);
}
function small(g, str, x, y, col, align = 'left', scale = 1) {
  const c = smallImg(str, col); const w = c.width * scale;
  const dx = align === 'center' ? x - Math.floor(w / 2) : align === 'right' ? x - w : x;
  g.drawImage(c, Math.round(dx), Math.round(y), w, c.height * scale);
  return w;
}

/* ---------- Press Start 2P (embedded, SIL OFL) for headings ---------- */
const bigCache = new Map(), outlineCache = new Map();
let bigScratch = null; // text is rendered and read back here, so the kept images never need a pixel readback
function bigImg(str, col, size) {
  const key = str + '|' + col + '|' + size;
  let c = cacheGet(bigCache, key); if (c) return c;
  if (!bigScratch) bigScratch = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  // At 8px the browser draws some of the font's diagonal pixels at half strength (W, M, A, ...), and the cutoff
  // below fills them in, so a W turns into a block. At 16px every font pixel is a clean 2x2 block, so 8px text
  // is drawn at 16px and one pixel is taken from each block.
  const k = size === 8 ? 2 : 1;
  const m = bigScratch;
  m.font = size * k + 'px PS2P';
  const w = Math.max(1, Math.ceil(m.measureText(str).width / k));
  const sw = (w + 1) * k;
  m.canvas.width = sw; m.canvas.height = (size + 1) * k; // resizing also clears it and resets its state
  m.font = size * k + 'px PS2P'; m.textBaseline = 'top'; m.fillStyle = col; m.fillText(str, 0, 0);
  const src = m.getImageData(0, 0, sw, (size + 1) * k).data;
  const id = new ImageData(w + 1, size + 1), d = id.data;
  for (let y = 0; y <= size; y++) for (let x = 0; x <= w; x++) {
    const s = (y * k * sw + x * k) * 4, o = (y * (w + 1) + x) * 4;
    d[o] = src[s]; d[o + 1] = src[s + 1]; d[o + 2] = src[s + 2]; d[o + 3] = src[s + 3] >= 110 ? 255 : 0;
  }
  const [cc, g] = mk(w + 1, size + 1);
  g.putImageData(id, 0, 0);
  return cachePut(bigCache, key, cc);
}
// text with its outline baked in; the image starts 1px left of and 1px above the text
const OUTLINE_OFFS = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[0,2],[1,2],[-1,2]];
function outlinedImg(str, col, size, outline) {
  const key = str + '|' + col + '|' + size + '|' + outline;
  let c = cacheGet(outlineCache, key); if (c) return c;
  const t = bigImg(str, col, size), o = bigImg(str, outline, size);
  const [cc, g] = mk(t.width + 2, t.height + 3);
  for (const [ox, oy] of OUTLINE_OFFS) g.drawImage(o, 1 + ox, 1 + oy);
  g.drawImage(t, 1, 1);
  return cachePut(outlineCache, key, cc);
}
// the big 3-2-1 countdown digit (dark rim, red outline, white face); the image starts 3px left of and above the digit
function countdownImg(n) {
  const key = 'countdown|' + n;
  let c = cacheGet(outlineCache, key); if (c) return c;
  const wt = bigImg(n, '#ffffff', 32), rd = bigImg(n, C.red, 32), dk = bigImg(n, C.outline, 32);
  const [cc, g] = mk(wt.width + 6, wt.height + 8);
  for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 5; dy++) g.drawImage(dk, 3 + dx, 3 + dy);
  for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 3; dy++) g.drawImage(rd, 3 + dx, 3 + dy);
  g.drawImage(wt, 3, 3);
  return cachePut(outlineCache, key, cc);
}
function big(g, str, x, y, col, size = 8, align = 'left', outline = null) {
  const c = bigImg(str, col, size);
  const dx = Math.round(align === 'center' ? x - c.width / 2 : align === 'right' ? x - c.width : x);
  if (outline) g.drawImage(outlinedImg(str, col, size, outline), dx - 1, y - 1);
  else g.drawImage(c, dx, y);
  return c.width;
}

/* ---------- team ---------- */
const TEAM = SPRITES.map(s => ({ name: s.name.toUpperCase(), img: null, hits: 0 }));
const SW = 23, SH = 28;
const BLW = 22, BLH = 18; // snow blower sprite size

/* ---------- other sprites and props (PNG files, loaded at boot) ---------- */
const ART = {
  santa: 'sprites/santa.png', bug: 'sprites/bug.png', blower: 'sprites/snow-blower.png',
  wreath: 'sprites/props/wreath.png', tree: 'sprites/props/tree.png', snowman: 'sprites/props/snowman.png',
  hat: 'sprites/props/snowman-hat.png', presentRed: 'sprites/props/present-red.png', presentBlue: 'sprites/props/present-blue.png',
  laptop: 'sprites/props/laptop.png', laptopCracked: 'sprites/props/laptop-cracked.png'
};
let BUG_IMG, BLOWER_IMG, SANTA_IMG;
const PROP = {};
// resolves to a blank 1x1 canvas if the file is missing, so drawing never throws
function loadImg(src) {
  return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('missing image', src); res(mk(1, 1)[0]); }; im.src = src; });
}
async function loadArt() {
  const keys = Object.keys(ART), imgs = await Promise.all(keys.map(k => loadImg(ART[k])));
  keys.forEach((k, i) => { PROP[k] = imgs[i]; });
  SANTA_IMG = PROP.santa; BUG_IMG = PROP.bug; BLOWER_IMG = PROP.blower;
}


/* ---------- layout ---------- */
const RACK_TOP = 54, RACK_H = 42, RACK_W = 28;
const SPOTS = [
  { cx: 52, top: RACK_TOP, kind: 'rack' }, { cx: 124, top: RACK_TOP, kind: 'rack' },
  { cx: 196, top: RACK_TOP, kind: 'rack' }, { cx: 268, top: RACK_TOP, kind: 'rack' },
  { cx: 70, top: 120, kind: 'cube' }, { cx: 160, top: 124, kind: 'desk' }, { cx: 250, top: 120, kind: 'cube' }
];
const ORIGIN = { x: 160, y: 166 };

/* ---------- static scenery ---------- */
let LB, LR, LF, LS;
function windowArt(g, x, y, w, h, moon) {
  R(g, x - 2, y - 2, w + 4, h + 4, C.dark);
  R(g, x, y, w, h, '#1c2a5a');
  R(g, x, y + h - 8, w, 8, '#22336b');
  for (let i = 0; i < 9; i++) R(g, x + 2 + ((i * 11) % (w - 4)), y + 2 + ((i * 7) % (h - 12)), 1, 1, i % 3 ? '#8fa6d9' : '#ffffff');
  if (moon) { disc(g, x + w - 8, y + 7, 3, '#f3f3f4'); disc(g, x + w - 7, y + 6, 2, '#1c2a5a'); }
  // snowy hill outside
  for (let i = 0; i < w; i++) { const hh = 3 + Math.round(2 * Math.sin(i / 5)); R(g, x + i, y + h - hh, 1, hh, C.snow2); }
  R(g, x + (w >> 1) - 1, y, 2, h, C.dark); R(g, x, y + (h >> 1) - 1, w, 2, C.dark);
  // sill with snow
  R(g, x - 3, y + h + 2, w + 6, 2, C.snow3); R(g, x - 3, y + h + 1, w + 6, 1, C.snow);
}
function rackArt(g, cx) {
  const x = cx - RACK_W / 2, y = RACK_TOP, w = RACK_W, h = RACK_H;
  R(g, x, y, w, h, C.dark);
  R(g, x + 2, y + 2, w - 4, h - 4, C.rackC);
  for (let yy = y + 4; yy < y + h - 4; yy += 5) {
    R(g, x + 3, yy, w - 6, 4, C.rackA); R(g, x + 3, yy, w - 6, 1, C.rackB);
    for (let v = x + w - 12; v < x + w - 4; v += 2) R(g, v, yy + 2, 1, 1, '#111a33');
  }
  R(g, x + 2, y + h, 3, 1, C.dark); R(g, x + w - 5, y + h, 3, 1, C.dark);
  // snow cap
  R(g, x - 1, y - 2, w + 2, 3, C.snow); R(g, x + 2, y - 3, w - 5, 1, C.snow);
  R(g, x - 1, y + 1, w + 2, 1, C.snow3);
  R(g, x + 4, y + 2, 1, 2, C.snow2); R(g, x + 17, y + 2, 1, 3, C.snow2);
}
function cubeArt(g, cx, top) {
  const w = 46, h = 30, x = cx - w / 2, y = top;
  R(g, x, y, w, h, C.gray3);
  R(g, x + 2, y + 3, w - 4, h - 3, C.gray1);
  for (let yy = y + 4; yy < y + h; yy += 2) for (let xx = x + 3 + ((yy >> 1) & 1) * 2; xx < x + w - 2; xx += 4) R(g, xx, yy, 1, 1, C.gray2);
  R(g, x, y, w, 3, C.snow3); R(g, x, y, w, 1, C.snow2);
  // tinsel
  for (let i = 0; i < w; i += 2) R(g, x + i, y + 3 + ((i >> 1) % 2), 2, 1, (i >> 1) % 2 ? C.red : C.gar2);
  // sticky notes + a holiday card
  R(g, x + 6, y + 9, 6, 6, C.yellow); R(g, x + 6, y + 14, 6, 1, '#c9a52f'); R(g, x + 7, y + 11, 4, 1, '#a88a28');
  R(g, x + 14, y + 11, 5, 5, '#ff9ecf'); R(g, x + 15, y + 13, 3, 1, '#c46b98');
  R(g, x + 31, y + 8, 8, 10, C.snow); R(g, x + 34, y + 10, 2, 4, C.gar2); R(g, x + 33, y + 12, 4, 3, C.gar2); R(g, x + 34, y + 9, 2, 1, C.yellow);
  // snow cap
  R(g, x - 1, y - 2, w + 2, 2, C.snow); R(g, x + 3, y - 3, w - 9, 1, C.snow);
}
function deskArt(g) {
  const x = 122, y = 124, w = 76, h = 26;
  R(g, x, y, w, h, C.dark);
  R(g, x + 1, y + 4, w - 2, h - 4, C.harbor);
  R(g, x + 1, y + h - 3, w - 2, 2, C.harborD);
  R(g, x, y, w, 4, C.snow2); R(g, x, y, w, 1, C.snow); R(g, x, y + 3, w, 1, '#9aa7c2');
  small(g, 'HELP DESK', x + w / 2, y + 9, '#ffffff', 'center', 2);
  // bell
  // candy cane
  R(g, x + w - 8, y - 6, 1, 6, C.red); R(g, x + w - 8, y - 6, 3, 1, C.red); R(g, x + w - 6, y - 5, 1, 1, C.red);
  R(g, x + w - 8, y - 4, 1, 1, '#fff'); R(g, x + w - 8, y - 2, 1, 1, '#fff'); R(g, x + w - 7, y - 6, 1, 1, '#fff');
}
function buildLayers() {
  let g;
  [LB, g] = mk(W, H);
  R(g, 0, 0, W, H, C.bg);
  for (let x = 20; x < W; x += 40) R(g, x, 24, 1, 70, '#131d39');
  R(g, 0, 94, W, 2, '#0b1226');
  R(g, 0, 96, W, 54, '#1a2443');
  for (let y = 102; y < 150; y += 8) R(g, 0, y, W, 1, '#172040');
  for (let x = 8; x < W; x += 16) R(g, x, 96, 1, 54, '#172040');
  windowArt(g, 74, 32, 28, 36, true); windowArt(g, 218, 32, 28, 36, false);
  R(g, 159, 36, 2, 2, '#6b5a3a');
  R(g, 146, 64, 28, 11, C.dark); R(g, 147, 65, 26, 9, '#2a3560');
  small(g, 'IT UNIT', 160, 67, C.yellow, 'center');

  [LR, g] = mk(W, H);
  for (const s of SPOTS) if (s.kind === 'rack') rackArt(g, s.cx);

  [LF, g] = mk(W, H);
  cubeArt(g, 70, 120); cubeArt(g, 250, 120); deskArt(g);


  [LS, g] = mk(W, H);
  for (let x = 0; x < W; x++) {
    const top = 152 + Math.round(2 * Math.sin(x / 9) + 1.5 * Math.sin(x / 3.7));
    R(g, x, top, 1, H - top, C.snow);
    R(g, x, top + 1 + ((x * 7) % 3), 1, 1, C.snow2);
  }
  R(g, 0, H - 4, W, 4, C.snow3);
  for (let x = 6; x < W; x += 11) R(g, x, 166 + (x % 3) * 3, 2, 1, C.snow2);
  // snowball pile
  const pile = [[152, 173], [160, 173], [168, 173], [156, 168], [164, 168], [160, 163]];
  for (const [px, py] of pile) { disc(g, px, py, 4, '#9fb0cf'); disc(g, px - 1, py - 1, 3, '#ffffff'); R(g, px - 2, py - 2, 1, 1, '#ffffff'); }
}

/* ---------- easter-egg props (no points) ---------- */
// GP = props in the game office, CP = props on the start screen (same art, shifted)
const GP = { sx: 0, sy: 0, tx: 0, ty: 0, wreath: true, bell: true, ground: x => 152 + Math.round(2 * Math.sin(x / 9) + 1.5 * Math.sin(x / 3.7)) };
const CP = { sx: 10, sy: 6, tx: -10, ty: 12, wreath: false, bell: false, ground: x => 144 + Math.round(2 * Math.sin(x / 11) + 1.5 * Math.sin(x / 4.3)) };
function resetProps(P) {
  P.hat = { state: 'on', x: 22 + P.sx, y: 112 + P.sy, vx: 0, vy: 0, bounced: false };
  P.wr = { state: 'wall', off: 0, vy: 0, bounced: false, shake: 0, tilt: 0 };
  P.treeShake = 0; P.bellT = 0; P.cracked = false;
}
function updateProps(P, dt) {
  const h = P.hat;
  if (h.state === 'fall') {
    h.vy += 0.00045 * dt; h.x += h.vx * dt; h.y += h.vy * dt;
    const land = P.ground(Math.round(h.x) + 3) - 5;
    if (h.y >= land) { h.y = land; if (!h.bounced) { h.bounced = true; h.vy = -h.vy * 0.3; h.vx *= 0.5; SFX.plop(); } else { h.state = 'ground'; } }
  }
  const w = P.wr;
  if (w.shake > 0) { w.shake -= dt; if (w.shake <= 0 && w.state === 'shake') { w.state = 'fall'; w.vy = 0.02; } }
  if (w.state === 'fall') {
    w.vy += 0.0005 * dt; w.off += w.vy * dt;
    if (w.bounced) w.tilt = Math.min(0.42, w.tilt + dt * 0.003);
    if (w.off >= 39) { w.off = 39; if (!w.bounced) { w.bounced = true; w.vy = -w.vy * 0.25; SFX.thud(); } else { w.state = 'down'; w.tilt = 0.42; } }
  }
  if (P.treeShake > 0) P.treeShake -= dt;
  if (P.bellT > 0) P.bellT -= dt;
}
function drawWreath(g) {
  const w = GP.wr;
  const sx = w.shake > 0 ? (Math.floor(w.shake / 40) % 2 ? 1 : -1) : 0;
  if (!w.tilt) { g.drawImage(PROP.wreath, 148 + sx, 35 + Math.round(w.off)); return; }
  g.save();
  g.translate(160 + sx, 46 + Math.round(w.off));
  g.rotate(w.tilt);
  g.drawImage(PROP.wreath, -12, -11); // uncropped 24x24 so the tilt pivots exactly as drawn
  g.restore();
}
function drawFrontProps(g, P) {
  if (P.bell) {
    const ding = P.bellT > 0, wob = ding ? (Math.floor(P.bellT / 50) % 2 ? 1 : -1) : 0;
    R(g, 128, 123, 7, 1, '#8a6a1a');
    R(g, 129 + wob, 121, 5, 2, C.yellow); R(g, 130 + wob, 121, 1, 1, '#fff3b0');
    R(g, 131 + wob, ding && P.bellT > 450 ? 121 : 120, 1, 1, C.yellow);
    if (ding && P.bellT > 200) { R(g, 126, 120, 1, 1, '#fff'); R(g, 137, 120, 1, 1, '#fff'); R(g, 125, 118, 1, 1, '#fff'); R(g, 138, 118, 1, 1, '#fff'); }
  }
  const sh = P.treeShake > 0 ? (Math.floor(P.treeShake / 45) % 2 ? 1 : -1) : 0;
  g.drawImage(PROP.tree, 286 + P.tx + sh, 106 + P.ty);
  if (P === GP && gift.state !== 'wrapped') g.drawImage(PROP.presentRed, 287, 146);
  else {
    const wx = P === GP && gift.wob > 0 ? (Math.floor(gift.wob / 50) % 2 ? 1 : -1) : 0;
    g.drawImage(PROP.presentRed, 287 + P.tx, 146 + P.ty);
    g.drawImage(PROP.presentBlue, 304 + P.tx + wx, 147 + P.ty);
  }
  g.drawImage(PROP.snowman, 18 + P.sx, 118 + P.sy);
  g.drawImage(P.cracked ? PROP.laptopCracked : PROP.laptop, 8 + P.sx, 134 + P.sy);
}
function drawBlowerGlow(g, x, y) {
  const cx = x + 11, cy = y + 9, p = (Math.sin(T / 170) + 1) / 2;
  const r = 12 + Math.round(p * 4);
  g.globalAlpha = 0.10 + p * 0.06; disc(g, cx, cy, r + 4, C.yellow);
  g.globalAlpha = 0.16 + p * 0.10; disc(g, cx, cy, r, C.yellow);
  g.globalAlpha = 0.18 + p * 0.12; disc(g, cx, cy, r - 5, '#fff3b0');
  g.globalAlpha = 1;
}
const SPARKS = [[-5, 1], [26, 3], [-4, 13], [25, 15], [10, -5], [3, 19], [19, -2], [-8, 7]];
function drawBlowerSparks(g, x, y) {
  SPARKS.forEach(([dx, dy], i) => {
    const v = Math.sin(T / 110 + i * 1.9);
    if (v < 0.1) return;
    const sx = x + dx, sy = y + dy, arm = v > 0.7 ? 2 : 1;
    R(g, sx - arm, sy, arm * 2 + 1, 1, C.yellow); R(g, sx, sy - arm, 1, arm * 2 + 1, C.yellow);
    R(g, sx, sy, 1, 1, '#ffffff');
  });
}
function drawGiftBlower(g) {
  if (gift.state !== 'open') return;
  if (gift.t < 1500 && Math.floor(gift.t / 90) % 2) return; // blinking out
  const x = Math.round(gift.x), y = Math.round(gift.y);
  if (gift.landed) drawBlowerGlow(g, x, y);
  g.drawImage(BLOWER_IMG, x, y);
  if (gift.landed) drawBlowerSparks(g, x, y);
}
function drawHat(g, P) {
  const h = P.hat;
  g.drawImage(PROP.hat, Math.round(h.x), Math.round(h.y));
}
function hitProp(P, x, y) {
  const lx = x - P.sx, ly = y - P.sy, tx = x - P.tx, ty = y - P.ty;
  if (lx >= 7 && lx <= 21 && ly >= 133 && ly <= 143) { // laptop
    if (!P.cracked) { P.cracked = true; SFX.crack(); }
    return true;
  }
  if (lx >= 16 && lx <= 36 && ly >= 108 && ly <= 154) { // snowman
    const h = P.hat;
    if (h.state === 'on') { h.state = 'fall'; h.vx = 0.02; h.vy = -0.09; SFX.whoosh(); }
    return true;
  }
  if (P.wreath && Math.hypot(x - 160, y - (46 + P.wr.off)) <= 11) { // wreath
    const w = P.wr;
    if (w.state === 'wall') { w.state = 'shake'; w.shake = 360; SFX.jingle2(); }
    else if (w.state === 'down') w.shake = 300;
    return true;
  }
  if (tx >= 285 && tx <= 315 && ty >= 104 && ty <= 152) { P.treeShake = 520; SFX.jingle2(); return true; } // tree
  if (P.bell && x >= 125 && x <= 138 && y >= 116 && y <= 125) { // bell
    P.bellT = 600; SFX.ding();
    floaters.push({ str: 'DING!', x: 131, y: 110, t: 0, col: C.yellow, small: true, center: true });
    if (P === GP && state === 'play') bellEasterEgg();
    return true;
  }
  return false;
}

/* ---------- audio ---------- */
let AC = null, muted = false, noiseBuf = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
  if (AC && AC.state === 'suspended') AC.resume();
}
function tone(f0, f1, dur, type = 'square', vol = 0.05, delay = 0) {
  if (!AC || muted) return;
  const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.03);
}
function noise(dur, f0, f1, vol, type = 'bandpass') {
  if (!AC || muted) return;
  if (!noiseBuf) { noiseBuf = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = AC.currentTime, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(AC.destination); s.start(t); s.stop(t + dur + 0.03);
}
const SFX = {
  toss() { noise(0.12, 2600, 700, 0.10); },
  splat() { noise(0.16, 1100, 180, 0.30, 'lowpass'); },
  hit() { tone(520, 900, 0.09, 'square', 0.045); },
  bug() { [660, 880, 1320, 1760].forEach((f, i) => tone(f, null, 0.08, 'square', 0.045, i * 0.055)); },
  combo() { tone(990, 1480, 0.1, 'triangle', 0.07); },
  tick() { tone(880, null, 0.05, 'square', 0.03); },
  count() { tone(440, null, 0.12, 'square', 0.05); },
  pop(i) { tone(523 * Math.pow(1.26, i), 784 * Math.pow(1.26, i), 0.07, 'square', 0.035); },
  start() { tone(988, null, 0.07, 'square', 0.05); tone(1319, null, 0.16, 'square', 0.05, 0.07); },
  card() { [1568, 1319, 1760, 2093, 2637].forEach((f, i) => tone(f, null, 0.18, 'triangle', 0.045, i * 0.07)); noise(0.6, 9000, 3000, 0.04, 'highpass'); },
  cardClose() { tone(1047, 523, 0.18, 'triangle', 0.05); },
  ding() { if (!AC || muted) return; tone(1760, null, 1.1, 'sine', 0.09); tone(2637, null, 0.7, 'sine', 0.035); tone(3520, null, 0.3, 'sine', 0.02); },
  jingle2() { for (let i = 0; i < 6; i++) tone(2000 + Math.random() * 1400, null, 0.12, 'triangle', 0.03, i * 0.05); },
  crack() { noise(0.09, 6000, 2500, 0.25, 'highpass'); tone(2800, 900, 0.08, 'square', 0.03); tone(440, null, 0.14, 'square', 0.04, 0.16); tone(311, null, 0.22, 'square', 0.04, 0.31); },
  whoosh() { noise(0.18, 1500, 400, 0.08); },
  plop() { noise(0.1, 700, 150, 0.2, 'lowpass'); },
  thud() { noise(0.14, 400, 80, 0.35, 'lowpass'); tone(110, 55, 0.15, 'triangle', 0.08); },
  tumble() { for (let i = 0; i < 5; i++) tone(320 - i * 30, 220 - i * 30, 0.06, 'triangle', 0.05, 0.1 + i * 0.08); },
  rebuild() { [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, null, 0.06, 'square', 0.03, i * 0.1)); },
  power() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, null, 0.07, 'square', 0.045, i * 0.045)); },
  naughty() { [[392, 0.18], [370, 0.18], [349, 0.18], [330, 0.5]].reduce((t, [f, d]) => { tone(f, f * 0.97, d, 'sawtooth', 0.045, t); return t + d * 0.9; }, 0.05); },
  pop() { noise(0.12, 3000, 500, 0.3); [880, 1175, 1568].forEach((f, i) => tone(f, null, 0.08, 'square', 0.04, 0.05 + i * 0.05)); },
  blipOut() { tone(1200, 200, 0.25, 'square', 0.035); },
  blow() { noise(0.07, 3000, 900, 0.07); },
  hover() { tone(1900, null, 0.022, 'square', 0.018); },
  quit() { [784, 587, 392].forEach((f, i) => tone(f, null, 0.09, 'square', 0.045, i * 0.08)); },
  go() { tone(523, null, 0.08, 'square', 0.04); tone(784, null, 0.14, 'square', 0.04, 0.09); },
  jingle() { // "Jingle Bells" (public domain, 1857)
    const n = { E: 659.25, G: 783.99, C: 523.25, D: 587.33 };
    const seq = [['E',1],['E',1],['E',2],['E',1],['E',1],['E',2],['E',1],['G',1],['C',1.5],['D',.5],['E',4]];
    let t = 0.1; for (const [k, d] of seq) { tone(n[k], null, d * 0.15, 'square', 0.045, t); t += d * 0.17; }
  }
};


/* ---------- background music (traditional carols, public domain) ---------- */
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const midi = n => { const m = n.match(/^([A-G]#?)(\d)$/); return 12 * (+m[2] + 1) + NOTE[m[1]]; };
const mfreq = m => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = { C: ['C', 'E', 'G'], F: ['F', 'A', 'C'], G: ['G', 'B', 'D'], D: ['D', 'F#', 'A'], A: ['A', 'C#', 'E'], B: ['B', 'D#', 'F#'], Em: ['E', 'G', 'B'] };
// Gameplay: "Deck the Halls" (4/4)
const DECK_P1 = [
  { mel: [['G5',1.5],['F5',.5],['E5',1],['D5',1]], ch: ['C','C','C','C'] },
  { mel: [['C5',1],['D5',1],['E5',1],['C5',1]], ch: ['C','C','C','C'] },
  { mel: [['D5',.5],['E5',.5],['F5',.5],['D5',.5],['E5',1.5],['D5',.5]], ch: ['G','G','G','G'] },
  { mel: [['C5',1],['B4',1],['C5',2]], ch: ['C','G','C','C'] }
];
const DECK_P3 = [
  { mel: [['D5',1.5],['E5',.5],['F5',1],['D5',1]], ch: ['G','G','G','G'] },
  { mel: [['E5',1.5],['F5',.5],['G5',1],['D5',1]], ch: ['C','C','G','G'] },
  { mel: [['E5',.5],['F#5',.5],['G5',1],['A5',.5],['B5',.5],['C6',1]], ch: ['D','D','D','D'] },
  { mel: [['B5',1],['A5',1],['G5',2]], ch: ['G','G','G','G'] }
];
const DECK_P4 = [DECK_P1[0], DECK_P1[1],
  { mel: [['A5',.5],['A5',.5],['A5',.5],['A5',.5],['G5',1.5],['F5',.5]], ch: ['F','F','F','F'] },
  { mel: [['E5',1],['D5',1],['C5',2]], ch: ['G','G','C','C'] }
];
// Title screen: "We Wish You a Merry Christmas" (3/4)
const WISH = [
  { mel: [['G5',1],['G5',.5],['A5',.5],['G5',.5],['F#5',.5]], ch: ['G','G','G'] },
  { mel: [['E5',1],['E5',1],['E5',1]], ch: ['C','C','C'] },
  { mel: [['A5',1],['A5',.5],['B5',.5],['A5',.5],['G5',.5]], ch: ['A','A','A'] },
  { mel: [['F#5',1],['D5',1],['D5',1]], ch: ['D','D','D'] },
  { mel: [['B5',1],['B5',.5],['C6',.5],['B5',.5],['A5',.5]], ch: ['B','B','B'] },
  { mel: [['G5',1],['E5',1],['D5',.5],['D5',.5]], ch: ['Em','Em','Em'] },
  { mel: [['E5',1],['A5',1],['F#5',1]], ch: ['C','C','D'] },
  { mel: [['G5',2],['D5',1]], ch: ['G','G','G'] },
  { mel: [['G5',1],['G5',1],['G5',1]], ch: ['G','G','G'] },
  { mel: [['F#5',2],['F#5',1]], ch: ['D','D','D'] },
  { mel: [['G5',1],['F#5',1],['E5',1]], ch: ['Em','Em','Em'] },
  { mel: [['D5',2],['A5',1]], ch: ['D','D','D'] },
  { mel: [['B5',1],['A5',.5],['A5',.5],['G5',.5],['G5',.5]], ch: ['G','G','G'] },
  { mel: [['D6',1],['D5',1],['D5',.5],['D5',.5]], ch: ['D','D','D'] },
  { mel: [['E5',1],['A5',1],['F#5',1]], ch: ['C','C','D'] },
  { mel: [['G5',2],['D5',1]], ch: ['G','G','G'] }
];
function buildSong(bars, bpm, style) {
  const ev = []; let b = 0;
  for (const bar of bars) {
    let t = b;
    for (const [n, d] of bar.mel) { ev.push({ beat: t, v: 'lead', m: midi(n), d }); t += d; }
    const n = bar.ch.length;
    for (let i = 0; i < n; i++) {
      const ch = CHORDS[bar.ch[i]];
      if (style === 'waltz') {
        if (i === 0) ev.push({ beat: b, v: 'bass', m: midi(ch[0] + '3'), d: 0.9 });
        else { ev.push({ beat: b + i, v: 'pah', m: midi(ch[1] + '4'), d: 0.35 }); ev.push({ beat: b + i, v: 'pah', m: midi(ch[2] + '4'), d: 0.35 }); }
        for (let k = 0; k < 2; k++) ev.push({ beat: b + i + k * 0.5, v: 'arp', m: midi(ch[(i * 2 + k) % 3] + '5'), d: 0.4 });
      } else {
        ev.push({ beat: b + i, v: 'bass', m: midi(ch[i % 2 === 0 ? 0 : 2] + '3') - (i % 2 === 0 ? 0 : 12), d: 0.9 });
        ev.push({ beat: b + i + 0.5, v: 'hat', d: 0.1 });
        for (let k = 0; k < 4; k++) ev.push({ beat: b + i + k * 0.25, v: 'arp', m: midi(ch[k % 3] + '4') + (k === 3 ? 12 : 0), d: 0.2 });
      }
    }
    b += n;
  }
  ev.sort((p, q) => p.beat - q.beat);
  return { events: ev, beats: b, beat: 60 / bpm };
}
const SONGS = {
  game: buildSong([...DECK_P1, ...DECK_P1, ...DECK_P3, ...DECK_P4], 144, 'drive'),
  title: buildSong(WISH, 132, 'waltz')
};
let musicGain = null, pulseWave = null;
const MUSIC = { on: false, name: null, song: null, idx: 0, loopStart: 0, timer: null, run: null };
function musicNode() {
  if (!musicGain) { musicGain = AC.createGain(); musicGain.gain.value = muted ? 0 : 1; musicGain.connect(AC.destination); }
  if (!pulseWave) {
    const n = 32, re = new Float32Array(n), im = new Float32Array(n), duty = 0.25;
    for (let k = 1; k < n; k++) { re[k] = (2 / (k * Math.PI)) * Math.sin(2 * k * Math.PI * duty); im[k] = (2 / (k * Math.PI)) * (1 - Math.cos(2 * k * Math.PI * duty)); }
    pulseWave = AC.createPeriodicWave(re, im);
  }
}
function playVoice(ev, t, out, beat) {
  const dur = ev.d * beat;
  if (ev.v === 'hat') {
    const src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    src.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = 7000;
    g.gain.setValueAtTime(0.025, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    src.connect(f).connect(g).connect(out); src.start(t); src.stop(t + 0.05);
    return;
  }
  const o = AC.createOscillator(), g = AC.createGain();
  const vol = { lead: 0.045, bass: 0.07, arp: 0.012, pah: 0.014 }[ev.v];
  if (ev.v === 'bass') o.type = 'triangle'; else o.setPeriodicWave(pulseWave);
  o.frequency.setValueAtTime(mfreq(ev.m), t);
  const len = ev.v === 'lead' ? dur * 0.88 : dur;
  g.gain.setValueAtTime(vol, t);
  g.gain.setValueAtTime(vol * (ev.v === 'lead' ? 0.8 : 1), t + Math.min(0.05, len * 0.5));
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
}
function musicTick() {
  if (!MUSIC.on || !AC) return;
  const S = MUSIC.song, ahead = AC.currentTime + 0.15;
  for (;;) {
    const ev = S.events[MUSIC.idx];
    const t = MUSIC.loopStart + ev.beat * S.beat;
    if (t > ahead) break;
    if (t >= AC.currentTime - 0.02) playVoice(ev, t, MUSIC.run, S.beat);
    MUSIC.idx++;
    if (MUSIC.idx >= S.events.length) { MUSIC.idx = 0; MUSIC.loopStart += S.beats * S.beat; }
  }
}
function musicStart(name, offset = 0) {
  if (!AC) return;
  musicStop();
  musicNode();
  if (!noiseBuf) { noiseBuf = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  MUSIC.run = AC.createGain(); MUSIC.run.gain.value = 1; MUSIC.run.connect(musicGain);
  const S = SONGS[name];
  MUSIC.on = true; MUSIC.name = name; MUSIC.song = S; MUSIC.loopStart = AC.currentTime + 0.1 - offset;
  MUSIC.idx = 0; while (MUSIC.idx < S.events.length && S.events[MUSIC.idx].beat * S.beat < offset) MUSIC.idx++;
  if (MUSIC.idx >= S.events.length) { MUSIC.idx = 0; MUSIC.loopStart += S.beats * S.beat; }
  MUSIC.timer = setInterval(musicTick, 25); musicTick();
}
function musicStop() {
  MUSIC.on = false; MUSIC.name = null;
  if (MUSIC.timer) { clearInterval(MUSIC.timer); MUSIC.timer = null; }
  if (MUSIC.run && AC) { const r = MUSIC.run; r.gain.setTargetAtTime(0, AC.currentTime, 0.03); setTimeout(() => { try { r.disconnect(); } catch (e) {} }, 400); MUSIC.run = null; }
}
let musicHeld = null;
function musicPause() {
  if (!AC || !MUSIC.on) return;
  const S = MUSIC.song, len = S.beats * S.beat;
  musicHeld = { name: MUSIC.name, offset: ((AC.currentTime - MUSIC.loopStart) % len + len) % len };
  musicStop();
}
function musicResume() {
  if (!musicHeld) return;
  const h = musicHeld; musicHeld = null;
  musicStart(h.name, h.offset);
}
function toggleMute() {
  muted = !muted;
  if (musicGain && AC) musicGain.gain.setTargetAtTime(muted ? 0 : 1, AC.currentTime, 0.02);
}
document.addEventListener('visibilitychange', () => {
  if (!AC) { if (document.hidden && state === 'play') paused = true; return; }
  if (document.hidden) { if (state === 'play' && !paused && !TR) setPaused(true); AC.suspend(); }
  else AC.resume();
});

/* ---------- state ---------- */
const ROUND_MS = 60000, READY_MS = 3500, GO_MS = 500;
let state = 'loading', T = 0;
let score, best = 0, combo, mult, throws, hits, bugs, timeLeft, ready, elapsed;
let paused = false;
let blowerT = 0, blowerFire = 0, blowerAt = 0, blowerNaturalDone = false;
let gift = { state: 'wrapped', t: 0, wob: 0 }; // blue present: wrapped -> open (blower inside) -> taken | gone
const GIFT_MS = 5000;
const BLOWER_MS = 5000;
/* scene transitions: pixel-block wipe out, switch scene at the midpoint, wipe back in */
let TR = null, titleFadeStart = -9999;
const TR_MS = 700;
function transitionTo(fn, ms = TR_MS) { if (TR) return; TR = { t: 0, fn, switched: false, ms }; }
function updateTransition(dt) {
  if (!TR) return;
  TR.t += dt;
  if (!TR.switched && TR.t >= TR.ms / 2) { TR.switched = true; TR.fn(); }
  if (TR.t >= TR.ms) TR = null;
}
function drawTransition(g) {
  if (!TR) return;
  const p = Math.min(1, TR.t / TR.ms), out = p < 0.5;
  const a = out ? p * 2 : (1 - p) * 2;
  const B = 16, cols = W / B, rows = Math.ceil(H / B);
  g.fillStyle = C.dark;
  for (let by = 0; by < rows; by++) for (let bx = 0; bx < cols; bx++) {
    let d = (bx + by) / (cols + rows) * 0.5;
    if (!out) d = 0.5 - d;
    const local = Math.max(0, Math.min(1, (a - d) / 0.5));
    const sz = Math.round(local * B);
    if (sz > 0) g.fillRect(bx * B + ((B - sz) >> 1), by * B + ((B - sz) >> 1), sz, sz);
  }
}
let actives = [], balls = [], parts = [], floaters = [], bubbles = [], decals = [], spawnT, lastSpot, bag, flurryT, lastTick, shake, overT, newBest;
const mouse = { x: 160, y: 90, on: false };
try { best = parseInt(localStorage.getItem('gcls-it-snowball-best') || '0', 10) || 0; } catch (e) { best = 0; }

const QUIPS_BY = {
  'MARK A.':  ['PACKET LOSS!', 'MY PING JUST SPIKED!', "THAT'S NOT IN MY ACL!", 'TRACEROUTE THAT!', 'SNOW ON THE SWITCHES!', 'LINK DOWN! LINK DOWN!'],
  'MIKEL':    ['COLD BOOT!', 'SERVER DOWN! ME TOO!', 'RAID FAILURE!', 'FROZEN LIKE A VM!', 'UNSCHEDULED DOWNTIME!', 'RESTORE FROM BACKUP!'],
  'BRYSON':   ['FIREWALL BREACHED!', 'WHO OPENED THIS PORT?', 'DENY ALL SNOWBALLS!', 'BANDWIDTH OVERLOAD!', 'REROUTING!', 'SENIOR-LEVEL BRRR!'],
  'SAVANNAH': ['IS THIS MIC ON?', 'FEEDBACK! FEEDBACK!', 'NO SIGNAL!', 'WRONG INPUT!', 'CHECK, CHECK... BRRR!', 'WHO UNPLUGGED HDMI?'],
  'MARK K.':  ['TRY REBOOTING ME!', "I'LL REIMAGE THAT!", 'BLUE SCREEN OF SNOW!', 'WARRANTY VOID!', 'PLUG ME BACK IN!', 'OFF AND ON AGAIN?'],
  'JERRY':    ['WHO APPROVED THIS?', 'SEE ME IN MY OFFICE!', 'NOT IN THE BUDGET!', 'SUBMIT A TICKET!', "THAT'S A P1 ISSUE!", "I'LL ESCALATE THIS!"],
  'BRIAN':    ["YOU'RE BREAKING UP!", 'DID MY CAMERA FREEZE?', 'CAN EVERYONE SEE ME?', 'LAG SPIKE!', "I'M ON MUTE!", 'VIRTUALLY FROZEN!'],
  'SHAWN':    ['MERGE CONFLICT!', 'WORKS ON MY MACHINE', 'CLEAR YOUR CACHE!', '404: WARMTH NOT FOUND', 'PUSHED TO PROD!', "THAT'S A HOTFIX!"],
  'MARY':     ['OVERDUE!', "THAT'S ON HOLD!", 'CHECKED OUT COLD!', 'RECORD NOT FOUND!', 'WRONG CALL NUMBER!', "KOHA WON'T LIKE THIS"],
  'AHMAD':    ['ESCALATED TO TIER II!', 'DRIVERS NOT FOUND!', "I'LL SWAP THE PARTS!", 'ANOTHER DEAD MONITOR!', 'PATCH INCOMING!', 'TONER LOW... BRRR!'],
  'DOUG':     ['MY CSS!', "IT'S NOT RESPONSIVE!", 'CTRL+Z! CTRL+Z!', "THAT'S NOT IN SCOPE!", 'BROKEN LINK!', 'MISSING ALT TEXT!']
};
const quipBags = {};
function nextQuip(name) {
  const list = QUIPS_BY[name] || ['BRRR!'];
  let bag = quipBags[name];
  if (!bag || !bag.length) { bag = quipBags[name] = list.slice().sort(() => Math.random() - 0.5); }
  return bag.pop();
}

function shuffleBag() { bag = TEAM.map((_, i) => i).sort(() => Math.random() - 0.5); }
function nextPerson() {
  for (let tries = 0; tries < 30; tries++) {
    if (!bag.length) shuffleBag();
    const i = bag.shift();
    if (!actives.some(a => a.who === i)) return i;
    bag.push(i);
  }
  return (Math.random() * TEAM.length) | 0;
}

function startGame() {
  score = 0; combo = 0; mult = 1; throws = 0; hits = 0; bugs = 0;
  timeLeft = ROUND_MS; ready = READY_MS; elapsed = 0;
  actives = []; balls = []; parts = []; floaters = []; bubbles = []; decals = [];
  spawnT = 300; lastSpot = null; flurryT = 0; lastTick = 99; shake = 0; newBest = false;
  TEAM.forEach(t => t.hits = 0); shuffleBag(); paused = false; resetProps(GP);
  santaHits = 0; bellStage = 0; deskNote = null;
  blowerT = 0; blowerFire = 0; blowerAt = rand(15000, 38000); blowerNaturalDone = false;
  gift = { state: 'wrapped', t: 0, wob: 0 };
  howto = null;
  state = 'play';
  musicStart('game');
}
function endGame() {
  state = 'over'; overT = 0; actives = []; balls = []; blowerT = 0;
  if (score > best) { best = score; newBest = true; try { localStorage.setItem('gcls-it-snowball-best', String(best)); } catch (e) {} }
  musicStop();
  SFX.jingle();
}

/* ---------- gameplay ---------- */
function progress() { return Math.min(1, elapsed / ROUND_MS); }
function spawn() {
  const p = progress(), e = Math.pow(p, 1.6);
  const frenzy = blowerT > 0; // snow blower active: faster, more frequent pop-ups
  const maxA = frenzy ? 6 : 1 + Math.floor(e * 3.5);
  const nextSpawn = () => frenzy ? rand(110, 190) : lerp(1300, 400, e) * rand(0.75, 1.25);
  if (actives.length < maxA) {
    const free = SPOTS.filter(s => s !== lastSpot && !actives.some(a => a.spot === s) && !(deskNote && s === DESK_SPOT));
    if (free.length) {
      const s = pick(free);
      const isBlower = !blowerNaturalDone && gift.state === 'wrapped' && blowerT <= 0 && elapsed >= blowerAt && elapsed <= 45000;
      const isBug = !isBlower && elapsed > 8000 && Math.random() < 0.11 && !actives.some(a => a.bug);
      if (isBlower) {
        blowerNaturalDone = true;
        actives.push({ spot: s, bug: false, blower: true, who: -1, phase: 'rise', t: 0, vis: 0, max: BLH + 4, upTime: 2200, splat: null });
        lastSpot = s; spawnT = nextSpawn(); return;
      }
      const isSanta = !isBug && elapsed > 6000 && Math.random() < 0.07 && !actives.some(a => a.santa);
      if (isSanta) {
        actives.push({ spot: s, bug: false, santa: true, who: -1, phase: 'rise', t: 0, vis: 0, max: 27, upTime: frenzy ? rand(650, 850) : lerp(2300, 1100, e) * rand(0.9, 1.1), splat: null });
        lastSpot = s; spawnT = nextSpawn(); return;
      }
      actives.push({
        spot: s, bug: isBug, who: isBug ? -1 : nextPerson(), phase: 'rise', t: 0, vis: 0,
        max: isBug ? 13 : 27, upTime: frenzy ? rand(650, 850) : isBug ? Math.max(1600, 1.25 * lerp(2300, 900, e)) : lerp(2300, 900, e) * rand(0.85, 1.15), splat: null
      });
      lastSpot = s;
    }
  }
  spawnT = nextSpawn();
}
function actorBox(a) {
  const s = a.spot, w = a.bug ? 13 : a.blower ? BLW : SW;
  const left = s.cx - Math.floor(w / 2);
  const top = s.top + 2 - a.vis;
  const bottom = s.top - (s.kind === 'rack' ? 2 : 0);
  return { left, top, w, bottom };
}
function throwBall(x, y) {
  if (balls.filter(b => !b.auto).length >= 4) return;
  const d = Math.hypot(x - ORIGIN.x, y - ORIGIN.y);
  balls.push({ x0: ORIGIN.x, y0: ORIGIN.y, x1: x, y1: y, t: 0, dur: 170 + d * 0.3, arc: 8 + d * 0.12 });
  throws++; SFX.toss();
}
// a random splat drawn once into a small image; ox/oy is where its centre sits
function makeSplat(r) {
  const [c, g] = mk(2 * r + 3, 2 * r + 1);
  for (let dy = -r; dy <= r; dy++) for (let dx = -r - 1; dx <= r + 1; dx++) {
    const dd = (dx * dx) / 1.3 + dy * dy;
    if (dd <= r * r * 0.55 || (dd <= r * r * 1.1 && Math.random() < 0.55)) R(g, r + 1 + dx, r + dy, 1, 1, Math.random() < 0.25 ? C.snow2 : '#ffffff');
  }
  c.ox = r + 1; c.oy = r;
  return c;
}
function drawSplat(g, s, x, y) { g.drawImage(s, Math.round(x) - s.ox, Math.round(y) - s.oy); }
function burst(x, y, n) {
  for (let i = 0; i < n; i++) parts.push({ x, y, vx: rand(-0.09, 0.09), vy: rand(-0.12, -0.02), life: rand(300, 600), t: 0, col: Math.random() < 0.3 ? C.snow3 : '#fff' });
}
function resolve(b) {
  const x = Math.round(b.x1), y = Math.round(b.y1);
  if (state !== 'play') return;
  const cands = actives.filter(a => a.phase !== 'hit' && a.phase !== 'gone' && a.vis >= 3).sort((p, q) => q.spot.top - p.spot.top);
  for (const a of cands) {
    const bx = actorBox(a);
    if (x >= bx.left - 2 && x <= bx.left + bx.w + 1 && y >= bx.top - 2 && y <= bx.bottom) { hitActor(a, x, y, bx, b.auto); return; }
  }
  if (hitGift(x, y) || hitProp(GP, x, y)) { decals.push({ x, y, t: 0, pts: makeSplat(2) }); burst(x, y, 6); SFX.splat(); return; }
  decals.push({ x, y, t: 0, pts: makeSplat(2) });
  if (b.auto) { burst(x, y, 4); return; }
  combo = 0; mult = 1;
  burst(x, y, 5); SFX.splat();
}
function activateBlower(fx, fy) {
  blowerT = BLOWER_MS; blowerFire = 0; SFX.power(); shake = 90; spawnT = Math.min(spawnT, 120);
  floaters.push({ str: 'SNOW BLOWER!', x: Math.max(52, Math.min(W - 52, fx)), y: fy, t: 0, col: C.blue, small: false, center: true });
}
/* the blue present under the tree hides a second snow blower */
const GIFT_BOX = { x: 304, y: 147, w: 8, h: 6 };
const GIFT_LAND_Y = 143;
function hitGift(x, y) {
  if (gift.state === 'open' && x >= gift.x - 1 && x <= gift.x + BLW && y >= gift.y - 1 && y <= gift.y + BLH) {
    gift.state = 'taken'; activateBlower(gift.x + BLW / 2, gift.y - 8); burst(x, y, 12); return true;
  }
  if (gift.state === 'wrapped' && x >= GIFT_BOX.x - 1 && x <= GIFT_BOX.x + GIFT_BOX.w && y >= GIFT_BOX.y - 2 && y <= GIFT_BOX.y + GIFT_BOX.h) {
    if (blowerT > 0) { gift.wob = 400; SFX.plop(); return true; } // power-up already running: the wrapper holds
    gift.state = 'open'; gift.t = GIFT_MS; SFX.pop();
    Object.assign(gift, { x: 297, y: 136, vx: -0.012, vy: -0.17, bounces: 0, landed: false });
    const cx = GIFT_BOX.x + 4, cy = GIFT_BOX.y + 3;
    for (let i = 0; i < 26; i++) parts.push({ x: cx, y: cy, vx: rand(-0.12, 0.12), vy: rand(-0.2, -0.04), life: rand(500, 900), t: 0, col: pick([C.blue, C.blue, '#ffffff', '#ffffff', C.yellow]) });
    return true;
  }
  return false;
}
const SANTA_PENALTY = 500;
const SANTA_QUIPS = ['NAUGHTY!', "YOU'RE GETTING COAL!", 'NOT MY ROSY CHEEKS!', 'HO HO NO!', 'NAUGHTY LIST FOR YOU!'];
let santaBag = [], naughtyFlash = 0, santaHits = 0;
/* help desk bell: first ring summons Mark A., later rings get a note instead */
let bellStage = 0, deskNote = null;
const DESK_SPOT = SPOTS.find(sp => sp.kind === 'desk');
function bellEasterEgg() {
  const busy = deskNote || actives.some(a => a.spot === DESK_SPOT && a.phase !== 'gone');
  if (busy) return; // someone's already at the desk: the ding does nothing
  if (bellStage === 0) {
    bellStage = 1;
    for (const a of actives) if (a.who === 0 && a.phase !== 'hit') a.phase = 'duck2'; // only one Mark A.
    const a = { spot: DESK_SPOT, bug: false, who: 0, phase: 'rise', t: 0, vis: 0, max: 27, upTime: 1900, splat: null };
    actives.push(a);
    bubbles.push({ str: 'YOU RANG?', side: 'right', x: DESK_SPOT.cx + 14, y: DESK_SPOT.top + 2 - 27 + 1, t: -150, life: 1900 });
  } else {
    deskNote = { t: 0 };
  }
}
function drawDeskNote(g) {
  if (!deskNote) return;
  const t = deskNote.t, str = "I'M NOT FALLING FOR THAT AGAIN.";
  const rise = Math.min(1, t / 220), fall = Math.max(0, Math.min(1, (t - 2000) / 220));
  const w = smallImg(str, C.outline).width + 8, h = 11;
  const x = Math.round(160 - w / 2), y = Math.round(DESK_SPOT.top - (h + 4) * (rise - fall));
  g.save(); g.beginPath(); g.rect(0, 0, W, DESK_SPOT.top); g.clip();
  R(g, x, y, w, h, C.outline); R(g, x + 1, y + 1, w - 2, h - 2, '#ffffff');
  small(g, str, x + 4, y + 3, C.outline);
  g.restore();
}
function nextSantaQuip() { if (!santaBag.length) santaBag = SANTA_QUIPS.slice().sort(() => Math.random() - 0.5); return santaBag.pop(); }
function hitActor(a, x, y, bx, auto) {
  a.phase = 'hit'; a.t = 0;
  if (a.blower) {
    activateBlower(a.spot.cx, bx.top - 6);
    a.splat = makeSplat(3); a.splatAt = [10, 9];
    burst(x, y, 12); return;
  }
  if (a.santa) {
    const s = a.spot;
    score = Math.max(0, score - SANTA_PENALTY); combo = 0; mult = 1; santaHits++;
    a.splat = makeSplat(3); a.splatAt = [11, 8];
    bubbles.push({ str: nextSantaQuip(), side: s.cx < 160 ? 'right' : 'left', x: s.cx < 160 ? s.cx + 14 : s.cx - 14, y: bx.top + 1, t: 0 });
    const right = s.cx >= 160;
    floaters.push({ str: '-' + SANTA_PENALTY, x: right ? s.cx + 14 : s.cx - 14, y: bx.top + 9, t: 0, col: C.lred, small: false, align: right ? 'left' : 'right' });
    burst(x, y, 10); SFX.splat(); SFX.naughty(); shake = 220; naughtyFlash = 260;
    return;
  }
  if (!auto) hits++;
  combo++;
  const newMult = Math.min(5, 1 + Math.floor(combo / 3));
  if (newMult > mult) { SFX.combo(); floaters.push({ str: 'COMBO X' + newMult, x: 160, y: 30, t: 0, col: C.yellow, small: false, center: true }); }
  mult = newMult;
  const flurry = timeLeft <= 10000;
  const pts = (a.bug ? 250 : 100) * mult * (flurry ? 2 : 1);
  score += pts;
  const s = a.spot;
  if (a.bug) {
    bugs++; SFX.bug();
    floaters.push({ str: 'BUG SQUASHED!', x: s.cx, y: bx.top - 4, t: 0, col: C.green, small: true, center: true });
    a.splat = makeSplat(4); a.splatAt = [6, 5];
  } else {
    TEAM[a.who].hits++;
    a.splat = makeSplat(3); a.splatAt = [11 + Math.round(rand(-1, 1)), 8 + Math.round(rand(-1, 1))];
    bubbles.push({ str: nextQuip(TEAM[a.who].name), side: s.cx < 160 ? 'right' : 'left', x: s.cx < 160 ? s.cx + 14 : s.cx - 14, y: bx.top + 1, t: 0 });
    SFX.hit();
  }
  const right = a.bug || s.cx >= 160;
  floaters.push({ str: '+' + pts, x: right ? s.cx + (a.bug ? 9 : 14) : s.cx - 14, y: bx.top + (a.bug ? 2 : 9), t: 0, col: C.yellow, small: false, align: right ? 'left' : 'right' });
  burst(x, y, 10); SFX.splat(); shake = 90;
}

function update(dt) {
  T += dt;
  updateTransition(dt);
  updateLogoFx(dt);
  if (!TR) tickHowto(dt);
  if (state === 'play' && (paused || howto)) return;
  if (state === 'play' && TR && !TR.switched) return;
  for (const f of flakes) { f.y += f.s * dt; f.x += Math.sin((T / 900) + f.p) * 0.01 * dt; if (f.y > H) { f.y = -2; f.x = Math.random() * W; } if (f.x < 0) f.x += W; if (f.x > W) f.x -= W; }
  if (state === 'over') overT += dt;
  if (state === 'title') { updateProps(CP, dt); for (const i in coverHits) { const h = coverHits[i]; if (h && (h.t -= dt) <= 0) coverHits[i] = null; } }
  if (state !== 'play' && state !== 'over' && state !== 'title') return;

  if (state === 'play') {
    if (ready > 0) {
      const before = ready; ready -= dt;
      const nb = Math.ceil((before - GO_MS) / 1000), na = Math.ceil((ready - GO_MS) / 1000);
      if (before > GO_MS && ready <= GO_MS) SFX.go();
      else if (na !== nb && na >= 1) SFX.count();
    }
    else {
      timeLeft -= dt; elapsed += dt;
      if (timeLeft <= 10000 && timeLeft + dt > 10000) flurryT = 2200;
      const sec = Math.ceil(timeLeft / 1000);
      if (sec <= 5 && sec < lastTick && sec > 0) { SFX.tick(); }
      lastTick = sec;
      if (timeLeft <= 0) { timeLeft = 0; transitionTo(endGame); return; }
      spawnT -= dt; if (spawnT <= 0) spawn();
      if (blowerT > 0) {
        blowerT -= dt; blowerFire -= dt;
        if (blowerFire <= 0) {
          blowerFire = 150;
          const tx = Math.max(2, Math.min(W - 2, mouse.x + rand(-2, 2))), ty = Math.max(16, Math.min(H - 4, mouse.y + rand(-2, 2)));
          const d = Math.hypot(tx - ORIGIN.x, ty - ORIGIN.y);
          balls.push({ x0: ORIGIN.x, y0: ORIGIN.y, x1: tx, y1: ty, t: 0, dur: 130 + d * 0.2, arc: 6 + d * 0.08, auto: true });
          SFX.blow();
        }
      }
    }
    if (flurryT > 0) flurryT -= dt;
    updateProps(GP, dt);
    if (gift.wob > 0) gift.wob -= dt;
    if (gift.state === 'open' && ready <= 0) {
      if (!gift.landed) {
        gift.vy += 0.0006 * dt; gift.x += gift.vx * dt; gift.y += gift.vy * dt;
        if (gift.y >= GIFT_LAND_Y && gift.vy > 0) {
          gift.y = GIFT_LAND_Y; gift.bounces++; SFX.plop();
          if (gift.bounces >= 3) { gift.landed = true; gift.vy = 0; } else { gift.vy = -gift.vy * 0.42; gift.vx *= 0.6; }
        }
      }
      gift.t -= dt; if (gift.t <= 0) { gift.state = 'gone'; SFX.blipOut(); }
    }
    for (const a of actives) {
      a.t += dt;
      if (a.phase === 'rise') { a.vis = Math.min(a.max, a.vis + dt * (blowerT > 0 ? 0.36 : 0.2)); if (a.vis >= a.max) { a.phase = 'up'; a.t = 0; } }
      else if (a.phase === 'up') { if (a.t >= a.upTime) a.phase = 'duck'; }
      else if (a.phase === 'hit') { if (a.t >= (a.bug ? 350 : 650)) { a.phase = 'duck2'; } }
      else if (a.phase === 'duck' || a.phase === 'duck2') { a.vis -= dt * (a.phase === 'duck2' ? 0.25 : blowerT > 0 ? 0.27 : 0.15); if (a.vis <= 0) a.phase = 'gone'; }
    }
    actives = actives.filter(a => a.phase !== 'gone');
  }
  for (const b of balls) { b.t += dt; if (b.t >= b.dur) { b.done = true; if (b.land) b.land(b); else resolve(b); } }
  balls = balls.filter(b => !b.done);
  for (const p of parts) { p.t += dt; p.vy += 0.0004 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  parts = parts.filter(p => p.t < p.life);
  for (const f of floaters) f.t += dt; floaters = floaters.filter(f => f.t < 900);
  for (const b of bubbles) b.t += dt; bubbles = bubbles.filter(b => b.t < (b.life || 1150));
  if (deskNote && (deskNote.t += dt) > 2250) deskNote = null;
  for (const d of decals) d.t += dt; decals = decals.filter(d => d.t < 1600);
  if (shake > 0) shake -= dt;
  if (naughtyFlash > 0) naughtyFlash -= dt;
}

/* ---------- drawing ---------- */
const flakes = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: rand(0.008, 0.022), p: Math.random() * 6, c: Math.random() < 0.3 ? '#8fa6d9' : '#ffffff' }));

let GARLAND = null; // the strand never moves, so it is drawn once; only the lights change
function drawGarland(g) {
  if (!GARLAND) {
    let gg; [GARLAND, gg] = mk(W, 20);
    for (let x = 0; x < W; x++) { const y = 14 + Math.round(1.5 * Math.sin(x * Math.PI * 2 / 48)); R(gg, x, y, 1, 1, C.gar1); R(gg, x, y + 1, 1, 1, C.gar2); }
  }
  g.drawImage(GARLAND, 0, 0);
  drawLights(g, Math.floor(T / 450));
}
function drawLights(g, shift) {
  for (let x = 8, i = 0; x < W; x += 16, i++) {
    const y = 14 + Math.round(1.5 * Math.sin(x * Math.PI * 2 / 48)) + 2;
    R(g, x, y, 1, 1, C.outline);
    R(g, x - 1, y + 1, 3, 3, LIGHTS[(i + shift) % 4]);
  }
}
function drawLEDs(g) {
  const k = Math.floor(T / 180);
  for (const s of SPOTS) if (s.kind === 'rack') {
    const x = s.cx - RACK_W / 2;
    let u = 0;
    for (let yy = RACK_TOP + 4; yy < RACK_TOP + RACK_H - 4; yy += 5, u++) {
      const h1 = (u * 7 + s.cx + k * 3) % 11, h2 = (u * 5 + s.cx * 3 + k) % 13;
      R(g, x + 5, yy + 2, 1, 1, h1 < 7 ? C.green : '#164d2e');
      R(g, x + 7, yy + 2, 1, 1, h2 < 4 ? C.yellow : h2 < 9 ? C.blue : '#1d2b55');
    }
  }
}
function drawActor(g, a) {
  const s = a.spot, bx = actorBox(a);
  g.save();
  g.beginPath(); if (a.blower) g.rect(s.cx - 30, 0, 60, s.top + 1); else g.rect(s.cx - 16, 0, 32, s.top + 1); g.clip();
  let x = bx.left, y = bx.top;
  if (a.phase === 'hit' && a.t < 220) x += (Math.floor(a.t / 40) % 2 ? 1 : -1);
  if (a.blower) {
    if (a.phase !== 'hit') drawBlowerGlow(g, x, y);
    g.drawImage(BLOWER_IMG, x, y);
    if (a.phase !== 'hit') drawBlowerSparks(g, x, y);
  } else if (a.santa) {
    g.drawImage(SANTA_IMG, x, y);
  } else if (a.bug) {
    if (a.phase === 'hit' || a.phase === 'duck2') { g.drawImage(BUG_IMG, 0, 0, 13, 12, x, y + 4, 13, 8); }
    else g.drawImage(BUG_IMG, x, y);
  } else {
    g.drawImage(TEAM[a.who].img, x, y);
  }
  if (a.splat) drawSplat(g, a.splat, x + a.splatAt[0], y + a.splatAt[1]);
  g.restore();
}
function drawBubble(g, b) {
  if (b.t < 0) return;
  const w = smallImg(b.str, C.outline).width + 6, h = 9;
  let x = b.side === 'right' ? b.x : b.x - w;
  x = Math.max(2, Math.min(W - w - 2, x));
  const y = Math.round(b.y - Math.min(2, b.t / 60));
  R(g, x, y, w, h, C.outline); R(g, x + 1, y + 1, w - 2, h - 2, '#ffffff');
  if (b.side === 'right') { R(g, x - 2, y + 3, 2, 3, C.outline); R(g, x - 1, y + 4, 2, 1, '#ffffff'); }
  else { R(g, x + w, y + 3, 2, 3, C.outline); R(g, x + w - 1, y + 4, 2, 1, '#ffffff'); }
  small(g, b.str, x + 3, y + 2, C.outline);
}
function drawBall(g, b) {
  const u = Math.min(1, b.t / b.dur);
  const x = Math.round(lerp(b.x0, b.x1, u)), y = Math.round(lerp(b.y0, b.y1, u) - Math.sin(Math.PI * u) * b.arc);
  const r = Math.max(1, Math.round(lerp(4, 1.4, u)));
  disc(g, x, y, r + 1, C.outline); disc(g, x, y, r, '#ffffff');
  if (r >= 2) R(g, x + r - 1, y + r - 1, 1, 1, C.snow3);
}
function drawHUD(g) {
  const sw = big(g, 'SCORE ' + score.toLocaleString('en-US'), 4, 3, '#ffffff');
  if (mult > 1) big(g, 'X' + mult, 4 + sw + 6, 3, C.yellow);
  const sec = Math.ceil(timeLeft / 1000);
  const tcol = timeLeft <= 10000 ? (Math.floor(T / 250) % 2 ? C.lred : '#ffffff') : '#ffffff';
  big(g, '0:' + String(Math.min(60, sec)).padStart(2, '0'), 160, 3, tcol, 8, 'center');
  big(g, 'BEST ' + best.toLocaleString('en-US'), W - 32, 3, C.green, 8, 'right');
  R(g, W - 27, 3, 2, 8, '#ffffff'); R(g, W - 23, 3, 2, 8, '#ffffff');
}
function drawSpeaker(g) {
  const x = W - 13, y = 3;
  const col = '#ffffff';
  R(g, x, y + 2, 2, 4, col); R(g, x + 2, y + 1, 1, 6, col); R(g, x + 3, y, 1, 8, col);
  if (muted) { for (let i = 0; i < 4; i++) { R(g, x + 5 + i, y + 2 + i, 1, 1, C.lred); R(g, x + 8 - i, y + 2 + i, 1, 1, C.lred); } }
  else { R(g, x + 5, y + 3, 1, 2, col); R(g, x + 7, y + 1, 1, 6, col); R(g, x + 6, y + 2, 1, 1, col); R(g, x + 6, y + 5, 1, 1, col); }
}
function drawReticle(g) {
  if (!mouse.on) return;
  const x = Math.round(mouse.x), y = Math.round(mouse.y);
  const pts = [[0,-4],[0,-3],[0,-2],[0,2],[0,3],[0,4],[-4,0],[-3,0],[-2,0],[2,0],[3,0],[4,0]];
  for (const [dx, dy] of pts) { R(g, x + dx - 1, y + dy - 1, 3, 3, C.outline); }
  for (const [dx, dy] of pts) R(g, x + dx, y + dy, 1, 1, '#ffffff');
  R(g, x, y, 1, 1, C.lred);
}
function drawScene(g) {
  g.drawImage(LB, 0, 0);
  drawWreath(g);
  drawGarland(g);
  if (state === 'play') for (const a of actives) if (a.spot.kind === 'rack') drawActor(g, a);
  g.drawImage(LR, 0, 0); drawLEDs(g);
  if (state === 'play') for (const a of actives) if (a.spot.kind !== 'rack') drawActor(g, a);
  if (state === 'play') drawDeskNote(g);
  g.drawImage(LF, 0, 0);
  drawFrontProps(g, GP);
  g.drawImage(LS, 0, 0);
  drawHat(g, GP);
  if (state === 'play') drawGiftBlower(g);
}
function drawFlakes(g) { for (const f of flakes) R(g, f.x, f.y, 1, 1, f.c); }
function dim(g, a) { g.globalAlpha = a; R(g, 0, 0, W, H, C.bg); g.globalAlpha = 1; }

function drawTitle(g) {
  g.drawImage(COVER, 0, 0);
  drawLights(g, Math.floor(T / 450));
  drawFrontProps(g, CP); drawHat(g, CP);
  drawCoverTeam(g, true);
  drawFlakes(g);
  const f = Math.max(0, Math.min(1, (T - titleFadeStart) / 350));
  if (f < 1) { g.globalAlpha = 1 - f; drawPlayButton(g, false); }
  g.globalAlpha = f;
  const b = START_BTN, hov = f >= 1 && mouse.on && inRect(mouse.x, mouse.y, b);
  if (hov) frameHover = b;
  R(g, b.x + 2, b.y + 3, b.w, b.h, 'rgba(0,0,0,0.45)');
  R(g, b.x - 1, b.y - 1, b.w + 2, b.h + 2, '#ffffff');
  R(g, b.x, b.y, b.w, b.h, C.outline);
  R(g, b.x + 1, b.y + 1, b.w - 2, b.h - 2, hov ? '#ff4d5e' : C.red);
  R(g, b.x + 1, b.y + b.h - 3, b.w - 2, 2, hov ? '#c42536' : '#9e1c2b');
  big(g, 'START', W / 2, b.y + 3, '#ffffff', 16, 'center');
  drawButton(g, BTN_HOWTO_TITLE, 'HOW TO PLAY', C.harbor, '#2fa3e3', C.harborD);
  drawMail(g, MAIL_HOME, f >= 1);
  g.globalAlpha = 1; drawGreeting(g);
}
const BTN = { x: 50, y: 157, w: 90, h: 13 };
const BTN_SHARE = { x: 146, y: 157, w: 68, h: 13 };
const BTN_HOME_OVER = { x: 220, y: 157, w: 50, h: 13 };
const BTN_RESUME = { x: 106, y: 74, w: 108, h: 14 };
const BTN_HOWTO_PAUSE = { x: 106, y: 93, w: 108, h: 14 };
const BTN_HOME_PAUSE = { x: 106, y: 112, w: 108, h: 14 };
const BTN_HOWTO_OK = { x: 110, y: 148, w: 100, h: 14 };
const BTN_HOWTO_BACK = { x: 64, y: 148, w: 64, h: 14 };
const BTN_HOWTO_PLAY = { x: 136, y: 148, w: 120, h: 14 };
const inRect = (x, y, b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h;
let frameHover = null, lastHover = null;
function drawButton(g, b, label, base, light, dark) {
  const hov = mouse.on && inRect(mouse.x, mouse.y, b);
  if (hov) frameHover = b;
  R(g, b.x, b.y, b.w, b.h, C.outline);
  R(g, b.x + 1, b.y + 1, b.w - 2, b.h - 2, hov ? light : base);
  R(g, b.x + 1, b.y + b.h - 2, b.w - 2, 1, dark);
  big(g, label, b.x + b.w / 2, b.y + Math.floor((b.h - 8) / 2), '#ffffff', 8, 'center');
}
// share icon, 9x9: an arrow rising out of a tray
const SHARE_ICON = ['....#....', '...###...', '..#####..', '....#....', '....#....', '#...#...#', '#...#...#', '#.......#', '#########'];
function drawShareButton(g) {
  const b = BTN_SHARE;
  drawButton(g, b, '', '#1f8a4c', '#2aa35c', '#14602f');
  const x = Math.round(b.x + (b.w - bigImg('SHARE', '#ffffff', 8).width - 12) / 2), y = b.y + 2;
  SHARE_ICON.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === '#') R(g, x + i, y + j, 1, 1, '#ffffff'); });
  big(g, 'SHARE', x + 13, y, '#ffffff');
}
const accuracy = () => throws ? Math.round(hits / throws * 100) : 0;
function drawOver(g) {
  drawScene(g); dim(g, 0.88); drawGarland(g); drawFlakes(g);
  big(g, "TIME'S UP!", W / 2, 21, '#ffffff', 16, 'center', C.red);
  big(g, 'SCORE ' + score.toLocaleString('en-US'), W / 2, 41, C.yellow, 8, 'center');
  small(g, newBest ? 'NEW BEST SCORE!' : 'BEST ' + best.toLocaleString('en-US'), W / 2, 51, newBest && Math.floor(T / 300) % 2 ? '#ffffff' : C.green, 'center');
  small(g, 'ACCURACY ' + accuracy() + '%   BUGS SQUASHED ' + bugs, W / 2, 58, C.snow3, 'center');
  drawTopHits(g);
  drawButton(g, BTN, 'PLAY AGAIN', C.red, '#ff4d5e', '#9e1c2b');
  drawShareButton(g);
  drawButton(g, BTN_HOME_OVER, 'HOME', C.harbor, '#2fa3e3', C.harborD);
  small(g, 'MERRY CHRISTMAS FROM GCLS IT', W / 2, 173, C.green, 'center');
  drawMail(g, MAIL_OVER, true);
}
// Time's Up: cards for whoever got snowballed the most (ties included) plus Santa if he was hit, 3 cards max
function drawTopHits(g) {
  const maxHits = Math.max(...TEAM.map(t => t.hits));
  const slots = santaHits > 0 ? 2 : 3;
  const top = maxHits > 0 ? TEAM.filter(t => t.hits === maxHits) : [];
  const cards = top.slice(0, slots).map(t => ({ name: t.name, img: t.img, hits: t.hits, tag: 'MOST HIT', col: C.yellow }));
  if (santaHits > 0) cards.push({ name: 'SANTA', img: SANTA_IMG, hits: santaHits, tag: 'NAUGHTY', col: C.lred });
  if (!cards.length) { small(g, 'NOBODY GOT SNOWBALLED!', W / 2, 100, C.snow3, 'center'); return; }
  const cw = 60, ch = 72, gap = 10, y = 75;
  const x0 = Math.round((W - (cards.length * cw + (cards.length - 1) * gap)) / 2);
  cards.forEach((c, i) => {
    const x = x0 + i * (cw + gap), cx = x + cw / 2;
    R(g, x + 2, y + 3, cw, ch, 'rgba(0,0,0,0.45)');
    R(g, x - 1, y - 1, cw + 2, ch + 2, C.outline);
    R(g, x, y, cw, ch, c.col);
    R(g, x + 2, y + 2, cw - 4, ch - 4, C.bg);
    // tag tab on top of the card
    const tw = smallImg(c.tag, '#fff').width + 6;
    R(g, cx - tw / 2 - 1, y - 7, tw + 2, 8, C.outline);
    R(g, cx - tw / 2, y - 6, tw, 6, c.col);
    small(g, c.tag, cx, y - 5, C.outline, 'center');
    const bob = Math.sin(T / 300 + i * 1.3) > 0.6 ? -1 : 0;
    g.drawImage(c.img, 0, 0, SW, 22, Math.round(cx - SW), y + 5 + bob, SW * 2, 44);
    small(g, c.name, cx, y + 53, c.col, 'center');
    big(g, String(c.hits), cx - 1, y + 60, '#ffffff', 8, 'right');
    small(g, c.hits === 1 ? 'HIT' : 'HITS', cx + 2, y + 62, C.snow3);
  });
  const extra = top.length - Math.min(top.length, slots);
  if (extra > 0) small(g, '+' + extra + ' MORE TIED AT ' + maxHits + (maxHits === 1 ? ' HIT' : ' HITS'), W / 2, 151, C.snow3, 'center');
}
function drawPlay(g) {
  g.save();
  if (shake > 0) g.translate(Math.round(rand(-1, 1)), Math.round(rand(-1, 1)));
  drawScene(g);
  for (const d of decals) { if (d.t > 1200 && Math.floor(d.t / 80) % 2) continue; drawSplat(g, d.pts, d.x, d.y); }
  for (const p of parts) R(g, p.x, p.y, 1, 1, p.col);
  for (const b of balls) drawBall(g, b);
  for (const b of bubbles) drawBubble(g, b);
  for (const f of floaters) {
    const y = Math.round(f.y - f.t / 90);
    const al = f.align || (f.center ? 'center' : 'left');
    if (f.small) small(g, f.str, f.x, y, f.col, al);
    else {
      const w = bigImg(f.str, f.col, 8).width;
      let x = f.x; if (al === 'right') x = Math.max(w + 2, x); else if (al === 'left') x = Math.min(W - w - 2, x);
      big(g, f.str, x, y, f.col, 8, al, C.outline);
    }
  }
  drawFlakes(g);
  g.restore();
  if (naughtyFlash > 0) { g.globalAlpha = 0.28 * naughtyFlash / 260; R(g, 0, 0, W, H, C.red); g.globalAlpha = 1; }
  drawHUD(g);
  if (ready > 0) {
    if (ready > GO_MS) {
      const n = String(Math.ceil((ready - GO_MS) / 1000));
      const x = Math.round(W / 2 - bigImg(n, '#ffffff', 32).width / 2), y = 82;
      g.drawImage(countdownImg(n), x - 3, y - 3);
    }
    else big(g, 'THROW!', W / 2, 90, C.yellow, 16, 'center', C.red);
  }
  if (blowerT > 0 && !paused) {
    R(g, 106, 24, 108, 12, C.outline);
    small(g, 'SNOW BLOWER', 110, 27, '#ffffff');
    R(g, 158, 27, 52, 5, '#1d2b55');
    const bw = Math.ceil(52 * blowerT / BLOWER_MS);
    R(g, 158, 27, bw, 5, blowerT < 1200 && Math.floor(T / 120) % 2 ? '#ffffff' : C.blue);
  }
  if (paused) {
    frameHover = null;
    dim(g, 0.8);
    big(g, 'PAUSED', W / 2, 48, '#ffffff', 16, 'center', C.red);
    drawButton(g, BTN_RESUME, 'RESUME', C.red, '#ff4d5e', '#9e1c2b');
    drawButton(g, BTN_HOWTO_PAUSE, 'HOW TO PLAY', C.harbor, '#2fa3e3', C.harborD);
    drawButton(g, BTN_HOME_PAUSE, 'QUIT', C.harbor, '#2fa3e3', C.harborD);
    small(g, 'P OR ESC TO RESUME', W / 2, 133, C.snow3, 'center');
    small(g, 'QUIT ENDS THIS ROUND', W / 2, 141, C.snow3, 'center');
    return;
  }
  if (flurryT > 0 && Math.floor(flurryT / 200) % 2 === 0) {
    R(g, 54, 25, 212, 13, C.outline);
    big(g, 'FINAL FLURRY! 2X POINTS', W / 2, 28, C.yellow, 8, 'center');
  }
}
function draw() {
  ctx.imageSmoothingEnabled = false;
  frameHover = null;
  if (state === 'loading') { R(ctx, 0, 0, W, H, C.bg); return; }
  if (state === 'splash') drawSplash(ctx);
  else if (state === 'title') drawTitle(ctx);
  else if (state === 'play') drawPlay(ctx);
  else drawOver(ctx);
  if (howto) drawHowto(ctx);
  if (state === 'title') { drawThrowFx(ctx); if (T - titleFadeStart >= 350) drawCoverNameTag(ctx); }
  showHomeLogo((state === 'splash' || state === 'title') && !TR && !howto);
  if (TR) frameHover = null;
  if (frameHover !== lastHover) { if (frameHover) SFX.hover(); lastHover = frameHover; }
  drawSpeaker(ctx);
  drawTransition(ctx);
  cursorCtx.clearRect(0, 0, W, H); drawReticle(cursorCtx); // own layer, above the logo
}


// the GCLS logo is a crisp SVG laid over the canvas, so it fades in and out instead of being drawn
const homeLogo = document.getElementById('home-logo');
let homeLogoOn = false;
function showHomeLogo(on) { if (on !== homeLogoOn) { homeLogoOn = on; homeLogo.classList.toggle('show', on); } }

/* ---------- logo easter egg: a snowball knocks its letters down, and 3 s later they hop back into place ---------- */
const LOGO = { x: 3, w: 46, bottom: 2, vbW: 800, vbH: 261.92 }; // game px; must match .home-logo in style.css and the SVG viewBox
const LOGO_DOWN_MS = 3000;
let logoParts = null, logoFx = null;
async function loadHomeLogo() {
  try {
    const res = await fetch('images/gcls-logo.svg');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    homeLogo.innerHTML = await res.text();
    const svg = homeLogo.querySelector('svg');
    svg.setAttribute('aria-hidden', 'true');
    logoParts = [...svg.querySelectorAll('.piece')].map(el => {
      const b = el.getBBox();
      return { el, cx: b.x + b.width / 2, cy: b.y + b.height / 2, w: b.width, h: b.height };
    });
  } catch (e) {
    // e.g. opened straight from the folder, where fetch is blocked: show the plain logo without the easter egg
    homeLogo.innerHTML = '<img src="images/gcls-logo.svg" alt="">';
  }
}
function logoTop() { return H - LOGO.bottom - LOGO.w * LOGO.vbH / LOGO.vbW; }
function hitHomeLogo(x, y) {
  if (!logoParts || logoFx || !homeLogoOn || reduceMotion.matches) return false;
  if (x < LOGO.x || x > LOGO.x + LOGO.w || y < logoTop() || y > H - LOGO.bottom) return false;
  const u = LOGO.vbW / LOGO.w, hx = (x - LOGO.x) * u, hy = (y - logoTop()) * u; // hit point in SVG units
  logoFx = {
    t: 0, back: false,
    parts: logoParts.map(p => {
      const side = p.cx >= hx ? 1 : -1, near = Math.max(0, 1 - Math.hypot(p.cx - hx, p.cy - hy) / 500);
      return { p, x: 0, y: 0, r: 0, vx: side * rand(0.08, 0.3) * (1 + near), vy: -rand(0.35, 0.75) * (1 + near), vr: rand(-0.5, 0.5) };
    })
  };
  SFX.thud(); SFX.tumble();
  return true;
}
function updateLogoFx(dt) {
  const f = logoFx;
  if (!f) return;
  f.t += dt;
  if (!f.back) {
    const u = LOGO.vbW / LOGO.w, ground = LOGO.vbH, left = -LOGO.x * u; // land on the logo's baseline; bounce off the screen's left edge
    for (const q of f.parts) {
      const p = q.p;
      q.vy += 0.0016 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt;
      const rad = q.r * Math.PI / 180, c = Math.abs(Math.cos(rad)), s = Math.abs(Math.sin(rad));
      const halfH = (c * p.h + s * p.w) / 2, halfW = (c * p.w + s * p.h) / 2;
      if (p.cy + q.y + halfH >= ground) { // on the snow: bounce, slow down, and settle flat on a side
        q.y = ground - halfH - p.cy;
        if (q.vy > 0) { q.vy = q.vy > 0.12 ? -q.vy * 0.3 : 0; q.vx *= 0.6; q.vr *= 0.4; }
        q.vx *= Math.pow(0.992, dt);
        if (q.vy === 0) { q.vr = 0; q.r += (Math.round(q.r / 90) * 90 - q.r) * Math.min(1, dt * 0.012); }
      }
      if (p.cx + q.x - halfW < left && q.vx < 0) { q.x = left + halfW - p.cx; q.vx = -q.vx * 0.5; }
    }
    if (f.t >= LOGO_DOWN_MS) {
      f.back = true; f.t = 0;
      for (const q of f.parts) { q.fx = q.x; q.fy = q.y; q.fr = ((q.r % 360) + 540) % 360 - 180; }
      SFX.rebuild();
    }
  } else {
    let done = true;
    f.parts.forEach((q, i) => {
      const k = Math.max(0, Math.min(1, (f.t - i * 16) / 520));
      if (k < 1) done = false;
      const e = 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2); // ease out, with a little overshoot
      q.x = q.fx * (1 - e); q.y = q.fy * (1 - e); q.r = q.fr * (1 - e);
    });
    if (done) { for (const q of f.parts) q.p.el.removeAttribute('transform'); logoFx = null; return; }
  }
  for (const q of f.parts) q.p.el.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.r.toFixed(1)} ${q.p.cx.toFixed(1)} ${q.p.cy.toFixed(1)})`);
}

/* ---------- cover page (shown first, so the title screen can have music) ---------- */
let COVER = null;
function buildCover() {
  const [c, g] = mk(W, H);
  R(g, 0, 0, W, H, C.bg);
  // night sky bands
  R(g, 0, 70, W, 30, '#111c38'); R(g, 0, 100, W, 50, '#13203f');
  for (let x = 0; x < W; x += 2) { R(g, x, 69 + (x % 4 === 0 ? 0 : 1), 1, 1, '#111c38'); R(g, x + 1, 99 + (x % 4 === 0 ? 0 : 1), 1, 1, '#13203f'); }
  // stars
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 60; i++) R(g, Math.floor(rnd() * W), 24 + Math.floor(rnd() * 90), 1, 1, rnd() < 0.3 ? '#ffffff' : '#6f82b8');
  // moon
  disc(g, 290, 42, 10, '#f3f3f4'); disc(g, 295, 38, 8, C.bg); R(g, 284, 44, 2, 2, '#d9dbe3'); R(g, 287, 49, 1, 1, '#d9dbe3');
  // distant snowy hills
  for (let x = 0; x < W; x++) {
    const h1 = 120 + Math.round(8 * Math.sin(x / 34) + 4 * Math.sin(x / 13 + 1));
    R(g, x, h1, 1, H - h1, '#2a3a6b'); R(g, x, h1, 1, 1, '#3c4f86');
  }
  // big pixel snowflakes
  const flake = (x, y, col) => { R(g, x, y - 3, 1, 7, col); R(g, x - 3, y, 7, 1, col); R(g, x - 2, y - 2, 1, 1, col); R(g, x + 2, y - 2, 1, 1, col); R(g, x - 2, y + 2, 1, 1, col); R(g, x + 2, y + 2, 1, 1, col); };
  [[26, 42], [58, 78], [262, 80], [36, 108], [230, 30], [96, 34], [306, 104], [70, 52]].forEach(([x, y], i) => flake(x, y, i % 2 ? '#8fa6d9' : '#ffffff'));
  // garland (static lights)
  for (let x = 0; x < W; x++) { const y = 14 + Math.round(1.5 * Math.sin(x * Math.PI * 2 / 48)); R(g, x, y, 1, 1, C.gar1); R(g, x, y + 1, 1, 1, C.gar2); }
  // title logo; ballAt swaps that letter for a snowball flying in from the left
  const logo = (full, y, ballAt = -1) => {
    const str = ballAt < 0 ? full : full.slice(0, ballAt) + ' ' + full.slice(ballAt + 1);
    const o = bigImg(str, C.red, 20), dk = bigImg(str, '#7a1020', 20), wt = bigImg(str, '#ffffff', 20);
    const x = Math.round(W / 2 - wt.width / 2);
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 4; dy++) g.drawImage(dy > 2 ? dk : o, x + dx, y + dy);
    g.drawImage(wt, x, y);
    // snow caps on the letters
    const d = wt.getContext('2d').getImageData(0, 0, wt.width, wt.height).data;
    for (let i = 0; i < wt.width; i++) {
      let top = -1; for (let j = 0; j < 6; j++) if (d[(j * wt.width + i) * 4 + 3]) { top = j; break; }
      if (top < 0) continue;
      const hgt = 2 + ((i * 7 + y) % 3 === 0 ? 1 : 0);
      R(g, x + i, y + top - 2 - hgt + 2, 1, hgt, C.snow);
      R(g, x + i, y + top - 2 - hgt + 1, 1, 1, C.outline);
    }
    if (ballAt < 0) return;
    // the snowball fills the letter's cell, as tall as the letters, with speed lines trailing behind it
    let top = wt.height, bot = 0;
    for (let j = 0; j < wt.height; j++) for (let i = 0; i < wt.width; i++) if (d[(j * wt.width + i) * 4 + 3]) { top = Math.min(top, j); bot = Math.max(bot, j); }
    const adv = (wt.width - 1) / str.length, cellX = x + Math.round(ballAt * adv);
    const r = Math.floor((bot - top + 1) / 2), cx = cellX + Math.round(adv) - r - 1, cy = y + top + r;
    for (const [ly, lx, lw] of [[-4, 0, 4], [0, 0, 3], [4, 1, 3]]) R(g, cellX + lx, cy + ly, lw, 1, '#ffffff');
    disc(g, cx, cy, r, C.outline); disc(g, cx, cy, r - 1, '#ffffff');
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const dd = i * i + j * j, rr = r - 1;
      if (dd <= rr * rr + rr * 0.8 && i + j > rr * 0.7) R(g, cx + i, cy + j, 1, 1, C.snow3); // shaded lower right
    }
    R(g, cx - Math.round(r * 0.5), cy - Math.round(r * 0.55), 2, 1, C.snow2); R(g, cx - Math.round(r * 0.6), cy - Math.round(r * 0.4), 1, 2, C.snow2); // shine
  };
  logo('SNOWBALL', 25, 2); logo('SHOWDOWN', 50);
  // snow bank
  for (let x = 0; x < W; x++) {
    const top = 144 + Math.round(2 * Math.sin(x / 11) + 1.5 * Math.sin(x / 4.3));
    R(g, x, top, 1, H - top, C.snow); R(g, x, top + 2 + ((x * 7) % 4), 1, 1, C.snow2);
  }
  // side scenery
  COVER = c;
}
const coverHits = [];
// who stands where on the cover/start screen
const COVER_ORDER = [0, 1, 9, 3, 4, 6, 8, 7, 5, 2, 10];
function coverTeamPos() {
  const gap = 26, out = [];
  const rows = [{ n: 6, y: 118, off: 0, alt: 0 }, { n: 5, y: 134, off: 6, alt: 1 }];
  for (const row of rows) {
    const x0 = Math.round(W / 2 - ((row.n - 1) * gap + SW) / 2);
    for (let i = 0; i < row.n; i++) out.push({ idx: COVER_ORDER[row.off + i], slot: row.off + i, x: x0 + i * gap, y: row.y, alt: (i + row.alt) % 2 });
  }
  return out;
}
function drawCoverTeam(g, anim) {
  const ball = (x, y) => { disc(g, x, y, 3, C.outline); disc(g, x, y, 2, '#ffffff'); R(g, x + 1, y + 1, 1, 1, C.snow3); };
  for (const p of coverTeamPos()) {
    let hop = 0;
    if (anim) { const wave = Math.sin(T / 260 - p.slot * 0.55); hop = wave > 0.75 ? -2 : wave > 0.5 ? -1 : 0; }
    const h = anim ? coverHits[p.idx] : null;
    const x = p.x + (h && h.t > 1280 ? (Math.floor(h.t / 40) % 2 ? 1 : -1) : 0), y = p.y + (h ? 0 : hop);
    g.drawImage(TEAM[p.idx].img, x, y);
    if (h && !(h.t < 300 && Math.floor(h.t / 60) % 2)) drawSplat(g, h.splat, x + 11, y + 8);
    ball(p.alt ? x + 2 : x + 20, y + 16);
  }
}
function coverTeamAt(x, y) {
  const list = coverTeamPos().reverse(); // front row first
  return list.find(p => x >= p.x && x <= p.x + SW && y >= p.y && y <= p.y + SH) || null;
}
function hitCoverTeam(x, y) {
  const p = coverTeamAt(x, y);
  if (!p) return false;
  coverHits[p.idx] = { t: 1500, splat: makeSplat(3) };
  SFX.hit(); return true;
}
// name tag beside whichever teammate the mouse is over
function drawCoverNameTag(g) {
  if (!mouse.on || howto || cardOpen) return;
  const p = coverTeamAt(mouse.x, mouse.y);
  if (!p) return;
  const str = TEAM[p.idx].name, w = smallImg(str, C.outline).width + 6;
  const side = p.x + SW + 3 + w <= W - 2 ? 'right' : 'left';
  drawBubble(g, { t: 1000, str, side, x: side === 'right' ? p.x + SW + 3 : p.x - 3, y: p.y + 6 });
}
const PLAY_BTN = { x: 160, y: 95, r: 20 };
const START_BTN = { x: 110, y: 78, w: 100, h: 21 };
const BTN_HOWTO_TITLE = { x: 110, y: 103, w: 100, h: 12 };
function drawSplash(g) {
  g.drawImage(COVER, 0, 0);
  drawLights(g, 0);
  drawFrontProps(g, CP); drawHat(g, CP);
  drawCoverTeam(g, false);
  drawPlayButton(g, true);
  drawGreeting(g);
}
function drawGreeting(g) { small(g, 'MERRY CHRISTMAS FROM GCLS IT', W / 2, 170, C.red, 'center'); }
function drawPlayButton(g, interactive) {
  const { x: cx, y: cy, r } = PLAY_BTN;
  disc(g, cx + 2, cy + 3, r + 2, 'rgba(0,0,0,0.45)');
  disc(g, cx, cy, r + 2, C.outline);
  disc(g, cx, cy, r + 1, '#ffffff');
  const hov = interactive && mouse.on && Math.hypot(mouse.x - cx, mouse.y - cy) <= r + 2;
  if (hov) frameHover = PLAY_BTN;
  disc(g, cx, cy, r - 1, hov ? '#ff4d5e' : C.red);
  g.save(); g.beginPath(); g.arc(cx, cy, r - 1, 0, Math.PI * 2); g.clip();
  R(g, cx - r, cy + Math.round(r * 0.55), r * 2, r, hov ? '#c42536' : '#9e1c2b');
  g.restore();
  R(g, cx - Math.round(r * 0.55), cy - Math.round(r * 0.6), 4, 2, '#ff8a95');
  R(g, cx - Math.round(r * 0.65), cy - Math.round(r * 0.45), 2, 3, '#ff8a95');
  const th = Math.round(r * 0.95), tw = Math.round(th * 0.85), tx = cx - Math.round(tw * 0.38), ty = cy - Math.round(th / 2);
  for (let i = 0; i < th; i++) { const w = Math.round(tw * (1 - Math.abs(i - (th - 1) / 2) / ((th - 1) / 2))); if (w > 0) R(g, tx - 1, ty + i, w + 2, 1, C.outline); }
  for (let i = 1; i < th - 1; i++) { const w = Math.round(tw * (1 - Math.abs(i - (th - 1) / 2) / ((th - 1) / 2))) - 1; if (w > 0) R(g, tx, ty + i, w, 1, '#ffffff'); }
}
/* ---------- how-to-play: three rule cards that pop in side by side ---------- */
let howto = null; // { from: 'title' | 'pause', t }
let HOWTO_CARDS = null;
const CARD_W = 80, CARD_H = 96, CARD_GAP = 12, CARD_Y = 42, CARD_STAGGER = 160, CARD_POP = 220;
function openHowto(from) { howto = { from, t: 0 }; }
function howtoReady() { return howto && howto.t > CARD_STAGGER * 2 + CARD_POP; }
function closeHowto() { howto = null; }
function howtoLetsPlay() { howto = null; SFX.start(); transitionTo(startGame, 1100); }
function buildHowtoCards() {
  const make = (heading, lines, icon) => {
    const [c, g] = mk(CARD_W, CARD_H);
    R(g, 0, 0, CARD_W, CARD_H, C.outline);
    R(g, 1, 1, CARD_W - 2, CARD_H - 2, C.red);
    R(g, 3, 3, CARD_W - 6, CARD_H - 6, C.outline);
    R(g, 4, 4, CARD_W - 8, CARD_H - 8, C.bg);
    R(g, 4, 4, CARD_W - 8, 3, C.gar1); R(g, 4, 6, CARD_W - 8, 1, C.gar2);
    for (let x = 7, i = 0; x < CARD_W - 6; x += 8, i++) R(g, x, 8, 2, 2, LIGHTS[i % 4]);
    icon(g, CARD_W / 2, 30);
    big(g, heading, CARD_W / 2, 52, C.yellow, 8, 'center', C.outline);
    lines.forEach((l, i) => small(g, l, CARD_W / 2, 66 + i * 8, '#ffffff', 'center'));
    return c;
  };
  const splat = makeSplat(3);
  HOWTO_CARDS = [
    make('THROW', ['CLICK OR TAP', 'TO THROW A', 'SNOWBALL.'], (g, cx, cy) => {
      for (let i = 0; i < 4; i++) R(g, cx - 22 + i * 4, cy + 6 - i * 2, 3, 1, C.snow3);
      R(g, cx - 18, cy + 2, 8, 1, C.snow2); R(g, cx - 16, cy - 2, 6, 1, C.snow3);
      disc(g, cx + 2, cy, 9, C.outline); disc(g, cx + 2, cy, 8, '#ffffff');
      R(g, cx + 5, cy + 4, 2, 2, C.snow3); R(g, cx + 7, cy + 1, 1, 2, C.snow3); R(g, cx - 2, cy - 4, 2, 1, '#ffffff');
    }),
    make('HIT', ['PELT THE IT', 'TEAM BEFORE', 'THEY DUCK.'], (g, cx, cy) => {
      const x = cx - 11, y = cy - 14;
      g.drawImage(TEAM[5].img, 0, 0, SW, 24, x, y, SW, 24);
      drawSplat(g, splat, x + 11, y + 8);
      R(g, cx - 16, cy + 10, 32, 2, C.snow); R(g, cx - 16, cy + 12, 32, 1, C.snow3);
    }),
    make('HURRY', ['SCORE ALL YOU', 'CAN IN', '60 SECONDS!'], (g, cx, cy) => {
      R(g, cx - 3, cy - 16, 6, 3, C.outline); R(g, cx - 2, cy - 15, 4, 2, C.snow3);
      disc(g, cx, cy, 12, C.outline); disc(g, cx, cy, 11, C.red); disc(g, cx, cy, 9, '#ffffff');
      for (const [dx, dy] of [[0, -8], [8, 0], [0, 7], [-8, 0]]) R(g, cx + dx, cy + dy, 1, 1, C.outline);
      R(g, cx, cy - 6, 1, 7, C.outline); R(g, cx, cy, 5, 1, C.red);
      R(g, cx, cy, 1, 1, C.outline);
    })
  ];
}
function drawHowto(g) {
  frameHover = null;
  dim(g, 0.72);
  big(g, 'HOW TO PLAY', W / 2, 18, '#ffffff', 16, 'center', C.red);
  const x0 = Math.round((W - (3 * CARD_W + 2 * CARD_GAP)) / 2);
  HOWTO_CARDS.forEach((card, i) => {
    const u = (howto.t - i * CARD_STAGGER) / CARD_POP;
    if (u <= 0) return;
    let sc = 1;
    if (u < 1) { const k = 1.7, v = u - 1; sc = 0.4 + 0.6 * (1 + (k + 1) * v * v * v + k * v * v); }
    const w = Math.round(CARD_W * sc), h = Math.round(CARD_H * sc);
    const cx = x0 + i * (CARD_W + CARD_GAP) + CARD_W / 2, cy = CARD_Y + CARD_H / 2;
    const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
    R(g, x + 3, y + 4, w, h, 'rgba(0,0,0,0.45)');
    g.drawImage(card, x, y, w, h);
  });
  if (!howtoReady()) return;
  if (howto.from === 'title') {
    drawButton(g, BTN_HOWTO_BACK, 'BACK', C.harbor, '#2fa3e3', C.harborD);
    drawButton(g, BTN_HOWTO_PLAY, "LET'S PLAY", C.red, '#ff4d5e', '#9e1c2b');
  } else drawButton(g, BTN_HOWTO_OK, 'GOT IT', C.red, '#ff4d5e', '#9e1c2b');
}
function tickHowto(dt) {
  if (!howto) return;
  const before = howto.t; howto.t += dt;
  for (let i = 0; i < 3; i++) { const at = i * CARD_STAGGER; if (before < at && howto.t >= at) SFX.pop(i); }
}
/* start screen: every click throws a snowball; buttons trigger when a snowball lands on them */
function titleThrow(x, y) {
  if (balls.length >= 4) return;
  const ox = 160, oy = 188, d = Math.hypot(x - ox, y - oy);
  balls.push({ x0: ox, y0: oy, x1: x, y1: y, t: 0, dur: 190 + d * 0.3, arc: 10 + d * 0.12, land: titleLand });
  SFX.toss();
}
function titleLand(b) {
  const x = Math.round(b.x1), y = Math.round(b.y1);
  decals.push({ x, y, t: 0, pts: makeSplat(2) });
  burst(x, y, 8); SFX.splat();
  if (state !== 'title' || TR) return;
  if (howto) {
    if (howto.from !== 'title' || !howtoReady()) return;
    if (inRect(x, y, BTN_HOWTO_BACK)) closeHowto();
    else if (inRect(x, y, BTN_HOWTO_PLAY)) howtoLetsPlay();
    return;
  }
  if (inRect(x, y, START_BTN)) { SFX.start(); transitionTo(startGame, 1100); }
  else if (inRect(x, y, BTN_HOWTO_TITLE)) openHowto('title');
  else if (inRect(x, y, mailBox(MAIL_HOME))) openCard();
  else if (!hitHomeLogo(x, y) && !hitCoverTeam(x, y)) hitProp(CP, x, y);
}
function drawThrowFx(g) {
  for (const d of decals) { if (d.t > 1200 && Math.floor(d.t / 80) % 2) continue; drawSplat(g, d.pts, d.x, d.y); }
  for (const p of parts) R(g, p.x, p.y, 1, 1, p.col);
  for (const b of balls) drawBall(g, b);
}
function leaveSplash() { resetProps(CP); coverHits.length = 0; state = 'title'; titleFadeStart = -9999; musicStart('title'); }
function setPaused(v) {
  paused = v;
  if (AC && AC.state === 'suspended') AC.resume();
  if (v) musicPause(); else musicResume();
}
function goHome() {
  paused = false; howto = null; musicHeld = null;
  decals = []; parts = []; floaters = []; bubbles = []; resetProps(CP); coverHits.length = 0; blowerT = 0;
  if (AC) AC.resume();
  actives = []; balls = [];
  state = 'title';
  musicStart('title');
}


/* ---------- christmas card: a winged envelope on the left of the title and game over screens opens a tilting card ---------- */
const MAIL_HOME = { x: 24, y: 84 }, MAIL_OVER = { x: 20, y: 98 }; // top-left of the 24x18 envelope, game px
const MAIL_W = 24, MAIL_H = 18;
// wings, 8x6 drawn at 2x, as the left wing (the right one is mirrored); o = outline, w = white, g = shade
const WING_UP = ['oo......', 'owoo....', '.owwoo..', '.ogwwwoo', '..ogggwo', '...ooooo'];
const WING_DOWN = [...WING_UP].reverse();
const mailBox = b => ({ x: b.x - 14, y: b.y - 14, w: MAIL_W + 28, h: MAIL_H + 19 }); // envelope, wings and bubble
function drawWing(g, map, x, y, flip) {
  const cols = { o: C.outline, w: '#ffffff', g: C.snow3 };
  map.forEach((row, j) => { for (let i = 0; i < 8; i++) { const ch = row[flip ? 7 - i : i]; if (ch !== '.') R(g, x + i * 2, y + j * 2, 2, 2, cols[ch]); } });
}
function drawMailBubble(g, cx, y, str, col) { // speech bubble with its tail pointing down
  const w = smallImg(str, col).width + 6, h = 9, x = Math.round(cx - w / 2);
  R(g, x, y, w, h, C.outline); R(g, x + 1, y + 1, w - 2, h - 2, '#ffffff');
  R(g, cx - 2, y + h - 1, 5, 2, C.outline); R(g, cx - 1, y + h - 1, 3, 1, '#ffffff'); R(g, cx - 1, y + h + 1, 3, 1, C.outline); R(g, cx, y + h, 1, 1, '#ffffff');
  small(g, str, x + 3, y + 2, col);
}
function drawMail(g, b, interactive) {
  const box = mailBox(b), hov = interactive && mouse.on && inRect(mouse.x, mouse.y, box);
  if (hov) loadCardImg(); // no hover sound here, unlike the buttons
  const still = reduceMotion.matches;
  // float gently up and down while the wings beat steadily, faster than the float
  const x = b.x, y = b.y + (hov ? -2 : still ? 0 : Math.round(Math.sin(T / 600) * 2));
  const up = !still && Math.floor(T / 200) % 2 === 0;
  if (hov) for (const r of [24, 18, 12]) disc(g, x + MAIL_W / 2, y + MAIL_H / 2, r, 'rgba(255,210,63,0.12)'); // soft glow
  drawWing(g, up ? WING_UP : WING_DOWN, x - 14, y + (up ? -2 : 4), false);
  drawWing(g, up ? WING_UP : WING_DOWN, x + MAIL_W - 2, y + (up ? -2 : 4), true);
  if (hov) { // the card peeks out
    R(g, x + 4, y - 5, 16, 8, C.outline); R(g, x + 5, y - 4, 14, 7, '#ffffff');
    R(g, x + 5, y - 4, 14, 2, C.red); R(g, x + 11, y - 1, 2, 2, C.green);
  }
  // envelope, 2x the footer envelope it replaces
  const P = (px, py, w, h, col) => R(g, x + 2 + px * 2, y + 2 + py * 2, w * 2, h * 2, col);
  P(-1, -1, 12, 9, C.outline); P(0, 0, 10, 7, hov ? '#ffffff' : C.snow);
  for (let i = 0; i < 5; i++) { P(i, i, 1, 1, C.red); P(9 - i, i, 1, 1, C.red); }
  P(4, 4, 2, 2, hov ? C.yellow : C.red);
  drawMailBubble(g, x + MAIL_W / 2, y - (hov ? 18 : 13), hov ? 'OPEN ME!' : 'FOR YOU!', hov ? C.red : C.outline);
}

let cardOpen = false, cardClosing = false;
const cardEl = document.getElementById('card');
const cardFly = cardEl.querySelector('.card-fly');
const cardTilt = cardEl.querySelector('.card-tilt');
const cardCloseBtn = cardEl.querySelector('.card-close');
const cardImg = cardEl.querySelector('.card-face img');
function loadCardImg() { if (!cardImg.getAttribute('src')) cardImg.src = cardImg.dataset.src; } // fetched on first hover or open
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const tilt = { x: 0, y: 0, tx: 0, ty: 0, lastMove: -1e9, raf: 0 };

function openCard() {
  if (cardOpen || TR) return;
  cardOpen = true; cardClosing = false; mouse.on = false;
  loadCardImg();
  cardEl.hidden = false;
  cardEl.classList.remove('closing');
  void cardEl.offsetWidth; // restart the fly-in animation
  cardEl.classList.add('open');
  SFX.card();
  tilt.x = tilt.y = tilt.tx = tilt.ty = 0; tilt.lastMove = -1e9;
  cancelAnimationFrame(tilt.raf); tilt.raf = requestAnimationFrame(tiltLoop);
  if (!reduceMotion.matches) sparkleTrail();
  setTimeout(() => cardOpen && !cardClosing && cardCloseBtn.focus({ preventScroll: true }), 400);
}
function closeCard() {
  if (!cardOpen || cardClosing) return;
  cardClosing = true;
  SFX.cardClose();
  cardEl.classList.remove('open'); cardEl.classList.add('closing');
  setTimeout(() => {
    cardEl.hidden = true; cardEl.classList.remove('closing');
    cardOpen = false; cardClosing = false;
    cancelAnimationFrame(tilt.raf);
  }, reduceMotion.matches ? 150 : 420);
}
cardCloseBtn.addEventListener('click', closeCard);
cardEl.addEventListener('pointermove', e => {
  const r = cardFly.getBoundingClientRect();
  tilt.tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
  tilt.ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
  tilt.lastMove = performance.now();
});
cardEl.addEventListener('pointerleave', () => { tilt.tx = tilt.ty = 0; });
// keep Tab focus inside the open card, cycling between its two buttons
const cardDownloadBtn = cardEl.querySelector('.card-download');
cardEl.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  e.preventDefault();
  (document.activeElement === cardCloseBtn ? cardDownloadBtn : cardCloseBtn).focus();
});

function tiltLoop(now) {
  if (!cardOpen) return;
  let tx = tilt.tx, ty = tilt.ty;
  if (now - tilt.lastMove > 2500) { tx = Math.sin(now / 1700) * 0.45; ty = Math.sin(now / 2300) * 0.3; } // idle sway (touch screens too)
  if (reduceMotion.matches) tx = ty = 0;
  tilt.x += (tx - tilt.x) * 0.08; tilt.y += (ty - tilt.y) * 0.08;
  const s = cardTilt.style;
  s.setProperty('--rx', (-tilt.y * 10).toFixed(2) + 'deg');
  s.setProperty('--ry', (tilt.x * 14).toFixed(2) + 'deg');
  s.setProperty('--shine', (50 - tilt.x * 45 - tilt.y * 15).toFixed(1) + '%');
  s.setProperty('--glare-x', (50 + tilt.x * 40).toFixed(1) + '%');
  s.setProperty('--glare-y', (50 + tilt.y * 40).toFixed(1) + '%');
  s.setProperty('--shadow-x', (-tilt.x * 28).toFixed(1) + 'px');
  s.setProperty('--shadow-y', (24 - tilt.y * 18).toFixed(1) + 'px');
  tilt.raf = requestAnimationFrame(tiltLoop);
}

// a trail of pixel sparkles that follows the card while it flies in
function sparkleTrail() {
  const cols = [C.yellow, '#ffffff', C.green, C.lred, C.blue], t0 = performance.now();
  const step = now => {
    if (!cardOpen || now - t0 > 1000) return;
    const r = cardFly.getBoundingClientRect();
    for (let i = 0; i < 3; i++) {
      const sp = document.createElement('i');
      sp.className = 'sparkle';
      sp.style.left = (r.left + Math.random() * r.width) + 'px';
      sp.style.top = (r.top + Math.random() * r.height) + 'px';
      sp.style.background = sp.style.color = pick(cols);
      sp.style.setProperty('--dx', rand(-40, 40).toFixed(0) + 'px');
      sp.style.setProperty('--dy', rand(10, 70).toFixed(0) + 'px');
      sp.style.setProperty('--sz', (2 + (Math.random() * 3 | 0)) * 2 + 'px');
      cardEl.appendChild(sp);
      sp.addEventListener('animationend', () => sp.remove());
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- share: turns the results into a picture and offers it as a download, with a message to copy ---------- */
const GAME_URL = 'https://greenville-county-library.github.io/snowball-showdown/'; // must match og:url in index.html
let shareOpen = false, shareUrl = '';
const shareEl = document.getElementById('share');
const shareImg = shareEl.querySelector('.share-preview');
const shareStatus = shareEl.querySelector('.share-status');
const shareCloseBtn = shareEl.querySelector('.share-close');
const shareSaveBtn = document.getElementById('share-download');
const shareMessage = shareEl.querySelector('.share-message'); // shows exactly what Copy Text copies

function drawShareCard(g) {
  drawScene(g); dim(g, 0.88); drawGarland(g); drawFlakes(g);
  big(g, 'SNOWBALL SHOWDOWN', W / 2, 21, '#ffffff', 16, 'center', C.red);
  big(g, 'SCORE ' + score.toLocaleString('en-US'), W / 2, 43, C.yellow, 8, 'center');
  small(g, 'ACCURACY ' + accuracy() + '%   BUGS SQUASHED ' + bugs, W / 2, 56, C.snow3, 'center');
  drawTopHits(g);
  big(g, 'CAN YOU BEAT IT?', W / 2, 159, '#ffffff', 8, 'center');
  small(g, 'MERRY CHRISTMAS FROM GCLS IT', W / 2, 171, C.green, 'center');
}
function openShare() {
  if (shareOpen || cardOpen || TR) return;
  shareOpen = true; mouse.on = false;
  const [small1x, g] = mk(W, H), [card, cg] = mk(W * 4, H * 4);
  drawShareCard(g);
  cg.drawImage(small1x, 0, 0, W * 4, H * 4);
  shareImg.src = card.toDataURL('image/png');
  shareImg.alt = 'Your score card: ' + shareText();
  // made straight from the preview rather than with toBlob(), so Download works the moment the window opens
  const blob = new Blob([Uint8Array.from(atob(shareImg.src.split(',')[1]), ch => ch.charCodeAt(0))], { type: 'image/png' });
  if (shareUrl) URL.revokeObjectURL(shareUrl);
  shareUrl = URL.createObjectURL(blob);
  shareSaveBtn.href = shareUrl;
  shareSaveBtn.download = 'snowball-showdown-' + score + '.png';
  shareMessage.textContent = shareText() + ' ' + GAME_URL;
  shareStatus.textContent = '';
  shareEl.hidden = false;
  SFX.go();
  shareCloseBtn.focus({ preventScroll: true });
}
function closeShare() {
  if (!shareOpen) return;
  shareOpen = false; shareEl.hidden = true;
  SFX.cardClose();
}
const shareText = () => 'I scored ' + score.toLocaleString('en-US') + ' in Snowball Showdown with ' + accuracy() + '% accuracy and ' +
  bugs + (bugs === 1 ? ' bug' : ' bugs') + ' squashed. Can you beat it?';
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* blocked, or not on HTTPS: use the older way */ }
  const ta = document.createElement('textarea'), focused = document.activeElement;
  ta.value = text; ta.readOnly = true; ta.className = 'share-copy';
  shareEl.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { /* reported below */ }
  ta.remove(); focused.focus({ preventScroll: true });
  return ok;
}
document.getElementById('share-text').addEventListener('click', async () => {
  const ok = await copyText(shareMessage.textContent);
  shareStatus.textContent = ok ? 'MESSAGE COPIED! PASTE IT ANYWHERE' : "COULDN'T COPY. SELECT THE MESSAGE INSTEAD";
});
shareSaveBtn.addEventListener('click', () => { shareStatus.textContent = 'SCORE CARD DOWNLOADED!'; });
shareCloseBtn.addEventListener('click', closeShare);
shareEl.addEventListener('click', e => { if (e.target === shareEl) closeShare(); });
// keep Tab focus inside the open window
shareEl.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  e.preventDefault();
  const stops = [shareCloseBtn, ...shareEl.querySelectorAll('.share-option')], n = stops.length;
  const i = stops.indexOf(document.activeElement);
  stops[i < 0 ? 0 : (i + (e.shiftKey ? n - 1 : 1)) % n].focus();
});

/* ---------- input ---------- */
function toGame(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
function press(x, y) {
  if (x >= W - 16 && y <= 13) { toggleMute(); return; }
  if (TR) return;
  if (state === 'title') { titleThrow(x, y); return; }
  if (howto) {
    if (!howtoReady()) return;
    if (howto.from === 'title') {
      if (inRect(x, y, BTN_HOWTO_BACK)) closeHowto();
      else if (inRect(x, y, BTN_HOWTO_PLAY)) howtoLetsPlay();
    } else if (inRect(x, y, BTN_HOWTO_OK)) closeHowto();
    return;
  }
  if (state === 'splash') { leaveSplash(); return; }
  if (state === 'play') {
    if (paused) {
      if (inRect(x, y, BTN_RESUME)) setPaused(false);
      else if (inRect(x, y, BTN_HOWTO_PAUSE)) openHowto('pause');
      else if (inRect(x, y, BTN_HOME_PAUSE)) { paused = false; musicHeld = null; musicStop(); SFX.quit(); transitionTo(goHome); }
      return;
    }
    if (x >= W - 30 && x < W - 16 && y <= 13) { setPaused(true); return; }
    if (ready <= 0) throwBall(x, y);
    return;
  }
  if (state === 'over' && overT > 700) {
    if (inRect(x, y, BTN)) { SFX.start(); transitionTo(startGame); }
    else if (inRect(x, y, BTN_SHARE)) openShare();
    else if (inRect(x, y, BTN_HOME_OVER)) transitionTo(goHome);
    else if (inRect(x, y, mailBox(MAIL_OVER))) openCard();
  }
}
cv.addEventListener('pointerdown', e => { e.preventDefault(); audio(); const p = toGame(e); mouse.x = p.x; mouse.y = p.y; mouse.on = e.pointerType === 'mouse'; press(p.x, p.y); });
cv.addEventListener('pointermove', e => { const p = toGame(e); mouse.x = p.x; mouse.y = p.y; mouse.on = e.pointerType === 'mouse'; });
cv.addEventListener('pointerleave', () => { mouse.on = false; });
cv.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (cardOpen) { if (e.key === 'Escape') { e.preventDefault(); closeCard(); } return; }
  if (shareOpen) { if (e.key === 'Escape') { e.preventDefault(); closeShare(); } return; }
  if (e.key === 'm' || e.key === 'M') { toggleMute(); return; }
  if (TR) return;
  if (howto) {
    if (howtoReady() && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) {
      e.preventDefault(); audio();
      if (howto.from === 'title' && e.key !== 'Escape') howtoLetsPlay(); else closeHowto();
    }
    return;
  }
  if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
    if (state === 'play') { setPaused(!paused); return; }
    if (state === 'over' && overT > 700 && e.key === 'Escape') { transitionTo(goHome); return; }
  }
  if ((e.key === 'c' || e.key === 'C') && (state === 'title' || (state === 'over' && overT > 700)) && !howto) { audio(); openCard(); return; }
  if ((e.key === 's' || e.key === 'S') && !e.ctrlKey && !e.metaKey && state === 'over' && overT > 700) { audio(); openShare(); return; }
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault(); audio();
    if (state === 'play' && paused) { setPaused(false); return; }
    if (state === 'splash') leaveSplash();
    else if (state === 'title') { SFX.start(); transitionTo(startGame, 1100); }
    else if (state === 'over' && overT > 700) { SFX.start(); transitionTo(startGame); }
  }
});

/* ---------- boot ---------- */
let last = performance.now(), canvasFrozen = false;
function frame(now) {
  const dt = Math.min(50, now - last); last = now;
  if (!document.hidden && state !== 'loading') update(dt);
  // the overlays' blurred backdrop is recomputed whenever the canvas changes, so hold the canvas still while one is up
  if (!canvasFrozen) draw();
  canvasFrozen = shareOpen || (cardOpen && !cardClosing);
  requestAnimationFrame(frame);
}
async function boot() {
  try {
    const ff = new FontFace('PS2P', 'url(' + FONT_URL + ')');
    await ff.load(); document.fonts.add(ff);
  } catch (e) { console.warn('font load failed', e); }
  await Promise.all([...SPRITES.map((s, i) => loadImg(s.src).then(im => { TEAM[i].img = im; })), loadArt(), loadHomeLogo()]);
  buildLayers(); resetProps(GP); resetProps(CP); buildCover(); buildHowtoCards();
  state = 'splash';
}
window.__game = { get state() { return state; }, get actives() { return actives; }, get score() { return score; }, setTime(ms) { timeLeft = ms; } };
boot();
requestAnimationFrame(frame);
