/* x-pinta.js: el inicio de Rubor. Un labial real, gigante, pinta la pared de la tienda con tu scroll: tres tonos, tres maneras de pasar la mano.
   La modelo se queda y sus labios cambian cuando el labial le pasa por delante. Al final la crema tapa todo y aparece la piel */
(() => {
'use strict';
const T = window.TIENDA, G = Math.PI / 180;
/* tono, color del trazo, color de la palabra, angulo de la mano, pasadas (ancho y celular), quien pasa por delante de la boca */
const TO = [
  { k: 'coral', n: 'Coral', c: '#ee4a35', w: '#ffd3c4', a: 0, b: [3, 5], v: -1, x: 'Naranja con sol. Despierta la cara sin nada más.' },
  { k: 'uva', n: 'Uva', c: '#6a1650', w: '#ff6a50', a: 90, b: [4, 3], v: 1, x: 'Oscuro y parejo hasta el borde. De noche se nota más.' },
  { k: 'fucsia', n: 'Fucsia', c: '#d3186f', w: '#ffc6df', a: -24, b: [4, 5], v: -1, x: 'El que se ve desde la otra vereda.' }
];
const PARED = '#c9b6f7', CREMA = '#fffaf5', PAS = .46, PAUSA = .62, HERO = .3, COSTRA = [500, 95, 455, 2118, 520], CR = 1.15, FIN = .75;
/* donde empieza cada cosa, en pantallas de scroll */
TO.reduce((t, o) => { o.t0 = t; o.t1 = t + PAS * 3; return o.t1 + PAUSA; }, HERO); const TC = TO[2].t1 + PAUSA, TOTAL = TC + CR + FIN;
const im = {}, carga = u => im[u] || (im[u] = new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = 'img/' + u + '.webp'; }));
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
/* el trazo real, teñido del tono que sea */
let barra = null, punta = null; const tinta = {};
const tine = (c, q = 0, k = 1) => { const id = c + q; if (tinta[id]) return tinta[id]; const [b, l] = q ? punta : barra, z = lienzo(b.width * k, b.height * k), x = z.getContext('2d'); x.drawImage(b, 0, 0, z.width, z.height); x.globalCompositeOperation = 'multiply'; x.fillStyle = c; x.fillRect(0, 0, z.width, z.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(b, 0, 0, z.width, z.height); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .5; x.drawImage(l, 0, 0, z.width, z.height); return tinta[id] = z; };
const pideBarra = () => barra ? Promise.resolve() : Promise.all([carga('barra'), carga('barra-l')]).then(l => { barra = l; });
/* el mismo trazo con sus dos puntas, para el nombre del producto, las paginas y el gracias */
const pidePunta = () => punta ? Promise.resolve() : Promise.all([carga('trazo'), carga('trazo-l')]).then(l => { punta = l; });
window.PINTA = { TO, tine, pideBarra, pidePunta, carga, lienzo };

T.inicio = X => {
  const { P, sol, url } = X, L = P.labial, S = T.sus, cl = k => L.colores.find(c => c.k === k);
  const puntos = k => `<div class="to-p" role="group" aria-label="Los seis tonos">${L.colores.map(c => `<a href="${url(L, c)}" style="--c:${c.hex}" aria-label="${c.n}"${c.k === k ? ' aria-current="true"' : ''}></a>`).join('')}</div>`;
  const html = `<section class="es con-cab" data-es style="--alto:${TOTAL + 1}" aria-label="Los tonos de Rubor"><div class="es-p">
    <canvas class="es-c" aria-hidden="true"></canvas>
    <div class="es-m"><img class="es-s" src="img/m-som.webp" alt="" draggable="false"><img src="img/m.webp" alt="Modelo con los labios al natural" draggable="false" fetchpriority="high">${TO.map(o => `<img class="es-o" data-o="${o.k}" src="img/m-${o.k}.webp" alt="" draggable="false" aria-hidden="true">`).join('')}<img class="es-o es-pr" alt="" draggable="false" aria-hidden="true"><img class="es-o es-pr" alt="" draggable="false" aria-hidden="true"></div>
    ${TO.map(o => `<img class="es-l" data-l="${o.k}" src="img/lab-${o.k}.webp" alt="" draggable="false" aria-hidden="true">`).join('')}
    <div class="es-b" aria-hidden="true">${[0, 1, 2, 3].map(i => `<img src="img/crema.webp" alt="" draggable="false" data-b="${i}">`).join('')}<i></i></div>
    <div class="es-t es-0"><h1>Píntate como te dé la gana</h1><p>Seis labiales mate que cubren de una pasada.</p><div><a class="b b-o" href="#/c/labios">Ver los tonos</a><button class="b b-v" data-asesor>¿Qué tono me va?</button></div></div>
    ${TO.map(o => `<div class="es-t es-k es-${o.k}" data-k="${o.k}"><h2 class="sr">${o.n}</h2><p>${o.x}</p><div class="es-f"><button class="b b-c" data-lab="${o.k}">Agregar por ${sol(L.precio)}</button><button class="b es-yo" data-asesor>¿Me va a mí?</button></div>${puntos(o.k)}</div>`).join('')}
    <div class="es-t es-z"><h2>Abajo va la piel</h2><p>Sérum, crema y protector. Llegan solos cada 1, 2 o 3 meses, con ${S.MENOS}&nbsp;% menos.</p><div class="es-q">${[['p-solar', 'solar'], ['p-crema', 'crema'], ['p-desmaq', 'desmaq']].map(([i, k]) => `<a href="${url(P[k], P[k].colores[0])}"><img src="img/${i}.webp" alt="${P[k].n}" draggable="false"><b>${P[k].n}</b><span>${sol(P[k].precio)}</span></a>`).join('')}</div><div><a class="b b-o" href="#/c/piel">Ver la piel</a><a class="b b-l" href="#/p/rutina/u?s=2">Que llegue sola</a></div></div>
  </div></section>${T.trasInicio(X)}`;
  return { t: '', html, vive: v => { vive(v, X); T.viveInicio?.(v, X); } };
};

function vive(v, X) {
  const { $, $$, lim, D, R } = X, es = $('[data-es]', v), pan = $('.es-p', es), cv = $('.es-c', es), cx = cv.getContext('2d', { alpha: false }), mo = $('.es-m', es), OV = TO.map(o => $(`[data-o=${o.k}]`, es)), LA = TO.map(o => $(`[data-l=${o.k}]`, es)), BR = $$('.es-b img', es), velo = $('.es-b i', es), t0 = $('.es-0', es), TK = TO.map(o => $(`.es-${o.k}`, es)), tz = $('.es-z', es), $h1 = $('h1', t0);
  let W = 0, H = 0, S = 1, por = false, kM = 1, xM = 0, yM = 0, sL = 1, hp = 0, capa = null, base = [], forz = null, tf = 0, puesto = false, q = -1, vivo = true, listo = false, wl = 0; const suave = (x, a, b) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const pas = o => PAS * 3 / o.nb;
  function mide() {
    W = pan.clientWidth; H = pan.clientHeight; por = W < H * .9; S = Math.min(devicePixelRatio || 1, W * H > 1.6e6 ? 1 : 1.5); if (cv.width !== Math.round(W * S) || cv.height !== Math.round(H * S)) { cv.width = Math.round(W * S); cv.height = Math.round(H * S); } capa = lienzo(cv.width, cv.height); base = []; q = -1;
    hp = por ? Math.max(214, Math.min(300, H * .3)) : 0; pan.style.setProperty('--hp', hp + 'px'); kM = por ? Math.min((H - hp - H * .245) / 1150, W * 1.06 / 960) : Math.min(.985 * H / 1325, W * .60 / 960); const cxm = por ? .5 : W / H > 1.5 ? .665 : .69; xM = W * cxm - 755 * kM; yM = por ? H - hp + 14 - 1150 * kM : H - 1322 * kM; mo.style.cssText = `width:${1500 * kM}px;height:${1600 * kM}px;transform:translate(${xM}px,${yM}px)`;
    TO.forEach(o => { o.nb = o.b[por ? 1 : 0]; const a = o.a * G, U = Math.abs(W * Math.cos(a)) + Math.abs(H * Math.sin(a)), V = Math.abs(W * Math.sin(a)) + Math.abs(H * Math.cos(a)), sol = V / o.nb; o.U = U; o.V = V; o.s = sol * 1.32 / (COSTRA[2] - COSTRA[1]); o.pa = sol; o.lg = Math.max(COSTRA[3] * o.s, U * 1.3); });
    sL = (por ? Math.min(H * .23, W * .44) : H * .37) / 420; LA.forEach(l => { l.style.width = 560 * sL + 'px'; l.style.transformOrigin = `${275 * sL}px ${215 * sL}px`; }); wl = 560 * sL;
    palabras(); T.cabHasta = TOTAL * H - 90;
  }
  /* el nombre del tono: queda sin pintar dentro del trazo, como una plantilla */
  function palabras() { const lib = por ? W * .9 : xM + 312 * kM - W * .062; TO.forEach(o => { cx.font = '400 100px Shrik'; const m = cx.measureText(o.n), an = m.width || 260; o.fs = Math.min(lib / an * 100, H * (por ? .18 : .42)); o.px = por ? (W - an * o.fs / 100) / 2 : W * .045; o.py = por ? H * .2 : H * .5; }); }
  function trazo(c, o, j, p) {
    if (p <= 0) return; const dir = (j % 2 ? -1 : 1) * o.v, { U, s } = o, h = COSTRA[4] * s, tira = tine(o.c), v0 = -o.V / 2 + o.pa * (j + .5), x1 = p * (U + 2 * o.mg) - o.mg; if (x1 <= -40) return;
    c.save(); c.scale(S, S); c.translate(W / 2, H / 2); c.rotate(o.a * G); c.translate(-dir * U / 2, v0); c.scale(dir, (j % 3 === 1 ? -1 : 1));
    /* la punta del trazo termina redonda, debajo de la barra */
    if (x1 < U + 60) { const r = o.pa * .5; c.beginPath(); c.moveTo(-U, -h); c.lineTo(x1 - r, -h); c.lineTo(x1 - r, -h * .6); c.ellipse(x1 - r, -h * .03, r, h * .57, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(x1 - r, h); c.lineTo(-U, h); c.closePath(); c.clip(); }
    const cab = COSTRA[0] * s * .62; c.drawImage(tira, -cab, -h * ((COSTRA[1] + COSTRA[2]) / 2 / COSTRA[4]), o.lg + cab, h); c.restore();
  }
  function letra(c, o) { c.save(); c.globalCompositeOperation = 'source-atop'; c.scale(S, S); c.fillStyle = o.w; c.font = `400 ${o.fs}px Shrik`; c.textBaseline = 'alphabetic'; c.fillText(o.n, o.px, o.py); c.restore(); }
  function tono(c, o, pj) { const x = capa.getContext('2d'); x.clearRect(0, 0, capa.width, capa.height); let hay = 0; for (let j = 0; j < o.nb; j++) if (pj[j] > 0) { hay = 1; trazo(x, o, o.orden ? o.orden[j] : j, pj[j]); } if (hay) { letra(x, o); c.drawImage(capa, 0, 0); } }
  function fondo(i) { if (i < 0) { cx.fillStyle = PARED; cx.fillRect(0, 0, cv.width, cv.height); return; } if (!base[i]) { const b = lienzo(cv.width, cv.height), x = b.getContext('2d'); if (i) { x.fillStyle = TO[i - 1].c; } else x.fillStyle = PARED; x.fillRect(0, 0, b.width, b.height); tono(x, TO[i], Array(TO[i].nb).fill(1)); base[i] = b; } cx.drawImage(base[i], 0, 0); }
  function pinta(t) {
    if (forz && Math.abs(t - tf) > .22) T.prueba(null);
    let i = 0; while (i < 2 && t >= TO[i + 1].t0) i++; const o = TO[i], u = (t - o.t0) / pas(o), pj = Array.from({ length: o.nb }, (_, j) => lim(u - j)), fin = u >= o.nb;
    if (barra) { if (fin) fondo(i); else { fondo(i - 1); if (u > 0) tono(cx, o, pj); } }
    /* si la foto del trazo no llega, el tono entra igual, como una franja de color */
    else { cx.globalCompositeOperation = 'source-over'; cx.fillStyle = i ? TO[i - 1].c : PARED; cx.fillRect(0, 0, cv.width, cv.height); if (u > 0) { cx.save(); cx.beginPath(); cx.rect(0, 0, cv.width * lim(u / o.nb), cv.height); cx.clip(); cx.fillStyle = o.c; cx.fillRect(0, 0, cv.width, cv.height); letra(cx, o); cx.restore(); } }
    /* el labial va en la punta del trazo que se esta pintando */
    LA.forEach((l, n) => { const m = TO[n]; let vis = 0, x = 0, y = 0, g = 0, z = 2; const un = (t - m.t0) / pas(m);
      if (n === i && un < m.nb || (n === 0 && t < m.t0)) { const j = Math.max(0, Math.min(m.nb - 1, Math.floor(un))), p = un - j, dir = (j % 2 ? -1 : 1) * m.v; let e = p * (m.U + 2 * m.mg) - m.mg, reposo = 0;
        if (n === 0 && j === 0) { reposo = 1 - suave(t, 0, m.t0 + pas(m) * .34); const e0 = por ? W * .1 : W * .098, r = lim(t / (m.t0 + pas(m) * .3)); e = Math.max(e, e0 * (1 - r) + e * r); }
        const a = m.a * G, ux = dir * (e - m.U / 2), vy = -m.V / 2 + m.pa * (j + .5); x = W / 2 + ux * Math.cos(a) - vy * Math.sin(a); y = H / 2 + ux * Math.sin(a) + vy * Math.cos(a); vis = 1;
        g = m.a === 0 ? dir * 20 : m.a === 90 ? (dir > 0 ? 180 - 13 : 13) : dir > 0 ? 30 : -34; if (reposo) { g = g * (1 - reposo) + -9 * reposo; if (por) y += H * .24 * reposo; else y += H * .125 * reposo; }
        const boca = [xM + 745 * kM, yM + 833 * kM], cruza = m.cruza === j; z = cruza || reposo > .02 ? 5 : 2;
        if (cruza) { const pr = m.a === 90 ? lim((dir > 0 ? y - (boca[1] - 60 * kM) : boca[1] + 60 * kM - y) / (120 * kM)) : lim((dir > 0 ? x - (boca[0] - 330 * kM) : boca[0] + 330 * kM - x) / (660 * kM)); m.lab = [pr, dir]; } else if (j < m.cruza) m.lab = [0, dir]; else m.lab = [1, dir]; }
      if (un >= m.nb) m.lab = [1, 1]; if (un <= 0) m.lab = [0, 1];
      l.style.visibility = vis ? 'visible' : 'hidden'; if (vis) { l.style.zIndex = z; l.style.transform = `translate3d(${x - 275 * sL}px,${y - 215 * sL}px,0) rotate(${g}deg)`; } });
    const cr = lim((t - TC) / CR); OV.forEach((e, n) => { if (puesto) { e.style.visibility = 'hidden'; return; } const [p, d] = TO[n].lab || [0, 1], tapa = n < 2 && TO[n + 1].lab?.[0] >= 1, y = TO[n].a === 90; e.style.visibility = p <= 0 || tapa || cr > .72 ? 'hidden' : 'visible'; if (p > 0 && !tapa) e.style.clipPath = p >= 1 ? (n === 2 && cr > .3 ? `inset(0 0 0 ${lim((cr - .36) / .34) * 40 + 28}%)` : 'none') : y ? (d > 0 ? `inset(0 0 ${100 - (47 + p * 12)}% 0)` : `inset(${59 - p * 12}% 0 0 0)`) : d > 0 ? `inset(0 ${100 - (28 + p * 44)}% 0 0)` : `inset(0 0 0 ${72 - p * 44}%)`; });
    /* la crema: cuatro brochazos que entran de un lado y del otro */
    BR.forEach((b, n) => { const p = lim((cr - n * .15) / .5), izq = n % 2 === 0, e = p * p * (3 - 2 * p), w = bw; b.style.visibility = p > 0 ? 'visible' : 'hidden'; if (p > 0) b.style.transform = `translate3d(${izq ? -w + e * (W * 1.0 + w * .16) : W - e * (W * 1.0 + w * .16)}px,${by[n]}px,0) scaleX(${izq ? 1 : -1}) scaleY(${n === 1 || n === 2 ? -1 : 1})`; });
    velo.style.opacity = suave(cr, .74, 1) * .86; velo.style.visibility = cr > .7 ? 'visible' : 'hidden';
    const op = (e, a, y = 0) => { e.style.opacity = a; e.style.transform = `translate3d(0,${y}px,0)`; e.style.visibility = a > .01 ? 'visible' : 'hidden'; e.inert = a < .5; };
    const s0 = 1 - suave(t, .06, HERO + pas(TO[0]) * .42); if (por) { const h = $h1, z0 = 1 - suave(t, HERO + PAS * .8, HERO + PAS * 1.05); op(t0, z0); h.style.opacity = s0; h.style.visibility = s0 > .01 ? 'visible' : 'hidden'; } else { op(t0, s0, -(1 - s0) * 40); $h1.style.opacity = 1; $h1.style.visibility = ''; }
    TK.forEach((e, n) => { const m = TO[n], a = por ? suave(t, m.t0 + PAS * 1.05, m.t0 + PAS * 1.3) : suave(t, m.t1 - .1, m.t1 + .1), g = TO[n + 1], b = 1 - (g ? por ? suave(t, g.t0 + PAS * .8, g.t0 + PAS * 1.05) : suave(t, g.t0 - .04, g.t0 + .2) : suave(t, TC - .02, TC + .2)); op(e, a * b, por ? 0 : (1 - a) * 26); }); pan.classList.toggle('es-tapa', cr > .9);
    const z = suave(cr, .72, 1); op(tz, z, (1 - z) * 30); R.classList.toggle('es-claro', t < HERO + .3 || cr > .6);
  }
  let bw = 0, by = [];
  /* con el asesor abierto, la modelo le hace sitio y se prueba el tono que le recomienda */
  const PR = $$('.es-pr', es); let ip = 0, reloj = 0;
  T.prueba = k => {
    if (k === forz || k && (por || !vivo || s > TC + .3)) return; forz = k; tf = s;
    if (!k) { puesto = false; PR.forEach(e => { e.style.visibility = 'hidden'; }); ult = -9; return; }
    carga('m-' + k).then(() => { if (forz !== k || !es.isConnected) return; const vi = PR[ip], nu = PR[ip ^= 1]; nu.src = `img/m-${k}.webp`; nu.style.cssText = 'visibility:visible;z-index:2'; vi.style.zIndex = 1;
      nu.animate([{ clipPath: 'inset(0 73% 0 0)' }, { clipPath: 'inset(0 26% 0 0)' }], { duration: 480, easing: 'cubic-bezier(.3,0,.25,1)' }).onfinish = () => { if (forz !== k || PR[ip] !== nu) return; vi.style.visibility = 'hidden'; puesto = true; ult = -9; }; }).catch(() => {});
  };
  const sitio = () => { const on = R.classList.contains('con-as'), as = D.getElementById('asesor'); if (on === pan.classList.contains('es-ap')) return; pan.style.setProperty('--mv', (as ? Math.min(0, as.offsetLeft - 26 - (xM + 1185 * kM)) : 0) + 'px'); pan.classList.add('es-mv'); clearTimeout(reloj); reloj = setTimeout(() => pan.classList.toggle('es-mv', false), 800); pan.classList.toggle('es-ap', on); if (!on) setTimeout(() => R.classList.contains('con-as') || T.prueba?.(null), 700); };
  const ob = new MutationObserver(sitio); ob.observe(R, { attributes: true, attributeFilter: ['class'] }); X.alSalir(() => { ob.disconnect(); clearTimeout(reloj); T.prueba = null; });
  const prepara = () => { TO.forEach(o => { o.mg = wl * (o.a === 90 ? 1.9 : 1.05); const a = o.a * G, bx = xM + 745 * kM - W / 2, b_ = yM + 833 * kM - H / 2, vv = -bx * Math.sin(a) + b_ * Math.cos(a); o.cruza = Math.max(0, Math.min(o.nb - 1, Math.floor((vv + o.V / 2) / o.pa))); }); bw = Math.max(W * 1.32, H * 1.2); const bh = bw * 915 / 2200; BR.forEach(b => { b.style.width = bw + 'px'; }); by = [0, 1, 2, 3].map(n => -bh * .22 + n * (H + bh * .1 - bh * .55) / 3); };
  const todo = () => { mide(); prepara(); ult = -9; };
  let ult = -9, s = -1; todo();
  const cuadro = (_, dt) => { const r = es.getBoundingClientRect(); vivo = r.bottom > -60 && r.top < innerHeight + 60; if (!vivo) { R.classList.remove('es-claro'); return; } const t = lim(-r.top / H, 0, TOTAL); s = X.quieto || s < 0 || dt > .2 ? t : s + (t - s) * Math.min(1, dt * 12); if (Math.abs(t - s) < .0006) s = t; if (s === ult) return; ult = s; pinta(s); if (barra && !listo) { listo = true; cv.classList.add('va'); } };
  /* la modelo aparece entera: primero la foto, despues los labios de cada tono */
  const mi = mo.querySelector('img:not(.es-s):not(.es-o)'), ya = () => mo.classList.add('ya'); mi.complete ? mi.naturalWidth && ya() : mi.addEventListener('load', ya, { once: true }); [...LA, ...BR].forEach(l => { const g = l.tagName === 'IMG' ? l : l.querySelector('img'); if (!g) return; const mal = () => { g.style.opacity = 0; }; g.complete && !g.naturalWidth ? mal() : g.addEventListener('error', mal, { once: true }); });
  X.cuadro(cuadro); X.oye(window, 'resize', () => { todo(); }); const ro = new ResizeObserver(() => { if (pan.clientWidth !== W || pan.clientHeight !== H) todo(); }); ro.observe(pan); X.alSalir(() => { ro.disconnect(); R.classList.remove('es-claro'); });
  pideBarra().then(() => { ult = -9; (window.requestIdleCallback || setTimeout)(() => TO.forEach(o => tine(o.c))); }).catch(() => { cv.classList.add('va'); }); document.fonts.load('100px Shrik', 'Coral').then(() => { base = []; palabras(); ult = -9; }).catch(() => {});
  es.addEventListener('click', e => { const b = e.target.closest('[data-lab]'); if (b) X.agrega('labial', b.dataset.lab, null, 1, LA[TO.findIndex(o => o.k === b.dataset.lab)]); });
}
})();
