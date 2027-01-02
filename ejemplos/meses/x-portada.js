/* Portada de «Meses»: la cámara sale del ojo del bebé y se aleja hasta la cama completa. Fotos reales de una misma sesión. */
window.PORTADA = (() => {
const FW = 4000, FH = 6000, RA = Math.PI / 180;
const FOTO = {
  ojo: { a: [.745, .383], d: 2660, g: -30, o: [.455, .495] },
  cara: { a: [.5755, .3605], d: 1400, g: 9.6, o: [.403, .341] },
  torso: { a: [.554, .457], d: 813, g: .8 },
  cama: { a: [.533, .3368], d: 312, g: -.6 }
};
const sMin = (w, h, an) => { const c = Math.abs(Math.cos(an * RA)), s = Math.abs(Math.sin(an * RA)); return Math.max((w * c + h * s) / FW, (w * s + h * c) / FH); };
/* recorta la ventana para que la foto siempre cubra la pantalla */
const caja = (k, c, w, h, libre) => { const f = FOTO[k], an = c.r - f.g, s = libre ? c.z / f.d : Math.max(c.z / f.d, sMin(w, h, an)), co = Math.cos(an * RA), se = Math.sin(an * RA); let [px, py] = c.p, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  if (libre) return { s, an, px, py, co, se };
  for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) { const dx = (x - px) / s, dy = (y - py) / s, X = f.a[0] * FW + co * dx + se * dy, Y = f.a[1] * FH - se * dx + co * dy; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
  const ex = x0 < 0 ? -x0 : x1 > FW ? FW - x1 : 0, ey = y0 < 0 ? -y0 : y1 > FH ? FH - y1 : 0; px -= (co * ex - se * ey) * s; py -= (se * ex + co * ey) * s;
  return { s, an, px, py, co, se, v: [x0 + ex, y0 + ey, x1 + ex, y1 + ey] }; };
/* claves: t, foto, aumento sobre el mínimo, giro, punto de la foto que se ancla y dónde cae en pantalla */
const claves = (w, h, cab, rh = 0, t0 = 1) => { const ac = w > h * 1.05, u = h - cab, yf = rh ? (u - rh) / 2 / u - .015 : .47, K = ac
    ? [[0, 'ojo', 1.06, -30, 'o', .475, .285], [.07, 'ojo', 1.072, -28.5, 'o', .47, .295], [.235, 'ojo', 1.1, -14, 'o', .37, .46], [.47, 'cara', 1.03, 8, 'a', .54, .40], [.655, 'torso', 1.02, 1, 'a', .56, .37], [Math.min(.87, t0 - .03), 'cama', 1, -90, 'a', .336, .47], [Math.min(t0, .999), 'cama', 1, -90, 'a', .336, .47], [1, 'cama', 1, -90, 'a', .336, yf]]
    : [[0, 'ojo', 1.55, -30, 'o', .50, .25], [.07, 'ojo', 1.53, -28, 'o', .50, .26], [.24, 'ojo', 1.2, -14, 'o', .36, .38], [.49, 'cara', 1.04, 8, 'a', .54, .38], [.69, 'torso', 1.02, 1, 'a', .53, .44], [.88, 'cama', 1, -.6, 'a', .50, .337], [1, 'cama', 1, -.6, 'a', .50, .337]];
  return K.map(([t, k, m, r, q, x, y]) => { const f = FOTO[k], an = (r - f.g) * RA, s = m * sMin(w, h, r - f.g), o = f[q], dx = (f.a[0] - o[0]) * FW * s, dy = (f.a[1] - o[1]) * FH * s; return { t, k, z: s * f.d, r, p: [x * w + Math.cos(an) * dx - Math.sin(an) * dy, cab + y * u + Math.sin(an) * dx + Math.cos(an) * dy] }; }); };
const camara = (t, R) => { for (let i = 0; i < R.length - 1; i++) { const A = R[i], B = R[i + 1]; if (t <= B.t) { const u = Math.max(0, (t - A.t) / (B.t - A.t)); return { z: Math.exp(Math.log(A.z) * (1 - u) + Math.log(B.z) * u), r: A.r + (B.r - A.r) * u, p: [A.p[0] + (B.p[0] - A.p[0]) * u, A.p[1] + (B.p[1] - A.p[1]) * u], k: u < 1e-6 ? A.k : B.k }; } } const Z = R[R.length - 1]; return { z: Z.z, r: Z.r, p: Z.p, k: Z.k }; };

/* dónde cae en pantalla un punto de la última foto, con la cámara ya quieta */
const punto = (fx, fy, w, h, R) => { const b = caja('cama', camara(1, R), w, h), f = FOTO.cama, dx = (fx - f.a[0]) * FW, dy = (fy - f.a[1]) * FH; return [b.px + b.s * (b.co * dx - b.se * dy), b.py + b.s * (b.se * dx + b.co * dy)]; };
const REG = {"ojo-g":["ojo",0,1200,4000,4900],"cara-g":["cara",100,700,4000,3900],"torso-g":["torso",0,1380,4000,4520],"cama-g":["cama",0,0,4000,6000],"ojo-m":["ojo",450,600,3950,5720],"cara-m":["cara",100,0,4000,5800],"torso-m":["torso",0,0,4000,5950],"cama-m":["cama",0,0,4000,6000],"cara-d":["cara",430,1230,3440,3160],"cama-d":["cama",700,776,3656,3480],"ojo-b":["ojo",0,0,4000,6000],"cara-b":["cara",0,0,4000,6000],"torso-b":["torso",0,0,4000,6000],"cama-b":["cama",0,0,4000,6000]}
;
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sua = (a, b, x) => { const u = lim((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const carga = s => new Promise(r => { const i = new Image(); i.decoding = 'async'; i.src = s; (i.decode ? i.decode() : new Promise((a, b) => { i.onload = a; i.onerror = b; })).then(() => { if (!window.createImageBitmap) return r(i); createImageBitmap(i, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).then(r, () => r(i)); }, () => r(null)); });

const fila = (X, id, n) => { const p = X.P[id], c = p.colores[0]; return `<li data-pf="${n}"><a href="${X.url(p, c)}"><img src="img/${c.fotos[0]}-m.webp" alt="" width="60" height="60"><span>${p.n}<small>${X.sol(X.pre(p, c))}</small></span></a></li>`; };
const html = X => { const q = ['gorro', 'punto'].map(i => X.P[i]), tot = q.reduce((a, p) => a + X.pre(p, p.colores[0]), 0); return `<section class="po con-cab" aria-label="Portada"><div class="po-e"><canvas class="po-c" aria-hidden="true"></canvas>
<div class="po-t" data-po="h"><h1>Hecho para su piel.</h1><p>Pañales, ropa y sábanas, por meses.</p><div class="po-b"><button type="button" class="b" data-edad>Buscar por meses</button><a class="b b-l" href="#/c/panales">Ver pañales</a></div></div>
<div class="po-f" data-po="f"><div class="po-fi"><h2 class="sr">Lo que lleva puesto</h2><ul>${fila(X, 'gorro', 0)}${fila(X, 'punto', 1)}</ul><button type="button" class="b" data-junto>Agregar los dos, ${X.sol(tot)}</button></div></div>
<p class="po-n">Tienda y datos de ejemplo</p></div></section>`; };

const TOT = [4.3, 3.7]; // pantallas de recorrido: apaisado, vertical
const vive = (v, X) => {
  const { D } = X, $ = s => v.querySelector(s), sec = $('.po'), e = $('.po-e'), cv = $('.po-c'), cx = cv.getContext('2d', { alpha: false }), tx = $('[data-po="h"]'), fi = $('[data-po="f"]'), bj = $('[data-junto]');
  const FIL = !!window.FILMA || typeof window.FILMA_P === 'number';
  let W = 0, H = 0, DP = 1, REC = 1, R = null, mov = false, cab = 68, viva = true, dentro = true, sucio = 1, yy = -1, act = 'ojo', ant = null, mz = 1, foco = FIL ? 1 : 0, ult = '';
  const T = {}; // texturas: T.ojo, T.ojoB, T.ojoD
  const capa = (im, r) => cx.drawImage(im, r[0], r[1], r[2] - r[0], r[3] - r[1]);
  const pone = (c, k, libre) => { const b = caja(k, c, W, H, libre), s = b.s * DP; cx.setTransform(b.co * s, b.se * s, -b.se * s, b.co * s, 0, 0); const f = FOTO[k], ox = f.a[0] * FW, oy = f.a[1] * FH; cx.setTransform(b.co * s, b.se * s, -b.se * s, b.co * s, b.px * DP - (b.co * ox - b.se * oy) * s, b.py * DP - (b.se * ox + b.co * oy) * s); return b; };
  const dib = (c, k, al, des) => { const b = pone(c, k), base = T[k], bor = T[k + 'B'], det = T[k + 'D'], TD = [0, 0, FW, FH]; if (al <= 0) return;
    if (!base || des > .98) { if (bor) { cx.globalAlpha = al; capa(bor, TD); } cx.globalAlpha = 1; return; }
    cx.globalAlpha = al; capa(base.im, base.r);
    if (det) { const z = lim((b.s * DP / base.e - .95) / .3); if (z > 0) { cx.globalAlpha = al * z; capa(det.im, det.r); } }
    if (des > .004 && bor) { cx.globalAlpha = al * des; capa(bor, TD); } cx.globalAlpha = 1; };
  /* en cada cambio, la foto de cerca se encoge encima de la de lejos con la cara en el mismo sitio, y sus bordes se pierden */
  const ORD = { ojo: 0, cara: 1, torso: 2, cama: 3 };
  const pluma = (im, r) => { const w = Math.round((im.width || im.naturalWidth) * .6), h = Math.round((im.height || im.naturalHeight) * .6), o = document.createElement('canvas'), q = o.getContext('2d'); o.width = w; o.height = h; q.imageSmoothingQuality = 'high'; q.drawImage(im, 0, 0, w, h); q.globalCompositeOperation = 'destination-in';
    for (const [x, y] of [[w, 0], [0, h]]) { const d = q.createLinearGradient(0, 0, x, y); for (const [p, a] of [[0, 0], [.04, .1], [.12, .8], [.17, 1], [.83, 1], [.88, .8], [.96, .1], [1, 0]]) d.addColorStop(p, `rgba(0,0,0,${a})`); q.fillStyle = d; q.fillRect(0, 0, w, h); } return { im: o, r }; };
  const encima = (c, k, al) => { if (al <= 0) return; pone(c, k, 1); cx.globalAlpha = al; capa(T[k + 'P'].im, T[k + 'P'].r); cx.globalAlpha = 1; };
  const pon = (n, a, dy = 0) => { n.style.opacity = a < .004 ? 0 : a > .996 ? 1 : a.toFixed(3); n.style.visibility = a < .02 ? 'hidden' : 'visible'; n.style.transform = dy ? `translate3d(0,${dy.toFixed(1)}px,0)` : ''; n.inert = a < .5; };
  const mide = () => { W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; mov = !(W > H * 1.05); cab = W < 900 || H < 520 ? 56 : 68; sec.classList.toggle('mov', mov); sec.classList.toggle('corta', !mov && H < 520);
    REC = Math.round(H * TOT[mov ? 1 : 0]); sec.style.height = H + REC + 'px'; const d = devicePixelRatio || 1; DP = FIL ? Math.min(d, 4) : Math.min(d, 2, Math.sqrt(5.2e6 / (W * H))); cv.width = Math.round(W * DP); cv.height = Math.round(H * DP); const rh = mov || H < 520 || W < H * 1.5 ? 0 : window.REGLA?.alto?.() || 0, t0 = 1 - rh / REC; R = claves(W, H, cab, rh, t0); R.t0 = rh ? t0 : 2; sucio = 1; window.REGLA?.acomoda?.(rh); };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(-sec.getBoundingClientRect().top / REC);
  const paso = (dt, t) => { const c = camara(t, R); let va = false;
    if (c.k !== act) { ant = act; act = c.k; mz = 0; }
    if (mz < 1) { mz = Math.min(1, mz + dt / .42); va = mz < 1; }
    if (foco < 1 && T.ojo) { foco = Math.min(1, foco + dt / 1.1); va = va || foco < 1; }
    const u = mz * mz * (3 - 2 * mz), des = Math.sin(Math.PI * Math.min(1, mz)) * .9, en = 1 - foco * foco * (3 - 2 * foco);
    cx.globalAlpha = 1; cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = 'high';
    const cer = ant && ORD[ant] < ORD[act] ? ant : act, lej = cer === ant ? act : ant;
    if (mz < 1 && ant && T[cer + 'P'] && T[lej]) { dib(c, lej, 1, 0); encima(c, cer, cer === ant ? 1 - u : u); } else if (mz < 1 && ant) { dib(c, ant, 1, des); dib(c, act, u, des); } else dib(c, act, 1, act === 'ojo' ? en : 0);
    /* textos */
    const sal = mov ? [.075, .16] : [.08, .17], a = 1 - sua(sal[0], sal[1], t); pon(tx, a, -(1 - a) * 26);
    const g0 = mov ? .44 : .42, g1 = mov ? .62 : .60, g2 = mov ? .86 : .85; pon(fi, sua(g0, g0 + .035, t) * (1 - sua(R.t0 - .012, R.t0 + .018, t)), (1 - sua(g0, g0 + .035, t)) * 18);
    const est = (t > g1 ? 2 : 1) + (t > g2 ? 2 : 0) + ''; if (est !== ult) { ult = est; fi.classList.toggle('dos', t > g1); fi.classList.toggle('fin', t > g2); }
    return va; };
  /* carga: primero el ojo; lo demás después, en orden de aparición */
  const g = () => mov || W * DP < 1000 ? '-m' : '-g';
  const mete = (k, n, suf) => carga(`at/${n}.webp`).then(im => { if (!viva || !im) return; const r = REG[n].slice(1); T[k + suf] = suf === 'B' ? im : { im, r, e: (im.width || im.naturalWidth) / (r[2] - r[0]) }; if (suf === '' && k !== 'cama') T[k + 'P'] = pluma(im, r); if (suf === 'D' || suf === '') { cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = .002; cx.drawImage(im, 0, 0, 1, 1); cx.globalAlpha = 1; } sucio = 1; });
  mide(); const q = g();
  Promise.all(['ojo', 'cara', 'torso', 'cama'].map(k => mete(k, k + '-b', 'B'))).then(() => mete('ojo', 'ojo' + q, '')).then(async () => { cv.classList.add('ya'); for (const k of ['cara', 'torso', 'cama']) { if (!viva) return; await mete(k, k + q, ''); } if (q === '-g') for (const k of ['cara', 'cama']) { if (!viva) return; await mete(k, k + '-d', 'D'); } sec.dataset.lista = '1'; });
  paso(0, leer());
  X.cuadro((t, dt) => { if (window.FILMA_R) sucio = 1; const y = leer(), m = Math.abs(y - yy) > 1e-5; if (!sucio && (!m || !dentro)) return; yy = y; sucio = 0; if (paso(Math.min(.05, dt || .016), y)) sucio = 1; });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '60px');
  $('[data-edad]').onclick = () => window.REGLA?.ve(); bj.onclick = () => { for (const i of ['gorro', 'punto']) { const p = X.P[i]; X.agrega(p.id, p.colores[0].k, X.T.talla0?.(p) || p.tallas[0], 1, null, i === 'gorro'); } };
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) mide(); });
  X.alSalir(() => { viva = false; removeEventListener('resize', re); for (const k in T) (T[k].im || T[k]).close?.(); });
  return { mide, punto: (x, y) => punto(x, y, W, H, R), get act() { return act; }, get R() { return R; }, get mov() { return mov; }, get W() { return W; } };
};
return { html, vive, camara, claves, caja, TOT };
})();
