// Draws a face diagram from a set of features, then paints a look on it layer by layer.

const hex2 = h => { h = /^#[0-9a-f]{6}$/i.test(h) ? h : '#999999'; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a, b, t) => { a = hex2(a); b = hex2(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = h => { const [r, g, b] = hex2(h); return (r * .3 + g * .59 + b * .11) / 255; };
const lab = h => {
  const c = hex2(h).map(v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }), f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const x = f((c[0] * .4124 + c[1] * .3576 + c[2] * .1805) / .9505), y = f(c[0] * .2126 + c[1] * .7152 + c[2] * .0722), z = f((c[0] * .0193 + c[1] * .1192 + c[2] * .9505) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const dist = (a, b) => { a = lab(a); b = lab(b); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); };

const FACE0 = { shape: 'oval', eyes: 'almond', spacing: 'average', brows: 'medium', lips: 'medium', nose: 'medium', skin: '#dcae8a', undertone: 'neutral', hair: '#3a2620', hairStyle: 'long', eye: '#5b3a26' };
const FORM = { // half widths at forehead, cheek, jaw, chin, and chin height
  oval: [97, 107, 84, 31, 424], round: [101, 116, 98, 45, 406], square: [105, 110, 104, 56, 414],
  heart: [110, 109, 74, 22, 426], diamond: [87, 114, 78, 22, 428], oblong: [93, 99, 86, 36, 448]
};
const LID = { almond: [10.5, 6.5, -3, 8], round: [14, 8.5, -1, 8], hooded: [9.5, 6.5, -2, 3], monolid: [8.5, 6, -3, 5], upturned: [10.5, 6.5, -8, 8], downturned: [10.5, 7, 4, 8] };

function geo(f) {
  const [fw, cw, jw, ch, cy] = FORM[f.shape] || FORM.oval, k = (cy - 92) / 332, Y = t => 92 + 332 * k * t;
  const [hu, hl, tilt, cr] = LID[f.eyes] || LID.almond;
  return { fw, cw, jw, ch, cy, ey: Y(.462), by: Y(.462) - 35, ny: Y(.688), my: Y(.815), jy: Y(.79), off: { close: 45, wide: 53 }[f.spacing] || 49, ew: 25.5, hu, hl, tilt, cr,
    nw: { narrow: 13, wide: 21 }[f.nose] || 17, mw: { thin: 31, full: 34 }[f.lips] || 33, u: { thin: 6.5, full: 12.5 }[f.lips] || 9.5, l: { thin: 10.5, full: 19 }[f.lips] || 15.5 };
}
// Smooth closed curve through mirrored points
function outline(g, grow = 0) {
  const r = [[g.fw * .48, 117], [g.fw * .84, 148], [g.fw * .55 + g.cw * .45, 190], [g.cw, g.ey + 14], [g.cw * .5 + g.jw * .5 + 2, (g.ey + g.jy) / 2 + 12], [g.jw, g.jy], [(g.jw + g.ch) / 2 + 4, (g.jy + g.cy) / 2 + 9], [g.ch, g.cy - 6]].map(p => [p[0] + grow, p[1]]);
  const p = [[0, 108 - grow], ...r, [0, g.cy + grow], ...r.slice().reverse().map(q => [-q[0], q[1]])], n = p.length, f = v => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d + 'Z';
}
// Placement lines, in half-face coordinates (x is distance from the middle)
function zones(f, place) {
  const g = geo(f), { fw, cw, jw, ch, cy, ey, by, ny, my, jy, off, ew, u } = g;
  const contour = {
    cheek: `M${cw - 5} ${ey + 34}Q${cw * .74} ${ey + 58} ${cw * .5} ${ey + 74}`, temple: `M${fw * .82} 130Q${fw * .98} 165 ${cw - 8} ${ey - 22}`,
    jaw: `M${(cw + jw) / 2 - 3} ${(ey + jy) / 2 + 26}Q${jw - 2} ${jy + 8} ${(jw + ch) / 2} ${(jy + cy) / 2 + 8}`, chin: `M${ch * .9} ${cy - 10}Q${ch * .5} ${cy - 5} 2 ${cy - 5}`
  };
  const blush = {
    oval: `M${off - 2} ${ey + 52}Q${cw * .72} ${ey + 46} ${cw * .86} ${ey + 26}`, round: `M${off + 14} ${ey + 42}Q${cw * .82} ${ey + 28} ${cw - 8} ${ey + 2}`,
    square: `M${off - 1} ${ey + 51}Q${off + 6} ${ey + 47} ${off + 13} ${ey + 51}`, heart: `M${off} ${ey + 50}Q${cw * .86} ${ey + 52} ${cw - 7} ${ey + 14}Q${cw - 3} ${ey - 4} ${cw - 9} ${ey - 16}`,
    diamond: `M${off + 14} ${ey + 39}L${cw - 5} ${ey + 25}`, oblong: `M${off - 12} ${ey + 47}L${cw - 10} ${ey + 45}`
  };
  const up = `M${off - ew + 3} ${by + 23}Q${off} ${ey - g.hu - g.cr - 11} ${off + ew + 6} ${ey - 9 + g.tilt}`;
  return {
    contour: [contour.cheek, contour.temple, contour.jaw], blush: [blush[blushAt(f, place)]],
    bronzer: [`M${fw * .5} 112Q${fw * .95} 150 ${cw - 8} ${ey - 20}`, contour.cheek, contour.jaw],
    highlight: [`M${off + 20} ${ey + 25}Q${cw * .82} ${ey + 16} ${cw - 11} ${ey - 4}`, `M${off + 4} ${by + 9}Q${off + 16} ${by + 5} ${off + ew + 4} ${by + 11}`], highlightMid: [`M0 ${ey - 6}L0 ${ny - 22}`, `M-5 ${my - u - 5}L5 ${my - u - 5}`],
    undereye: [`M${off - ew + 2} ${ey + 13}Q${off - 4} ${ey + 32} ${off + ew - 4} ${ey + 16}`], lid: [up], crease: [up],
    all: [`M${fw * .15} 150L${fw * .7} 150`, `M22 ${ey + 48}L${cw * .8} ${ey + 34}`, `M10 ${cy - 24}L${(jw + ch) / 2 - 6} ${jy + 8}`], tzone: [`M0 145L${fw * .55} 145`, `M${off - 18} ${ey + 28}L${off + 14} ${ey + 30}`], tzoneMid: [`M0 ${ey - 14}L0 ${ny - 6}`, `M-9 ${cy - 24}L9 ${cy - 24}`]
  };
}
const bez = (p, t) => [0, 1].map(i => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
const pt = p => p.map(v => v.toFixed(1)).join(' ');

let faceN = 0;
// look: what to paint (see paint() in app.js). opt.guide: zone to outline. opt.labels: name the zones on the drawing.
function drawFace(f, look = {}, opt = {}) {
  f = { ...FACE0, ...f }; const g = geo(f), id = 'f' + faceN++, { off, ew, ey, by, ny, my, hu, hl, tilt, cr, cw, cy, jw } = g, skin = f.skin, dark = lum(skin) < .42;
  const sh = mix(skin, dark ? '#1a0b08' : '#8a4632', dark ? .38 : .3), line = mix(skin, '#2a100b', .55), lit = mix(skin, '#ffffff', .55), lipN = mix(skin, '#a8404a', .42);
  const L = look, Z = zones(f, L.blush && L.blush.place), E = L.eye || {}, stroke = (ds, c, w, o, b = 'b2') => ds.map(d => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}" filter="url(#${id}${b})"/>`).join('');
  const I = [off - ew, ey + 3], O = [off + ew, ey + 2 + tilt];
  const U = [I, [off - ew * .5, ey - hu * 1.32], [off + ew * .5, ey - hu * 1.36 + tilt * .4], O], D = [O, [off + ew * .5, ey + hl * 1.25 + tilt * .5], [off - ew * .4, ey + hl * 1.22], I];
  const C = [[I[0] + 1, I[1] - cr * .7], [U[1][0], U[1][1] - cr * 1.25], [U[2][0] + 2, U[2][1] - cr * 1.3], [O[0] + 4, O[1] - cr * .9]];
  const cu = p => `M${pt(p[0])}C${pt(p[1])} ${pt(p[2])} ${pt(p[3])}`, eye = cu(U) + `C${pt(D[1])} ${pt(D[2])} ${pt(D[3])}Z`, tall = f.eyes === 'monolid' || f.eyes === 'hooded' ? 9 : 2;
  const lid = cu(U) + `L${pt([C[3][0], C[3][1] - tall])}C${pt([C[2][0], C[2][1] - tall])} ${pt([C[1][0], C[1][1] - tall])} ${pt(C[0])}Z`, up = C.map(p => [p[0], p[1] - 4 - tall / 2]);

  const iy = ey + (hl - hu) / 2 + .2, iris = `<circle cx="${off}" cy="${iy}" r="11" fill="${f.eye}"/><ellipse cx="${off}" cy="${iy + 4}" rx="7.5" ry="5.5" fill="${mix(f.eye, '#ffd9ae', .38)}" opacity=".65"/><circle cx="${off}" cy="${iy}" r="10.4" fill="none" stroke="#150d0a" stroke-opacity=".45" stroke-width="1.3"/><circle cx="${off}" cy="${iy}" r="4.9" fill="#150c0a"/><circle cx="${off + 3.6}" cy="${iy - 1.5}" r="2.4" fill="#fff"/>`;
  let eyeArt = '';
  if (E.crease) eyeArt += `<path d="${cu(up)}" fill="none" stroke="${E.crease}" stroke-width="${10 + 13 * E.smoke}" stroke-linecap="round" opacity="${.35 + .4 * E.smoke}" filter="url(#${id}b2)"/>`;
  if (E.outer) eyeArt += `<ellipse cx="${O[0] - 1}" cy="${O[1] - 9}" rx="${9 + 8 * E.smoke}" ry="${7 + 7 * E.smoke}" transform="rotate(-32 ${O[0]} ${O[1] - 9})" fill="${E.outer}" opacity="${.35 + .5 * E.smoke}" filter="url(#${id}b2)"/>`;
  if (E.lid) eyeArt += `<path d="${lid}" fill="${E.lid}" opacity=".85" filter="url(#${id}b1)"/>`;
  if (E.lid && E.outer && E.smoke > .4) eyeArt += `<path d="${cu(U)}" fill="none" stroke="${E.outer}" stroke-width="${7 * E.smoke}" opacity=".7" filter="url(#${id}b1)"/>`;
  if (E.lid && E.shimmer) eyeArt += `<ellipse cx="${off}" cy="${ey - hu - cr * .55}" rx="9" ry="3" fill="#fff" opacity=".6" filter="url(#${id}b1)"/>`;
  if (E.lower) eyeArt += `<path d="${cu(D)}" fill="none" stroke="${E.lower}" stroke-width="${5 + 4 * E.smoke}" stroke-linecap="round" opacity="${.3 + .5 * E.smoke}" filter="url(#${id}b1)"/>`;
  if (E.cut && E.crease) eyeArt += `<path d="${cu(up)}" fill="none" stroke="${E.crease}" stroke-width="2.4" stroke-linecap="round"/>`;
  if (f.eyes !== 'monolid' && !E.cut) eyeArt += `<path d="${cu(C)}" fill="none" stroke="${line}" stroke-width="1.3" opacity=".6"/>`;
  eyeArt += `<clipPath id="${id}e"><path d="${eye}"/></clipPath><path d="${eye}" fill="#fbf7f3"/><g clip-path="url(#${id}e)">${iris}<path d="${cu(U)}" fill="none" stroke="#3a2420" stroke-width="8" opacity=".24"/></g>`;
  const la = L.lash || 0, ln = L.liner && L.liner.style !== 'none' ? L.liner : null, lc = ln ? ln.hex : la ? '#1c110f' : '#3a2420';
  const [lw, lk] = ln ? { tight: [3.6, 5], wing: [5.6, 14], smudge: [6.4, 7], graphic: [8.5, 17] }[ln.style] || [4, 5] : la ? [3, 5] : [2, 1.5];
  if (ln && ln.style === 'smudge') eyeArt += `<path d="${cu(U)}" fill="none" stroke="${lc}" stroke-width="7" stroke-linecap="round" opacity=".5" filter="url(#${id}b1)"/><path d="${cu(D)}" fill="none" stroke="${lc}" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`;
  // One tapered stroke for the upper lash line, thin inside and lifted outside
  eyeArt += `<path d="${cu(D)}" fill="none" stroke="${line}" stroke-width="1.1" stroke-linecap="round" opacity=".55"/><path d="${cu(U)}L${pt([O[0] - 1, O[1] + 1.5])}Q${pt([O[0] + lk * .55, O[1] - 1])} ${pt([O[0] + lk, O[1] - lk * .85])}Q${pt([O[0] - 1, O[1] - 2 - lw * .5])} ${pt([O[0] - 6, O[1] - 4.5 - lw * .75])}C${pt([U[2][0] - 2, U[2][1] - lw * .85])} ${pt([U[1][0] + 1, U[1][1] - lw * .7])} ${pt(I)}Z" fill="${lc}"/>`;
  let ls = '';
  if (la) for (let i = 0; i < 8; i++) { const t = .36 + i * .088, p = bez(U, t), len = (4 + 8 * la) * (.55 + t * .5), a = -1.72 + (t - .3) * 1.3; ls += `M${pt([p[0], p[1] - lw * .5])}Q${pt([p[0] + Math.cos(a + .35) * len * .55, p[1] + Math.sin(a + .35) * len * .5])} ${pt([p[0] + Math.cos(a) * len, p[1] + Math.sin(a) * len])}`; }
  if (la) eyeArt += `<path d="${ls}" fill="none" stroke="#1c110f" stroke-width="${1 + la * .5}" stroke-linecap="round"/>`;
  if (la > .9) eyeArt += `<path d="${[.1, .24, .38, .52].map(t => { const p = bez(D, t); return `M${pt(p)}l${(2.4 - t * 4).toFixed(1)} 4`; }).join('')}" stroke="#1c110f" stroke-width="1" stroke-linecap="round" opacity=".8"/>`;

  const B = L.brow || { style: 'bare', hex: f.hair }, bt = { thin: 3, arch: 8, bare: { thin: 5, full: 9.5 }[f.brows] || 7.5, natural: { thin: 7, full: 10 }[f.brows] || 8.5 }[B.style] || 8;
  const thin = B.style === 'thin', bx = off - ew - 3, ax = off + ew * .4, ay = by - (thin ? 15 : B.style === 'arch' ? 13 : 9), tx = off + ew + (thin ? 14 : 10), ty = by + (thin ? 9 : 4);
  const browArt = `<path d="M${bx} ${by + 6}Q${bx + .5} ${by + 7 - bt} ${bx + 7} ${by + 5 - bt}Q${ax} ${ay - bt * .35} ${tx} ${ty}Q${ax} ${ay + bt * .75} ${bx + 6} ${by + 6.5}Q${bx + 1} ${by + 8.5} ${bx} ${by + 6}Z" fill="${B.hex}" opacity="${L.brow ? .88 : .5}"/>`;

  const lp = L.lip, st = lp ? lp.style : 'natural', sm = 3.5, lips = (w, u, l) => [`M${-w} ${-sm}C${-w * .55} ${-u * .5 - 1.4} ${-w * .28} ${-u - 1} ${-w * .17} ${-u - 1}Q0 ${-u * .55} ${w * .17} ${-u - 1}C${w * .28} ${-u - 1} ${w * .55} ${-u * .5 - 1.4} ${w} ${-sm}Q${w * .5} 2 ${w * .16} 1.5Q0 3.5 ${-w * .16} 1.5Q${-w * .5} 2 ${-w} ${-sm}Z`, `M${-w} ${-sm}Q${-w * .5} 2 ${-w * .16} 1.5Q0 3.5 ${w * .16} 1.5Q${w * .5} 2 ${w} ${-sm}C${w * .6} ${l * .95} ${w * .3} ${l} 0 ${l}C${-w * .3} ${l} ${-w * .6} ${l * .95} ${-w} ${-sm}Z`];
  const base = lips(g.mw, g.u, g.l), P = st === 'cupid' ? lips(g.mw * .7, g.u * 1.3 + 1.5, g.l * .95) : st === 'over' ? lips(g.mw * 1.05, g.u * 1.18, g.l * 1.1) : base;
  let lipArt = `<path d="${base[0]}" fill="${mix(lp && st === 'cupid' ? mix(skin, lipN, .3) : lipN, '#401018', .1)}"/><path d="${base[1]}" fill="${lp && st === 'cupid' ? mix(skin, lipN, .3) : lipN}"/>`;
  if (L.liplin) lipArt += `<path d="${P[0]}${P[1]}" fill="none" stroke="${L.liplin}" stroke-width="2.6" stroke-linejoin="round"/>`;
  if (lp) lipArt += `<path d="${P[0]}" fill="${mix(lp.hex, '#200408', .14)}"/><path d="${P[1]}" fill="${lp.hex}"/>`;
  const ml = st === 'cupid' && lp ? g.mw * .7 : g.mw; lipArt += `<path d="M${-ml} ${-sm}Q${-ml * .5} 2 ${-ml * .16} 1.5Q0 3.5 ${ml * .16} 1.5Q${ml * .5} 2 ${ml} ${-sm}" fill="none" stroke="#4a151c" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
  if (!lp || lp.finish !== 'matte') lipArt += `<ellipse cx="0" cy="${g.l * .52}" rx="${g.mw * .36}" ry="${lp && lp.finish === 'gloss' ? 2.8 : 1.7}" fill="#fff" opacity="${lp && lp.finish === 'gloss' ? .75 : .28}" filter="url(#${id}b0)"/>`;

  const hair = f.hair, hl2 = mix(hair, '#ffffff', .2), hd = mix(hair, '#000000', .24), st2 = f.hairStyle, chart = f.style === 'chart', flat = f.style === 'flat', ink = '#2a1b1f', paper = L.base ? mix('#fffaf6', skin, .12) : '#fffaf6';
  const hg = s => `<g transform="translate(0 -10) scale(${(1.18 * cw / 107).toFixed(3)} 1.18)">${s}</g>`, H = (d, c) => `<path d="${d}" fill="${c}"/>`, strands = d => `<path d="${d}" fill="none" stroke="${hl2}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>`;
  const back = hg({
    up: `<ellipse cx="0" cy="50" rx="35" ry="27" fill="${hair}"/>` + strands('M-24 45Q0 24 25 46M-27 58Q0 42 27 58') + H('M0 58C-80 56 -108 114 -103 192Q-101 208 -92 222H92Q101 208 103 192C108 114 80 56 0 58Z', hair) + strands('M-58 108Q-88 134 -94 184M58 108Q88 134 94 184M-24 100Q-46 82 -58 96M24 100Q46 82 58 96'),
    bob: H('M-6 62C-84 56 -124 118 -122 200C-120 256 -128 300 -126 346Q0 372 126 346C128 300 120 256 120 200C122 120 74 62 -6 62Z', hd),
    long: H('M-6 62C-84 56 -124 118 -120 200C-117 262 -146 300 -138 358C-132 402 -112 430 -118 470L118 470C108 428 138 404 134 352C130 306 114 262 118 200C122 120 74 62 -6 62Z', hd)
  }[st2]);
  const part = H('M14 72C-20 116 -62 124 -92 172C-86 116 -50 72 14 72ZM14 72C30 108 74 120 96 172C98 116 62 76 14 72Z', hair), front = st2 === 'up' ? '' : hg({
    bob: H('M14 72C-54 66 -98 116 -99 196C-100 246 -108 292 -98 346Q-118 360 -138 348C-144 296 -134 240 -128 190C-122 104 -66 46 14 58C84 54 126 108 126 184C132 240 144 296 138 348Q118 360 98 346C108 292 98 250 98 206C96 150 66 118 14 72Z', hair) + part + strands('M8 68C-60 72 -106 120 -111 192C-114 250 -124 296 -120 338M20 68C76 72 110 116 113 184C116 246 126 296 122 338'),
    long: H('M14 72C-54 66 -98 116 -100 196C-101 250 -128 290 -124 342C-122 380 -104 404 -106 440C-140 400 -156 356 -140 304C-128 264 -134 236 -128 190C-122 104 -66 46 14 58C84 54 126 108 126 184C126 236 116 262 134 306C150 352 138 398 112 434C116 396 124 372 118 338C110 296 98 262 98 206C96 150 66 118 14 72Z', hair) + part + strands('M8 68C-60 72 -106 120 -110 192C-112 254 -138 290 -130 346M20 68C76 72 110 116 112 184C112 240 110 262 126 306C136 340 130 366 124 390M-30 74C-78 92 -112 138 -117 196')
  }[st2]);
  const both = s => `<g>${s}</g><g transform="scale(-1 1)">${s}</g>`, face = outline(g);

  let paintArt = '';
  if (!L.conceal) paintArt += both(stroke(Z.undereye, mix(skin, '#5a3550', .5), 9, .32));
  if (!L.base) paintArt += both(`<circle cx="${off + 4}" cy="${ey + 52}" r="17" fill="#c2453f" opacity=".14" filter="url(#${id}b3)"/>`);
  if (L.contour) paintArt += both(stroke(Z.contour, sh, 17, .35 + L.contour * .75));
  if (L.bronzer) paintArt += both(stroke(Z.bronzer, mix(skin, '#8a4416', .5), 24, L.bronzer * .85, 'b3'));
  if (L.blush) paintArt += both(stroke(Z.blush, L.blush.hex, blushAt(f, L.blush.place) === 'square' ? 30 : 24, Math.min(.9, L.blush.op * 1.25), 'b3'));
  if (L.highlight || (L.base && L.finish === 'dewy')) { const o = Math.max(L.highlight || 0, .3); paintArt += both(stroke(Z.highlight, lit, 7, o)) + stroke(Z.highlightMid, lit, 5, o * .8); }

  let guide = '';
  if (opt.guide) {
    const q = opt.guide, sides = Z[q] || [], mid = Z[q + 'Mid'] || [], a = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="#a3123a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#${id}a)"/>`, ring = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="6" opacity=".9"/><path d="${d}" fill="none" stroke="#a3123a" stroke-width="2.6" stroke-dasharray="7 5"/>`;
    guide = both(sides.map(a).join('')) + mid.map(a).join('');
    const box = (y1, y2) => both(ring(`M${off - ew - 9} ${y1}Q${off} ${y1 - 15} ${off + ew + 17} ${y1}L${off + ew + 17} ${y2}Q${off} ${y2 + 9} ${off - ew - 9} ${y2}Z`));
    if (q === 'brow') guide = box(by - 14, by + 13); if (q === 'liner' || q === 'lash') guide = box(ey - hu - 8, ey + hl + 5);
    if (q === 'lips' || q === 'lipline') guide = `<g transform="translate(0 ${my})">${ring(`M${-g.mw - 9} 0Q0 ${-g.u * 2.6 - 12} ${g.mw + 9} 0Q0 ${g.l * 2 + 14} ${-g.mw - 9} 0Z`)}</g>`;
  }
  let tags = '';
  if (opt.labels) {
    const T = [['Brow', off + ew + 6, by - 2, 118], ['Highlight', cw - 20, ey + 8, 190], ['Liner', off + ew + 2, ey + 2 + tilt, 154], ['Blush', cw * .74, ey + 40, 252], ['Contour', cw * .6, ey + 68, 300]];
    tags = T.map(([t, x, y, ty2]) => `<path d="M${x} ${y}L186 ${ty2}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M${x} ${y}L186 ${ty2}" stroke="#1d1418" stroke-width="1.5" fill="none"/><circle cx="${x}" cy="${y}" r="4" fill="#1d1418" stroke="#fff" stroke-width="1.5"/><text x="191" y="${ty2 + 5}" font-size="15" font-weight="600" fill="#1d1418">${t}</text>`).join('');
  }
  const vb = opt.labels ? '-190 34 480 456' : opt.crop ? (f.hairStyle === 'up' ? '-135 10 270 446' : '-135 40 270 416') : '-190 10 380 478';
  const sketch = s => s.replace(/fill="#[0-9a-f]{6}"/g, `fill="#fffaf6" stroke="${ink}" stroke-width="1.8"`).replace(/stroke="#[0-9a-f]{6}" stroke-width="2.5"/g, `stroke="${ink}" stroke-width="1.2"`);
  let out = `<defs>${[['b0', 1], ['b1', 2], ['b2', 5], ['b3', 8]].map(b => `<filter id="${id}${b[0]}" filterUnits="userSpaceOnUse" x="-200" y="0" width="400" height="540"><feGaussianBlur stdDeviation="${b[1]}"/></filter>`).join('')}<clipPath id="${id}c"><path d="${face}"/></clipPath><marker id="${id}a" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L9 4L0 8Z" fill="#a3123a"/></marker></defs>
${chart ? sketch(back) : back}<path d="M-39 ${cy - 48}L-42 ${cy + 24}Q-47 ${cy + 50} -122 ${cy + 69}Q-168 ${cy + 82} -178 ${cy + 130}H178Q168 ${cy + 82} 122 ${cy + 69}Q47 ${cy + 50} 42 ${cy + 24}L39 ${cy - 48}Z" fill="${chart ? '#fffaf6' : mix(skin, sh, .3)}"${chart ? ` stroke="${ink}" stroke-width="1.8"` : ''}/><path d="M-40 ${cy - 34}Q0 ${cy + 30} 40 ${cy - 34}L41 ${cy - 4}Q4 ${cy + 46} -41 ${cy + 4}Z" fill="${sh}" opacity="${chart ? 0 : .55}" filter="url(#${id}b2)"/>${both(`<path d="M18 ${cy + 88}Q58 ${cy + 68} 108 ${cy + 76}" fill="none" stroke="${chart ? ink : sh}" stroke-width="2" stroke-linecap="round" opacity=".45"/>`)}
${both(`<path d="M${cw - 5} ${ey - 4}Q${cw + 15} ${ey - 14} ${cw + 12} ${ey + 16}Q${cw + 9} ${ey + 46} ${cw - 7} ${ey + 46}Z" fill="${st2 !== 'up' ? 'none' : chart ? '#fffaf6' : mix(skin, sh, .25)}"${chart && st2 === 'up' ? ` stroke="${ink}" stroke-width="1.8"` : ''}/>`)}
<path d="${face}" fill="${chart ? paper : skin}"${chart ? ` stroke="${ink}" stroke-width="2"` : ''}/><g clip-path="url(#${id}c)">${chart || flat ? '' : `<path d="${face}" fill="none" stroke="${sh}" stroke-width="26" opacity=".3" filter="url(#${id}b3)"/><ellipse cx="0" cy="${ny + 5}" rx="${g.nw + 3}" ry="6" fill="${sh}" opacity=".5" filter="url(#${id}b1)"/><ellipse cx="0" cy="${my + g.l + 7}" rx="17" ry="3.5" fill="${sh}" opacity=".45" filter="url(#${id}b1)"/>`}${paintArt}${both(`<path d="M${g.nw} ${by + 8}Q${g.nw - 5} ${ey + 8} ${g.nw - 6} ${ny - 26}" fill="none" stroke="${sh}" stroke-width="7" opacity="${chart || flat ? 0 : .32}" filter="url(#${id}b2)"/>`)}</g>
${both(`<path d="M${g.nw - 1} ${ny - 11}Q${g.nw + 5} ${ny - 1} ${g.nw - 4} ${ny + 3}" fill="none" stroke="${line}" stroke-width="1.5" stroke-linecap="round" opacity=".42"/><path d="M4 ${ny + 2.5}Q${g.nw * .55} ${ny - 1.5} ${g.nw - 3.5} ${ny + 2.5}" fill="none" stroke="${line}" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>`)}
${both(eyeArt.replace(new RegExp(id + 'e"', 'g'), id + 'e"') + browArt)}<g transform="translate(0 ${my})">${lipArt}</g>${front ? (chart ? sketch(front) : front) : ''}${guide}${tags}`;
  // Flat style: same shapes with hard edges
  if (flat) out = out.replace(/ filter="url\([^)]*\)"/g, '');
  return { vb, out };
}

// The ways to show a face; 'photo' is handled in tryon.js and falls back to the portrait
const STYLES = { photo: ['My photo', 'Makeup shown on your own photo'], soft: ['Portrait', 'Shaded and blended, closest to the finished look'], chart: ['Artist chart', 'Ink on paper, so only the makeup has color'], flat: ['Color map', 'Hard-edged shapes that show exactly where product goes'], close: ['Close-ups', 'Eyes, cheeks and lips, each enlarged'] };
function faceSVG(f, look = {}, opt = {}) {
  let st = opt.style || f.style || 'soft'; if (st === 'photo') st = 'soft'; if (st === 'close' && /all|contour|bronzer|tzone|highlight/.test(opt.guide || '')) st = 'soft'; // these need the whole face
  const wrap = (vb, s) => `<svg viewBox="${vb}" role="img" aria-label="${opt.alt || 'Face diagram'}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`; f = { ...f, style: st };
  if (st === 'close') {
    const d = drawFace(f, look, { ...opt, labels: 0 }), g = geo({ ...FACE0, ...f }), id = 'z' + faceN++;
    const box = (x, y, w, h, vb, name) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice"><use href="#${id}"/></svg><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#1d1418" stroke-width="3"/><text x="${x + 2}" y="${y + h + 19}" font-size="15" font-weight="600" fill="#1d1418">${name}</text>`;
    return wrap('0 0 340 436', `<defs><g id="${id}">${d.out}</g></defs>${box(10, 8, 320, 186, `-7 ${g.by - 20} 124 72`, 'Brow and eye')}${box(10, 228, 154, 180, `14 ${g.ey - 8} 100 117`, 'Cheek')}${box(176, 228, 154, 180, `-46 ${g.my - 54} 92 107.5`, 'Lips')}`);
  }
  const d = drawFace(f, look, opt); return wrap(d.vb, d.out);
}

// Drawn packaging for the shelf, tinted with the product's own shades
function packSVG(p) {
  const t = TYPES[p.type] || TYPES.serum, s = p.shades && p.shades.length ? p.shades : ['#d8c4bd'], c = s[0], d = mix(c, '#000000', .22), l = mix(c, '#ffffff', .4), k = 'var(--cap)', m = '#cfa77c', shape = t.pack === 'palette' && s.length < 2 ? 'compact' : p.base === 'cream' && t.pack === 'compact' ? 'stick' : t.pack;
  const R = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`, sheen = (x, y, h) => R(x, y, 4, h, 2, 'rgba(255,255,255,.45)');
  const art = {
    dropper: () => R(43, 8, 14, 22, 7, k) + R(39, 28, 22, 13, 2, m) + R(28, 41, 44, 66, 9, c) + R(64, 41, 8, 66, 5, d) + R(34, 62, 26, 26, 2, l) + sheen(32, 48, 48),
    bottle: () => R(38, 10, 24, 22, 3, k) + R(29, 32, 42, 76, 10, c) + R(62, 32, 9, 76, 6, d) + R(35, 58, 24, 26, 2, l) + sheen(33, 40, 58),
    pump: () => `<path d="M40 12H64V18H54V32H46V18H40Z" fill="${k}"/>` + R(37, 30, 26, 10, 2, k) + R(29, 40, 42, 68, 6, c) + R(63, 40, 8, 68, 4, d) + R(35, 62, 25, 22, 2, l) + sheen(33, 46, 54),
    tube: () => `<path d="M30 12H70L66 86H34Z" fill="${c}"/><path d="M60 12H70L66 86H59Z" fill="${d}"/>` + R(29, 8, 42, 7, 1, d) + R(36, 86, 28, 22, 3, k) + R(39, 32, 19, 30, 2, l),
    jar: () => R(20, 42, 60, 20, 4, k) + R(17, 60, 66, 44, 9, c) + R(72, 60, 11, 44, 6, d) + R(30, 72, 34, 18, 2, l) + sheen(22, 66, 30),
    wand: () => R(40, 8, 20, 50, 4, k) + R(39, 56, 22, 5, 0, m) + R(38, 61, 24, 48, 5, c) + R(56, 61, 6, 48, 3, d) + sheen(42, 66, 34),
    stick: () => `<path d="M38 52V26Q50 12 62 24V52Z" fill="${c}"/><path d="M55 18Q60 19 62 24V52H55Z" fill="${d}"/>` + R(36, 50, 28, 10, 0, m) + R(33, 60, 34, 48, 4, k) + sheen(38, 66, 34),
    bullet: () => `<path d="M40 54V28L58 14Q60 18 60 24V54Z" fill="${c}"/><path d="M54 17L58 14Q60 18 60 24V54H54Z" fill="${d}"/>` + R(38, 52, 24, 14, 0, m) + R(34, 66, 32, 42, 3, k) + sheen(39, 71, 30),
    pencil: () => `<g transform="rotate(24 50 60)"><path d="M43 26L50 6L57 26Z" fill="#e7c9a4"/><path d="M47.5 13L50 6L52.5 13Z" fill="${c}"/>${R(43, 26, 14, 74, 0, c)}${R(53, 26, 4, 74, 0, d)}${R(43, 98, 14, 14, 3, m)}</g>`,
    compact: () => `<circle cx="50" cy="42" r="30" fill="${k}"/><circle cx="50" cy="42" r="24" fill="#dfe7ea"/><path d="M36 56L62 26" stroke="#fff" stroke-width="5" opacity=".8"/>` + R(38, 69, 24, 5, 2, m) + `<ellipse cx="50" cy="89" rx="34" ry="20" fill="${k}"/><ellipse cx="50" cy="86" rx="27" ry="14" fill="${c}"/><ellipse cx="44" cy="82" rx="12" ry="4" fill="${l}" opacity=".6"/>`,
    spray: () => R(41, 8, 18, 12, 3, k) + R(38, 20, 24, 14, 2, m) + R(32, 34, 36, 74, 7, c) + R(60, 34, 8, 74, 5, d) + R(37, 56, 21, 30, 2, l) + sheen(35, 42, 54),
    palette: () => { const n = Math.min(s.length, 12), cols = n > 6 ? 4 : n > 4 ? 3 : 2, rows = Math.ceil(n / cols), w = 68 / cols, h = Math.min(w, 56 / rows); return R(10, 28, 80, rows * h + 14, 6, k) + s.slice(0, n).map((x, i) => R(17 + (i % cols) * w, 36 + Math.floor(i / cols) * h, w - 4, h - 4, 3, x)).join(''); }
  }[shape]();
  return `<svg viewBox="0 0 100 118" aria-hidden="true">${art}</svg>`;
}
