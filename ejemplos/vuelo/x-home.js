/* x-home.js: la portada es un perchero de tienda. Bajas y el riel corre: cada vestido llega, se detiene de frente, se mece y pasa por tu lado; con cada uno baja otro telon.
   Aqui viven tambien las telas que se tocan, la regla que dice hasta donde te cae, el vestido que se dobla y entra en la bolsa, y las gracias */
(() => {
'use strict';
const T = window.TIENDA, M = T.medidas, KS = ['amapola', 'guacamayo', 'retama', 'tombola', 'vendimia', 'jardin'], N = 7, PC = window.PERCHERO, { lim, mz, curva } = PC;
const ez = t => t * t * t * (t * (6 * t - 15) + 10), sm = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); }, TEL = T.telones;
const FONDO = [['#5f9fd4', '#d3e9fa'], ...KS.map(k => TEL[k]), ['#1b2a63', '#47609f']], CLARO = { jardin: 1 };
/* camino del riel: v es cuanto falta (negativo) o cuanto paso (positivo). Puntos cada medio vestido, de -5 a 1.5: x, z, giro */
const CAM = { l: [[2.95, -3.3, -66], [2.66, -2.92, -65], [2.38, -2.54, -64], [2.1, -2.17, -62], [1.86, -1.8, -60], [1.62, -1.45, -57], [1.38, -1.1, -53], [1.15, -.78, -46], [.93, -.50, -37], [.64, -.20, -19], [.30, 0, 0], [-.62, .46, 34], [-1.95, 1.05, 58], [-3.2, 1.5, 70]], v: [[1.9, -3.6, -64], [1.68, -3.2, -63], [1.48, -2.8, -62], [1.29, -2.42, -61], [1.11, -2.04, -59], [.94, -1.68, -57], [.78, -1.32, -54], [.63, -.96, -48], [.48, -.60, -38], [.27, -.24, -20], [0, 0, 0], [-.66, .42, 36], [-1.6, .9, 60], [-2.6, 1.3, 70]] };
const LET = [['V', .452], ['U', .402], ['E', .375], ['L', .375], ['O', .425]];
const tit = (k, alt, w, h, x = '') => `<img src="img/${k}.webp" alt="${alt}" width="${w}" height="${h}" ${x}>`;
const MH = { amapola: [1137, 326], guacamayo: [1401, 331], retama: [982, 253], jardin: [796, 325], tombola: [1037, 253], vendimia: [1158, 254] };

const portada = X => { const { sol, P } = X; return `<section class="rem con-cab" aria-label="El perchero de Vuelo"><div class="esc" style="--sob:#14204a">
  <div class="pl" aria-hidden="true"><div class="pl-l">${LET.map(([l]) => `<img src="img/l-${l}.webp" alt="">`).join('')}</div>${KS.map((k, i) => `<img data-pl="${i + 1}" src="img/c-${k}.webp" alt="" loading="lazy">`).join('')}<img data-pl="7" class="pl-p" src="img/percha.webp" alt="" loading="lazy"></div>
  <canvas class="lq" aria-hidden="true"></canvas>
  <div class="tit t0 on" data-i="0"><h1>Vestidos que no se quedan quietos.</h1><p class="tq">Baja y míralos caer. O pásales la mano.</p><div class="bts"><a class="b" href="#/c/todo">Ver los vestidos</a><button class="b b2" data-asesor="inicio"><span class="la">¿Cuál me va? Pregúntale a Clara</span><span class="so">¿Cuál me va?</span></button></div></div>
  ${KS.map((k, i) => { const p = P[k], [w, h] = MH[k]; return `<div class="tit${CLARO[k] ? ' cl' : ''}" data-i="${i + 1}" inert><h2 class="bor" style="--r:${(w / h).toFixed(3)}">${tit('h-' + k, p.n, w, h, i > 1 ? 'loading="lazy"' : '')}</h2><p class="tq">${p.d}</p><p class="pz"><b>${sol(p.precio)}</b><span>${p.tela}. De la S a la XL</span></p><div class="bts"><a class="b" href="#/p/${k}/u" data-cuelga>Ver el vestido</a><button class="b b2" data-asesor="talla|${k}"><span>¿Cuál es mi talla?</span></button></div></div>`; }).join('')}
  <div class="tit cl" data-i="${N}" inert><h2 class="bor" style="--r:${(1208 / 487).toFixed(3)}">${tit('h-clara', 'Clara, la modista', 1208, 487, 'loading="lazy"')}</h2><p class="tq">Este gancho espera el tuyo. Dile a dónde vas y cuánto mides: te dice cuál, en qué talla y hasta dónde te cae.</p><div class="bts"><button class="b" data-asesor="inicio">Que me tome las medidas</button><a class="b b2" href="#/c/todo">Ver los veinte</a></div></div>
  <nav class="pts" aria-label="Ir a un vestido">${KS.map((k, i) => `<button data-ve="${i + 1}" aria-label="${P[k].n}"><img src="img/c-${k}.webp" alt="" loading="lazy"></button>`).join('')}</nav>
</div></section>`; };

function cuelga(v, X) {
  const { $, $$ } = X, sec = $('.rem', v), esc = $('.esc', sec), cv = $('.lq', sec), tits = $$('.tit', sec), pts = $$('.pts button', sec), pls = $$('[data-pl]', sec);
  let W = 1440, H = 810, PH = 700, vert = 0, S = 0, dentro = 1, act = -1, C = CAM.l, alto = 1.5, kl = 1, lt = 0, ac = 0, t0 = 0, tw = 0, lx = [], mo = null, vs = 0, viva = 0;
  const falla = () => { R?.cierra(); esc.classList.add('plano'); viva = 0; };
  const R = PC.crea(cv, { cae: falla, llega: () => { cv.dataset.n = +(cv.dataset.n || 0) + 1; } }); if (R) viva = 1; else falla();
  /* lo que cuelga: cinco letras de tela, seis vestidos, un gancho vacio y cuatro mas que esperan */
  const letras = !R ? [] : LET.map(([l, w], i) => R.cuelga({ src: `img/l-${l}.webp`, w, h: .688, cx: .5, riel: .0043, rig: .3192, blando: .25, dura: 1.6, sem: i + 9, tipo: 'l', i, w0: w, r: 0 }));
  const cosas = !R ? [] : [...KS, null, 'cachemira', 'azulejo', 'encaje', 'hortensia'].map((k, i) => { const m = k ? M[k] : [.46, .288, 628 / 1196, .0428, .9]; return { k, i: i + 1, m, pr: null }; });
  const pide = c => { if (c.pr || !R) return; const e = c.k === 'amapola' ? .95 : 1, m = c.m; c.pr = R.cuelga({ src: c.k ? `img/r-${c.k}.webp` : 'img/percha.webp', w: m[0] * e, h: m[1] * e, cx: m[2], riel: m[3], rig: c.k ? m[4] + .05 : .95, dura: c.k ? 1 : 3, blando: 1, sem: c.i, tipo: 'v', r: 0 }); };
  if (R) { cosas.slice(0, 2).forEach(pide); }
  const mide = () => {
    W = esc.clientWidth; H = esc.clientHeight; vert = W / H < .95 ? 1 : 0; C = vert ? CAM.v : CAM.l; PH = vert ? H * .8 : Math.max(500, H * .94); sec.style.height = H + PH * N + 'px'; esc.classList.toggle('vert', !!vert);
    const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cab')) || 64, bajo = H < 500; alto = vert ? (W < 600 ? lim(1.25 * H / Math.max(200, H - 338), 1.95, 2.7) : 1.8) : 1.5; const arriba = (cab + (vert ? 24 : bajo ? 14 : 26)) / H * alto, an = alto * W / H, sum = LET.reduce((a, l) => a + l[1], 0);
    kl = vert ? Math.min(.92 * an / (sum + .16), .62) : Math.min(1.08, .86 * an / (sum + .22), (bajo ? .37 : .52) * alto / .688); const g = vert ? .04 * kl : Math.min(.085, (.88 * an - sum * kl) / 4); let x = -(sum * kl + g * 4) / 2; lx = LET.map(([, w]) => { const c = x + w * kl / 2; x += w * kl + g; return c; });
    letras.forEach(p => { if (p.esc !== kl) { const n = R.cuelga({ ...Object.fromEntries(['cx', 'riel', 'rig', 'blando', 'dura', 'sem', 'tipo', 'i', 'w0', 'r'].map(k => [k, p[k]])), w: p.w0 * kl, h: .688 * kl, esc: kl }); n.t = p.t; if (!n.t) R.textura(`img/l-${LET[p.i][0]}.webp`).then(t => { n.t = t; }); R.quita(p); letras[p.i] = n; n.r = vert ? 1 : 0; } });
    R?.mide(W, H, Math.min(devicePixelRatio || 1, vert ? 2 : 1.6)); R?.camara({ alto, arriba, ojo: arriba - alto * (vert ? .42 : .48), lejos: vert ? 3.4 : 2.6, x: 0 }); esc.style.setProperty('--h', H + 'px'); esc.style.setProperty('--ry', arriba / alto * H + 'px'); esc.style.setProperty('--ly', (arriba + .688 * kl) / alto * H + 'px'); if (R) R.arr = arriba;
  };
  mide(); X.oye(window, 'resize', () => { if (esc.clientHeight !== H || esc.clientWidth !== W) { mide(); X.lenis?.resize(); } });
  const lee = () => { const r = sec.getBoundingClientRect(); return lim(-r.top / PH, 0, N); }, reposo = q => { const i = Math.min(N - 1, Math.floor(q)), f = q - i; return i + ez(lim((f - .14) / .72)); };
  S = reposo(lee()); X.aLaVista(sec, d => { dentro = d; }, '40px');
  const muestra = n => { if (n === act) return; act = n; tits.forEach((t, i) => { const o = i === n; t.classList.toggle('on', o); t.inert = !o; }); };
  /* donde va cada cosa segun el avance s */
  const recto = vv => vert ? [-.98 - vv * .52, 0, 0] : [.30 - vv * 1.667, 0, 0], punto = (vv, m) => { const a = recto(vv), b = curva(C, 0, (lim(vv, -5, 1.499) + 5) * 2); if (vv > 1.499) { b[0] -= (vv - 1.499) * 2.4; b[1] += (vv - 1.499) * .8; } return [mz(a[0], b[0], m), mz(a[1], b[1], m), mz(a[2], b[2] * Math.PI / 180, m)]; };
  const mueve = (dt, t) => {
    const m = vert ? sm(0, .92, S) : sm(0, .8, S), it = 5, viento = .55 + .45 * Math.sin(t * .37) * Math.sin(t * .23 + 1), yr = vert ? mz(-.47 * alto, 0, sm(0, .9, S)) : 0; R.yr = yr;
    const en = t0 ? (t - t0) : 9;
    letras.forEach((p, i) => { const e = ez(lim((S - .02 - i * .035) / .62)), ll = 1 - Math.pow(1 - lim((en - .05 - i * .075) / 1.05), 3); let x, z = 0, ya = 0, y = 0; if (vert) { x = lx[i] + (1 - ll) * 1.6; y = e * .75; p.s = 1 - i * .1; } else { const v0 = (.30 - lx[i]) * .6 + e * 2.1 - (1 - ll) * 1.9; [x, z, ya] = punto(v0, m); p.s = v0; } p.fuera = vert ? e > .98 : x < -2.6; if (!p.fuera) p.paso(x + .010 * Math.sin(t * 1.9 + i * 1.7) * (1 - e), y, z, ya + .05 * Math.sin(t * .8 + i), dt, t, 2.6 * viento, it); else p.lista = 0; });
    cosas.forEach(c => { const vv = S - c.i; if (vv < -4.9 || vv > 1.45) { if (c.pr) { c.pr.fuera = 1; c.pr.lista = 0; } if (vv < -4.9) return; return; } if (!c.pr) { if (vv > -3.4 || listo) pide(c); if (!c.pr) return; } const p = c.pr, [x, z, ya] = punto(vv, m); p.s = vv; const z0 = Math.max(0, -z); p.fuera = !vert && x > alto * W / H / 2 * (1 + z0 / 2.6) + .4 ? 1 : 0; p.luz = 1 - Math.min(.34, z0 * .13); p.bl = z0 > .3 ? Math.min(2.2, (z0 - .3) * 1.05) : 0; p.som = 1 - Math.min(.7, z0 * .35); if (p.fuera) { p.lista = 0; return; } p.paso(x + .006 * Math.sin(t * 1.4 + c.i * 2), yr, z, ya + .05 * Math.sin(t * .6 + c.i * 1.3) * (1 - sm(.2, .8, Math.abs(vv))), dt, t, 1.9 * viento, it); });
    /* la mano: empuja la tela que tiene cerca */
    if (mo && (mo.dx || mo.dy)) { R.prendas.forEach(p => { if (p.fuera || !p.lista || p.oz < -.45) return; const [a, b] = R.aMundo(mo.x, mo.y, p.oz), f = alto / H, dx = lim(mo.dx * f, -.12, .12), dy = lim(mo.dy * f, -.12, .12); p.empuja(a, b, dx, dy, .26, .30); if (Math.abs(a - p.ox) < p.w * .6 && b < p.oy && b > p.oy - p.h) { p.vro += dx * 1.5; p.vpi += Math.abs(dx) * .8; } }); mo.dx = mo.dy = 0; }
  };
  let listo = 0;
  const pinta = (t, dt) => {
    lt = t; const q = lee(), M2 = reposo(q), S0 = S; S = Math.abs(M2 - S) < .0003 ? M2 : S + (M2 - S) * (1 - Math.exp(-dt * 11)); vs = dt ? (S - S0) / dt : 0; const n = Math.round(S), i = Math.min(N - 1, Math.floor(S)), f = S - i;
    muestra(Math.abs(S - n) < (n ? .30 : .16) ? n : -2); pts.forEach((b, j) => b.toggleAttribute('data-on', j + 1 === n)); esc.classList.toggle('t-h', S < .5); esc.classList.toggle('cla', !!CLARO[KS[n - 1]] || n === N);
    if (!viva) { pls.forEach(e => e.classList.toggle('on', +e.dataset.pl === n)); $('.pl-l', sec).classList.toggle('on', !n); const c = FONDO[n]; esc.style.setProperty('--f0', c[0]); esc.style.setProperty('--f1', c[1]); return; }
    if (!R.telon || letras.filter(p => p.t).length < 5) { esc.style.setProperty('--f0', FONDO[n][0]); esc.style.setProperty('--f1', FONDO[n][1]); return; }
    const s = t / 1000; if (!t0) { t0 = S > .3 ? s - 9 : s; } ac = Math.min(ac + dt, .05); while (ac >= 1 / 60 - 1e-6) { tw += 1 / 60; mueve(1 / 60, s); ac -= 1 / 60; } if (!dt) mueve(1 / 60, s);
    const mm = vert ? sm(0, .92, S) : sm(0, .8, S); R.riel(0, vv => { const a = punto(vv, mm); return [a[0], a[1]]; }, -5, 1.5, R.yr); if (vert) { const y = ez(lim((S - .02) / .62)) * .75; if (y < .72) R.riel(1, u => [u, 0], -1.5, 1.5, y, .009); else if (R.rieles[1]) R.rieles[1].no = 1; } else if (R.rieles[1]) R.rieles[1].no = 1;
    const e = f > .001 && f < .999 ? mz(-.06, 1.12, ez(lim((f - .10) / .70))) : -1; R.pinta({ a: FONDO[i + (f >= .999 ? 1 : 0)], b: FONDO[i + 1], e: e > 1.1 ? 1.2 : e, oa: [(i * .37) % 1, (i * .23) % 1], ob: [((i + 1) * .37) % 1, ((i + 1) * .23) % 1], mv: Math.min(1, Math.abs(vs) * .8), f: vert ? [.5, .42] : S < .5 ? [.5, .4] : [.61, .42] });
    if (!listo) { listo = 1; requestAnimationFrame(() => { cv.classList.add('ya'); }); setTimeout(() => cosas.slice(2, 5).forEach(pide), 500); }
  };
  X.cuadro((t, dt) => { if (dentro) pinta(t, dt); });
  X.oye(esc, 'pointermove', e => { const r = esc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (mo && e.pointerType === 'mouse') { mo.dx += x - mo.x; mo.dy += y - mo.y; mo.x = x; mo.y = y; } else mo = { x, y, dx: 0, dy: 0 }; }); X.oye(esc, 'pointerleave', () => { mo = null; });
  const ve = n => { const y = scrollY + sec.getBoundingClientRect().top + n * PH; X.lenis ? X.lenis.scrollTo(y, { duration: 1.7 }) : scrollTo({ top: y, behavior: 'smooth' }); };
  sec.addEventListener('click', e => { const b = e.target.closest('[data-ve]'); if (b) ve(+b.dataset.ve); });
  pinta(performance.now(), 0); X.alSalir(() => R?.cierra());
}

/* ---------- debajo del perchero ---------- */
const TELAS = [['gasa', 'Gasa', 'No pesa. Se mueve con nada.', 'amapola', .55, 3.6], ['viscosa', 'Viscosa', 'Fresca y con caída.', 'jardin', 1, 2.2], ['saten', 'Satén', 'Resbala. La luz le corre encima.', 'altamar', .8, 2.4], ['crepe', 'Crepé', 'Pesa un poco y vuelve a su sitio.', 'vendimia', 2, 1.2], ['algodon', 'Algodón', 'Firme. Aguanta el día entero.', 'palmera', 3.4, .8]];
const VAS = [['playa', 'A la playa', 'palmera-2', 'Verde, blanco y manga ancha'], ['oficina', 'A la oficina', 'arena-2', 'Serio, pero no tanto'], ['fiesta', 'A una fiesta', 'altamar', 'Para que gire'], ['diario', 'A ningún lado', 'coral', 'Los de todos los días']];
const bord = (k, alt, w, h) => `<h2 class="bor" style="--r:${(w / h).toFixed(3)}"><img src="img/t-${k}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy"></h2>`;
const abajo = X => { const { P, foto } = X, par = k => [P[k], P[k].colores[0]]; return `<section class="vas">${bord('donde', '¿A dónde vas?', 1229, 238)}<div class="vas-g">${VAS.map(([k, t, f, s]) => `<a href="#/c/${k}">${foto(f, '(min-width:900px) 25vw, 50vw', '', 'loading="lazy"')}<b>${t}</b><span>${s}</span></a>`).join('')}</div></section>
  <section class="sec llev"><header class="sec-h">${bord('llevados', 'Los más llevados', 1454, 195)}<a href="#/c/todo">Ver los veinte</a></header><div class="rej">${['coral', 'jardin', 'altamar', 'amapola', 'guacamayo', 'palmera', 'medianoche', 'tombola'].map(k => X.tarjeta(...par(k), { tam: '(min-width:1100px) 25vw, 50vw' })).join('')}</div></section>
  <section class="tel" aria-label="Telas"><div class="tel-t">${bord('tela', 'Pásale la mano', 1297, 195)}<p>Cinco telas, cinco maneras de caer. Muévelas y mira cuál vuelve primero.</p></div><div class="tel-e"><div class="tel-f" aria-hidden="true">${TELAS.map(t => `<img src="img/te-${t[0]}.webp" alt="" loading="lazy">`).join('')}</div><canvas aria-hidden="true"></canvas></div><ul class="tel-l">${TELAS.map(([, n, d, k]) => `<li><a href="#/p/${k}/u"><b>${n}</b><span>${d}</span></a></li>`).join('')}</ul></section>
  <section class="dic sec">${bord('dicen', 'Lo que dicen', 1041, 235)}<ul>${[['coral', 'Tiene bolsillos. No necesito decir más.', 'Lucía, Barranco. Mide 1.68, talla\u00a0M'], ['jardin', 'Mido 1.52 y Clara me avisó que me caía en la rodilla. Exacto.', 'Yésica, Los Olivos. Mide 1.52, talla\u00a0S'], ['altamar', 'Di una vuelta en la boda y me aplaudieron. No era mi boda.', 'Paola, Surco. Mide 1.70, talla\u00a0L']].map(([k, t, q]) => `<li><a href="#/p/${k}/u" aria-label="Ver ${P[k].n}">${foto(k, '(min-width:900px) 160px, 28vw', '', 'loading="lazy"')}</a><div><p>${t}</p><small>${q}</small></div></li>`).join('')}</ul></section>
  <section class="cla-b"><div><h2 class="bor" style="--r:${(1159 / 370).toFixed(3)}"><img src="img/t-clara2.webp" alt="Clara te toma las medidas" width="1159" height="370" loading="lazy"></h2><p>Dile cuánto mides y mira hasta dónde te cae cada largo. Después elige con calma.</p><button class="b" data-asesor="inicio">Hablar con Clara</button></div><div class="cla-r">${regla(P.jardin)}</div></section>${X.beneficios()}${X.boletin()}`; };

/* ---------- la regla: hasta donde te cae ---------- */
const PARTES = [[.055, 'al tobillo'], [.12, 'arriba del tobillo'], [.185, 'a media pantorrilla'], [.245, 'debajo de la rodilla'], [.305, 'justo en la rodilla'], [.36, 'un poco arriba de la rodilla'], [1, 'a medio muslo']];
const cae = (p, cm) => { const h = .82 * cm - p.largo; return h < cm * .02 ? 'hasta el piso' : PARTES.find(x => h <= x[0] * cm)[1]; };
const metro = cm => `${Math.floor(cm / 100)}.${String(cm % 100).padStart(2, '0')} m`;
const guarda = cm => { try { sessionStorage.setItem('vuelo-mide', cm); } catch { } VUELO.mide = cm; };
/* figurin: unidades en cm, el piso en y 190 */
const figura = (p, cm) => { const F = 190, k = cm / 160, Y = h => (F - h * k).toFixed(1), bas = Math.max(1.5, .82 * cm - p.largo), yb = (F - bas).toFixed(1), an = p.vuelo || 27, X0 = 60, hom = 131, cin = 100;
  const t = lim(((.82 * cm - (F - yb)) - 0) / 1), ab = an * (.55 + .45 * lim(p.largo / 150));
  return `<path class="hilo" d="M${X0 - 7} ${Y(46)}C${X0 - 9} ${Y(34)} ${X0 - 6} ${Y(18)} ${X0 - 6} ${Y(5)}l-6 ${(3.4 * k).toFixed(1)}h7M${X0 + 7} ${Y(46)}C${X0 + 9} ${Y(34)} ${X0 + 6} ${Y(18)} ${X0 + 6} ${Y(5)}l6 ${(3.4 * k).toFixed(1)}h-7"/>
  <path class="ves" d="M${X0 - 11} ${Y(hom + 1)}Q${X0} ${Y(hom - 9)} ${X0 + 11} ${Y(hom + 1)}L${X0 + 18.5} ${Y(hom - 3)}L${X0 + 13} ${Y(cin + 4)}Q${X0 + 13.5} ${Y(cin - 4)} ${X0 + ab} ${yb}Q${X0 + ab * .5} ${(+yb + 3.4).toFixed(1)} ${X0} ${yb}T${X0 - ab} ${yb}Q${X0 - 13.5} ${Y(cin - 4)} ${X0 - 13} ${Y(cin + 4)}L${X0 - 18.5} ${Y(hom - 3)}Z"/>
  <path class="hilo" d="M${X0 - 4} ${Y(hom + 2)}V${Y(140)}M${X0 + 4} ${Y(hom + 2)}V${Y(140)}M${X0 - 18} ${Y(hom - 4)}C${X0 - 25} ${Y(112)} ${X0 - 24} ${Y(98)} ${X0 - 27} ${Y(78)}M${X0 + 18} ${Y(hom - 4)}C${X0 + 27} ${Y(116)} ${X0 + 31} ${Y(108)} ${X0 + 15} ${Y(100)}"/><ellipse class="hilo" cx="${X0}" cy="${Y(149.5)}" rx="${(7.4 * k).toFixed(1)}" ry="${(9.6 * k).toFixed(1)}"/><path class="hilo" d="M${X0 - 7} ${Y(153)}C${X0 - 4} ${Y(163)} ${X0 + 8} ${Y(162)} ${X0 + 7} ${Y(151)}M${X0 - 5} ${Y(159)}C${X0 - 12} ${Y(168)} ${X0 + 4} ${Y(170)} ${X0 + 2} ${Y(160)}"/>
  <path class="basta" d="M${X0 - ab - 8} ${yb}H2M${X0 + ab + 5} ${yb}H118"/>`; };
let nr = 0;
const regla = p => { const cm = VUELO.mide, i = ++nr; return `<div class="reg" data-reg="${p.id}"><svg viewBox="0 0 120 200" role="img" aria-label="Hasta dónde te cae"><defs><pattern id="tl${i}" patternUnits="userSpaceOnUse" width="80" height="160" x="20" y="33"><image href="img/f-${p.id}.webp" width="80" height="160" preserveAspectRatio="none"/></pattern></defs><path class="piso" d="M2 191.500H118"/><g data-fig style="--tl:url(#tl${i})">${figura(p, cm)}</g></svg><div class="reg-d"><p class="reg-n">${p.id === 'jardin' && !location.hash.startsWith('#/p/') ? 'El Jardín te cae' : 'Te cae'} <b data-cae>${cae(p, cm)}</b></p><label><span>Mido <b data-cm>${metro(cm)}</b></span><input type="range" min="145" max="182" value="${cm}" data-mide aria-label="Cuánto mides"></label><small>Mide ${p.largo} cm del hombro a la basta.</small></div></div>`; };
const viveR = (v, X) => X.$$('[data-reg]', v).forEach(r => { const p = X.P[r.dataset.reg], i = X.$('[data-mide]', r), pin = () => { const cm = +i.value; guarda(cm); i.style.setProperty('--p', (cm - 145) / 37); X.$('[data-fig]', r).innerHTML = figura(p, cm); X.$('[data-cae]', r).textContent = cae(p, cm); X.$('[data-cm]', r).textContent = metro(cm); }; i.addEventListener('input', pin); r.pinta = cm => { i.value = cm; pin(); }; i.style.setProperty('--p', (i.value - 145) / 37); });

/* cinco telas en un riel: cada una con su peso */
function telas(v, X) {
  const s = X.$('.tel-e', v), cv = X.$('canvas', s); let R, l = [], W = 0, H = 0, mo = null, ac = 0, dentro = 0, an = 1, vert = 0;
  const arma = () => { if (R) return; R = PC.crea(cv, { cae: () => { s.classList.add('plano'); R = null; } }); if (!R) { s.classList.add('plano'); return; } l = TELAS.map(([k, , , , d, vi], i) => { const p = R.cuelga({ src: `img/te-${k}.webp`, w: .52, h: 1.12, cx: .5, riel: .012, rig: .055, dura: d, blando: 1.9 - i * .25, sem: i * 2.3, bri: k === 'saten' ? 3.2 : 1 }); p.vi = vi; p.fuera = 0; return p; }); mide(); };
  const mide = () => { W = s.clientWidth; H = s.clientHeight; vert = W < 700; const n = 5, al = vert ? 1.305 : 1.36; an = al * W / H; R.mide(W, H, Math.min(devicePixelRatio || 1, 1.6)); const paso = vert ? .6 : Math.min(.86, (an - .12) / n); R.camara({ alto: al, arriba: .07, ojo: -.62, lejos: 2.8, x: 0 }); l.forEach((p, i) => { p.x0 = (i - 2) * paso; p.lista = 0; }); R.paso = paso; };
  const cuadro = (t, dt) => { if (!dentro || !R || !R.telon) return; const S = t / 1000; ac = Math.min(ac + dt, .05); const dx0 = vert ? -(X.$('.tel-l', v).scrollLeft / Math.max(1, X.$('.tel-l', v).scrollWidth - W)) * (5 * R.paso - an + .02) - (-2 * R.paso + an / 2 - .3) * 0 : 0, base = vert ? 2 * R.paso - an / 2 + .31 : 0;
    while (ac >= 1 / 60 - 1e-6) { l.forEach((p, i) => p.paso(p.x0 + base + dx0 + .004 * Math.sin(S * 1.3 + i), 0, 0, .08 * Math.sin(S * .5 + i * 1.4), 1 / 60, S, p.vi, 5)); if (mo && (mo.dx || mo.dy)) { const f = R.v.alto / H, [a, b] = R.aMundo(mo.x, mo.y, 0), dx = lim(mo.dx * f, -.14, .14), dy = lim(mo.dy * f, -.14, .14); l.forEach(p => { p.empuja(a, b, dx, dy, .34, .62 / Math.sqrt(p.dura)); if (Math.abs(a - p.ox) < .3) p.vro += dx * 1.4 / p.dura; }); mo.dx = mo.dy = 0; } ac -= 1 / 60; }
    l.forEach((p, i) => { p.s = i; }); R.riel(0, u => [u, 0], -2.6, 2.6, 0, .012); R.pinta({ a: ['#c9d8ee', '#f4f8fe'], e: -1, oa: [.3, .6], f: [.5, .35], sombra: '#24345f' }); s.classList.add('ya'); };
  X.aLaVista(s, d => { dentro = d; if (d) arma(); }, '300px'); X.cuadro(cuadro); X.oye(window, 'resize', () => { if (R && (s.clientWidth !== W || s.clientHeight !== H)) mide(); });
  X.oye(s, 'pointermove', e => { const r = s.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (mo) { mo.dx += x - mo.x; mo.dy += y - mo.y; mo.x = x; mo.y = y; } else mo = { x, y, dx: 0, dy: 0 }; }); X.oye(s, 'pointerleave', () => { mo = null; }); X.alSalir(() => R?.cierra());
}
const cose = (v, X) => X.alVer(X.$$('.bor', v).filter(e => !e.closest('.tit')), e => e.classList.add('im'), { threshold: .5 });
T.inicio = X => ({ t: '', html: portada(X) + abajo(X), vive(v) { cuelga(v, X); telas(v, X); viveR(v, X); cose(v, X); } });
T.desdeDonde = a => null;
T.prende = () => {};

/* ---------- categorias: el titulo bordado ---------- */
const TC = { todo: [1523, 195], cortos: [578, 195], largos: [604, 233], playa: [1158, 233], oficina: [1253, 235], fiesta: [1312, 235], diario: [1630, 195] };
T.sobreC = k => '';
T.viveC = (k, C, v, X) => { const m = TC[k], h = X.$('.co-h h1', v); if (!m) return; h.className = 'bor'; h.style.setProperty('--r', (m[0] / m[1]).toFixed(3)); h.innerHTML = `<img src="img/t-${k}.webp" alt="${C.t}" width="${m[0]}" height="${m[1]}">`; X.$('img', h).decode().catch(() => {}).then(() => requestAnimationFrame(() => h.classList.add('im'))); };
T.llena = (g, n, X) => { const r = X.$('.rej', g); if (!r || !n) return; const c = getComputedStyle(r).gridTemplateColumns.split(' ').length, f = (c - n % c) % c; for (let i = 0; i < f; i++) r.insertAdjacentHTML('beforeend', i ? `<div class="tj rell vol v${i}"><div class="tj-f"></div></div>` : '<div class="tj rell vol"><div class="tj-f"><img src="img/percha.webp" alt="" width="598" height="374" loading="lazy"><p>Este gancho espera el tuyo</p><button class="b" data-asesor="inicio">Preguntar a Clara</button></div></div>'); };

/* ---------- ficha ---------- */
T.galeria = (p, c) => { const X = window.X, n = X.nombre(p, c); return `<div class="gal"><div class="gal-p">${c.fotos.map((f, i) => `<figure class="${i ? '' : 'on'}${!i && M[p.id] ? ' viva' : ''}">${X.foto(f, '(min-width:900px) 46vw, 100vw', i ? '' : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}${!i && M[p.id] ? '<canvas aria-hidden="true"></canvas>' : ''}</figure>`).join('')}</div>${c.fotos.length > 1 ? `<div class="gal-m" role="group" aria-label="Fotos">${c.fotos.map((f, i) => `<button data-gf="${i}" aria-pressed="${!i}" aria-label="Foto ${i + 1}">${X.foto(f, '90px', '')}</button>`).join('')}</div>` : ''}<div class="gal-n">${c.fotos.map((f, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`; };
T.trasP = p => `<div class="op caeb"><p>¿Hasta dónde te cae?</p>${regla(p)}</div><button class="pre" data-asesor="talla|${p.id}"><i aria-hidden="true"></i><span><b>¿Dudas con la talla?</b> Clara te la dice con tus medidas</span></button>`;
T.viveP = (p, c, v, X) => { const { $, $$ } = X, g = $('.gal', v), h = $('.pd-s h1', v), m = T.anchos[p.id]; viveR(v, X);
  /* si Clara ya saco la talla, la ficha llega con esa puesta */
  const cl = window.CLARA?.talla(p); if (cl && cl.t !== '+') setTimeout(() => { const b = $(`[data-ta="${cl.t}"]`, v); if (!b || b.disabled || $('[data-ta][aria-pressed="true"]', v)) return; b.click(); if (!cl.us) $('[data-tn]', v)?.insertAdjacentHTML('afterend', '<span class="cl-t">, según Clara</span>'); }, 60);
  v.addEventListener('click', e => { if (e.isTrusted && e.target.closest('[data-ta]')) $('.cl-t', v)?.remove(); });
  g.addEventListener('click', e => { const b = e.target.closest('[data-gf]'); if (!b) return; const i = +b.dataset.gf; $$('[data-gf]', g).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('figure', g).forEach((f, j) => f.classList.toggle('on', i === j)); });
  h.className = 'bor'; h.style.setProperty('--r', (m[0] / m[1]).toFixed(3)); h.innerHTML = `<img src="img/n-${p.id}.webp" alt="${p.n}" width="${m[0]}" height="${m[1]}">`; $('img', h).decode().catch(() => {}).then(() => requestAnimationFrame(() => h.classList.add('im')));
  if (M[p.id]) viva(p, $('figure.viva', g), X); };
/* la foto principal, con la tela suelta: la mueve la mano o el dedo */
function viva(p, f, X) {
  const cv = X.$('canvas', f), k = M[p.id]; let R, pr, W = 0, H = 0, mo = null, ac = 0, dentro = 1, n = 0; R = PC.crea(cv, { cae: () => { f.classList.remove('ya'); R = null; } }); if (!R) return;
  pr = R.cuelga({ src: `img/r-${p.id}.webp`, w: k[0], h: k[1], cx: k[2], riel: k[3], rig: k[4] + .05, dura: 1, blando: 1, sem: 1 }); pr.fuera = 0; pr.s = 0;
  const mide = () => { W = f.clientWidth; H = f.clientHeight; if (!W) return; const al = 1.62; R.mide(W, H, Math.min(devicePixelRatio || 1, 2)); R.camara({ alto: al, arriba: .155, ojo: -.62, lejos: 3, x: 0 }); pr.lista = 0; }; mide(); X.oye(window, 'resize', () => { if (R && (f.clientWidth !== W || f.clientHeight !== H)) mide(); });
  X.aLaVista(f, d => { dentro = d; });
  X.cuadro((t, dt) => { if (!R || !dentro || !R.telon || !pr.t || !W) return; const S = t / 1000; ac = Math.min(ac + dt, .05); while (ac >= 1 / 60 - 1e-6) { pr.paso(.007 * Math.sin(S * 1.3), 0, 0, .10 * Math.sin(S * .55), 1 / 60, S, 2.1 + 1.2 * Math.sin(S * .4), 6); if (mo && (mo.dx || mo.dy)) { const e = R.v.alto / H, [a, b] = R.aMundo(mo.x, mo.y, 0); pr.empuja(a, b, lim(mo.dx * e, -.12, .12), lim(mo.dy * e, -.12, .12), .28, .42); pr.vro += lim(mo.dx * e, -.12, .12) * 1.3; mo.dx = mo.dy = 0; } ac -= 1 / 60; }
    R.riel(0, u => [u, 0], -1.4, 1.4, 0, .011); R.pinta({ a: TEL[p.id], e: -1, oa: [.2, .1], f: [.5, .42] }); if (++n === 3) f.classList.add('ya'); });
  X.oye(f, 'pointermove', e => { const r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (mo) { mo.dx += x - mo.x; mo.dy += y - mo.y; mo.x = x; mo.y = y; } else mo = { x, y, dx: 0, dy: 0 }; }); X.oye(f, 'pointerleave', () => { mo = null; }); X.alSalir(() => R?.cierra());
}

/* ---------- agregar: se dobla en cuatro y entra en la bolsa ---------- */
T.vuela = async (de, it, X) => {
  const D = document, p = X.P[it.id], a = de.getBoundingClientRect(), bt = X.$('[data-bolsa]'); X.$('.cab').classList.remove('fuera'); if (!a.width) return; const col = M[p.id], src = col ? `img/c-${p.id}.webp` : `img/${p.id}-m.webp`, r = col ? col[0] / col[1] : .75, h = Math.min(a.height * (col ? .82 : .7), innerHeight * .56, 460), w = h * r;
  const im = new Image(); im.src = src; await Promise.race([im.decode().catch(() => {}), X.espera(260)]); const c = D.createElement('div'); c.className = 'dob' + (col ? '' : ' fo'); c.style.cssText = `width:${w}px;height:${h}px;--im:url(${new URL(src, D.baseURI).href})`; c.innerHTML = '<div class="d1"><i></i><div class="d2"><i></i></div></div>'; D.body.append(c);
  const x0 = lim(a.left + a.width / 2, w / 2 + 8, innerWidth - w / 2 - 8), y0 = lim(a.top + a.height / 2, h / 2 + 70, innerHeight - h / 2), d1 = X.$('.d1', c), d2 = X.$('.d2', c); let t0; const cu = de.closest?.('figure.viva,.tj-f'); if (cu) cu.classList.add('va');
  await new Promise(ok => { const f = t => { t0 ??= t; const q = Math.min(1, (t - t0) / 1050), g = ez(lim(q / .36)), g2 = ez(lim((q - .24) / .26)), e = ez(lim((q - .34) / .66)), b = bt.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2, x = mz(x0, bx, e), y = mz(y0, by, e) - Math.sin(Math.PI * e) * 46, k = mz(1, 30 / (h * .5), e); c.style.transform = `translate(${x - w / 2}px,${y - h / 2}px) scale(${k.toFixed(4)}) rotate(${(Math.sin(q * 7) * 4 * (1 - q) + e * 14).toFixed(2)}deg)`; d2.style.transform = `rotateX(${(g * 176).toFixed(1)}deg)`; d1.style.transform = `translateY(${(g * h * .25).toFixed(1)}px) scaleX(${(1 - g2 * .46).toFixed(3)})`; c.style.opacity = q > .95 ? (1 - q) / .05 : 1; q < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); setTimeout(ok, 1900); });
  c.remove(); cu?.classList.remove('va'); bt.classList.remove('sal'); void bt.offsetWidth; bt.classList.add('sal'); };

/* ---------- gracias: lo que llevas, colgado y listo para salir ---------- */
T.graciasH = u => `<div class="colg" data-colg aria-hidden="true"></div><h2 class="bor gr" style="--r:${(790 / 260).toFixed(3)}"><img src="img/t-gracias.webp" alt="¡Gracias!" width="790" height="260"></h2>`;
T.viveG = (u, v, X) => { const s = X.$('[data-colg]', v); if (!s) return; const l = (u.l || u.bolsa || u.b || u.i || []); const ids = (Array.isArray(l) ? l : []).map(i => i.id).filter(i => X.P[i]).slice(0, 4); s.innerHTML = (ids.length ? ids : ['jardin']).map((k, i) => M[k] ? `<img src="img/c-${k}.webp" alt="" style="--i:${i}">` : `<img class="fo" src="img/${k}-m.webp" alt="" style="--i:${i}">`).join(''); requestAnimationFrame(() => requestAnimationFrame(() => X.$('.gr', v).classList.add('im'))); };
const VUELO = window.VUELO = { mide: (() => { try { return +sessionStorage.getItem('vuelo-mide') || 160; } catch { return 160; } })(), cae, metro, guarda, PARTES };
})();
