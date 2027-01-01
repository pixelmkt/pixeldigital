/* crece.js: un sofá real, cortado en piezas, que suma cuerpos. El mundo va en centímetros: x = 0 al centro del sofá, y = 0 en el piso y hacia arriba */
(() => {
const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t;
/* ancho total y ancho de cada cuerpo, por número de cuerpos */
const K = 8, AN = [0, 105, 165, 231, 297], SB = { 2: [83.6, 0, 0, 81.4], 4: [84.6, 65.2, 65.2, 82] }, SA = { 2: [82, 0, 0, 83], 4: [89.5, 59, 59, 89.5] };
const ancho = n => { n = lim(n, 1, 4); const i = Math.min(3, Math.floor(n)); return mez(AN[i], AN[i + 1], n - i); };
const laminas = {}, medio = {};
const trae = (src) => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => ok(i)); i.onerror = no; i.src = src; });
const carga = (tela, base = 'at/', chica) => laminas[tela] || (laminas[tela] = trae(`${base}${tela}${chica ? '-m' : ''}.webp`).then(i => { medio[tela] = { i, e: i.naturalWidth / 2742 }; return medio[tela]; }).catch(e => { delete laminas[tela]; throw e; }));
const tabla = (P, n) => {
  const t3 = (l) => [l[0] / K, (l[1] - l[0]) / K, 0, (1848 - l[1]) / K], a3 = t3(P.b), b3 = t3(P.s);
  if (n <= 2) { const w = ancho(n) / 165; return [SA[2].map(v => v * w), SB[2].map(v => v * w)]; }
  const f = n <= 3 ? n - 2 : n - 3, [a, b, c, d] = n <= 3 ? [SA[2], a3, SB[2], b3] : [a3, SA[4], b3, SB[4]];
  return [a.map((v, i) => mez(v, b[i], f)), c.map((v, i) => mez(v, d[i], f))];
};
/* g: lienzo; x, y: punto de la pantalla donde está el centro del sofá, en el piso; z: puntos por centímetro */
const sofa = (g, tela, n, x, y, z) => {
  const P = window.PIEZAS[tela], M = medio[tela]; if (!M) return false; n = lim(n, 1, 4);
  const k = z / K, e = M.e, R = Math.round, W = ancho(n), pad = .75 * z, izq = x - W / 2 * z, der = x + W / 2 * z, yA = R(y - (P.H + 6) * k), yB = R(y - (P.H - P.yc) * k), yC = R(y - (P.H - P.yr) * k);
  const pz = (q, x0, x1, y0, y1, esp) => {
    const [sx, sy, sw, sh, e1, e2] = P.p[q], w = x1 - x0; if (w < 1 || y1 <= y0) return;
    const t = (ax, aw, bx, bw) => { if (bw > 0 && aw > 0) g.drawImage(M.i, (sx + ax) * e, sy * e, aw * e, sh * e, bx, y0, bw, y1 - y0); };
    g.save(); if (esp) { g.translate(x0 + x1, 0); g.scale(-1, 1); }
    if (!e1) t(0, sw, x0, w);
    else { let a = e1 * k, b = (sw - e2) * k; const m = w * .96; if (a + b > m) { const s = m / (a + b); a *= s; b *= s; } const p = R(x0 + a), q2 = R(x1 - b); t(0, e1, x0, p - x0); t(e1, e2 - e1, p, q2 - p); t(e2, sw - e2, q2, x1 - q2); }
    g.restore();
  };
  /* patas: las de los lados siguen al ancho; la del centro crece con su cuerpo */
  const pata = (q, x0, al = 1) => { const [, , sw, sh] = P.p[q], h = sh * k * al; if (al > .02) pz(q, x0, x0 + sw * k, yC, yC + h); };
  const [A, B] = tabla(P, n), corte = l => { const c = [izq - pad]; let s = izq; l.slice(0, 3).forEach(v => { s += v * z; c.push(R(s)); }); c[0] = R(c[0]); c.push(R(der + pad)); return c; }, a = corte(A), b = corte(B);
  pata('LG', izq - pad); pata('RG', der + pad - P.p.RG[2] * k);
  const c1 = n > 2 ? sua((n - 2.45) / .5) : 0, c2 = n > 3 ? sua((n - 3.45) / .5) : 0, cw = P.p.CG[2] * k; if (c1) pata('CG', (b[1] + b[2]) / 2 - cw / 2, c1); if (c2) pata('CG', (b[2] + b[3]) / 2 - cw / 2, c2);
  [['A', a, yA, yB], ['B', b, yB, yC + 1]].forEach(([q, c, y0, y1]) => {
    const f = n - 1;
    if (f < .3) pz('U' + q, c[0], c[4], y0, y1);
    if (f > 0) { const o = g.globalAlpha; g.globalAlpha = o * sua(f / .28); pz('L' + q, c[0], c[1], y0, y1); pz('M' + q, c[1], c[2], y0, y1); if (c[3] - c[2] > 1) { if (q === 'A') pz('NA', c[2], c[3], y0, y1); else pz('MB', c[2], c[3], y0, y1, true); } pz('R' + q, c[3], c[4], y0, y1); g.globalAlpha = o; }
  });
  return true;
};
/* la palabra pintada: siempre del ancho exacto que se le pide, a lo que dé el eje de la letra */
const palabra = (g, t, x0, x1, y, cap) => {
  const T = window.TRAZOS[t], r = (x1 - x0) / cap * 1000, u = lim((r - T.a[0]) / (T.a[1] - T.a[0])), p = T.p[0], q = T.p[1], ky = cap / 1000, kx = (x1 - x0) / mez(T.a[0], T.a[1], u); let i = 0;
  const X = () => x0 + mez(p[i], q[i++], u) * kx, Y = () => y - mez(p[i], q[i++], u) * ky; g.beginPath();
  for (const c of T.c) { if (c === 'M') g.moveTo(X(), Y()); else if (c === 'L') g.lineTo(X(), Y()); else if (c === 'Q') g.quadraticCurveTo(X(), Y(), X(), Y()); else if (c === 'C') g.bezierCurveTo(X(), Y(), X(), Y(), X(), Y()); else g.closePath(); }
  g.fill();
};
/* sombra de tres partes: borde, centro que se estira y borde en espejo */
const tres = (g, i, x0, x1, y0, h, lado) => { const w = i.naturalWidth, H = i.naturalHeight; x0 = Math.round(x0); x1 = Math.round(x1); const l = Math.round(Math.min(lado, (x1 - x0) / 2)); g.drawImage(i, 0, 0, w - 2, H, x0, y0, l, h); if (x1 - x0 > 2 * l) g.drawImage(i, w - 2, 0, 1, H, x0 + l, y0, x1 - x0 - 2 * l, h); g.save(); g.translate(x0 + x1, 0); g.scale(-1, 1); g.drawImage(i, 0, 0, w - 2, H, x0, y0, l, h); g.restore(); };
window.Crece = { ancho, carga, sofa, palabra, tres, trae, lim, sua, mez, medio };
/* la escena: pared pintada, piso de madera, palabra, sofá y lo que llega después */
window.Sala = (cv, o = {}) => {
  const g = cv.getContext('2d', { alpha: false }); let W = 1, H = 1, piso = null, so = null, sp = null, gr = null;
  const S = { ya: false, mide(w, h) { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } W = w; H = h; g.imageSmoothingQuality = 'high'; } };
  const base = o.base || 'at/';
  S.carga = Promise.all([trae(base + (o.movil ? 'piso-m.webp' : 'piso.webp')), trae(base + 'so.png'), trae(base + 'sp.png'), trae(base + 'grano.webp')]).then(l => { [piso, so, sp, gr] = l; gr = g.createPattern(gr, 'repeat'); S.ya = true; });
  const col = (c, k = 1, a = 1) => `rgba(${c.map(v => Math.round(lim(v * k, 0, 255))).join(',')},${a})`;
  S.pinta = e => {
    const { z, cx, y } = e, X = v => cx + v * z, Y = v => y - v * z, yp = Math.round(Y(21)), an = ancho(e.n);
    /* pared con luz de ventana y su zócalo */
    g.globalAlpha = 1; g.fillStyle = col(e.pared); g.fillRect(0, 0, W, yp + 2);
    if (e.palabra !== '') { g.fillStyle = col(e.letra); palabra(g, e.palabra || 'Amplio', X(-an / 2), X(an / 2), Y(e.alto), e.cap * z); }
    const l = g.createRadialGradient(W * .36, yp - 190 * z, 0, W * .36, yp - 190 * z, Math.hypot(W * .72, 260 * z)); l.addColorStop(0, 'rgba(255,250,240,.20)'); l.addColorStop(.42, 'rgba(255,250,240,.05)'); l.addColorStop(.7, 'rgba(20,16,10,.05)'); l.addColorStop(1, 'rgba(20,16,10,.24)'); g.fillStyle = l; g.fillRect(0, 0, W, yp + 2);
    const zo = 7.6 * z; g.fillStyle = col(e.pared, 1.05); g.fillRect(0, yp - zo, W, zo); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(0, yp - zo, W, Math.max(1, .25 * z)); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, yp - zo - Math.max(1, .25 * z), W, Math.max(1, .25 * z));
    if (gr) { g.globalAlpha = .22; g.fillStyle = gr; g.fillRect(0, 0, W, yp); g.globalAlpha = 1; }
    if (piso) { const a = Math.min(X(-440), 0), b = Math.max(X(440), W); g.drawImage(piso, a, yp, b - a, Math.max(133 * z, H - yp)); } else { g.fillStyle = '#a18d75'; g.fillRect(0, yp, W, H - yp); }
    const f = g.createLinearGradient(0, yp, 0, H); f.addColorStop(0, 'rgba(24,16,8,.34)'); f.addColorStop(Math.min(.9, 7 * z / Math.max(1, H - yp)), 'rgba(24,16,8,.10)'); f.addColorStop(1, 'rgba(24,16,8,0)'); g.fillStyle = f; g.fillRect(0, yp, W, H - yp);
    (e.atras || []).forEach(c => cosa(c, X, Y, z));
    if (sp) tres(g, sp, X(-an / 2 - 30), X(an / 2 + 30), Y(118), 100 * z, 80 * z);
    if (so) tres(g, so, X(-an / 2 - 30), X(an / 2 + 30), Y(21), 45 * z, 80 * z);
    if (e.tela2 && e.cambio > 0) { const x = mez(X(-an / 2) - 8 * z, X(an / 2) + 8 * z, e.cambio); g.save(); g.beginPath(); g.rect(x, 0, W - x, H); g.clip(); sofa(g, e.tela, e.n, cx, y, z); g.restore(); g.save(); g.beginPath(); g.rect(0, 0, x, H); g.clip(); sofa(g, e.tela2, e.n, cx, y, z); g.restore(); } else sofa(g, e.tela, e.n, cx, y, z);
    (e.delante || []).forEach(c => cosa(c, X, Y, z));
  };
  const cosa = (c, X, Y, z) => { if (!c.i || c.o <= 0) return; g.globalAlpha = c.o ?? 1; g.drawImage(c.i, X(c.x), Y(c.y), c.w * z, c.h * z); g.globalAlpha = 1; };
  return S;
};
})();
