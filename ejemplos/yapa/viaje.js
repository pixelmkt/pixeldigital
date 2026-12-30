/* viaje.js: el home avanza de costado. Una lata real gira en el centro, cada mundo entra detrás de un chorro de agua real,
   la etiqueta se abre como una hoja y las seis latas caen al hielo. Todo se dibuja con fotos, sin 3D. */
(() => {
'use strict';
const { G, A } = window.MED, D = document, TAU = Math.PI * 2;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t, sua = t => { t = lim(t); return t * t * (3 - 2 * t); };
const corre = t => { t = lim(t); return mez(t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, sua(t), .45); };
const K = ['maracuya', 'fresa', 'limon', 'arandano', 'naranja'];

/* ---------- fotos ---------- */
const C = {};
function im(n) { if (C[n]) return C[n]; const i = new Image(), o = C[n] = { ok: false, b: i }; i.decoding = 'async'; o.p = new Promise(r => { i.onload = async () => { try { o.b = await createImageBitmap(i); } catch { o.b = i; } o.w = i.naturalWidth; o.h = i.naturalHeight; o.ok = true; r(o); }; i.onerror = () => r(o); }); i.src = n + '.webp'; return o; }
const agua = () => { for (let i = 1; i <= A.n; i++) im('a/' + String(i).padStart(2, '0')); };

/* ---------- la lata: la etiqueta se enrolla en tiras sobre la foto real ---------- */
const nt = G.t.length - 1, alto0 = G.b[nt / 2] - G.t[nt / 2];
function rollo(x, t, cx, y0, k, giro) {
  const R = G.R * k, W = t.width, H = t.height, N = lim(Math.round(R * 1.15), 22, 128); let s0 = -1;
  for (let i = 1; i <= N; i++) {
    const a = -Math.PI / 2 + Math.PI * i / N, s1 = Math.sin(a), q = ((s0 + s1) / 2 + 1) / 2 * nt, j = Math.min(nt - 1, q | 0), f = q - j, T = mez(G.t[j], G.t[j + 1], f), B = mez(G.b[j], G.b[j + 1], f), sw = W / (2 * N);
    let u = (a - Math.PI / (2 * N)) / TAU + .5 + giro; u -= Math.floor(u); x.drawImage(t, lim(u * W - sw / 2, 0, W - sw), 0, sw, H, cx + s0 * R * .995, y0 + T * k, (s1 - s0) * R * .995 + .6, (B - T) * k); s0 = s1;
  }
}
/* corta: funcion que traza la zona donde ya manda la etiqueta nueva */
function lata(x, e, cx, cy, alto, giro, e2, corta) {
  const c = im('img/capa'); if (!c.ok || !e?.ok) return; const k = alto / G.h, y0 = cy - alto / 2; rollo(x, e.b, cx, y0, k, giro);
  if (e2?.ok) { x.save(); corta(x); x.clip(); rollo(x, e2.b, cx, y0, k, giro); x.restore(); }
  x.drawImage(c.b, cx - G.cx * k, y0, G.w * k, alto);
}
const sombra = (x, cx, cy, alto, a = .5) => { const s = im('img/sombra'); if (!s.ok) return; const w = alto * 860 / G.h, h = alto * 1678 / G.h; x.globalAlpha = a; x.drawImage(s.b, cx - w / 2, cy - h / 2, w, h); x.globalAlpha = 1; };

/* ---------- la etiqueta se abre: el cilindro gana radio hasta quedar plano ---------- */
function hoja(x, e, e2, cx, cy, alto, k, hs, xs, ys) {
  if (!e?.ok) return; const k0 = alto / G.h, q = sua(k), hL = alto0 * k0, h = mez(hL, hs, q), esc = h / hL, R = G.R * k0 * esc, kap = (1 - lim(k)) ** 1.7 / R, W = e.b.width, H = e.b.height, L = h * mez(TAU * G.R / alto0, W / H, q), N = 150, ox = mez(cx, xs, q), oy = mez(cy - alto / 2 + G.t[nt / 2] * k0, ys - h / 2, q), et = .152, eb = .335, P = Math.PI / 2 * .999;
  const X = s => kap > 1e-6 ? Math.sin(lim(s * kap, -P, P)) / kap : s, F = [];
  for (let i = 0; i < N; i++) { const s0 = -L / 2 + L * i / N, s1 = s0 + L / N, f = (s0 + s1) / 2 * kap; if (Math.abs(f) > P) continue; const a = X(s0), b = X(s1), c = kap > 1e-6 ? (Math.cos(f) - 1) / kap : 0; F.push([ox + a, oy + et * c, b - a, h + (eb - et) * c, f, i]); }
  if (k > .25 && F.length) { const u = F.at(-1); x.save(); x.shadowColor = `rgba(20,8,48,${(.44 * lim((k - .25) * 2.5)).toFixed(3)})`; x.shadowBlur = 46 * k; x.shadowOffsetY = 26 * k; x.fillStyle = '#07543B'; x.beginPath(); x.moveTo(F[0][0] + 2, F[0][1] + 4); for (const [a, y] of F) x.lineTo(a, y + 4); x.lineTo(u[0] + u[2] - 2, u[1] + 4); for (let i = F.length; i--;) x.lineTo(F[i][0] + F[i][2] - 1, F[i][1] + F[i][3] - 4); x.closePath(); x.fill(); x.restore(); }
  for (const [a, y, w, hh, f, i] of F) { x.drawImage(e.b, W * i / N, 0, W / N, H, a, y, w + .7, hh); if (e2?.ok && k > 0) { x.globalAlpha = lim(k * 5); x.drawImage(e2.b, e2.b.width * i / N, 0, e2.b.width / N, e2.b.height, a, y, w + .7, hh); x.globalAlpha = 1; } }
  if (k < 1) for (const [a, y, w, hh, f] of F) { const o = .74 * (1 - Math.cos(f)) ** 1.25; if (o > .01) { x.fillStyle = `rgba(14,4,30,${o.toFixed(3)})`; x.fillRect(a, y, w + .4, hh); } const g = .42 * Math.exp(-(((f + .72) / .10) ** 2)) + .18 * Math.exp(-(((f - .86) / .07) ** 2)); if (g > .02) { x.fillStyle = `rgba(255,255,255,${(g * (1 - k * .8)).toFixed(3)})`; x.fillRect(a, y, w + .4, hh); } }
}

/* ---------- pared a pantalla completa ---------- */
function pared(x, o, X, Y, W, H, z = 1) { if (!o?.ok) return false; const e = Math.max(W / o.w, H / o.h) * z, w = o.w * e, h = o.h * e; x.drawImage(o.b, X + (W - w) / 2, Y + (H - h) / 2, w, h); return true; }

/* ---------- mundos: color de espera y fruta que vuela ----------
   [foto, x, y, tamaño, velocidad, giro, vuelta, capa] ancho / [x, y, tamaño] celular. capa 0 detras de la lata, 1 delante */
const COL = { maracuya: '#F5B912', fresa: '#C81B2C', limon: '#3E7A35', arandano: '#22365F', naranja: '#EE8A12', hielo: '#9CCFD8' };
const FR = {
  maracuya: [['f-mara1', .408, .13, .22, .86, -20, 60, 0, 0.13, 0.345, 0.14], ['f-mara2', .640, .905, .34, 1.35, 12, -70, 1, 0.885, 0.665, 0.165], ['d-mara2', .985, .055, .46, 1.75, 30, 90, 1, 1.06, 0.415, 0.19], ['d-mara1', .02, .985, .58, 2.0, -15, 80, 1, -0.06, 0.545, 0.21]],
  fresa: [['f-fresa3', .596, .15, .20, .86, 24, 70, 0, 0.86, 0.335, 0.12], ['f-fresa1', .392, .87, .32, 1.35, -8, -60, 1, 0.115, 0.66, 0.165], ['f-fresa2', .615, .90, .24, 1.5, 160, 90, 1, 0.9, 0.685, 0.12], ['d-fresa4', .0, .08, .46, 1.8, -40, 80, 1, -0.07, 0.42, 0.19], ['d-fresa2', .99, .98, .52, 2.05, 20, -80, 1, 1.07, 0.53, 0.22]],
  limon: [['f-limar1', .405, .16, .25, .86, 0, 90, 0, 0.13, 0.345, 0.145], ['f-lima1', .645, .91, .33, 1.35, -14, -60, 1, 0.885, 0.665, 0.165], ['f-lima2', .392, .90, .22, 1.5, 40, 100, 1, 0.09, 0.68, 0.11], ['d-limar3', .99, .05, .48, 1.75, 0, 90, 1, 1.07, 0.42, 0.2], ['d-lima2', .01, .99, .5, 2.05, 20, 80, 1, -0.07, 0.53, 0.21]],
  arandano: [['f-aran2', .594, .15, .19, .86, 0, 50, 0, 0.87, 0.345, 0.115], ['f-aran1', .392, .885, .32, 1.35, -10, -50, 1, 0.11, 0.665, 0.16], ['f-aran3', .610, .92, .21, 1.5, 30, 70, 1, 0.905, 0.69, 0.11], ['d-aran1', .99, .97, .56, 2.0, 0, 60, 1, 1.07, 0.53, 0.23], ['d-aran3', .01, .06, .42, 1.75, 0, 60, 1, -0.07, 0.42, 0.2]],
  naranja: [['f-naran2', .406, .15, .24, .86, 0, 90, 0, 0.13, 0.345, 0.145], ['f-naran', .645, .905, .35, 1.35, 10, -80, 1, 0.885, 0.665, 0.17], ['f-nara1', .397, .92, .21, 1.5, 0, 90, 1, 0.09, 0.685, 0.11], ['d-nara1', .99, .05, .48, 1.75, 0, 90, 1, 1.07, 0.42, 0.2], ['d-naran', .01, .985, .56, 2.05, 0, 90, 1, -0.07, 0.53, 0.22]]
};

/* ---------- tiempo del recorrido, en pantallas ---------- */
const TW = 1.18, TQ = .40, S1 = K.length * TW, EA = .85, EB = .55, EC = .5, S2 = S1 + EA + EB + EC, SX = 1.1, SF = .35, LARGO = S2 + SX + SF;
const P = s => { if (s >= S1) return K.length; const i = Math.floor(s / TW), q = s / TW - i, z = TQ / TW; return i + (q < z ? .045 * q / z : .045 + .955 * corre((q - z) / (1 - z))); };
const cae = q => { q = lim(q); const n = 7.5625, d = 2.75; return q < 1 / d ? n * q * q : q < 2 / d ? n * (q -= 1.5 / d) * q + .75 : q < 2.5 / d ? n * (q -= 2.25 / d) * q + .9375 : n * (q -= 2.625 / d) * q + .984375; };

/* ---------- el escenario ---------- */
function monta(pin, o) {
  const ca = pin.querySelector('.via-a'), cb = pin.querySelector('.via-b'), xa = ca.getContext('2d'), xb = cb.getContext('2d'), mus = [...pin.querySelectorAll('.mu')], M = { six: [0, 1, 2, 3, 4, 0], gs: [0, 0, 0, 0, 0, 0] };
  let W = 0, H = 0, d = 1, tall = false, vivo = true, id = 0, s0 = -1, vel = 0, inc = 0, t0 = 0, salto = 0, quien = -1, etapa = '', ranuras = [];
  const sf = () => (tall ? '-m' : ''), pa = i => im('img/p-' + (i < K.length ? K[i] : 'hielo') + sf());
  function mide() {
    const r = pin.getBoundingClientRect(); W = r.width; H = r.height; tall = W / H < .82; const D2 = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H))); d = Math.max(1, D2); [[ca, Math.min(d, 1.25)], [cb, d]].forEach(([c, e]) => { c.width = Math.round(W * e); c.height = Math.round(H * e); c.e = e; }); s0 = -1;
    /* sitio de la lata y de las seis ranuras */
    const top = o.techo(), baja = W > H && H < 480; M.top = top; M.cx = W / 2; M.alto = tall ? Math.min(H * (H < 620 ? .46 : .53), W * 1.15) : baja ? H * .80 : Math.min(H * .86, W * .46); M.cy = tall ? top + (H - top) * (H < 620 ? .45 : H < 700 ? .46 : .47) : baja ? top * .35 + H * .5 : H * .5 + top * .28; M.baja = baja; pin.dataset.f = tall ? 'alta' : baja ? 'baja' : 'ancha';
    ranuras = []; const h6 = tall ? Math.min(H * .285, W * .60) : baja ? H * .50 : Math.min(H * .50, W * .285), w6 = h6 * 2 * G.R / G.h;
    for (let j = 0; j < 6; j++) { const f = tall ? j / 3 | 0 : 0, c = tall ? j % 3 : j, n = tall ? 3 : 6, paso = tall ? Math.min(W * .30, w6 * 1.30) : Math.min((W * .92) / 6, w6 * 1.24); ranuras.push({ x: W / 2 + (c - (n - 1) / 2) * paso, y: tall ? H * (f ? .625 : .395) + (H - 740) * .02 : baja ? H * .56 : H * .53, h: h6, w: w6, f, g: [-3, 2, -1.5, 2.5, -2, 4][j] }); }
    o.alMedir?.(ranuras, { W, H, tall, baja });
  }
  /* borde entre mundos: sale de la forma del chorro en ese cuadro */
  function borde(f) { const q = lim((f - .02) / .96) * (A.n - 1), i = Math.min(A.n - 2, q | 0), t = q - i, Hj = H * 1.14, xb = mez(W * 1.16, -W * .16, f), y0 = (H - Hj) / 2; return { xb, i: Math.round(q), Hj, y0, p: A.b[i].map((v, j) => [xb + mez(v, A.b[i + 1][j], t) * Hj, y0 + Hj * j / 12]) }; }
  const traza = (x, b) => { const p = b.p; x.beginPath(); x.moveTo(p[0][0], -20); p.forEach(([a, y], i) => { if (!i) return x.lineTo(a, y); const [m, n] = p[i - 1]; x.quadraticCurveTo(m, n, (a + m) / 2, (y + n) / 2); }); x.lineTo(p[12][0], H + 20); x.lineTo(W * 2, H + 20); x.lineTo(W * 2, -20); x.closePath(); };
  function frutas(x, p, i, capa, ent) { const l = FR[K[i]]; if (!l) return; const z = (i - p) * W; for (const a of l) { if (a[7] !== capa) continue; const m = im('img/' + a[0]); if (!m.ok) continue; const [fx, fy, sz] = tall ? [a[8], a[9], a[10] * 1.05] : [a[1], a[2], a[3]], S = sz * H, X = W * fx + z * a[4] + (1 - ent) * (fx - .5) * W * 1.6, Y = H * fy + (1 - ent) * (fy - .4) * H * 1.3; if (X < -S || X > W + S) continue; const e = S / Math.max(m.w, m.h); x.save(); x.translate(X, Y); x.rotate((a[5] + (i - p) * a[6] * 1.7 + (1 - ent) * 120) * Math.PI / 180); x.drawImage(m.b, -m.w * e / 2, -m.h * e / 2, m.w * e, m.h * e); x.restore(); } }

  function pinta(t) {
    id = requestAnimationFrame(pinta); const r = pin.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; if (!W || Math.abs(r.width - W) > .5 || Math.abs(r.height - H) > .5) mide();
    const s = lim(o.donde(), 0, LARGO), p = P(s), i = Math.min(K.length, Math.floor(p)), f = p - i; if (s0 < 0) s0 = p; vel += ((p - s0) * 60 - vel) * .18; s0 = p; inc += (lim(-vel * 9, -13, 13) - inc) * .12;
    if (!t0 && im('img/capa').ok && pa(i).ok && im('img/e-' + K[Math.min(i, 4)]).ok) t0 = t; const en = t0 ? lim((t - t0) / 1150) : 0, ent = 1 - (1 - en) ** 3, hop = salto ? lim((t - salto) / 760) : 1; if (hop >= 1) salto = 0;
    /* precarga de lo que viene */
    [i, i + 1].forEach(j => { if (j <= K.length) pa(j); if (j < K.length) { im('img/e-' + K[j]); FR[K[j]].forEach(a => im('img/' + a[0])); } });
    if (i >= 3) ['img/hielo-f', 'img/e-plata', 'img/s-' + K[4]].forEach(im);
    const b = f > 0 && f < 1 ? borde(f) : null, ab = lim((s - S1) / EA), ce = lim((s - S1 - EA - EB) / EC), k = s <= S1 ? 0 : ab < 1 ? ab : 1 - ce, sx = lim((s - S2) / SX, 0, 1.4);

    /* fondo */
    xa.setTransform(ca.e, 0, 0, ca.e, 0, 0); const wm = W * 1.36, dx = j => (j - p) * W - W * .18; xa.fillStyle = COL[K[i]] || COL.hielo; xa.fillRect(0, 0, W, H); pared(xa, pa(i), dx(i), 0, wm, H, i === K.length ? 1 + (s - S1) * .035 : 1);
    if (b) { xa.save(); traza(xa, b); xa.clip(); xa.fillStyle = COL[K[i + 1]] || COL.hielo; xa.fillRect(0, 0, W, H); pared(xa, pa(i + 1), dx(i + 1), 0, wm, H); xa.restore(); }
    const flota = Math.sin(t / 900) * H * .005, cx = M.cx, cy = M.cy + flota - (1 - ent) * H * 1.05 - Math.sin(hop * Math.PI) * H * .07 * (hop < 1 ? 1 : 0), giro = p + (1 - ent) * 1.35 + (hop < 1 ? sua(hop) : 0) + Math.sin(t / 1700) * .012, esc = 1 + .05 * Math.sin(lim(f) * Math.PI);
    if (k < .02 && !sx) sombra(xa, cx + H * .035, cy + H * .055, M.alto * esc, .46 * ent);
    if (i < K.length) { frutas(xa, p, i, 0, ent); if (i + 1 < K.length) frutas(xa, p, i + 1, 0, 1); }

    /* frente */
    xb.setTransform(cb.e, 0, 0, cb.e, 0, 0); xb.clearRect(0, 0, W, H); const e1 = im('img/e-' + K[Math.min(i, 4)]), e2 = i + 1 < K.length ? im('img/e-' + K[i + 1]) : null;
    if (!sx) {
      if (k > 0) {
        const pl = im('img/e-plata'), q = sua(k), hx = tall ? cx : mez(cx, W * .635, q), hy = tall ? M.top + (H - M.top) * .40 : M.baja ? H * .54 : M.cy, hs = tall ? Math.min(W * .93 / 1.458, H * .42) : M.baja ? H * .74 : Math.min(H * .72, W * .40); sombra(xb, hx + H * .03, cy + H * .05, M.alto, .42); lata(xb, pl, hx, cy, M.alto, 0);
        if (k < .1) { xb.globalAlpha = 1 - k / .1; lata(xb, e1, cx, cy, M.alto, 0); } xb.globalAlpha = lim(k / .06); hoja(xb, e1, im('img/s-' + K[4]), cx, cy, M.alto, k, hs, hx, hy); xb.globalAlpha = 1;
      } else { xb.save(); xb.translate(cx, cy); xb.rotate(inc * Math.PI / 180 + (1 - ent) * .5); xb.translate(-cx, -cy); if (t0) { const ro = inc * Math.PI / 180, co = Math.cos(-ro), si = Math.sin(-ro); lata(xb, e1, cx, cy, M.alto * esc, giro, b && e2, x => { x.beginPath(); b.p.forEach(([a, y], j) => { const X = a - cx, Y = y - cy, u = cx + X * co - Y * si, v = cy + X * si + Y * co; j ? x.lineTo(u, v) : x.moveTo(u, v - 60); }); x.lineTo(W * 2, H * 1.6); x.lineTo(W * 2, -H * .6); x.closePath(); }); } xb.restore(); }
    } else { const hf = im('img/hielo-f'), fila = f => { if (!hf.ok) return; const w = Math.max(W * 1.1, 900), h = w * .217, r = ranuras[f * 3], su = sua(sx * 2.2), y = r.y + r.h * .425 - h * .19 + (1 - su) * h * 1.2; const e = f % 2; xb.save(); if (e) { xb.translate(W, 0); xb.scale(-1, 1); } xb.drawImage(hf.b, (W - w) / 2, y, w, h); xb.restore(); if (f === (tall ? 1 : 0)) { const o = pa(K.length); if (o.ok) { xb.save(); xb.beginPath(); xb.rect(0, y + h - 2, W, H); xb.clip(); pared(xb, o, 0, y + h * .5, W, H); xb.restore(); } } };
      let n = 0; for (let j = 0; j < 6; j++) { const r = ranuras[j], c = j === 4, q = c ? lim(sx / .30) : lim((sx - .16 - n++ * .105) / .30), g = M.gs[j], dif = c && M.six[j] !== 4, e = im('img/e-' + K[dif && q < .5 ? 4 : M.six[j]]); let X, Y, h, a; if (c) { const z = sua(q); X = mez(cx, r.x, z); Y = mez(cy, r.y, z); h = mez(M.alto, r.h, z); a = r.g * z; } else { X = r.x; Y = r.y - (1 - cae(q)) * H * 1.05; h = r.h; a = r.g + (1 - q) * 26 * (j % 2 ? 1 : -1); } if (c || q > 0) { sombra(xb, X + h * .04, Y + h * .05, h, .34); xb.save(); xb.translate(X, Y + h / 2); xb.rotate(a * Math.PI / 180); xb.translate(-X, -Y - h / 2); lata(xb, e, X, Y, h, g + (c ? (dif ? sua(q) : 0) : (1 - q) * 1.2)); xb.restore(); } if (tall && j === 2) fila(0); }
      fila(tall ? 1 : 0); }
    if (i < K.length) { frutas(xb, p, i, 1, ent); if (i + 1 < K.length) frutas(xb, p, i + 1, 1, 1); }
    if (b) { const a = im('a/' + String(b.i + 1).padStart(2, '0')); if (a.ok) { const w = b.Hj * a.w / a.h; xb.globalAlpha = lim(Math.min(f * 14, (1 - f) * 14)); xb.drawImage(a.b, b.xb - A.anc[b.i] * w, b.y0, w, b.Hj); xb.globalAlpha = 1; } }

    /* calcomanias: viajan pegadas a su fruta */
    mus.forEach((m, j) => { const z = j - p, v = Math.abs(z) < 1.02 && s < S1 + .3; m.style.visibility = v ? '' : 'hidden'; if (v) m.style.transform = `translate3d(${(z * W).toFixed(1)}px,0,0)`; m.classList.toggle('on', z < .46 && en > .35); });
    const q = Math.min(K.length, Math.round(p)), et = s < S1 - .02 ? 'sabor' : s < S2 - .06 ? 'hoja' : 'six'; if (q !== quien || et !== etapa) { quien = q; etapa = et; o.alPaso?.(q, et); } o.alMover?.({ s, p, k, sx });
  }
  const v = () => { W = 0; }; addEventListener('resize', v); im('img/capa'); im('img/sombra'); agua(); id = requestAnimationFrame(pinta);
  return Object.assign(M, { quita() { vivo = false; cancelAnimationFrame(id); removeEventListener('resize', v); }, salta() { if (!salto) salto = performance.now(); },
    /* cada lata de la caja gira y cambia de sabor a media vuelta */
    cambia(j, k) { const a = performance.now(), de = M.gs[j]; M.id ||= {}; const mio = M.id[j] = {}; let hecho = false; const g = t => { if (!vivo || M.id[j] !== mio) return; const q = lim((t - a) / 620); M.gs[j] = de + sua(q); if (q > .5 && !hecho) { hecho = true; M.six[j] = k; } if (q < 1) requestAnimationFrame(g); else M.gs[j] = 0; }; requestAnimationFrame(g); } });
}
window.Viaje = { monta, lata, hoja, sombra, pared, im, K, LARGO, S1, S2, SX, EA, EB, TW, P, G, FR, COL, sua, mez, lim, corre };
})();
