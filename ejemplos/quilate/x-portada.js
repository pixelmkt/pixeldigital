/* x-portada.js: una lupa de joyero recorre seis anillos puestos en una mano real y, al final, se abre y se ven los seis */
window.PORTADA = (() => {
const lim = (v, a, b) => Math.min(b, Math.max(a, v)), sua = (a, b, v) => { v = lim((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, mez = (a, b, k) => a + (b - a) * k;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, B = [.10, .08, .64, .44], AL = 1.25, CX = .38, CY = .298;
/* piedra, centro en la foto (en partes del ancho y del alto), medio ancho, lo que se dice, lado de su etiqueta */
const PI = [
  ['tanzanita', .353, .368, .041, 'Azul o violeta, según cómo le dé la luz.', 'i'],
  ['granate', .429, .337, .034, 'Lleva un brillante en el centro. A simple vista se te pasa.', 'd'],
  ['kunzita', .366, .296, .036, 'Un rosado muy claro. Guárdala lejos del sol y no lo pierde.', 'i'],
  ['verde', .411, .261, .028, 'Verde de bosque. En la sombra se ve casi negra.', 'd'],
  ['citrino', .328, .243, .031, 'Del color de la miel, y la más liviana de precio.', 'i'],
  ['rodolita', .392, .219, .037, 'Un granate que tira a frambuesa.', 'd']];
const QUI = .3, PAS = .45, ABR = .7, FIN = .5, TOT = QUI + PAS * 6 + ABR + FIN;   /* en altos de pantalla */
const html = X => { const p = X.P.bisel, c = k => p.colores.find(x => x.k === k), pr = k => X.sol(X.pre(p, c(k)));
  return `<section class="po con-cab" aria-label="Portada"><div class="po-e"><img class="po-i" src="at/mano-m.webp" alt="Una mano con seis anillos de oro, cada uno con una piedra distinta" width="1000" height="1250"><canvas class="po-c" aria-hidden="true"></canvas>
<div class="po-t" data-po="h"><h1>Míralas de cerca</h1><p>Oro de 18&nbsp;quilates y piedras de color. Pasa la lupa por cada una.</p><div class="po-ac"><a class="b" href="#/c/anillos">Ver anillos</a><button class="b b2" data-asesor>Preguntar a Nora</button></div></div>
${PI.map(([k, , , , t], i) => `<div class="po-t po-p" data-po="${i}"><h2>${c(k).n}</h2><p class="po-v"><b>${pr(k)}</b><span>${c(k).mm}</span></p><p>${t}</p><div class="po-ac"><a class="b" href="#/p/bisel/${k}">Ver este anillo</a></div></div>`).join('')}
<div class="po-f"><h2>El mismo anillo, <br>seis piedras</h2>${PI.map(([k, x, y], i) => `<a class="po-g" data-g="${i}" href="#/p/bisel/${k}"><i class="po-m" style="--x:${((x - B[0]) / B[2] * 100).toFixed(1)}%;--y:${((y - B[1]) / B[3] * 100).toFixed(1)}%"></i><span>${c(k).n.replace(' con brillante', '').replace(' verde', '<i> verde</i>')}</span><b>${pr(k)}</b></a><i class="po-l" data-l="${i}"></i>`).join('')}</div>
<p class="po-n">Tienda y datos de ejemplo</p></div></section>`; };

const vive = (v, X) => {
  const { D } = X, $ = s => v.querySelector(s), $$ = s => [...v.querySelectorAll(s)], sec = $('.po'), e = $('.po-e'), cv = $('.po-c'), im = $('.po-i'), ca = $('.po-f'), ht = ca.querySelector('h2');
  const tx = $$('[data-po]'), ga = $$('.po-g'), li = $$('.po-l'), L = window.LUPA.crea(cv, { fondo: 1 }); let viva = true, listo = false, W = 1, H = 1, REC = 1, g = {}, sucio = 1, dentro = true, yy = -1, ms = null, lx = null, ly = null, tE = -1, giro = 0, visto = [];
  const mide = () => {
    W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; const mov = W < 900 && H > W * .98, corta = !mov && H < 520, cab = W < 900 || H < 520 ? 56 : 64, lado = corta && W < 720;
    sec.classList.toggle('mov', mov); sec.classList.toggle('corta', corta); sec.classList.toggle('lado', lado); REC = Math.round(H * TOT); sec.style.height = H + REC + 'px';
    const dpr = devicePixelRatio || 1, k = typeof window.FILMA_P === 'number' || window.FILMA ? Math.min(dpr, 5) : Math.min(dpr, 2, Math.sqrt(4.4e6 / (W * H))); L.mide(W, H, k);
    if (mov) { const th = Math.max(...tx.map(x => x.offsetHeight)), t0 = cab + Math.min(22, H * .02) + th, li0 = H - t0 - 34, r0 = Math.min(W * .235, li0 * .235), r1 = Math.min(W * .34, li0 * .335), w0 = Math.min(W * 1.5, li0 * 1.55), w1 = w0 * 1.28, ge = ht.offsetHeight + Math.ceil(ga.length / (W > 560 ? 3 : 2)) * (ga[0].offsetHeight + 8) + 62;
      g = { mov, cab, w0, w1, c0: [W * .5, t0 + r0 * 1.34 + 6 - .07 * AL * w0 + Math.max(0, li0 - r0 * 2.9) * .34], c1: [W * .5, t0 + r1 * 1.34 + 6 + Math.max(0, li0 - r1 * 2.7) * .46], r0, r1, si: [.6, .72], z0: 2.5, z1: 2.9, cf: [W / 2, cab + (H - cab - ge) / 2 + 4], wf: Math.min(W * .88 / .225, (H - cab - ge) * .94 / .29), ge }; }
    else { const w0 = lim(W * .56, H * .96, H * 1.16), w1 = w0 * 1.34, r0 = lim(W * .108, H * .165, H * .225), r1 = Math.min(H * .28, W * .165), x = lado ? .74 : W < 1100 ? .715 : .695;
      g = { mov, cab, w0, w1, c0: [W * x, cab + (H - cab) * .44], c1: [W * (x - .005), cab + (H - cab) * .46], r0, r1, si: [.35, .4], z0: 2.6, z1: 3, cf: [W * .5, cab + (H - cab) * .5], wf: Math.min(W / .6, (H - cab) * .84 / .29) }; }
    im.style.cssText = `width:${g.w0}px;height:${g.w0 * AL}px;transform:translate(${g.c0[0] - CX * g.w0}px,${g.c0[1] - CY * AL * g.w0}px)`; fija(); lx = null; sucio = 1; };
  /* las etiquetas del final quedan a la altura de su piedra */
  const fija = () => { if (g.mov) { ga.forEach(a => a.style.cssText = ''); li.forEach(a => a.style.cssText = ''); return; }
    const P = PI.map(([, x, y, r]) => [g.cf[0] + (x - CX) * g.wf, g.cf[1] + (y - CY) * AL * g.wf, r * g.wf]), izq = Math.min(...P.map(p => p[0] - p[2])) - lim(W * .05, 22, 90), der = Math.max(...P.map(p => p[0] + p[2])) + lim(W * .05, 22, 90);
    PI.forEach((q, i) => { const a = ga[i], w = a.offsetWidth, h = a.offsetHeight, i0 = q[5] === 'i', x = i0 ? izq - w : der, [px, py, r] = P[i]; a.style.cssText = `left:${x.toFixed(1)}px;top:${(py - h / 2).toFixed(1)}px`; const x0 = i0 ? izq : px + r, x1 = i0 ? px - r : der; li[i].style.cssText = `left:${x0.toFixed(1)}px;top:${py.toFixed(1)}px;width:${Math.max(0, x1 - x0).toFixed(1)}px`; }); };
  const pon = (n, o, y) => { const el = n, q = o < .004 ? 0 : o > .996 ? 1 : +o.toFixed(3); if (el._o === q && el._y === y) return; el._o = q; el._y = y; el.style.opacity = q; el.style.transform = y ? `translateY(${y}px)` : 'none'; el.style.visibility = q ? 'visible' : 'hidden'; };
  const paso = (t, dt, y) => {
    const s = y / H, u = lim((s - QUI) / PAS, 0, 6), i = Math.min(5, Math.floor(u)), f = u - i, o = lim((s - QUI - PAS * 6) / ABR, 0, 1), em = sua(.04, .56, s);
    const de = PI[Math.max(0, i - 1)], a = PI[i], m = sua(0, .42, f), ux = mez(de[1], a[1], m), uy = mez(de[2], a[2], m), w = mez(g.w0, g.w1, em), cx = mez(g.c0[0], g.c1[0] - g.si[0] * (ux - CX) * w, em), cy = mez(g.c0[1], g.c1[1] - g.si[1] * (uy - CY) * w * AL, em), A = [cx - CX * w, cy - CY * AL * w, w, w * AL];
    let x = A[0] + ux * w, yp = A[1] + uy * w * AL, R = mez(g.r0, g.r1, em), z = mez(g.z0, g.z1, em), k = .3, fx = x, fy = yp, so = 1, va = false;
    /* en reposo, la lupa va con el mouse; al bajar, sigue su camino */
    const pe = (1 - sua(.02, .2, s)) * (ms ? 1 : 0), ox = ms ? mez(x, lim(ms[0], A[0] + .17 * w, A[0] + .72 * w), pe) : x, oy = ms ? mez(yp, lim(ms[1], A[1] + .14 * w * AL, H + 40), pe) : yp;
    if (s < .22) { if (lx === null) { lx = ox; ly = oy; } const q = window.FILMA ? 1 : 1 - Math.exp(-dt * 10); lx += (ox - lx) * q; ly += (oy - ly) * q; if (Math.hypot(ox - lx, oy - ly) > .25) va = true; else { lx = ox; ly = oy; } const b = sua(.02, .2, s); x = mez(lx, x, b); yp = mez(ly, yp, b); fx = x; fy = yp; } else lx = null;
    /* entra una sola vez, desde la derecha */
    if (tE >= 0) { const q = lim((t - tE) / 1.25, 0, 1), c = 1 - (1 - q) ** 3, lej = (g.mov ? W * .9 : W * .34) * (1 - c); x += lej; yp += lej * .12; fx = x; fy = yp; if (q < 1) va = true; else tE = -1; }
    giro = (x + yp * .4) * .0016;
    if (o > 0) { const q = o * o * (3 - 2 * o), fin = Math.hypot(W, H) * .66, l = sua(0, .8, o); R = R * (fin / R) ** q; x = mez(x, g.cf[0], l); yp = mez(yp, g.cf[1], l); const n = sua(0, .92, o); fx = mez(fx, A[0] + CX * w, n); fy = mez(fy, A[1] + CY * w * AL, n); z = Math.exp(mez(Math.log(z), Math.log(g.wf / w), n)); k = .3 * (1 - sua(.15, .9, o)); so = 1 - sua(.5, 1, o); giro += q * .7; }
    const ok = L.pinta({ A, L: [x, yp, R], F: [fx, fy], z, k, giro, aro: o < 1 ? 1 : 0.0001, sombra: so, o: [0, 0], B, orilla: [.13, .1, .1, .002] }); if (ok && !listo) { listo = true; cv.style.opacity = 1; }
    const sal = sua(.03, .17, s); pon(tx[0], 1 - sal, 0); for (let j = 0; j < 6; j++) { const d = u - j, last = j === 5; pon(tx[j + 1], u >= 6 && !last ? 0 : sua(j ? .2 : .1, j ? .34 : .26, d) * (last ? 1 - sua(.02, .2, o) : 1 - sua(.9, 1, d)), 0); }
    const et = sua(.86, 1, o); pon(ca, et, 0); const ca2 = o > .2 && o < .84 ? 'aro' : ''; if (D.body.dataset.po !== ca2) D.body.dataset.po = ca2; return va; };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P * REC : lim(-sec.getBoundingClientRect().top, 0, REC);
  mide(); paso(0, 1, leer());
  const gr = W >= 900 || window.FILMA || typeof window.FILMA_P === 'number' ? 'g' : 'm';
  Promise.all([LUPA.carga('at/aro.webp'), LUPA.carga(`at/mano-${gr}.webp`), LUPA.carga(`at/det-${gr}.webp`)]).then(([r, a, b]) => { if (!viva || !a) return; L.tex('A', a); L.tex('B', b); L.tex('R', r); if (!RM && !window.FILMA && typeof window.FILMA_P !== 'number' && leer() < 4) tE = -2; sucio = 1; });
  L.alVolver = () => { sucio = 1; }; let ant = 0;
  X.cuadro((t, dt) => { const y = leer(), m = y !== yy; if (tE === -2) tE = t; if (!dentro && !sucio && !m) return; if (!m && !sucio) return; yy = y; sucio = 0; if (paso(t, Math.min(.05, dt || .016), y)) sucio = 1; ant = t; });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '60px');
  sec.addEventListener('pointermove', ev => { if (ev.pointerType !== 'mouse' || g.mov) return; const r = e.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top; ms = ev.target.closest('.po-t,a,button') || x < g.c0[0] - g.w0 * .36 ? null : [x, y]; sucio = 1; }); sec.addEventListener('pointerleave', () => { ms = null; sucio = 1; });
  /* un toque sobre una piedra abre su anillo */
  e.addEventListener('click', ev => { if (ev.target !== cv && ev.target !== im || leer() > H * .2) return; const r = e.getBoundingClientRect(), x = (ev.clientX - r.left - g.c0[0]) / g.w0 + CX, y = (ev.clientY - r.top - g.c0[1]) / g.w0 / AL + CY, q = PI.map(p => [Math.hypot(p[1] - x, (p[2] - y) * AL), p[0]]).sort((a, b) => a[0] - b[0])[0]; if (q[0] < .07) X.ir('#/p/bisel/' + q[1]); });
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) mide(); });
  X.alSalir(() => { viva = false; delete D.body.dataset.po; removeEventListener('resize', re); L.quita(); });
  return { mide, get g() { return g; } };
};
return { html, vive, PI };
})();
