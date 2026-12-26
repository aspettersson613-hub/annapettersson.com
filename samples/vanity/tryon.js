// Puts a look on the person's own photo. Nothing is reshaped: every product is a soft layer of color
// blended over the original pixels, so skin texture, light and features stay as they are.
// Points are in the cropped photo's own pixels. l = left side of the picture, r = right side.
const POINTS = {
  lIn: 'inner corner of the eye on the LEFT side of the image', lOut: 'outer corner of that left eye', lTop: 'middle of its upper lid edge, at the lashes', lBot: 'middle of its lower lid edge',
  rIn: 'inner corner of the eye on the RIGHT side of the image', rOut: 'outer corner of that right eye', rTop: 'middle of its upper lid edge, at the lashes', rBot: 'middle of its lower lid edge',
  lbIn: 'left eyebrow, inner end, mid-thickness', lbArch: 'left eyebrow, highest point of the arch, mid-thickness', lbTail: 'left eyebrow, outer tip',
  rbIn: 'right eyebrow, inner end, mid-thickness', rbArch: 'right eyebrow, highest point of the arch, mid-thickness', rbTail: 'right eyebrow, outer tip',
  nose: 'center of the base of the nose, between the nostrils', lNos: 'outer edge of the left nostril wing', rNos: 'outer edge of the right nostril wing',
  mL: 'left corner of the mouth', mR: 'right corner of the mouth', mTop: 'top edge of the upper lip at the center dip', mBot: 'bottom edge of the lower lip, center',
  lCheek: 'left edge of the face at cheekbone height', rCheek: 'right edge of the face at cheekbone height', lJaw: 'left edge of the jaw at mouth height', rJaw: 'right edge of the jaw at mouth height', chin: 'bottom of the chin', top: 'center of the hairline', lTemple: 'left edge of the forehead, halfway from brow to hairline', rTemple: 'right edge of the forehead, halfway from brow to hairline'
};
const GROUPS = { 'Left eye': ['lIn', 'lTop', 'lOut', 'lBot'], 'Right eye': ['rIn', 'rTop', 'rOut', 'rBot'], Brows: ['lbIn', 'lbArch', 'lbTail', 'rbIn', 'rbArch', 'rbTail'], Lips: ['mL', 'mTop', 'mR', 'mBot'], Face: ['top', 'lTemple', 'rTemple', 'lCheek', 'rCheek', 'lJaw', 'rJaw', 'chin', 'nose', 'lNos', 'rNos'] };

// The same points on the drawn face, so every placement line can be carried across to the photo
function drawnPoints(f) {
  const g = geo(f), { off, ew, ey, by, ny, my } = g, s = (k, x, y) => ({ ['l' + k]: [-x, y], ['r' + k]: [x, y] });
  return { ...s('In', off - ew, ey + 3), ...s('Out', off + ew, ey + 2 + g.tilt), ...s('Top', off, ey - g.hu), ...s('Bot', off, ey + g.hl), ...s('bIn', off - ew - 3, by + 3), ...s('bArch', off + ew * .4, by - 5), ...s('bTail', off + ew + 10, by + 4),
    nose: [0, ny + 4], ...s('Nos', g.nw + 3, ny - 4), mL: [-g.mw, my - 3], mR: [g.mw, my - 3], mTop: [0, my - g.u * .8], mBot: [0, my + g.l], ...s('Cheek', g.cw, ey + 14), ...s('Jaw', g.jw + 3, g.my), chin: [0, g.cy], top: [0, 108], ...s('Temple', g.fw * .95, 160) };
}
// A starting guess that only needs the face's box
function guessPoints(box) {
  const d = drawnPoints(FACE0), kx = box.w / 214, ky = box.h / 316, r = {}; for (const k in POINTS) r[k] = [box.x + box.w / 2 + d[k][0] * kx, box.y + (d[k][1] - 108) * ky]; return r;
}
function goodPoints(p, w, h) {
  if (!p) return false; for (const k in POINTS) if (!Array.isArray(p[k]) || !p[k].slice(0, 2).every(Number.isFinite) || p[k][0] < -w * .1 || p[k][0] > w * 1.1 || p[k][1] < -h * .1 || p[k][1] > h * 1.1) return false;
  const e = p.rIn[0] - p.lIn[0]; return e > 0 && p.lOut[0] < p.lIn[0] && p.rOut[0] > p.rIn[0] && p.mR[0] > p.mL[0] && p.nose[1] > (p.lIn[1] + p.rIn[1]) / 2 && p.mTop[1] > p.nose[1] && p.mBot[1] > p.mTop[1] && p.chin[1] > p.mBot[1];
}
// Smooth warp (thin plate spline) from drawing to photo
function warp(from, to) {
  const n = from.length, N = n + 3, U = r2 => r2 ? r2 * Math.log(r2) : 0, A = [];
  for (let i = 0; i < N; i++) { A.push(new Float64Array(N + 2)); }
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] = U((from[i][0] - from[j][0]) ** 2 + (from[i][1] - from[j][1]) ** 2) + (i === j ? 400 : 0); A[i][n] = A[n][i] = 1; A[i][n + 1] = A[n + 1][i] = from[i][0]; A[i][n + 2] = A[n + 2][i] = from[i][1]; A[i][N] = to[i][0]; A[i][N + 1] = to[i][1]; }
  for (let c = 0; c < N; c++) { let p = c; for (let r = c; r < N; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;[A[c], A[p]] = [A[p], A[c]]; const v = A[c][c] || 1e-9; for (let k = c; k < N + 2; k++) A[c][k] /= v; for (let r = 0; r < N; r++) if (r !== c && A[r][c]) { const m = A[r][c]; for (let k = c; k < N + 2; k++) A[r][k] -= m * A[c][k]; } }
  return (x, y) => { let X = A[n][N] + A[n + 1][N] * x + A[n + 2][N] * y, Y = A[n][N + 1] + A[n + 1][N + 1] * x + A[n + 2][N + 1] * y; for (let i = 0; i < n; i++) { const u = U((x - from[i][0]) ** 2 + (y - from[i][1]) ** 2); X += A[i][N] * u; Y += A[i][N + 1] * u; } return [X, Y]; };
}
// Placement line (an SVG path of M, L and Q) to a list of points
function flatten(d) {
  const out = []; for (const m of d.matchAll(/([MLQ])([^MLQ]*)/g)) { const v = m[2].trim().split(/[\s,]+/).map(Number); if (m[1] !== 'Q') out.push([v[0], v[1]]); else { const a = out[out.length - 1]; for (let i = 1; i <= 12; i++) { const t = i / 12, s = 1 - t; out.push([s * s * a[0] + 2 * s * t * v[0] + t * t * v[2], s * s * a[1] + 2 * s * t * v[1] + t * t * v[3]]); } } } return out;
}
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// me: {img, w, h, pts}; look: same paint object the drawing uses; W: output width
function tryOn(me, f, look, W, power = 1, guide = null) {
  const k = W / me.w, H = Math.round(me.h * k), out = canvas(W, H), cx = out.getContext('2d', { willReadFrequently: true }); W = out.width; cx.imageSmoothingQuality = 'high'; cx.drawImage(me.img, 0, 0, W, H);
  const P = {}; for (const n in POINTS) P[n] = [me.pts[n][0] * k, me.pts[n][1] * k];
  const dp = drawnPoints(f), names = Object.keys(POINTS), to = warp(names.map(n => dp[n]), names.map(n => P[n])), unit = Math.hypot(...sub(mid(P.rIn, P.rOut), mid(P.lIn, P.lOut))) / (2 * geo(f).off), Z = zones(f, look.blush && look.blush.place);
  const img = cx.getImageData(0, 0, W, H), px = img.data, src = new Uint8ClampedArray(px), n = W * H, lumAt = i => src[i] * .3 + src[i + 1] * .59 + src[i + 2] * .11;

  // Local frames: x runs from inner to outer corner, one unit is half the eye (or mouth)
  const frame = (a, b) => { const m = mid(a, b), x = sub(b, a).map(v => v / 2), s = Math.hypot(...x); let y = [-x[1], x[0]]; if (y[1] < 0) y = y.map(v => -v); return { m, x, y, s, at: p => { const q = sub(p, m); return [dot(q, x) / s / s, dot(q, y) / s / s]; } }; };
  const eyes = ['l', 'r'].map(c => { const F = frame(P[c + 'In'], P[c + 'Out']), t = Math.max(.12, -F.at(P[c + 'Top'])[1]), b = Math.max(.08, F.at(P[c + 'Bot'])[1]), gap = Math.max(.3, -F.at(P[c + 'bArch'])[1] - t); return { ...F, t, b, gap, cr: Math.min((LID[f.eyes] || LID.almond)[3] / 25.5 + (/monolid|hooded/.test(f.eyes) ? .16 : 0), gap * .5) }; });
  const mouth = frame(P.mL, P.mR); mouth.u = Math.max(.1, -mouth.at(P.mTop)[1]); mouth.l = Math.max(.15, mouth.at(P.mBot)[1]);
  const upper = (c, h, dx = 0) => { c.bezierCurveTo(-.5 - dx, -h * 1.33, .5 + dx, -h * 1.33, 1 + dx, -dx * .3); }, eyePath = (c, e) => { c.beginPath(); c.moveTo(-1, 0); upper(c, e.t); c.bezierCurveTo(.5, e.b * 1.33, -.5, e.b * 1.33, -1, 0); c.closePath(); };
  const lipPath = (c, w = 1, a = 1, b = 1) => { const u = mouth.u * a, l = mouth.l * b; c.beginPath(); c.moveTo(-w, 0); c.bezierCurveTo(-.6 * w, -u * .62, -.36 * w, -u * 1.16, -.18 * w, -u * 1.12); c.quadraticCurveTo(0, -u * .9, .18 * w, -u * 1.12); c.bezierCurveTo(.36 * w, -u * 1.16, .6 * w, -u * .62, w, 0); c.bezierCurveTo(.64 * w, l * .98, .34 * w, l, 0, l); c.bezierCurveTo(-.34 * w, l, -.64 * w, l * .98, -w, 0); c.closePath(); };
  const browPath = (c, s, t, lift = 0, tail = 0) => { const a = P[s + 'bIn'], b = P[s + 'bArch'], e = P[s + 'bTail'], q = [2 * b[0] - (a[0] + e[0]) / 2, 2 * b[1] - (a[1] + e[1]) / 2 - lift], x = e[0] + Math.sign(e[0] - a[0]) * tail, y = e[1] + tail * .6; c.beginPath(); c.moveTo(a[0], a[1] + t * .45); c.quadraticCurveTo(a[0] - Math.sign(e[0] - a[0]) * t * .2, a[1] - t * .4, a[0] + Math.sign(e[0] - a[0]) * t * .3, a[1] - t * .5); c.quadraticCurveTo(q[0], q[1] - t * .5, x, y); c.quadraticCurveTo(q[0], q[1] + t * .55, a[0], a[1] + t * .45); c.closePath(); };

  // Soft mask, using a shadow for the blur because Safari has no canvas filter
  const mk = canvas(W, H), mc = mk.getContext('2d', { willReadFrequently: true }), FAR = W * 3;
  const mask = (blur, draw, holes = []) => {
    mc.setTransform(1, 0, 0, 1, 0, 0); mc.globalCompositeOperation = 'source-over'; mc.clearRect(0, 0, W, H); mc.save(); mc.fillStyle = mc.strokeStyle = '#000'; mc.lineCap = mc.lineJoin = 'round';
    const soft = blur > .4, base = (F) => { mc.setTransform(1, 0, 0, 1, soft ? -FAR : 0, 0); if (F) mc.transform(F.x[0], F.x[1], F.y[0], F.y[1], F.m[0], F.m[1]); };
    if (soft) { mc.shadowColor = '#000'; mc.shadowBlur = blur * 2; mc.shadowOffsetX = FAR; } draw(mc, base); mc.restore(); mc.save(); mc.globalCompositeOperation = 'destination-out'; mc.shadowColor = 'transparent';
    for (const h of holes) { mc.setTransform(1, 0, 0, 1, 0, 0); h(mc); } mc.restore(); return mc.getImageData(0, 0, W, H).data;
  };
  const inF = (c, F) => c.transform(F.x[0], F.x[1], F.y[0], F.y[1], F.m[0], F.m[1]), eyeHoles = eyes.map(e => c => { inF(c, e); eyePath(c, e); c.fill(); });
  const lines = (ds, midDs, w) => (c, base) => { base(); c.lineWidth = w * unit; const go = (d, s) => { c.beginPath(); flatten(d).forEach((q, i) => { const t = to(q[0] * s, q[1]); i ? c.lineTo(...t) : c.moveTo(...t); }); c.stroke(); }; ds.forEach(d => { go(d, 1); go(d, -1); }); (midDs || []).forEach(d => go(d, 1)); };

  // Skin tone and a smoothed copy, to keep color off hair and to even the base
  const lo = canvas(W / 9, H / 9), lc = lo.getContext('2d'); lc.imageSmoothingQuality = 'high'; lc.drawImage(out, 0, 0, lo.width, lo.height); const up = canvas(W, H), uc = up.getContext('2d', { willReadFrequently: true }); uc.imageSmoothingEnabled = true; uc.imageSmoothingQuality = 'high'; uc.drawImage(lo, 0, 0, W, H); const low = uc.getImageData(0, 0, W, H).data;
  const spots = [to(geo(f).off, geo(f).ey + 50), to(-geo(f).off, geo(f).ey + 50), to(0, 170), to(0, geo(f).ey + 40)].map(p => { const i = (Math.min(H - 1, Math.max(0, Math.round(p[1]))) * W + Math.min(W - 1, Math.max(0, Math.round(p[0])))) * 4; return [low[i], low[i + 1], low[i + 2]]; }).sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]);
  const skin = [0, 1, 2].map(i => (spots[1][i] + spots[2][i]) / 2), sl = skin[0] * .3 + skin[1] * .59 + skin[2] * .11 + 1, sumS = skin[0] + skin[1] + skin[2] + 1;
  const isSkin = i => { const a = low[i] * .5 + src[i] * .5, b = low[i + 1] * .5 + src[i + 1] * .5, c = low[i + 2] * .5 + src[i + 2] * .5, s = a + b + c + 1, d = Math.abs(a / s - skin[0] / sumS) + Math.abs(b / s - skin[1] / sumS) + Math.abs(c / s - skin[2] / sumS), r = (a * .3 + b * .59 + c * .11) / sl; return Math.max(0, Math.min(1, (.2 - d) / .09)) * Math.max(0, Math.min(1, (r - .3) / .22)); };

  // Color that follows the light already on the face
  const tint = (m, hex, a, o = {}) => {
    const c = typeof hex === 'string' ? hex2(hex) : hex, g = o.g ?? .8; a = Math.min(o.max ?? .92, a * power); let s = 0, t = 0; for (let i = 3; i < n * 4; i += 4) if (m[i] > 60) { s += lumAt(i - 3) * m[i]; t += m[i]; } if (!t) return; const ref = s / t + 1;
    for (let i = 0; i < n * 4; i += 4) if (m[i + 3]) { const w = m[i + 3] / 255 * a * (o.skin ? isSkin(i) : 1); if (w < .004) continue; const r = Math.min(1.7, Math.max(.35, lumAt(i) / ref)) ** g; for (let j = 0; j < 3; j++) px[i + j] = px[i + j] * (1 - w) + Math.min(255, c[j] * r) * w; if (o.shine && r > 1.08) { const q = Math.min(.55, (r - 1.08) * o.shine) * m[i + 3] / 255; for (let j = 0; j < 3; j++) px[i + j] += (255 - px[i + j]) * q; } }
  };
  const deepen = (m, c, a) => { a = Math.min(.95, a * power); for (let i = 0; i < n * 4; i += 4) if (m[i + 3]) { const w = m[i + 3] / 255 * a * isSkin(i); for (let j = 0; j < 3; j++) px[i + j] *= 1 - w * (1 - c[j]); } };
  const glow = (m, c, a, all) => { a *= power; for (let i = 0; i < n * 4; i += 4) if (m[i + 3]) { const w = m[i + 3] / 255 * a * (all ? 1 : isSkin(i)); for (let j = 0; j < 3; j++) px[i + j] += (255 - px[i + j]) * w * c[j]; } };
  const L = look, E = L.eye;

  if (L.base) {
    const m = mask(9 * unit, (c, base) => { base(); c.beginPath(); ['top', 'rTemple', 'rCheek', 'rJaw', 'chin', 'lJaw', 'lCheek', 'lTemple'].forEach((q, i) => i ? c.lineTo(...P[q]) : c.moveTo(...P[q])); c.fill(); }, [...eyeHoles, c => { inF(c, mouth); lipPath(c, 1.08, 1.15, 1.12); c.fill(); }, ...['l', 'r'].map(s => c => { browPath(c, s, 13 * unit); c.fill(); }), c => { c.beginPath(); c.ellipse(P.nose[0], P.nose[1] - 2 * unit, (P.rNos[0] - P.lNos[0]) * .42, 6 * unit, 0, 0, 7); c.fill(); }]);
    const a = Math.min(.55, { matte: .36, satin: .28 }[L.finish] ?? .2) * power;
    for (let i = 0; i < n * 4; i += 4) if (m[i + 3]) { const w = Math.min(.6, m[i + 3] / 255 * a) * isSkin(i), r = Math.min(1.25, Math.max(.6, (low[i] * .3 + low[i + 1] * .59 + low[i + 2] * .11) / sl)), shine = L.finish === 'matte' ? Math.max(0, lumAt(i) / sl - 1.18) * .5 : 0; for (let j = 0; j < 3; j++) { const even = low[i + j] * .7 + skin[j] * r * .3; px[i + j] = (px[i + j] * (1 - w) + even * w) * (1 - Math.min(.16, shine) * isSkin(i) * m[i + 3] / 255); } }
  }
  if (L.conceal) { const m = mask(5 * unit, lines(Z.undereye, 0, 12), eyeHoles); tint(m, skin.map(v => Math.min(255, v * 1.07)), .34, { g: .45, skin: 1 }); }
  if (L.contour) deepen(mask(10 * unit, lines(Z.contour, 0, 15)), [.62, .5, .44], .16 + L.contour * .42);
  if (L.bronzer) deepen(mask(10 * unit, lines(Z.bronzer, 0, 24)), [.88, .66, .5], L.bronzer * .55);
  if (L.blush) tint(mask(10 * unit, lines(Z.blush, 0, blushAt(f, L.blush.place) === 'square' ? 28 : 22), eyeHoles), L.blush.hex, L.blush.op * .85, { g: .9, skin: 1, max: .6 });
  if (L.highlight || (L.base && L.finish === 'dewy')) glow(mask(5.5 * unit, lines(Z.highlight, Z.highlightMid, 7), eyeHoles), [1, .93, .82], Math.max(L.highlight || 0, .3) * .36);

  if (L.brow) for (const s of ['l', 'r']) {
    const t = { thin: 6, full: 11 }[f.brows] || 8.5;
    if (L.brow.style === 'thin') { tint(mask(2.5 * unit, (c, base) => { base(); browPath(c, s, (t + 3) * unit); c.fill(); }), skin, .66, { g: .3, max: .8 }); tint(mask(.6 * unit, (c, base) => { base(); browPath(c, s, 3.6 * unit, 5 * unit, 6 * unit); c.fill(); }), L.brow.hex, .85, { g: .3 }); }
    else tint(mask(1.4 * unit, (c, base) => { base(); browPath(c, s, t * unit, L.brow.style === 'arch' ? 2.5 * unit : 0, 1.5 * unit); c.fill(); }), mix(L.brow.hex, '#1a0f0c', .15), L.brow.style === 'arch' ? .5 : .38, { g: .9 });
  }
  const eyeMask = (blur, draw, holes = eyeHoles) => mask(blur * eyes[0].s, (c, base) => eyes.forEach(e => { base(e); draw(c, e); }), holes);
  if (E) {
    const sm = E.smoke ?? .4, st = (c, e, h, w, dx = 0) => { c.lineWidth = w; c.beginPath(); c.moveTo(-1 + dx * .4, 0); upper(c, h, dx); c.stroke(); };
    if (E.crease) tint(eyeMask(.13, (c, e) => st(c, e, e.t + e.cr, Math.min(e.gap * .6, .28 + .34 * sm), .08)), E.crease, .38 + .38 * sm, { g: .5 });
    if (E.lid) tint(eyeMask(.06, (c, e) => { c.beginPath(); c.moveTo(-1, 0); upper(c, e.t + e.cr, .02); c.lineTo(1, 0); c.bezierCurveTo(.5, -e.t * 1.2, -.5, -e.t * 1.2, -1, 0); c.fill(); }), E.lid, .55 + .15 * sm, { g: .7, shine: E.shimmer ? 1.1 : 0 });
    if (E.outer) tint(eyeMask(.19, (c, e) => { c.beginPath(); c.ellipse(.92, -e.t * .6 - e.cr * .5, .3 + .22 * sm, .2 + .12 * sm, -.6, 0, 7); c.fill(); }), E.outer, .4 + .42 * sm, { g: .4 });
    if (E.outer && sm > .4) tint(eyeMask(.05, (c, e) => st(c, e, e.t + .03, .16 * sm)), E.outer, .7, { g: .3 });
    if (E.lower) tint(eyeMask(.06, (c, e) => { c.lineWidth = .1 + .12 * sm; c.beginPath(); c.moveTo(1.02, 0); c.bezierCurveTo(.5, e.b * 1.45, -.4, e.b * 1.45, -.8, e.b * .4); c.stroke(); }), E.lower, .32 + .4 * sm, { g: .4 });
    if (E.cut && E.crease) tint(eyeMask(.015, (c, e) => st(c, e, e.t + e.cr + .06, .06, .06)), E.crease, .85, { g: .3 });
    if (E.shimmer) glow(eyeMask(.09, (c, e) => { c.beginPath(); c.ellipse(-.05, -e.t - e.cr * .42, .32, e.cr * .3 + .02, 0, 0, 7); c.fill(); }), hex2(mix(E.lid, '#ffffff', .6)).map(v => v / 255), .4, 1);
  }
  const la = L.lash || 0, ln = L.liner && L.liner.style !== 'none' ? L.liner : null;
  if (ln) {
    const [lw, lk] = { tight: [.09, .1], wing: [.16, .5], smudge: [.19, .16], graphic: [.27, .62] }[ln.style] || [.12, .12];
    if (ln.style === 'smudge') tint(eyeMask(.05, (c, e) => { c.lineWidth = .1; c.beginPath(); c.moveTo(1, 0); c.bezierCurveTo(.5, e.b * 1.38, -.5, e.b * 1.38, -.9, e.b * .2); c.stroke(); }), ln.hex, .72, { g: .3 });
    tint(eyeMask(ln.style === 'smudge' ? .04 : .012, (c, e) => { const h = e.t; c.beginPath(); c.moveTo(-1, 0); upper(c, h - .02); c.quadraticCurveTo(1 + lk * .5, -.02, 1 + lk, -lk * .72); c.quadraticCurveTo(1, -lw * .9 - .02, .74, -h * .74 - lw * .62); c.bezierCurveTo(.45, -h * 1.2 - lw, -.4, -h * 1.28 - lw * .5, -1, 0); c.fill(); }, []), ln.hex, .9, { g: .25, max: .94 });
  }
  if (la) tint(eyeMask(.008, (c, e) => {
    const B = [[-1, 0], [-.5, -e.t * 1.33], [.5, -e.t * 1.33], [1, 0]]; for (let i = 0; i < 13; i++) { const t = .2 + i * .064, p = bez(B, t), len = (.13 + .24 * la) * (.45 + t * .62), a = -1.85 + t * 1.45; c.lineWidth = .032 + .012 * la; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + Math.cos(a + .4) * len * .6, p[1] + Math.sin(a + .4) * len * .45, p[0] + Math.cos(a) * len, p[1] + Math.sin(a) * len); c.stroke(); }
    if (la > .9) { const D = [[1, 0], [.5, e.b * 1.33], [-.5, e.b * 1.33], [-1, 0]]; for (let i = 0; i < 7; i++) { const p = bez(D, .08 + i * .09); c.lineWidth = .024; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + .06 - i * .008, p[1] + .1); c.stroke(); } }
  }, []), '#140d0c', .8, { g: .2 });

  if (L.lip || L.liplin) {
    const lp = L.lip, S3 = { cupid: [.74, 1.3, .96], over: [1.04, 1.16, 1.09] }[lp && lp.style] || [1, 1, 1], lm = (b, draw) => mask(b * mouth.s, (c, base) => { base(mouth); draw(c); });
    if (lp && lp.style === 'cupid') tint(lm(.05, c => { lipPath(c, 1.02, 1.05, 1.04); c.fill(); }), skin, .62, { g: .35, max: .75 });
    if (lp) tint(lm(.022, c => { lipPath(c, ...S3); c.fill(); }), lp.hex, lp.finish === 'matte' ? .8 : lp.finish === 'gloss' ? .6 : .7, { g: lp.finish === 'matte' ? .75 : 1, shine: lp.finish === 'gloss' ? 1.6 : 0 });
    if (L.liplin) tint(lm(.02, c => { lipPath(c, ...S3); c.lineWidth = .06; c.stroke(); }), L.liplin, .5, { g: .7 });
    if (lp && lp.finish === 'gloss') glow(lm(.045, c => { c.beginPath(); c.ellipse(.02, mouth.l * .52, .26, mouth.l * .12, 0, 0, 7); c.fill(); }), [1, 1, 1], .42, 1);
  }
  cx.putImageData(img, 0, 0);

  if (guide) {
    const ink = (path, arrow) => { cx.lineCap = 'round'; cx.setLineDash([]); cx.strokeStyle = 'rgba(255,255,255,.92)'; cx.lineWidth = 6.5 * unit; path(); cx.stroke(); cx.strokeStyle = '#a3123a'; cx.lineWidth = 2.8 * unit; cx.setLineDash([7 * unit, 5.5 * unit]); path(); cx.stroke(); cx.setLineDash([]); if (arrow) { const [p, q] = arrow, a = Math.atan2(q[1] - p[1], q[0] - p[0]); cx.fillStyle = '#a3123a'; cx.save(); cx.translate(q[0], q[1]); cx.rotate(a); cx.beginPath(); cx.moveTo(8 * unit, 0); cx.lineTo(-4 * unit, 6 * unit); cx.lineTo(-4 * unit, -6 * unit); cx.fill(); cx.restore(); } };
    const line = (d, s) => { const q = flatten(d).map(p => to(p[0] * s, p[1])); ink(() => { cx.beginPath(); q.forEach((p, i) => i ? cx.lineTo(...p) : cx.moveTo(...p)); }, q.slice(-2)); }, ring = (F, rx, ry, dy) => ink(() => { cx.beginPath(); cx.ellipse(F.m[0] + F.y[0] * dy, F.m[1] + F.y[1] * dy, F.s * rx, F.s * ry, Math.atan2(F.x[1], F.x[0]), 0, 7); });
    if (guide === 'liner' || guide === 'lash') eyes.forEach(e => ring(e, 1.42, (e.t + e.b) / 2 + .3, (e.b - e.t) / 2)); else if (guide === 'lips' || guide === 'lipline') ring(mouth, 1.24, (mouth.u + mouth.l) / 2 + .24, (mouth.l - mouth.u) / 2);
    else if (guide === 'brow') ['l', 'r'].forEach(s => ink(() => browPath(cx, s, 24 * unit, 0, 6 * unit))); else { (Z[guide] || []).forEach(d => { line(d, 1); line(d, -1); }); (Z[guide + 'Mid'] || []).forEach(d => line(d, 1)); }
  }
  return out;
}
// The part of the photo worth zooming to for a step
function closeUp(me, zone) {
  const p = me.pts, ks = /brow|lid|crease|liner|lash|undereye/.test(zone) ? ['lOut', 'rOut', 'lbTail', 'rbTail', 'lbArch', 'rbArch', 'lBot', 'rBot'] : /lip/.test(zone) ? ['mL', 'mR', 'mTop', 'mBot'] : null; if (!ks) return null;
  const xs = ks.map(k => p[k][0]), ys = ks.map(k => p[k][1]), w = Math.max(...xs) - Math.min(...xs), cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2, W = Math.min(me.w, w * (/lip/.test(zone) ? 2.3 : 1.35)), H = Math.min(me.h, W * .95);
  return [Math.max(0, Math.min(me.w - W, cx - W / 2)), Math.max(0, Math.min(me.h - H, cy - H / 2)), W, H];
}
