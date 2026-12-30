/* x-casa.js: el inicio de Hondo. La casa vista desde arriba: piscina, muelle, jardin, terraza, sala y cuarto. En cada ambiente el mat se desenrolla con tu scroll y aparece quien lo usa */
(() => {
'use strict';
const T = window.TIENDA, A = window.AGUA;
/* coordenadas de cada foto: m, esquinas del mat; g y p, recortes de escritorio y celular (piso y parche). Todo a la escala en que el mat mide 1320 */
const Z = {
  mu: { m: [[1810, 815], [2260, 815], [2242, 2135], [1792, 2135]], g: { c: [435, 470, 3635, 2470], f: [1160, 650, 2376, 2185] }, p: { c: [1330, 470, 2430, 2911], f: [1330, 650, 2376, 2185] }, fx: .47, fp: .56, p1: 'muelle/azul', som: [-1.5, .25], fz: .62, bl: .45, cs: '60,14,0' },
  ja: { m: [[1257, 635], [1711, 622], [1755, 1948], [1278, 1931]], g: { c: [0, 280, 3000, 2280], f: [620, 396, 1960, 2100] }, p: { c: [720, 280, 1820, 2760], f: [720, 396, 1820, 2100] }, fx: .46, fp: .72, br: [.26, .7], p1: 'jardin/durazno', som: [.25, .7], fz: .6, bl: 1.1, cs: '14,20,4' },
  sa: { m: [[1247, 540], [1753, 540], [1753, 1860], [1247, 1860]], g: { c: [0, 200, 3000, 2200], f: [1090, 470, 1910, 1960] }, p: { c: [950, 200, 2050, 2736], f: [1090, 470, 1910, 1960] }, fx: .56, fp: .5, izq: 1, p1: 'sala/gris', som: [0, .8], fz: .55, bl: 1.1, cs: '50,18,10' },
  cu: { m: [[618, 96], [1077, 96], [1077, 1416], [618, 1416]], g: { c: [0, 0, 1666, 1457], f: [560, 0, 1140, 1457] }, p: { c: [280, 0, 1380, 1457], f: [560, 0, 1140, 1457] }, isla: 1, fx: .36, fp: .5, p1: 'cuarto/negro', som: [.2, .8], fz: .6, bl: 1.1, cs: '20,12,6' }
};
const TX = { mu: 'Acanalado, para que el pie no resbale aunque llegue mojado.', ja: 'Grueso, para que no sientas las piedritas del pasto.', sa: 'Liso por los dos lados. No raya las losetas.', cu: 'El negro de siempre. Con una correa estiras lo que la silla encoge.' };

T.inicio = X => {
  const { P, sol, col, foto, esc } = X, pr = r => { const [a, b] = r.split('/'); return [P[a], col(P[a], b)]; };
  const zona = (k, extra = '') => { const z = Z[k], [p, c] = pr(z.p1); return `<section class="zo zo-${k}${z.isla ? ' zo-i' : ''}" data-zo="${k}" aria-label="${p.n}">
    <picture class="zo-s"><source media="(orientation:landscape)" srcset="img/${k}-piso-g.webp"><img src="img/${k}-piso-m.webp" alt="" draggable="false" ${k === 'mu' ? '' : 'loading="lazy"'} decoding="async"></picture>${extra}
    <div class="zo-m"><picture class="zo-b"><source media="(orientation:landscape)" srcset="img/${k}-foto-g.webp"><img src="img/${k}-foto-m.webp" alt="${esc('Una persona practica sobre el mat ' + p.n)}" draggable="false" ${k === 'mu' ? '' : 'loading="lazy"'}></picture><picture class="zo-a" aria-hidden="true"><source media="(orientation:landscape)" srcset="img/${k}-foto-g.webp"><img src="img/${k}-foto-m.webp" alt="" draggable="false" ${k === 'mu' ? '' : 'loading="lazy"'}></picture><canvas class="zo-r" aria-hidden="true"></canvas><a class="zo-h" href="${X.url(p, c)}" tabindex="-1" aria-hidden="true"></a></div>
    <div class="fel fel-${k}"><h2>${p.n}</h2><p>${TX[k]}</p><div class="fel-b"><a class="b" href="${X.url(p, c)}">Ver el mat</a><span class="pr">Desde ${sol(Math.min(...Object.values(p.tp)))}</span></div></div></section>`; };
  const S = T.sus, pase = P.pase;
  const html = `<section class="pi con-cab" id="piscina"><h1 class="sr">Hondo. Respira hondo</h1>
    <div class="pi-t"><p class="pi-r" aria-hidden="true">Respira</p><div class="pi-l" aria-hidden="true"></div><div class="pi-s"><p>Mats que se desenrollan en toda la casa.</p><div><a class="b b-c" href="#/c/mats">Ver los mats</a><button class="b b-v" data-asesor>¿Qué mat va contigo?</button></div></div></div></section>
  ${zona('mu', '<span class="hon" aria-hidden="true">1.83 m</span>')}
  ${zona('ja', '<i class="rama" aria-hidden="true"></i>')}
  <section class="ter"><div class="ter-f"><picture><source media="(min-width:900px)" srcset="img/te-m.webp"><img src="img/te-m.webp" alt="Clase de yoga en la terraza" loading="lazy" draggable="false"></picture></div>
    <div class="ter-t"><h2>Clases en la terraza</h2><p>Ocho al mes, con mat incluido. Martes y jueves, a las 7 a. m. o a las 7 p. m.</p>
      <div class="ter-p"><a href="#/p/pase/mensual"><span>Un mes</span><b>${sol(pase.precio)}</b></a><a href="#/p/pase/mensual?s=1" class="on"><span>Suscripción</span><b>${sol(S.precio(pase.precio))} <small>cada mes</small></b><em>${S.menos} % menos</em></a></div><a class="b" href="#/p/pase/mensual">Ver el pase</a></div></section>
  <div class="mur" aria-hidden="true"><i></i></div>
  ${zona('sa')}
  <div class="mur mur-2" aria-hidden="true"><i></i></div>
  <section class="pas"><header><h2>Más ambientes</h2><a href="#/c/mats">Ver los ocho mats</a></header>${X.carrusel(['cocina', 'invernadero', 'altillo', 'azotea'].map(k => [P[k], P[k].colores[0]]))}${X.beneficios()}</section>
  ${zona('cu')}`;
  return { t: '', html, vive: v => vive(v, X) };
};

function vive(v, X) {
  const { $, $$, R, lim, mez, P, col } = X, hay = A.nace(), pi = $('.pi', v), pl = $('.pi-l', v), Zs = $$('.zo', v).map(e => { const k = e.dataset.zo, z = Z[k], c = P[z.p1.split('/')[0]].dorso; return { k, z, e, m: $('.zo-m', e), a: $('.zo-a', e), b: $('.zo-b', e), f: $('.fel', e), r: ROLLO.crea($('.zo-r', e), { c, som: z.som, fz: z.fz, bl: z.bl, cs: z.cs }), p: 0, q: -1 }; });
  let W = 0, H = 0, L = null, anW = 0, noche = -1; const pie = X.D.querySelector('.pie');
  R.classList.add('en-casa'); X.alSalir(() => { R.classList.remove('en-casa', 'es-noche'); T.cabHasta = 0; });
  const marca = () => { if (!hay || !document.fonts.check('40px Gothic')) return; const w = pl.clientWidth; if (!L || w !== anW) { L = A.letras('hondo', w, 'Gothic, sans-serif'); anW = w; pl.style.height = w * L.r + 'px'; } const a = pi.getBoundingClientRect(), b = pl.getBoundingClientRect(); A.escribe(L, [b.left - a.left, b.top - a.top, b.width, b.height]); };
  function mide() {
    W = v.clientWidth; H = innerHeight; const alto = pi.clientHeight, por = innerWidth < innerHeight;
    if (hay) { A.mide(W, noche === 1 ? H : alto); if (L) { const w = pl.clientWidth; if (w !== anW) L = null; } marca(); }
    for (const o of Zs) { const { z } = o, g = por ? z.p : z.g, [cx0, cy0, cx1, cy1] = g.c, fw = cx1 - cx0, fh = cy1 - cy0, mx = (z.m[0][0] + z.m[1][0] + z.m[2][0] + z.m[3][0]) / 4 - cx0; let k, fx = por ? z.fp : z.fx;
      if (z.isla && !por) { k = Math.min(1.02 * H / 1320, W * .62 / fw); k = Math.max(k, .2); }
      else if (por) { k = Math.min(1.46 * W, .84 * H) / 1320; k = Math.max(k, (W + 2) / fw); }
      else k = Math.max(H / 1320, (W + 2) / fw, fx * W / mx, (1 - fx) * W / (fw - mx));
      if (!z.isla || por) fx = lim(fx, 1 - (fw - mx) * k / W, mx * k / W); const x0 = z.isla && !por ? W * fx - fw * k / 2 : fx * W - mx * k, y0 = z.isla ? (por ? H * .12 : H * .16) : 0;
      Object.assign(o, { k: k, x0, y0, pts: z.m.map(([x, y]) => [(x - g.f[0]) * k, (y - g.f[1]) * k]), ph: (g.f[3] - g.f[1]) * k, pw: (g.f[2] - g.f[0]) * k }); o.L = o.pts[3][1] - o.pts[0][1]; o.yM = y0 + (z.m[0][1] - cy0) * k;
      const im = $('.zo-s img', o.e); im.style.cssText = `left:${x0}px;top:${y0}px;width:${fw * k}px;height:${fh * k}px`; Object.assign(o.m.style, { left: x0 + (g.f[0] - cx0) * k + 'px', top: y0 + (g.f[1] - cy0) * k + 'px', width: (g.f[2] - g.f[0]) * k + 'px', height: o.ph + 'px' });
      const h = $('.zo-h', o.e), an = o.pts[1][0] - o.pts[0][0]; h.style.cssText = `left:${o.pts[0][0]}px;top:${o.pts[0][1]}px;width:${an}px;height:${o.L}px`; o.r.mide(o.L, Math.max(an, o.pts[2][0] - o.pts[3][0]));
      const mi = x0 + (z.m[0][0] - cx0) * k, md = x0 + (Math.max(z.m[1][0], z.m[2][0]) - cx0) * k, f = o.f, S = f.style;
      if (por) { S.cssText = `left:${W < 500 ? 16 : W * .12}px;right:${W < 500 ? 16 : W * .12}px;top:${o.yM + o.L + 22}px;width:auto`; o.e.style.height = Math.max(z.isla ? 0 : 0, Math.min(z.isla ? 9e9 : fh * k, o.yM + o.L + 22 + f.offsetHeight + 34)) + 'px'; }
      else { const an = Math.min(W * (z.isla ? .27 : .3), 560), li = z.isla ? x0 + fw * k + W * .045 : z.izq ? mi - W * .055 - an : md + W * .07; S.cssText = `width:${an}px;left:${Math.max(W * .04, li)}px;top:${o.yM + o.L * .5}px;transform:translateY(-50%) rotate(${z.isla ? 0 : z.izq ? -1.2 : 1.1}deg)`; o.e.style.height = (z.isla ? y0 + fh * k + H * .16 : fh * k) + 'px'; }
      o.q = -1;
    }
    X.lenis?.resize();
  }
  /* cuanto va desenrollado: empieza cuando el mat asoma y termina con el mat entero en la pantalla */
  function zona(o, dt) {
    const r = o.e.getBoundingClientRect(); if (r.bottom < -80 || r.top > H + 80) return; const t = r.top + o.yM, ini = H * .60, fin = Math.min(H * .06, H * .96 - o.L), p = lim((ini - t) / (ini - fin)); o.p = X.quieto || dt > .2 ? p : o.p + (p - o.p) * Math.min(1, dt * 13); if (Math.abs(p - o.p) < .0004) o.p = p; if (o.p === o.q) return; o.q = o.p;
    const u = lim(o.p, .0, 1) * o.L, [a, b, c, d] = o.pts, s = u / o.L, xl = mez(a[0], d[0], s), yl = mez(a[1], d[1], s), xr = mez(b[0], c[0], s), yr = mez(b[1], c[1], s), g = Math.atan2(yr - yl, xr - xl), fin1 = o.p >= .999, fun = 130 * o.k * 1.6;
    o.a.style.clipPath = `polygon(${a[0]}px ${a[1]}px,${b[0]}px ${b[1]}px,${xr}px ${yr}px,${xl}px ${yl}px)`;
    const tope = fin1 ? o.ph + fun : yl - Math.max(0, (a[1] + 20) * (1 - s * 4)) + (s > .8 ? (o.ph - o.L - a[1] + fun) * (s - .8) / .2 : 0), e = o.z.br ? lim((s - o.z.br[0]) / (o.z.br[1] - o.z.br[0])) : 0, al = o.pw - a[0] + e * e * (3 - 2 * e) * (a[0] + fun),
      /* br: los brazos salen del cuerpo hacia afuera, no la mano sola */
      mk = fin1 ? 'none' : `linear-gradient(#000 ${tope - fun}px,transparent ${tope}px)` + (o.z.br ? `,linear-gradient(to left,#000 ${al - fun}px,transparent ${al}px)` : ''); o.b.style.webkitMaskImage = o.b.style.maskImage = mk; o.b.style.opacity = tope <= 0 ? 0 : 1;
    o.r.pinta(u, xl, yl, Math.hypot(xr - xl, yr - yl), g); o.e.classList.toggle('ya', o.p > .55);
  }
  mide(); const ro = new ResizeObserver(() => mide()); ro.observe(v); X.oye(window, 'resize', mide); X.alSalir(() => ro.disconnect()); document.fonts.load('40px Gothic', 'hondo').then(() => { if (pi.isConnected) { mide(); } });
  /* el agua: de dia vive en la piscina de arriba; al pasar la sala se queda fija debajo de todo y anochece */
  const pone = n => { if (n === noche) return; noche = n; if (A.el) { const c = A.el; if (n) { v.prepend(c); c.classList.add('fija'); A.conLetras = 0; } else { pi.prepend(c); c.classList.remove('fija'); } A.noche = n; A.off = 0; A.mide(W || v.clientWidth, n ? innerHeight : pi.clientHeight); if (!n) marca(); } };
  const zc = Zs[3]; pone(0);
  if (!hay) pl.innerHTML = '<svg viewBox="0 0 370 92"><text x="1" y="74" textLength="368" lengthAdjust="spacingAndGlyphs">hondo</text></svg>';
  const toca = e => { if (!hay) return; const r = A.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < 0 || y > r.height) return A.suelta(); A.toca(x, y, 1); };
  X.oye(window, 'pointermove', toca, { passive: true }); X.oye(window, 'pointerdown', e => { toca(e); if (hay && e.target.closest('.pi,.zo-i,.pie')) { const r = A.el.getBoundingClientRect(); A.gota(e.clientX - r.left, e.clientY - r.top, .8, 4); } }, { passive: true }); X.oye(window, 'pointerup', e => { if (e.pointerType !== 'mouse') A.suelta(); }, { passive: true });
  let sola = 1.2, y0 = scrollY; X.cuadro((t, dt) => {
    const c = zc.e.getBoundingClientRect(), n = c.top < H * 1.15 ? 1 : pi.getBoundingClientRect().bottom > -60 ? 0 : noche; pone(n); R.classList.toggle('es-noche', c.top < 40);
    const vis = noche ? c.top < H : pi.getBoundingClientRect().bottom > 0;
    if (hay && vis && !X.D.hidden) { if (noche) A.off = scrollY % 100000; sola -= dt; if (sola < 0) { sola = 2.4 + Math.random() * 2.6; const h = noche ? H : pi.clientHeight; A.gota(W * (.1 + Math.random() * .8), h * (.1 + Math.random() * .75), .34, 2); if (noche && X.tactil) A.luz(.2 + Math.random() * .6, .25 + Math.random() * .5, .9); } A.cuadro(t, dt); }
    for (const o of Zs) zona(o, dt); y0 = scrollY;
  });
  T.cabHasta = Math.max(200, pi.clientHeight * .82);
}

/* el rollo que cambia de pagina */
T.prende = X => {
  const { D, R, P } = X, r = D.createElement('div'); r.className = 'rodillo'; r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<i></i>'; D.body.append(r);
  const pinta = h => { const m = /^#\/p\/([^/?]+)/.exec(h || ''), c = m && P[m[1]]?.dorso || ['#0b2a4a', '#8fe3ea']; r.style.setProperty('--r0', c[0]); r.style.setProperty('--r1', c[1]); };
  D.addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (a) pinta(a.getAttribute('href')); }, true); pinta('');
};

/* tarjetas: al pasar el raton la segunda foto se desenrolla encima */
T.dentroF = (p, c) => c.fotos[1] ? `<span class="dn" aria-hidden="true" style="--r0:${p.dorso?.[0] || '#0b2a4a'};--r1:${p.dorso?.[1] || '#8fe3ea'}">${matchMedia('(hover: none)').matches ? '' : `<img src="img/${c.fotos[1]}-m.webp" alt="" loading="lazy" draggable="false">`}</span>` : '';

/* ficha: cuanto mides y que largo te toca */
const LAR = [['1.73 m', 173], ['1.83 m', 183], ['2.00 m', 200]], toca = h => h <= 163 ? 0 : h <= 175 ? 1 : 2; let mido = 168;
const k0 = T.extraP; T.extraP = p => p.mat ? `<div class="mido" data-mido style="--r0:${p.dorso[0]};--r1:${p.dorso[1]}"><label for="mido">¿Cuánto mides? <output></output></label><input id="mido" type="range" min="145" max="198" step="1" value="${mido}"><div class="mido-d" aria-hidden="true"><i class="mido-m"></i><span class="mido-y"></span></div><p role="status"></p></div>` : k0 ? k0(p) : '';
const v0 = T.viveP; T.viveP = (p, c, v, X) => {
  v0?.(p, c, v, X); const { $, $$ } = X;
  /* la foto principal entra desenrollandose */
  const fi = $('.gal-p figure', v), im = fi && $('img', fi); if (im && !X.quieto) { const cv = X.D.createElement('canvas'); cv.className = 'gal-r'; fi.append(cv); const w = fi.clientWidth, h = fi.clientHeight, r = ROLLO.crea(cv, { c: p.dorso || ['#0b2a4a', '#8fe3ea'], som: [0, .7], fz: .4 }); r.mide(h, w); let t0 = 0, id; const va = t => { t0 ||= t; const q = X.lim((t - t0 - 180) / 1150), e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; im.style.clipPath = e < 1 ? `inset(0 0 ${(1 - e) * 100}% 0)` : ''; r.pinta(e * h, 0, e * h, w); if (e < 1 && cv.isConnected) id = requestAnimationFrame(va); else cv.remove(); }; im.style.clipPath = 'inset(0 0 100% 0)'; id = requestAnimationFrame(va); X.alSalir(() => cancelAnimationFrame(id)); }
  const b = $('[data-mido]', v); if (!b) return; const ra = $('input', b), pinta = (manda) => { mido = +ra.value; const i = toca(mido), [n, l] = LAR[i], so = l - mido; $('output', b).textContent = (mido / 100).toFixed(2) + ' m'; b.style.setProperty('--l', l / 200); b.style.setProperty('--y', mido / 200); $('p', b).innerHTML = so >= 0 ? `Tu largo es <b>${n}</b>: te sobran ${so} cm.` : `Tu largo es <b>${n}</b>.`; if (manda) { const x = $(`[data-ta="${n}"]`, v); if (x && x.getAttribute('aria-pressed') !== 'true') x.click(); } };
  ra.oninput = () => pinta(1); pinta(0);
};
T.alTalla = (p, c, t, v) => { const b = v.querySelector('[data-mido]'); if (b) { const l = LAR.find(x => x[0] === t); b.style.setProperty('--l', l[1] / 200); } };
})();
/* gracias: el mat del pedido se desenrolla de izquierda a derecha */
(() => { const T = window.TIENDA;
T.graciasH = (u, X) => { const it = (u.l || []).map(i => X.P[i.id]), p = it.find(p => p?.mat) || (it.some(p => p?.id === 'pase') ? { dorso: ['#3b8f78', '#b7efd3'], colores: [{ hex: '#9fdcc0' }] } : X.P.muelle); return `<div class="gra-m" data-r0="${p.dorso[0]}" data-r1="${p.dorso[1]}" data-hex="${p.colores[0].hex}" aria-hidden="true"><i></i><canvas></canvas></div>`; };
T.viveG = (u, v, X) => { const b = v.querySelector('.gra-m'); if (!b) return; const cv = b.querySelector('canvas'), i = b.querySelector('i'), w = b.clientWidth, h = b.clientHeight, r = ROLLO.crea(cv, { c: [b.dataset.r0, b.dataset.r1], som: [0, .8], fz: .4, cs: '8,40,56' }); r.mide(w, h); i.style.cssText = `position:absolute;inset:0;border-radius:2px;background:repeating-linear-gradient(0deg,rgb(0 0 0/.12) 0 2px,transparent 2px 7px),${b.dataset.hex};box-shadow:0 2px 3px rgb(8 40 56/.4)`; let t0 = 0, id; const va = t => { t0 ||= t; const q = X.lim((t - t0 - 250) / 1500), e = X.quieto ? 1 : 1 - Math.pow(1 - q, 3), x = e * w; i.style.clipPath = `inset(-4px ${w - x}px -8px 0)`; r.pinta(x, x, h, h, -Math.PI / 2); if (e < 1 && cv.isConnected) id = requestAnimationFrame(va); }; id = requestAnimationFrame(va); X.alSalir(() => cancelAnimationFrame(id)); };
})();
