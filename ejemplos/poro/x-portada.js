// Portada: un espejo empañado, a pantalla completa. Al bajar, la mano lo limpia; después el espejo se aleja y era la «o» de poro.
(() => {
  const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t;
  /* contornos de la letra de la marca, en milésimas */
  const LE = {
    p: 'M63 -204V501H136V447Q201 509 298 509Q369 509 426 474Q483 440 516 382Q550 324 550 251Q550 178 516 120Q483 61 426 26Q369 -8 297 -8Q253 -8 212 7Q171 22 137 50V-204ZM291 57Q344 57 386 82Q428 108 452 152Q477 195 477 250Q477 305 452 349Q428 393 386 418Q344 444 291 444Q244 444 204 426Q163 407 137 374V126Q163 94 204 76Q245 57 291 57Z',
    o: 'M296 -10Q225 -10 166 24Q108 59 74 118Q40 177 40 250Q40 323 74 382Q108 441 166 476Q225 510 296 510Q368 510 426 476Q484 441 518 382Q552 323 552 250Q552 177 518 118Q484 59 426 24Q368 -10 296 -10ZM296 56Q347 56 388 82Q430 108 454 152Q479 196 479 250Q479 305 454 348Q430 392 388 418Q347 444 296 444Q245 444 204 418Q162 392 138 348Q113 305 113 250Q113 196 138 152Q162 108 204 82Q245 56 296 56Z',
    r: 'M63 0V501H137V430Q160 469 196 490Q231 512 277 512Q303 512 324 505V437Q311 442 298 444Q285 446 272 446Q226 446 192 420Q157 393 137 343V0Z'
  }, HUECO = 'M296 56Q347 56 388 82Q430 108 454 152Q479 196 479 250Q479 305 454 348Q430 392 388 418Q347 444 296 444Q245 444 204 418Q162 392 138 348Q113 305 113 250Q113 196 138 152Q162 108 204 82Q245 56 296 56Z';
  const UNA = { l: [['p', 0, 0], ['o', 590, 0], ['r', 1182, 0], ['o', 1493, 0]], x0: 63, x1: 2045, y0: -204, y1: 512 }, DOS = { l: [['p', 0, 0], ['o', 590, 0], ['r', 279, -780], ['o', 590, -780]], x0: 63, x1: 1142, y0: -790, y1: 512 };
  const P1 = .055, P2 = .6, P3 = .64, P4 = .97; /* empieza a limpiar, limpio, se aleja, llegó */
  window.PORTADA = {
    html: () => `<section class="po" aria-label="Portada"><div class="po-s"><h1 class="sr">Cara lavada. Cuidado de la piel en cuatro pasos.</h1>
<div class="po-e"><img class="po-i" src="" alt="Mujer de bata blanca mirándose al espejo" fetchpriority="high"><video class="po-v" muted playsinline loop preload="auto" tabindex="-1" aria-hidden="true"></video><canvas class="po-g" aria-hidden="true"></canvas></div><canvas class="po-m" aria-hidden="true"></canvas>
<div class="po-t"><p>Limpia, trata, hidrata y protege. Cuatro pasos y nada más.</p><div><button class="b" data-po-ve>Ver los cuatro pasos</button><button class="b b2" data-asesor="piel" data-as-di="No sé qué usar en mi piel">¿No sabes cuál es tu piel?</button></div></div>
<div class="po-f" inert><p>Poro es cuidado de la piel sin vueltas. Cada frasco dice para qué sirve y cuánto te dura.</p><a class="b" href="#/c/todo">Ver los productos</a></div>
<button class="po-pa" data-po-pa aria-label="Pausar el reflejo"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path class="a" d="M7 5v10M13 5v10"/><path class="b_" d="M7 4.5v11l8.5-5.5z"/></svg></button><p class="po-ej">Tienda y datos de ejemplo</p></div></section>`,
    vive(v, X) {
      const sec = v.querySelector('.po'), $ = s => sec.querySelector(s), esc = $('.po-s'), esp = $('.po-e'), img = $('.po-i'), vid = $('.po-v'), cv = $('.po-g'), cm = $('.po-m'), cg = cm.getContext('2d'), tx = $('.po-t'), fi = $('.po-f'), pa = $('.po-pa'), M = window.Mano;
      const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, red = navigator.connection || {}, ink = getComputedStyle(document.documentElement).getPropertyValue('--verde').trim();
      const PG = { p: new Path2D(LE.p), o: new Path2D(LE.o), r: new Path2D(LE.r), h: new Path2D(HUECO) };
      let W = 0, H = 0, mov = 0, dpr = 1, S = 1, X0 = 0, Y0 = 0, K0 = 1, LO = UNA, F = [0, 0], T = null, B = null, le = 60, k = .7, gl = null, dentro = true, viva = true, sucio = 1, pp = -1, nace = 0, fase = 0, nuevo = 0, listo = 0, alto = 1, par = 0, vivo = 0, chor = [], pts = [], got = [], tU = 0, hq = 0;
      const mk = document.createElement('canvas'), mg = mk.getContext('2d'), tapa = new Image(); tapa.src = 'img/tapa.webp'; tapa.onload = () => sucio = 1;
      try { gl = window.Vaho(cv, { borra: 1.05 }); } catch (e) { gl = null; } if (!gl) sec.classList.add('sin');
      const pon = () => { const c = innerHeight > innerWidth * 1.02, a = 'v/espejo' + (c ? '-m' : ''); if (img.dataset.a === a) return; img.dataset.a = a; vivo = 0; img.src = a + '.webp'; img.onload = () => { if (!vivo && gl) { gl.fuente(img); sucio = 1; listo = listo || 1; } }; if (red.saveData) return; vid.poster = a + '.webp'; vid.src = a + '.mp4'; vid.load(); if (!par && dentro) vid.play().catch(() => {}); };
      if (vid.requestVideoFrameCallback) { const cb = () => { nuevo = 1; if (viva) vid.requestVideoFrameCallback(cb); }; vid.requestVideoFrameCallback(cb); } let tv = -1;
      const mide = () => {
        W = esc.clientWidth; H = esc.clientHeight; mov = H > W * 1.02 && W < 900; sec.classList.toggle('mov', !!mov); dpr = Math.min(devicePixelRatio || 1, mov ? 2 : 1.5); const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cab')) || 64, mar = parseFloat(getComputedStyle(tx).left) || 20;
        alto = Math.round(mov ? H * 2.35 : Math.max(1500, H * 2.5)); sec.style.height = `calc(100svh + ${alto}px)`;
        /* la cara queda donde la foto la tiene; en vertical, al centro */
        if (gl) { gl.foco(mov ? .5 : .56, .5, mov ? .5 : .56, .5); gl.talla(W, H, dpr); F = gl.donde(mov ? .5 : .557, .5); } else F = [W * (mov ? .5 : .557), H * .5];
        k = Math.min(1, 1180 / W, (mov ? 1.25 : 1)); if (mov) k = 1.15; mk.width = Math.round(W * k); mk.height = Math.round(H * k);
        /* lo escrito con el dedo: una línea, o dos en el celular */
        if (mov) { const a0 = cab + 42, ab = tx.offsetTop - 14 - a0; le = Math.min((W - mar * 2 + 6) / (M.ancho('lavada') + .5), H * .1, ab / 4.15); const y = a0 + Math.min((ab - le * 4.15) / 2, H * .2) + le * 1.1; T = M.escribe('cara', mar - 2, y, le); const T2 = M.escribe('lavada', mar - 2, y + le * 2.75, le); T2.forEach(q => T.push(q)); T.total += T2.total; }
        else { le = Math.min((W - mar * 2.6) / (M.ancho('cara lavada') + .42), H * .2); const an = le * (M.ancho('cara lavada') + .42); T = M.escribe('cara lavada', Math.max(mar * 1.1, (W - an) / 2), H * (H < 481 ? .43 : .5) + le * .62, le); }
        chor = (mov ? [[0, 1.1], [3, 1.5], [4, .8], [9, 1.3]] : [[0, .5], [3, 1.35], [4, .62], [9, .9]]).map(([i, h], n) => { const Q = T[i] || T[0]; let q = Q[0]; Q.forEach(a => { if (a[1] > q[1]) q = a; }); return { x: q[0], y: q[1], h: Math.min(mov ? Math.max(4, tx.offsetTop - 12 - q[1]) : 1e4, h * le * (H < 481 ? .4 : 1)), w: Math.max(3.2, le * .048), s: n * 2 + 1, t: .8 + n * 1.7 }; });
        B = M.barrido(W, H, mov ? Math.max(H * .17, 120) : H * .27);
        /* la palabra: qué tan grande cabe y dónde se detiene */
        LO = mov ? DOS : UNA; const ht = fi.offsetHeight, g = mov ? 26 : 30, ab = mov ? 22 : 30, arr = cab + (mov ? 34 : 0), li = H - arr, wS = (W - mar * 2) / (LO.x1 - LO.x0) * 1000; S = mov ? Math.min(wS, (li - ab * 2 - g - ht) / 1.302) : Math.min(wS, (li - ab * 2) / .716, (li - ab * 2 - g - ht) / .512);
        const bl = mov ? 1.302 * S + g + ht : Math.max(.716 * S, .512 * S + g + ht); X0 = (W - (LO.x1 - LO.x0) * S / 1000) / 2 - LO.x0 * S / 1000; Y0 = arr + (li - bl) / 2 + .512 * S;
        fi.style.left = Math.round(mov ? mar : X0 + (590 + 40) * S / 1000) + 'px'; fi.style.top = Math.round(Y0 + (mov ? .79 * S : 0) + g) + 'px';
        const dx = Math.max(F[0], W - F[0]), dy = Math.max(F[1], H - F[1]); K0 = Math.hypot(dx / .183, dy / .194) * 1.03 / S;
        cm.width = Math.round(W * dpr); cm.height = Math.round(H * dpr); mascara(0, 9); if (gl && listo) gl.vapor(); sucio = 1;
      };
      /* la máscara: lo escrito, la mano que baja y el paso del mouse */
      const mascara = (q, t) => {
        mg.setTransform(1, 0, 0, 1, 0, 0); mg.globalCompositeOperation = 'source-over'; mg.globalAlpha = 1; mg.fillStyle = '#000'; mg.fillRect(0, 0, mk.width, mk.height); mg.setTransform(k, 0, 0, k, 0, 0); mg.lineCap = mg.lineJoin = 'round'; mg.globalCompositeOperation = 'lighten';
        const s = nace ? (t - nace) / 1000 : 99; mg.strokeStyle = '#f00'; M.trazo(mg, T, le * .155, window.LETRA ?? (quieto ? 1 : sua(lim(s / 1.9))), le);
        chor.forEach(c => { const u = window.LETRA < 1 ? 0 : quieto ? 1 : lim((s - 1.7 - c.t) / 9); if (u > 0) M.gota(mg, c.x, c.y, (1 - (1 - u) * (1 - u)) * c.h, c.w, c.s); });
        if (q > 0) M.limpia(mg, B, q); if (q > .9) { mg.globalAlpha = sua((q - .9) / .1); mg.fillStyle = '#f00'; mg.fillRect(0, 0, W, H); mg.globalAlpha = 1; }
        const an = mov ? 44 : Math.max(46, H * .062);
        for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if (b.i) continue; const e = (t - b.t) / 1000, al = 1 - sua((e - 4.5) / 6); if (al <= .02) continue; mg.globalAlpha = al; mg.strokeStyle = '#f00'; const n = [-(b.y - a.y), b.x - a.x], l = Math.hypot(n[0], n[1]) || 1; for (const [d, w] of [[-.34, .33], [0, .37], [.33, .32]]) { mg.lineWidth = an * w; mg.beginPath(); mg.moveTo(a.x + n[0] / l * d * an, a.y + n[1] / l * d * an); mg.lineTo(b.x + n[0] / l * d * an, b.y + n[1] / l * d * an); mg.stroke(); } }
        got.forEach(c => { const e = (t - c.t) / 1000, u = lim((e - .3) / 5); M.gota(mg, c.x, c.y, (1 - (1 - u) * (1 - u)) * c.h, c.w, c.s, 1 - sua((e - 6) / 5)); }); mg.globalAlpha = 1;
        if (gl) gl.mascara(mk);
      };
      /* el espejo se aleja: era el hueco de una letra */
      const lejos = t => {
        const on = t > 0; if (!on) { if (cm.dataset.on) { delete cm.dataset.on; cm.style.visibility = 'hidden'; esp.style.transform = ''; } return; } cm.dataset.on = 1; cm.style.visibility = 'visible';
        const e = mez(t, sua(t), .6), K = Math.pow(K0, 1 - e), s = S * K, c1 = [X0 + 886 * S / 1000, Y0 - 250 * S / 1000], u = K0 > 1 ? (K - 1) / (K0 - 1) : 0, C = [mez(c1[0], F[0], u), mez(c1[1], F[1], u)], ox = C[0] - 886 * s / 1000, oy = C[1] + 250 * s / 1000;
        const a = .183 * s, b = .194 * s, hx0 = Math.max(0, C[0] - a), hx1 = Math.min(W, C[0] + a), hy0 = Math.max(0, C[1] - b), hy1 = Math.min(H, C[1] + b), z1 = Math.max(.388 * S / (H * .9), .366 * S / (W * .97)), z = lim(Math.max((hy1 - hy0) / (H * .9), (hx1 - hx0) / (W * .97)), z1, 1), w = z1 < 1 ? (1 - z) / (1 - z1) : 1;
        const ix = lim(mez(F[0], C[0], w), hx1 - (W - F[0]) * z, hx0 + F[0] * z), iy = lim(mez(F[1], C[1], w), hy1 - (H - F[1]) * z, hy0 + F[1] * z); esp.style.transform = `translate(${(ix - F[0] * z).toFixed(2)}px,${(iy - F[1] * z).toFixed(2)}px) scale(${z.toFixed(5)})`;
        cg.setTransform(dpr, 0, 0, dpr, 0, 0); cg.clearRect(0, 0, W, H); const G = new Path2D(); G.rect(-2, -2, W + 4, H + 4); G.addPath(PG.h, new DOMMatrix([s / 1000, 0, 0, -s / 1000, ox + .59 * s, oy])); cg.fillStyle = '#fff'; cg.fill(G, 'evenodd');
        LO.l.forEach(([g, x, y], i) => { cg.setTransform(dpr * s / 1000, 0, 0, -dpr * s / 1000, dpr * (ox + x * s / 1000), dpr * (oy - y * s / 1000)); if (i === 3 && tapa.naturalWidth) { cg.save(); cg.clip(PG.h); cg.scale(1, -1); cg.drawImage(tapa, 296 - 200, -250 - 200, 400, 400); cg.restore(); } cg.fillStyle = ink; cg.fill(PG[g]); }); cg.setTransform(1, 0, 0, 1, 0, 0);
      };
      const lee = () => { const r = sec.getBoundingClientRect(); return lim(-r.top / Math.max(1, r.height - innerHeight)); };
      const pinta = t => {
        const p = lee(), mueve = Math.abs(p - pp) > .00005; if (!nace && listo) nace = t;
        /* el video: en reposo va y viene; cuando el espejo se limpia, sigue la toma y sonríe */
        if (!window.FILMA && vid.readyState >= 2) { const c = vid.currentTime; if (!fase && p > .3) { fase = 1; vid.currentTime = c < 3.6 ? 7.2 + c : c < 7.2 ? 14.4 - c : c; } else if (fase && p < .04) { fase = 0; vid.currentTime = 0; } else if (!fase && c >= 7.12) vid.currentTime = Math.max(0, c - 7.2); else if (fase && c >= 24.1) vid.currentTime = 15.2; }
        if (gl && vid.readyState >= 2 && (nuevo || (!vid.requestVideoFrameCallback && vid.currentTime !== tv) || window.FILMA)) { nuevo = 0; tv = vid.currentTime; gl.fuente(vid); vivo = 1; listo = 1; sucio = 1; }
        const q = lim((p - P1) / (P2 - P1)), s = nace ? (t - nace) / 1000 : 0, escribiendo = !quieto && s < 18; pts = pts.filter(a => t - a.t < 10600); got = got.filter(a => t - a.t < 11000);
        const agua = hq !== q || p < P3 && (mueve || (escribiendo && p < .5) || pts.length || got.length || tU); tU = pts.length || got.length ? 1 : 0; if (agua) { mascara(q, t); hq = q; sucio = 1; }
        if (mueve || sucio) { if (gl && listo) { gl.pinta({ vapor: 1 - sua((p - P2 + .05) / .07), grano: 1 }); if (!cv.dataset.ya) { cv.dataset.ya = 1; cv.style.opacity = 1; } } lejos(sua(0) + lim((p - P3) / (P4 - P3))); }
        if (mueve) { const a = 1 - sua((p - .17) / .1), b = sua((p - .9) / .06); tx.style.opacity = a; tx.style.visibility = a > .01 ? 'visible' : 'hidden'; if (tx.inert !== a < .4) tx.inert = a < .4; fi.style.opacity = b; fi.style.visibility = b > .01 ? 'visible' : 'hidden'; if (fi.inert !== b < .5) fi.inert = b < .5; pa.style.visibility = p < P3 ? 'visible' : 'hidden'; pp = p; }
        if (!gl && mueve) esp.style.setProperty('--n', (1 - sua(q)).toFixed(3)); sucio = 0;
      };
      /* la mano de quien mira */
      let ul = null; X.oye(esc, 'pointermove', e => { if (pp > P2 || !e.isPrimary) return; const t = performance.now(), r = esc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, a = pts[pts.length - 1], c = !a || t - a.t > 220; if (a && !c && Math.hypot(x - a.x, y - a.y) < 5) return; pts.push({ x, y, t, i: c ? 1 : 0 }); if (pts.length > 420) pts.shift(); ul = (ul || 0) + (a && !c ? Math.hypot(x - a.x, y - a.y) : 0); if (ul > 300) { ul = 0; got.push({ x, y: y + (mov ? 18 : H * .028), t, h: 40 + M.az(x) * H * .16, w: 3.4 + M.az(y) * 2, s: x }); } }, { passive: true });
      X.oye(sec, 'click', e => { if (e.target.closest('[data-po-ve]')) { const d = v.querySelector('.ru'), y = d.getBoundingClientRect().top + scrollY - 40; X.lenis ? X.lenis.scrollTo(y, { duration: 2.6 }) : scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' }); } if (e.target.closest('[data-po-pa]')) { par = !par; par ? vid.pause() : vid.play().catch(() => {}); pa.classList.toggle('on', !!par); pa.setAttribute('aria-label', par ? 'Mover el reflejo' : 'Pausar el reflejo'); } });
      pon(); mide(); X.oye(window, 'resize', () => { pon(); mide(); pinta(performance.now()); }); document.fonts?.ready.then(() => viva && mide()); if (gl) gl.vuelve = () => { mascara(0, 9); sucio = 1; pp = -1; };
      X.aLaVista(sec, d => { dentro = d; if (!par && !window.FILMA) d ? vid.play().catch(() => {}) : vid.pause(); }, '80px'); X.cuadro(t => { if (dentro) pinta(t); }); X.alSalir(() => { viva = false; vid.pause(); vid.removeAttribute('src'); vid.load(); gl?.fuera(); });
    }
  };
})();
