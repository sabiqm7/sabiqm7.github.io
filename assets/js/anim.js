/* Animations for sabiqm7.github.io
   - hero: B-mode speckle of fibrous tissue that displaces under acoustic radiation force pushes
   - four looping mechanism figures, one per technique (data-anim="giani|dopio|tilt|breast")
   All schematic: shapes and curves illustrate each method; they are not measured data. */
{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
const bump = (t, a, b) => { const s = seg(t, a, b); return s <= 0 || s >= 1 ? 0 : Math.sin(Math.PI * s); };

/* resolve theme colours (light-dark() tokens) into rgb strings canvas understands */
const probe = document.createElement('span');
probe.style.display = 'none'; document.body.appendChild(probe);
let P = {};
function readPalette() {
  const out = {};
  for (const k of ['bg', 'ink', 'muted', 'line', 'soft', 'narrow', 'wide', 'push', 'copper', 'gn', 'gw', 'ma', 'mb']) {
    probe.style.color = `var(--${k})`; out[k] = getComputedStyle(probe).color;
  }
  P = out;
}
readPalette();
const rgba = (c, a) => c.replace('rgb(', 'rgba(').replace(')', `,${a})`);

/* seeded random so textures are identical between frames and visits */
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function gauss(r) { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }

/* speckle field: blurred complex noise -> envelope -> log compressed; optional fibers and lesion */
function speckle(w, h, o = {}) {
  const r = rng(o.seed || 7), re = new Float32Array(w * h), im = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { re[i] = gauss(r); im[i] = gauss(r); }
  const blur = (a, rx, rz) => {
    const t = new Float32Array(w * h);
    for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let k = -rx; k <= rx; k++) { const xx = x + k; if (xx >= 0 && xx < w) { s += a[z * w + xx]; n++; } } t[z * w + x] = s / n; }
    for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let k = -rz; k <= rz; k++) { const zz = z + k; if (zz >= 0 && zz < h) { s += t[zz * w + x]; n++; } } a[z * w + x] = s / n; }
  };
  blur(re, o.bx ?? 2, o.bz ?? 0); blur(im, o.bx ?? 2, o.bz ?? 0);
  const out = new Float32Array(w * h);
  const lines = [];
  if (o.fibers) { const sp = o.fibers; for (let y = -6; y < h + 6; y += sp * (0.6 + r() * 0.9)) lines.push([y, r() * 6.28, 0.25 + r() * 0.75, 0.008 + r() * 0.02]); }
  for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) {
    const i = z * w + x; let e = Math.hypot(re[i], im[i]);
    if (lines.length && o.noFib && Math.hypot(x - o.noFib[0], z - o.noFib[1]) < o.noFib[2]) e *= .8;
    else if (lines.length) {
      let s = 0;
      for (const [y, ph, a, f] of lines) { const d = z - (y + 2.2 * Math.sin(x * f + ph)); s += a * Math.exp(-d * d / 1.1); }
      e *= 0.3 + Math.min(1.5, 1.25 * s);
    }
    if (o.lesion) {
      const [cx, cz, rx, rz] = o.lesion, ang = Math.atan2(z - cz, x - cx);
      const rr = 1 + 0.18 * Math.sin(3 * ang + 1) + 0.1 * Math.sin(5 * ang);
      const q = ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2;
      if (q < rr * rr) e *= 0.32; else if (q < (rr * 1.18) ** 2) e *= 1.25;
    }
    if (o.incl) { const [cx, cz, rr, g] = o.incl; if (Math.hypot(x - cx, z - cz) < rr) e *= g; }
    out[i] = e;
  }
  const srt = Array.from(out).sort((a, b) => a - b), mx = srt[Math.floor(srt.length * .995)];
  for (let i = 0; i < out.length; i++) out[i] = clamp(1 + Math.log10(out[i] / mx + 1e-4) / 1.9) ** 1.6;
  return out;
}
function toCanvas(w, h, f, map) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), d = x.createImageData(w, h);
  for (let i = 0; i < w * h; i++) { const [r, g, b] = map ? map(f[i]) : [f[i] * 255, f[i] * 255, f[i] * 255]; d.data[i * 4] = r; d.data[i * 4 + 1] = g; d.data[i * 4 + 2] = b; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0); return c;
}
const PARULA = [[53,42,135],[15,92,221],[20,129,214],[6,164,202],[46,183,164],[135,191,119],[209,187,89],[254,200,50],[249,251,14]];
const parula = v => { const s = clamp(v) * (PARULA.length - 1), i = Math.min(PARULA.length - 2, Math.floor(s)), f = s - i; return PARULA[i].map((c, k) => c + (PARULA[i + 1][k] - c) * f); };
const HOT = [[0,0,0],[80,30,10],[170,90,40],[230,150,90],[255,215,170]];
const copper = v => { const s = clamp(v) * (HOT.length - 1), i = Math.min(HOT.length - 2, Math.floor(s)), f = s - i; return HOT[i].map((c, k) => c + (HOT[i + 1][k] - c) * f); };

/* ---------- drawing helpers (virtual canvas 480 x 300) ---------- */
function txt(x, s, X, Y, o = {}) {
  x.font = `${o.w || 500} ${o.size || 12.5}px "Schibsted Grotesk", system-ui, sans-serif`;
  x.fillStyle = o.c || P.ink; x.textAlign = o.a || 'left'; x.textBaseline = o.b || 'alphabetic';
  x.globalAlpha = o.alpha ?? 1; x.fillText(s, X, Y); x.globalAlpha = 1;
}
function beam(x, cx, y0, yf, y1, a, f, col, alpha, ang = 0) {
  if (alpha <= 0) return;
  x.save(); x.translate(cx, y0); x.rotate(ang); x.globalAlpha = alpha; x.fillStyle = col;
  const L1 = yf - y0, L2 = y1 - y0;
  x.beginPath(); x.moveTo(-a, 0); x.quadraticCurveTo(-f, L1 * .85, -f, L1); x.quadraticCurveTo(-f, L1 * 1.15, -a * .85, L2);
  x.lineTo(a * .85, L2); x.quadraticCurveTo(f, L1 * 1.15, f, L1); x.quadraticCurveTo(f, L1 * .85, a, 0); x.closePath(); x.fill();
  x.restore();
}
function beamAp(x, cx, y0, yf, y1, top, foc, bot, col, alpha, sw = 0, sa = 0) {
  if (alpha <= 0 && sa <= 0) return;
  const L1 = yf - y0, L2 = y1 - y0;
  x.save(); x.translate(cx, y0); x.globalAlpha = alpha; x.fillStyle = col; x.beginPath();
  x.moveTo(-top, 0); x.quadraticCurveTo(-foc, L1 * .8, -foc, L1); x.quadraticCurveTo(-foc, L1 * 1.2, -bot, L2);
  x.lineTo(bot, L2); x.quadraticCurveTo(foc, L1 * 1.2, foc, L1); x.quadraticCurveTo(foc, L1 * .8, top, 0); x.closePath(); x.fill();
  if (sw) { x.globalAlpha = sa; x.strokeStyle = col; x.lineWidth = sw; x.stroke(); }
  x.restore();
}
function transducer(x, cx, y, w, ang = 0) {
  x.save(); x.translate(cx, y); x.rotate(ang); x.fillStyle = P.ink;
  x.beginPath(); x.roundRect(-w / 2, -12, w, 12, 3); x.fill();
  x.beginPath(); x.moveTo(-w * .32, -12); x.lineTo(-w * .18, -34); x.lineTo(w * .18, -34); x.lineTo(w * .32, -12); x.closePath(); x.fill();
  x.restore();
}
function fibers(x, X, Y, W, H, sp, ang = 0) {
  x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
  x.fillStyle = P.bg; x.fillRect(X, Y, W, H);
  x.translate(X + W / 2, Y + H / 2); x.rotate(ang); x.strokeStyle = P.muted; x.globalAlpha = .45; x.lineWidth = 1;
  for (let y = -H; y <= H; y += sp) { x.beginPath(); x.moveTo(-W, y); x.lineTo(W, y); x.stroke(); }
  x.restore(); x.strokeStyle = P.line; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, W - 1, H - 1);
}
function axes(x, X, Y, W, H, xl, yl) {
  x.strokeStyle = P.muted; x.lineWidth = 1.2; x.beginPath(); x.moveTo(X, Y); x.lineTo(X, Y + H); x.lineTo(X + W, Y + H); x.stroke();
  if (xl) txt(x, xl, X + W / 2, Y + H + 16, { c: P.muted, a: 'center', w: 400, size: 11.5 });
  if (yl) { x.save(); x.translate(X - 8, Y + H / 2); x.rotate(-Math.PI / 2); txt(x, yl, 0, 0, { c: P.muted, a: 'center', w: 400, size: 11.5 }); x.restore(); }
}
function curve(x, fn, X, Y, W, H, prog, col, lw = 2.2) {
  if (prog <= 0) return;
  x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = 'round'; x.beginPath();
  const n = 120; for (let i = 0; i <= n * prog; i++) { const u = i / n, v = fn(u); i ? x.lineTo(X + u * W, Y + H - v * H) : x.moveTo(X + u * W, Y + H - v * H); }
  x.stroke();
}
function caption(x, s, alpha = 1) { s.split('\n').forEach((l, i) => txt(x, l, 20, 26 + i * 17, { size: 13.5, alpha })); }
/* displacement profile: rise during push, then recovery */
const prof = (u, tp, tau, pk = 1) => u < tp ? pk * Math.pow(u / tp, 1.3) : pk * Math.exp(-(u - tp) / tau);

/* ---------- scenes ---------- */
/* each scene draws into a virtual canvas of W x H units (default 480 x 300) */
const scenes = {};
const VIR = [[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[109,205,89],[180,222,44],[253,231,37]];
const viridis = v => { const s = clamp(v) * (VIR.length - 1), i = Math.min(VIR.length - 2, Math.floor(s)), f = s - i; return VIR[i].map((c, k) => c + (VIR[i + 1][k] - c) * f); };
const css = rgb => `rgb(${rgb.map(Math.round).join(',')})`;

/* smooth parameter map: background value, inclusion value, soft edge, mild texture */
function paramMap(w, h, cx, cz, r, bg, inc, seed, map) {
  const R = rng(seed), n = new Float32Array(w * h), out = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) n[i] = R();
  for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) {
    let s = 0, c = 0; for (let a = -2; a <= 2; a++) for (let b = -3; b <= 3; b++) { const zz = z + a, xx = x + b; if (zz >= 0 && zz < h && xx >= 0 && xx < w) { s += n[zz * w + xx]; c++; } }
    const d = Math.hypot(x - cx, z - cz), m = clamp((r + 2 - d) / 4);
    out[z * w + x] = clamp(bg + (inc - bg) * m + (s / c - .5) * .5);
  }
  return toCanvas(w, h, out, map);
}
function colorbar(x, X, Y, w, h, map, top, bottom, alpha = 1) {
  if (alpha <= 0) return;
  x.globalAlpha = alpha;
  for (let i = 0; i < h; i++) { x.fillStyle = css(map(1 - i / h)); x.fillRect(X, Y + i, w, 1.2); }
  x.strokeStyle = P.line; x.lineWidth = .8; x.strokeRect(X + .4, Y + .4, w - .8, h - .8); x.globalAlpha = 1;
  txt(x, top, X + w + 4, Y + 8, { size: 10.5, c: P.muted, w: 400, alpha });
  txt(x, bottom, X + w + 4, Y + h, { size: 10.5, c: P.muted, w: 400, alpha });
}
/* legend rows: [colour, label, kind] kind = line | box | wedge | dots | lines */
function legend(x, items, X, Y, gap = 15, alpha = 1) {
  items.forEach(([col, lab, kind = 'line'], i) => {
    const y = Y + i * gap; x.globalAlpha = alpha;
    if (kind === 'line') { x.strokeStyle = col; x.lineWidth = 2.4; x.beginPath(); x.moveTo(X, y - 4); x.lineTo(X + 14, y - 4); x.stroke(); }
    else if (kind === 'obox') { x.fillStyle = rgba(col, .18); x.fillRect(X + 1, y - 9, 12, 9); x.strokeStyle = col; x.lineWidth = 1.6; x.strokeRect(X + 1.8, y - 8.2, 10.4, 7.4); }
    else if (kind === 'box') { x.fillStyle = col; x.fillRect(X + 1, y - 9, 12, 9); }
    else if (kind === 'wedge') { x.fillStyle = col; x.beginPath(); x.moveTo(X, y - 10); x.lineTo(X + 14, y - 10); x.lineTo(X + 8.5, y - 4.5); x.lineTo(X + 12, y + 1); x.lineTo(X + 2, y + 1); x.lineTo(X + 5.5, y - 4.5); x.closePath(); x.fill(); }
    else if (kind === 'lines') { x.strokeStyle = col; x.lineWidth = 1; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(X, y - 9 + k * 3.5); x.lineTo(X + 14, y - 9 + k * 3.5); x.stroke(); } }
    else if (kind === 'random') { x.strokeStyle = col; x.lineWidth = 1; for (const [a, b, g] of [[4, -7, .9], [10, -5, -.6], [6, -1, .2]]) { x.beginPath(); x.moveTo(X + a - 4 * Math.cos(g), y + b - 4 * Math.sin(g)); x.lineTo(X + a + 4 * Math.cos(g), y + b + 4 * Math.sin(g)); x.stroke(); } }
    else if (kind === 'dot') { x.fillStyle = col; x.beginPath(); x.arc(X + 7, y - 4, 3.6, 0, 6.3); x.fill(); }
    else if (kind === 'dots') { x.fillStyle = col; for (const [a, b] of [[2, -8], [8, -7], [12, -3], [4, -2], [9, 0]]) { x.beginPath(); x.arc(X + a, y + b, 1.1, 0, 6.3); x.fill(); } }
    x.globalAlpha = 1;
    txt(x, lab, X + 20, y, { size: 11.5, w: 400, c: P.ink, alpha });
  });
}
function arrow(x, x1, y1, x2, y2, alpha = 1, col = P.muted) {
  if (alpha <= 0) return;
  const a = Math.atan2(y2 - y1, x2 - x1);
  x.globalAlpha = alpha; x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 1.3;
  x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a)); x.stroke();
  x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - 7 * Math.cos(a - .45), y2 - 7 * Math.sin(a - .45)); x.lineTo(x2 - 7 * Math.cos(a + .45), y2 - 7 * Math.sin(a + .45)); x.closePath(); x.fill();
  x.globalAlpha = 1;
}
function phases(x, t, list) { for (const [a, b, s] of list) if (t >= a && t < b) caption(x, s, Math.min(seg(t, a, a + .3), 1 - seg(t, b - .2, b))); }
function imgReveal(x, im, X, Y, w, h, p) {
  if (p <= 0) return;
  const cw = Math.max(0, Math.min(w, w * p));
  x.drawImage(im, 0, 0, im.width * cw / w, im.height, X, Y, cw, h);
  if (p < 1) { x.strokeStyle = P.ink; x.lineWidth = 1.2; x.beginPath(); x.moveTo(X + cw, Y - 2); x.lineTo(X + cw, Y + h + 2); x.stroke(); }
}
function frameRect(x, X, Y, w, h, alpha = 1) { x.globalAlpha = alpha; x.strokeStyle = P.line; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, w - 1, h - 1); x.globalAlpha = 1; }
const sadOf = (fa, fb) => { let s = 0; for (let i = 0; i <= 200; i++) s += Math.abs(fa(i / 200) - fb(i / 200)) / 200; return s; };

/* GIAnI profiles for a given anisotropy */
const gProf = chi => [u => .92 * prof(u, .1, .16), u => .92 * prof(u, .1, .16 * (1.14 + .5 * (chi - 1)))];
function sadPlot(x, X, Y, W, H, chi, pn, pw, pf) {
  axes(x, X, Y, W, H, 'time', 'displacement');
  const [fn, fw] = gProf(chi);
  if (pf > 0) {
    x.fillStyle = rgba(P.copper, .4 * pf); x.beginPath();
    for (let i = 0; i <= 120; i++) { const u = i / 120; x[i ? 'lineTo' : 'moveTo'](X + u * W, Y + H - fw(u) * H); }
    for (let i = 120; i >= 0; i--) { const u = i / 120; x.lineTo(X + u * W, Y + H - fn(u) * H); }
    x.fill();
    const u = .3, gap = (fw(u) - fn(u)) * H;
    if (gap > 13) txt(x, 'SAD', X + u * W + 4, Y + H - ((fn(u) + fw(u)) / 2) * H + 4, { alpha: pf, w: 600, size: 12 });
  }
  curve(x, fn, X, Y, W, H, pn, P.gn); curve(x, fw, X, Y, W, H, pw, P.gw);
  return sadOf(fn, fw);
}

function fiberSegs(seed, X, Y, W, H, cx, cy, r) {
  const R = rng(seed), out = [];
  for (let b = Y + 4; b < Y + H; b += 7) for (let a = X + 2; a < X + W; a += 11) {
    const px = a + (R() - .5) * 4, py = b + (R() - .5) * 2.5, inside = Math.hypot(px - cx, py - cy) < r - 3;
    out.push([px, py, inside ? R() * Math.PI : (R() - .5) * .1, inside ? 7 : 10]);
  }
  return out;
}
function pill(x, s, X, Y, a = 'left') {
  x.font = '500 11.5px "Schibsted Grotesk", system-ui, sans-serif';
  const w = x.measureText(s).width + 10, x0 = a === 'center' ? X - w / 2 : X;
  x.fillStyle = rgba(P.bg, .9); x.beginPath(); x.roundRect(x0, Y - 12, w, 17, 4); x.fill();
  txt(x, s, x0 + 5, Y + 1, { size: 11.5 });
}

scenes.giani = {
  T: 8.6, W: 480, H: 322, steps: [0, 1.8, 3.5, 5.2],
  init(el) {
    el._f = fiberSegs(4, 18, 92, 196, 142, 116, 163, 36);
    el._b = toCanvas(76, 60, speckle(76, 60, { seed: 31, bx: 1, fibers: 4, noFib: [38, 30, 14] }));
    el._s = paramMap(76, 60, 38, 30, 14, .78, .2, 9, copper);
  },
  draw(x, t, el) {
    phases(x, t, [[0, 1.8, 'Narrow ARF push'], [1.8, 3.5, 'Wide ARF push at the same location'], [3.5, 5.2, 'Sum of absolute differences (SAD) between the profiles'], [5.2, 99, 'Repeat at every location: a 2D SAD image']]);
    const BX = 18, BY = 92, BW = 196, BH = 142, px = 116, cy = 163, r = 36;
    x.save(); x.beginPath(); x.rect(BX, BY, BW, BH); x.clip(); x.fillStyle = P.bg; x.fillRect(BX, BY, BW, BH);
    x.strokeStyle = P.muted; x.globalAlpha = .65; x.lineWidth = 1.1;
    for (const [a, b, g, L] of el._f) { const dx = L / 2 * Math.cos(g), dy = L / 2 * Math.sin(g); x.beginPath(); x.moveTo(a - dx, b - dy); x.lineTo(a + dx, b + dy); x.stroke(); }
    x.globalAlpha = 1; x.strokeStyle = P.ink; x.lineWidth = 1.2; x.setLineDash([4, 3]); x.beginPath(); x.arc(px, cy, r, 0, 6.3); x.stroke(); x.setLineDash([]);
    x.restore(); frameRect(x, BX, BY, BW, BH);
    beamAp(x, px, BY, cy, BY + BH, 56, 2.5, 40, P.gn, .55 * bump(t, .3, 1.6));
    beamAp(x, px, BY, cy, BY + BH, 13, 20, 27, P.gw, .55 * bump(t, 2, 3.3));
    const mp = seg(t, 5.8, 7.4);
    if (mp > 0 && mp < 1) { const sx = BX + 6 + mp * (BW - 12); x.strokeStyle = P.ink; x.lineWidth = 1.2; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(sx, BY); x.lineTo(sx, BY + BH); x.stroke(); x.setLineDash([]); }
    transducer(x, 116, BY, 128);
    legend(x, [[P.muted, 'aligned fibers: higher anisotropy', 'lines'], [P.muted, 'random fibers: lower anisotropy', 'random']], BX, BY + BH + 24, 17);
    const X = 266, Y = 46, W = 196, H = 108;
    sadPlot(x, X, Y, W, H, 1.9, ease(seg(t, .5, 1.7)), ease(seg(t, 2.2, 3.4)), seg(t, 3.6, 4.3));
    legend(x, [[P.gn, 'narrow ARF push'], [P.gw, 'wide ARF push']], X + W - 104, Y + 12, 15, Math.max(seg(t, .6, 1), 0));
    const iy = 188, ba = seg(t, 5.3, 5.7), IX = X - 14, IW = 76, IH = 60;
    if (ba > 0) {
      x.globalAlpha = ba; x.drawImage(el._b, IX, iy, IW, IH); x.globalAlpha = 1; frameRect(x, IX, iy, IW, IH, ba);
      txt(x, 'B-mode', IX, iy + IH + 16, { c: P.muted, w: 400, size: 11.5, alpha: ba });
      frameRect(x, IX + IW + 8, iy, IW, IH, ba);
      imgReveal(x, el._s, IX + IW + 8, iy, IW, IH, mp >= 1 ? 1 : mp);
      txt(x, 'GIAnI SAD', IX + IW + 8, iy + IH + 16, { c: P.muted, w: 400, size: 11.5, alpha: ba });
      colorbar(x, IX + 2 * IW + 14, iy, 7, IH, copper, 'high SAD', 'low SAD', seg(t, 5.6, 6));
    }
  }
};

scenes.gianiSad = {
  T: .5, W: 480, H: 300, still: true,
  draw(x, t, el) {
    const chi = +(el.dataset.chi || 2), X = 70, Y = 30, W = 384, H = 200;
    const sad = sadPlot(x, X, Y, W, H, chi, 1, 1, 1);
    legend(x, [[P.gn, 'narrow ARF push'], [P.gw, 'wide ARF push'], [rgba(P.copper, .5), 'SAD', 'box']], X + W - 112, Y + 14, 16);
    const lo = sadOf(...gProf(1)), hi = sadOf(...gProf(3)), f = clamp((sad - lo * .6) / (hi - lo * .6));
    const bx = X, by = Y + H + 46, bw = W;
    txt(x, 'SAD', bx, by - 8, { size: 12, w: 600 });
    x.fillStyle = P.line; x.fillRect(bx, by, bw, 7);
    x.fillStyle = P.copper; x.fillRect(bx, by, bw * f, 7);
    txt(x, 'lower', bx, by + 22, { size: 11, w: 400, c: P.muted });
    txt(x, 'higher', bx + bw, by + 22, { size: 11, w: 400, c: P.muted, a: 'right' });
  }
};

scenes.dopio = {
  T: 9.2, W: 480, H: 356, steps: [0, 1.2, 3.4, 5.6],
  init(el) {
    el._b = toCanvas(64, 56, speckle(64, 56, { seed: 12, bx: 1, incl: [32, 33, 11, 1.7] }));
    el._s = paramMap(64, 56, 32, 33, 11, .25, .85, 5, viridis);
  },
  draw(x, t, el) {
    phases(x, t, [[0, 1.2, 'One ARF push'], [1.2, 3.4, 'Track it with narrow and wide receive configurations'], [3.4, 5.6, 'A transformer reads both full profiles'], [5.6, 99, 'Repeat at every location: a 2D image of\nshear modulus measured on-axis']]);
    const BX = 18, BY = 92, BW = 164, BH = 142, cx = 100;
    const down = 5 * (t < 1 ? seg(t, .3, .9) : Math.exp(-(t - 1) / .7));
    x.save(); x.beginPath(); x.rect(BX, BY, BW, BH); x.clip(); x.fillStyle = P.bg; x.fillRect(BX, BY, BW, BH);
    x.globalAlpha = 1; x.strokeStyle = P.ink; x.lineWidth = 1.2; x.setLineDash([4, 3]); x.beginPath(); x.arc(cx, 168, 30, 0, 6.3); x.stroke(); x.setLineDash([]);
    x.restore(); frameRect(x, BX, BY, BW, BH);
    beam(x, cx, BY, 168, BY + BH, 28, 4, P.push, .6 * bump(t, .3, 1.1));
    const tr = seg(t, 1.3, 1.6) * (1 - seg(t, 3.6, 4));
    beamAp(x, cx, BY, 168, BY + BH, 47, 2.5, 34, P.narrow, .42 * tr);
    beamAp(x, cx, BY, 168, BY + BH, 12, 18, 24, P.wide, .16 * tr, 2, .95 * tr);
    const mp = seg(t, 6, 7.6);
    if (mp > 0 && mp < 1) { const sx = BX + 6 + mp * (BW - 12); x.strokeStyle = P.ink; x.lineWidth = 1.2; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(sx, BY); x.lineTo(sx, BY + BH); x.stroke(); x.setLineDash([]); }
    pill(x, 'softer', BX + 4, 172); pill(x, 'stiffer', cx, 172 + down, 'center');
    transducer(x, cx, BY, 110);
    legend(x, [[P.push, 'ARF push', 'wedge'], [P.narrow, 'narrow track', 'box'], [P.wide, 'wide track', 'obox']], BX, BY + BH + 24, 16);
    const X = 240, Y = 46, W = 222, H = 100;
    axes(x, X, Y, W, H, '', 'displacement');
    txt(x, 'time', X + W, Y + H + 15, { c: P.muted, a: 'right', w: 400, size: 11.5 });
    const fn = u => prof(u, .1, .16), fw = u => prof(u, .13, .34, .74), p = ease(seg(t, 1.4, 3.2));
    curve(x, fn, X, Y, W, H, p, P.narrow); curve(x, fw, X, Y, W, H, p, P.wide);
    legend(x, [[P.narrow, 'narrow track'], [P.wide, 'wide track']], X + W - 96, Y + 12, 15, seg(t, 1.6, 2));
    const np = seg(t, 3.5, 4), ap = seg(t, 4, 4.6), op = seg(t, 5, 5.5), mx = X + W / 2, ty = 197;
    if (np > 0) {
      const by = Y + H + 26; x.globalAlpha = np; x.strokeStyle = P.ink; x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(X + 2, by - 6); x.lineTo(X + 2, by); x.lineTo(X + W - 2, by); x.lineTo(X + W - 2, by - 6); x.stroke(); x.globalAlpha = 1;
      arrow(x, mx, by, mx, ty - 2, np, P.ink);
      txt(x, 'both full profiles', mx + 8, by + 13, { size: 11, w: 400, c: P.muted, alpha: np });
    }
    if (ap > 0) {
      x.globalAlpha = ap; x.fillStyle = P.ink; x.beginPath(); x.roundRect(mx - 40, ty, 80, 30, 5); x.fill(); x.globalAlpha = 1;
      txt(x, 'transformer', mx, ty + 19, { c: P.bg, a: 'center', size: 11.5, alpha: ap });
    }
    arrow(x, mx, ty + 31, mx, 244, op);
    const iy = 246, ba = seg(t, 5.6, 6), sx0 = mx - 32, bx0 = sx0 - 76;
    if (ba > 0) {
      x.globalAlpha = ba; x.drawImage(el._b, bx0, iy, 64, 56); x.globalAlpha = 1; frameRect(x, bx0, iy, 64, 56, ba);
      txt(x, 'B-mode', bx0, iy + 71, { c: P.muted, w: 400, size: 11.5, alpha: ba });
      frameRect(x, sx0, iy, 64, 56, ba);
      imgReveal(x, el._s, sx0, iy, 64, 56, mp >= 1 ? 1 : mp);
      txt(x, 'shear modulus', sx0 + 32, iy + 71, { c: P.muted, w: 400, size: 11.5, alpha: ba, a: 'center' });
      colorbar(x, sx0 + 72, iy, 7, 56, viridis, 'high', 'low', seg(t, 5.9, 6.3));
    }
  }
};

scenes.tilt = {
  T: 10, W: 480, H: 300, steps: [0, ...[1, 2, 3, 4, 5, 6, 7, 8].map(k => .4 + k * .72), .4 + 9 * .72 + .3],
  draw(x, t) {
    const ang = [110, 98, 90, 86, 78, 70, 66, 58, 46], step = .72, t0 = .4;
    const k = clamp(Math.floor((t - t0) / step), 0, ang.length - 1), f = ease(seg(t - t0 - k * step, 0, .3));
    const inc = t < t0 ? 110 : (k === 0 ? 110 : ang[k - 1] + (ang[k] - ang[k - 1]) * f);
    const done = t > t0 + ang.length * step + .3;
    caption(x, done ? 'Change in elasticity with angle reflects Young’s modulus' : `Steer the push: incidence to the fibers ${Math.round(inc)}°`);
    const tot = 90 - inc, steer = clamp(tot, -20, 20), tilt = tot - steer, th = -steer * Math.PI / 180, blocks = [[14, P.ma], [128, P.mb]], BY = 108, BW = 102, BH = 150;
    for (const [bx, col] of blocks) {
      x.save(); x.beginPath(); x.rect(bx, BY, BW, BH); x.clip();
      x.fillStyle = P.bg; x.fillRect(bx, BY, BW, BH);
      x.strokeStyle = col; x.globalAlpha = .7; x.lineWidth = 1.1;
      x.save(); x.translate(bx + BW / 2, BY + 82); x.rotate(-tilt * Math.PI / 180);
      for (let y = -BH; y < BH; y += 8) { x.beginPath(); x.moveTo(-BW, y); x.lineTo(BW, y); x.stroke(); }
      x.restore();
      x.globalAlpha = 1; beam(x, bx + BW / 2, BY, BY + 82, BY + BH + 30, 15, 2, P.push, .6, -th);
      x.restore(); frameRect(x, bx, BY, BW, BH);
      transducer(x, bx + BW / 2, BY, 66);
    }
    txt(x, 'higher E', 14, BY + BH + 20, { c: P.ma, size: 12 }); txt(x, 'L', 14 + x.measureText('higher E').width, BY + BH + 24, { c: P.ma, size: 9 });
    txt(x, 'lower E', 128, BY + BH + 20, { c: P.mb, size: 12 }); txt(x, 'L', 128 + x.measureText('lower E').width, BY + BH + 24, { c: P.mb, size: 9 });
    txt(x, 'Lines: tissue fibers. Orange: steered ARF push.', 14, BY + BH + 38, { c: P.muted, w: 400, size: 11 });
    const X = 276, Y = 54, W = 186, H = 170;
    axes(x, X, Y, W, H, '', 'measured elasticity');
    txt(x, '110°', X, Y + H + 16, { c: P.muted, w: 400, size: 11 });
    txt(x, 'incidence angle', X + W / 2, Y + H + 16, { c: P.muted, w: 400, size: 11, a: 'center' });
    txt(x, '46°', X + W, Y + H + 16, { c: P.muted, w: 400, size: 11, a: 'right' });
    const xs = a => X + (110 - a) / 64 * W, g = a => a <= 90 ? ((90 - a) / 44) ** 2 : .35 * ((a - 90) / 20) ** 2;
    const ys = (a, kk) => Y + H - (.18 + kk * g(a)) * H;
    const la = seg(t, t0 + ang.length * step + .3, t0 + ang.length * step + .9);
    if (la > 0) {
      legend(x, [[P.ma, 'higher E', 'dot'], [P.mb, 'lower E', 'dot']], X + 12, Y + 14, 17, la);
      x.font = '400 11.5px "Schibsted Grotesk", system-ui, sans-serif';
      txt(x, 'L', X + 32 + x.measureText('higher E').width, Y + 18, { size: 8.5, w: 400, alpha: la });
      x.font = '400 11.5px "Schibsted Grotesk", system-ui, sans-serif';
      txt(x, 'L', X + 32 + x.measureText('lower E').width, Y + 35, { size: 8.5, w: 400, alpha: la });
    }
    for (const [kk, col] of [[.72, P.ma], [.4, P.mb]]) {
      if (done) { x.strokeStyle = col; x.globalAlpha = .6 * seg(t, t0 + ang.length * step + .3, t0 + ang.length * step + 1); x.setLineDash([4, 3]); x.lineWidth = 1.5; x.beginPath(); ang.forEach((a, i) => x[i ? 'lineTo' : 'moveTo'](xs(a), ys(a, kk))); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; }
      for (let i = 0; i < ang.length; i++) {
        const show = seg(t, t0 + i * step + .3, t0 + i * step + .5); if (show <= 0) continue;
        x.fillStyle = col; x.globalAlpha = show; x.beginPath(); x.arc(xs(ang[i]), ys(ang[i], kk), 3.6, 0, 6.3); x.fill(); x.globalAlpha = 1;
      }
    }
  }
};

scenes.breast = {
  T: 8.4, W: 480, H: 312, steps: [0, 3.4, 5.4],
  init(el) {
    const n = 120;
    el._b = toCanvas(n, n, speckle(n, n, { seed: 21, bx: 2, bz: 0, lesion: [60, 58, 26, 19] }));
    const r = rng(5), m = new Float32Array(n * n);
    for (let i = 0; i < n * n; i++) m[i] = r();
    const sm = new Float32Array(n * n), tmp = new Float32Array(n * n), R = 5;
    for (let z = 0; z < n; z++) for (let xx = 0; xx < n; xx++) { let s = 0, c = 0; for (let b = -R; b <= R; b++) { const x2 = xx + b; if (x2 >= 0 && x2 < n) { s += m[z * n + x2]; c++; } } tmp[z * n + xx] = s / c; }
    for (let z = 0; z < n; z++) for (let xx = 0; xx < n; xx++) { let s = 0, c = 0; for (let a = -2; a <= 2; a++) { const zz = z + a; if (zz >= 0 && zz < n) { s += tmp[zz * n + xx]; c++; } } sm[z * n + xx] = s / c; }
    let lo = 1, hi = 0; for (const v of sm) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    for (let z = 0; z < n; z++) for (let xx = 0; xx < n; xx++) {
      const ang = Math.atan2(z - 58, xx - 60), rr = 1 + .18 * Math.sin(3 * ang + 1) + .1 * Math.sin(5 * ang);
      const q = ((xx - 60) / 26) ** 2 + ((z - 58) / 19) ** 2, v = (sm[z * n + xx] - lo) / (hi - lo);
      sm[z * n + xx] = q < rr * rr ? .08 + .3 * v : .35 + .6 * v;
    }
    el._m = toCanvas(n, n, sm, parula);
  },
  draw(x, t, el) {
    phases(x, t, [[0, 3.4, 'Fit a Nakagami model inside a sliding window'], [3.4, 5.4, 'Stack the B-mode and Nakagami images'], [5.4, 99, 'One network reads both images together']]);
    const S = 120, bx = 20, mx = 164, y = 50;
    x.imageSmoothingEnabled = true; x.drawImage(el._b, bx, y, S, S);
    const steps = 10, prog = seg(t, .3, 3.2), idx = Math.floor(prog * steps * steps), cs = S / steps;
    x.fillStyle = P.bg; x.fillRect(mx, y, S, S); frameRect(x, mx, y, S, S);
    for (let i = 0; i < Math.min(idx, steps * steps); i++) { const r = Math.floor(i / steps), c = i % steps; x.drawImage(el._m, c * 12, r * 12, 12, 12, mx + c * cs, y + r * cs, cs + .4, cs + .4); }
    if (prog > 0 && prog < 1) { const r = Math.floor(idx / steps), c = idx % steps; x.strokeStyle = '#3ddc84'; x.lineWidth = 2; x.strokeRect(bx + c * cs, y + r * cs, cs, cs); x.strokeStyle = P.ink; x.strokeRect(mx + c * cs, y + r * cs, cs, cs); }
    txt(x, 'B-mode', bx, y + S + 17, { c: P.muted, w: 400 });
    txt(x, 'Nakagami m', mx, y + S + 17, { c: P.muted, w: 400 });
    const pa = seg(t, 3.3, 3.6);
    txt(x, '+', (bx + S + mx) / 2, y + S / 2 + 7, { size: 22, w: 500, a: 'center', alpha: pa });
    /* both images fly into one stacked input */
    const fp = ease(seg(t, 3.6, 4.8)), ts = 70, sx = 312, sy = 66;
    if (fp > 0) {
      const L = (a, b) => a + (b - a) * fp;
      const b1 = [L(bx, sx), L(y, sy + 14), L(S, ts)], m1 = [L(mx, sx + 14), L(y, sy), L(S, ts)];
      x.drawImage(el._b, b1[0], b1[1], b1[2], b1[2]); frameRect(x, b1[0], b1[1], b1[2], b1[2]);
      x.drawImage(el._m, m1[0], m1[1], m1[2], m1[2]); frameRect(x, m1[0], m1[1], m1[2], m1[2]);
      const la = seg(t, 4.7, 5.1);
      txt(x, 'B-mode + Nakagami', sx, sy + ts + 32, { size: 11.5, w: 500, alpha: la });
      txt(x, 'one stacked input', sx, sy + ts + 46, { size: 11, w: 400, c: P.muted, alpha: la });
    }
    const ap = seg(t, 5.2, 5.6), np = seg(t, 5.4, 6), op = seg(t, 6.2, 6.6), ny = 214;
    arrow(x, sx + 42, sy + ts + 54, sx + 42, ny - 4, ap);
    for (let i = 0; i < 4; i++) { x.fillStyle = P.ink; x.globalAlpha = np * (.35 + i * .2); x.fillRect(sx + 4 + i * 18, ny + i * 6, 12, 58 - i * 12); }
    x.globalAlpha = 1;
    txt(x, 'network', sx + 4, ny + 74, { c: P.muted, w: 400, size: 11.5, alpha: np });
    arrow(x, sx + 80, ny + 29, sx + 94, ny + 29, op);
    txt(x, 'benign', sx + 98, ny + 22, { size: 11.5, w: 400, alpha: op });
    txt(x, 'or malignant', sx + 98, ny + 38, { size: 11.5, w: 400, alpha: op });
  }
};

/* ---------- runner ---------- */
const SLOW = 1.3; /* playback is 30% slower than scene time */
const live = [];
function mount(el) {
  const sc = scenes[el.dataset.anim]; if (!sc) return;
  sc.W = sc.W || 480; sc.H = sc.H || 300;
  el.style.aspectRatio = `${sc.W} / ${sc.H}`;
  const c = document.createElement('canvas'); el.prepend(c);
  const x = c.getContext('2d');
  if (sc.init) sc.init(el);
  const st = { el, c, x, sc, t0: performance.now(), vis: false, hold: 1.6 };
  const size = () => { const r = el.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); st.k = c.width / sc.W; st.ky = c.height / sc.H; frame(st, RM || sc.still ? sc.T : st.t || 0); };
  st.ro = new ResizeObserver(size); st.ro.observe(el);
  const btn = el.querySelector('.replay');
  if (btn) btn.addEventListener('click', () => { st.t0 = performance.now(); if (RM) { st.manual = true; tick(); } });
  if (!sc.still && sc.steps) {
    const box = document.createElement('div'); box.className = 'ctrls';
    box.innerHTML = '<button type="button" class="prev" aria-label="Previous step" title="Previous step">←</button><button type="button" class="next" aria-label="Next step" title="Next step">→</button>';
    el.appendChild(box);
    const go = dir => {
      const S = sc.steps, t = st.t || 0; let i = 0;
      for (let k = 0; k < S.length; k++) if (S[k] <= t + .05) i = k;
      const target = dir > 0 ? (i + 1 < S.length ? S[i + 1] : sc.T) : S[Math.max(0, i - 1)];
      if (RM) { const j = S.indexOf(target), end = j >= 0 && j + 1 < S.length ? S[j + 1] - .02 : sc.T; frame(st, end); st.t = target; return; }
      st.t0 = performance.now() - target * 1000 * SLOW; frame(st, target); tick();
    };
    box.querySelector('.prev').addEventListener('click', () => go(-1));
    box.querySelector('.next').addEventListener('click', () => go(1));
  }
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !st.vis) st.t0 = performance.now(); st.vis = v; if (v && !RM && !sc.still) tick(); }, { threshold: .2 }).observe(el);
  live.push(st);
}
function frame(st, t) {
  const { x, c, sc } = st; st.t = t;
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
  const s = Math.min(st.k, st.ky); x.setTransform(s, 0, 0, s, (c.width - sc.W * s) / 2, (c.height - sc.H * s) / 2);
  sc.draw(x, t, st.el);
}
let raf = 0;
function tick() {
  if (raf) return;
  const loop = now => {
    raf = 0; let any = false;
    for (const st of live) {
      if (st.sc.still || (!st.vis && !st.manual)) continue;
      let t = (now - st.t0) / 1000 / SLOW;
      if (t > st.sc.T + st.hold) { if (RM) { st.manual = false; t = st.sc.T; } else { st.t0 = now; t = 0; } }
      frame(st, Math.min(t, st.sc.T)); any = true;
    }
    if (any) raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
}
document.querySelectorAll('[data-anim]').forEach(mount);
window.redrawAnim = el => { const st = live.find(s => s.el === el); if (st) frame(st, st.sc.still ? st.sc.T : (st.t || st.sc.T)); };

/* ---------- hero: tissue field that moves under pushes ---------- */
const field = document.getElementById('field');
if (field) {
  const c = field.querySelector('canvas'), x = c.getContext('2d');
  const off = document.createElement('canvas'), ox = off.getContext('2d');
  let W = 0, H = 0, base, img, pushes = [], vis = false, rafF = 0, lastAuto = 0;
  const setup = () => {
    const r = field.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    c.width = Math.round(r.width * d); c.height = Math.round(r.height * d);
    const nw = Math.min(560, Math.round(r.width / 2)), nh = Math.round(nw * r.height / r.width);
    if (nw !== W || nh !== H) { W = nw; H = nh; off.width = W; off.height = H; base = speckle(W, H, { seed: 42, fibers: 9, bx: 3, bz: 0 }); img = ox.createImageData(W, H); }
    render(performance.now());
  };
  const render = now => {
    const live = pushes.filter(p => (now - p.t) / 1000 < 1.8); pushes = live;
    const A = Math.max(4, H * .045), sz = H * .16, sx = Math.max(3, W * .008), cs = W * .16, rw = W * .012;
    const cop = [217, 138, 78];
    const rows = live.map(p => { const t = (now - p.t) / 1000; const on = t < .1 ? t / .1 : Math.exp(-(t - .1) / .09); const ring = t > .06 ? .55 * Math.exp(-(t - .06) / .55) : 0; const g = new Float32Array(H); for (let z = 0; z < H; z++) g[z] = Math.exp(-((z - p.z) ** 2) / (2 * sz * sz)); return { p, t, on, ring, g, R: cs * (t - .06) }; });
    const d = img.data;
    for (let z = 0; z < H; z++) for (let xx = 0; xx < W; xx++) {
      let u = 0;
      for (const q of rows) { const dx = xx - q.p.x, gz = q.g[z]; if (gz < .01) continue; u += A * gz * (q.on * Math.exp(-dx * dx / (2 * sx * sx)) + (q.ring ? q.ring * Math.exp(-((Math.abs(dx) - q.R) ** 2) / (2 * rw * rw)) : 0)); }
      const zs = clamp(z - u, 0, H - 1), z0 = zs | 0, fz = zs - z0, z1 = Math.min(H - 1, z0 + 1);
      let v = (base[z0 * W + xx] * (1 - fz) + base[z1 * W + xx] * fz) * 255;
      const i = (z * W + xx) * 4, a = Math.min(.6, Math.abs(u) / A * .75);
      d[i] = v * (1 - a) + cop[0] * a; d[i + 1] = v * (1 - a) + cop[1] * a; d[i + 2] = v * (1 - a) + cop[2] * a; d[i + 3] = 255;
    }
    ox.putImageData(img, 0, 0);
    x.imageSmoothingEnabled = true; x.drawImage(off, 0, 0, c.width, c.height);
    const s = c.width / W;
    for (const q of rows) if (q.t < .22) beam(x, q.p.x * s, 0, q.p.z * s, c.height, W * .05 * s, 2 * s, P.push, .38 * (1 - q.t / .22));
    return live.length > 0;
  };
  const push = (px, pz) => { pushes.push({ x: px, z: pz, t: performance.now() }); if (pushes.length > 4) pushes.shift(); go(); };
  const go = () => { if (rafF) return; const loop = now => { rafF = 0; if (vis && !RM && now - lastAuto > 2600) { lastAuto = now; const r = Math.random; pushes.push({ x: W * (.12 + .76 * r()), z: H * (.45 + .25 * r()), t: now }); } const busy = render(now); if (busy || (vis && !RM)) rafF = requestAnimationFrame(loop); }; rafF = requestAnimationFrame(loop); };
  c.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(); push((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); });
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); push(W * (.2 + .6 * Math.random()), H * .55); } });
  new ResizeObserver(setup).observe(field);
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { lastAuto = performance.now() - 2000; go(); } }, { threshold: .1 }).observe(field);
}

/* theme changes (viewer toggle or OS) */
const retheme = () => { readPalette(); live.forEach(st => frame(st, st.t || st.sc.T)); };
new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme);
}
