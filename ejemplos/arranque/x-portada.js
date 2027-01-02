/* Portada: bajas y la atleta levanta la barra. El nombre sale del piso, detrás de ella, a la altura de la barra. Es un video real recortado cuadro por cuadro. */
(() => {
  const LE = {"A":[338.9,14.4,14.7,"M0 1000 102.2 0H238L338.9 1000H219.9L203.9 795.9H135L119.1 1000ZM144.8 654.6H195.4L171.4 267.8L171 244.2H167.9L167.6 267.8Z"],"R":[291.3,29.4,14.7,"M0 1000V0H110.6Q194.4 0 234.8 73.1Q275.2 146.3 275.2 288.4Q275.2 360.9 261.2 422.8Q247.3 484.7 219.5 516.4L291.3 1000H171.9L120.8 565.7H115.6V1000ZM115.6 448.4Q135.8 448.4 146.2 426Q156.5 403.6 160.5 368.1Q164.4 332.6 164.4 293.9Q164.4 235.6 155 190.6Q145.6 145.6 115.6 145.6Z"],"N":[293.4,29.4,29.6,"M0 1000V0H104.9L176.5 439.7L183.7 498.5H186.2V0H293.4V1000H195.9L117.6 564L109.7 489H107.2V1000Z"],"Q":[290.2,22.6,20.5,"M290.2 1000Q241.5 1000 214 986.9Q186.5 973.8 174.2 957.4Q164.7 960.3 151.2 961.6Q137.7 962.9 126.5 962.9Q77.7 962.9 50.2 946Q22.8 929.1 11.4 902.5Q0 857.7 0 807.1V192.9Q0 141.1 12.8 94.6Q25.7 48.1 55.5 18.6Q85.3 -10.9 137.1 -10.9Q188.9 -10.9 219.7 18.6Q250.4 48.1 264.2 94.6Q277.9 141.1 277.9 192.9V807.1Q277.9 840.3 271.8 870.6Q265.6 900.5 255.1 916.1Q259 924.2 268.4 927.2Q277.9 930.3 290.2 930.4ZM138.3 832Q151.2 832 155.5 814Q159.8 795.9 159.8 771.1V192.9Q159.8 167.5 155.5 149.8Q151.2 132 138.3 132Q126.2 132 122.2 150.1Q118.2 168.2 118.2 192.9V771.1Q118.2 795.9 122.2 814Q126.3 832 138.3 832Z"],"U":[277.9,29.4,29.4,"M139.6 1010.9Q84.6 1010.9 54.2 983.9Q23.7 956.9 11.9 910.4Q0 863.9 0 807.1V0H115.6V807.1Q115.6 835.7 120.6 851.9Q125.6 868 139.6 868Q153 868 157.7 851.6Q162.3 835.1 162.3 807.1V0H277.9V807.1Q277.9 863.9 266.4 910.1Q254.8 956.2 224.7 983.6Q194.6 1010.9 139.6 1010.9Z"],"E":[234.7,29.4,29.1,"M0 1000V0H234.7V151H115.6V420.4H207.9V567.3H115.6V849H234.7V1000Z"]}, K = [0,3,6,9,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,149,152,155,158,161,164], YB = [1046,1046,1046,1045,1041,1036,1032,1028,1023,1018,1012,1006,999,992,984,977,969,961,952,944,937,931,925,917,908,899,889,878,867,856,845,833,820,806,792,776,761,746,731,717,704,692,682,672,664,657,652,649,647,647,648,650,658,670,683,693,701,706,709,710,710,709,707,705,703,702,701,700,699,697,694,690,685,678,674,670,666,662,658,653,649,644,640,635,630,626,621,616,611,606,601,596,591,585,579,573,567,560,554,547,540,533,527,520,515,509,504,500,497,493,491,489,488,488,488,489,491,492,491,491,493,494], N = K.length, CW = 2310, CH = 1164, CX = 1190, PISO = 1070, CAJ = [770, 390, 820, 774], ALTO = 517, HUECO = 150, DISCO = 82, Y0 = 1046, Y1 = 491;
  const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t, nn = i => String(i).padStart(3, '0');
  const tramo = (T, x) => { let i = 0; while (i < T.length - 2 && x > T[i + 1][0]) i++; const a = T[i], b = T[i + 1]; return mez(a[1], b[1], lim((x - a[0]) / (b[0] - a[0]))); };
  /* del scroll al cuadro del video: el jalón, el salto bajo la barra, la pausa abajo y la subida */
  const jj = k => { let i = 0; while (i < N - 2 && k > K[i + 1]) i++; return i + lim((k - K[i]) / (K[i + 1] - K[i])); }, TR = [[0, 0], [.05, 14], [.36, 46], [.46, 60], [.55, 104], [.84, 146], [1, 164]].map(([p, k]) => [p, jj(k)]);
  const barra = j => { j = lim(j, 0, N - 1); const a = Math.floor(j); return mez(YB[a], YB[Math.min(N - 1, a + 1)], j - a); };
  const PAL = 'ARRANQUE', FRENTE = '#d3202a';
  /* cada letra es un bloque: el canto se ve del lado del centro, y más cuanto más lejos está */
  const letra = (c, dx) => { const [w, , , d] = LE[c], n = Math.max(2, Math.round(Math.abs(dx) * .034 / 3)), g = Math.sign(-dx) || 1, id = 'l' + c, m = 60; return `<svg class="po-l" viewBox="${-m} -20 ${w + 2 * m} 1030" aria-hidden="true"><g class="ca">${Array.from({ length: n }, (_, i) => `<path transform="translate(${(g * (n - i) * 3).toFixed(1)} 0)" d="${d}"/>`).join('')}</g><path class="fr" d="${d}"/></svg>`; };
  window.PORTADA = {
    html: X => { const e = ALTO / 1000, x = []; let q = 0; [...'ARRA'].forEach(c => { const [w, l, r] = LE[c]; x.push(q + l); q += l + w + r; }); const wa = q - LE.A[2]; q = 0; [...'NQUE'].forEach(c => { const [w, l, r] = LE[c]; x.push(q + l - LE.N[1]); q += l + w + r; }); PORTADA.x = x.map((v, i) => i < 4 ? (v - wa) - HUECO / 2 / e : v + HUECO / 2 / e); let z = 0; PORTADA.xj = [...PAL].map(c => { const [w, l, r] = LE[c], v = z + l; z += l + w + r; return v; }); PORTADA.an = z - LE.A[1] - LE.E[2];
      return `<section class="po" aria-label="Portada"><div class="po-e"><div class="po-s">
<img class="po-b" src="at/fondo.webp" alt="Una atleta agachada frente a la barra, en un gimnasio con ventanales que dan a la montaña" fetchpriority="high">
<div class="po-g"></div><div class="po-w" aria-hidden="true">${[...PAL].map((c, i) => letra(c, (PORTADA.x[i] + LE[c][0] / 2))).join('')}</div><div class="po-k"></div>
<img class="po-o" src="at/objetos.webp" alt=""></div><i class="po-v"></i>
<h1 class="po-h">Puedes con más.</h1>
<div class="po-s"><img class="po-a" src="at/l/000.webp" alt=""><canvas class="po-c" width="${CAJ[2]}" height="${CAJ[3]}" aria-hidden="true"></canvas></div>
<p class="po-ej">Tienda y datos de ejemplo</p>
<div class="po-t"><p>Pesas, máquinas y clases en Surco, San Miguel y Huaraz.</p><div class="po-bt"><button class="b" type="button" data-ir="#membresias">Ver membresías</button><a class="b bw" href="#/p/pase/u">Pase de un día, ${X.sol(X.P.pase.precio)}</a></div></div>
<div class="po-f"><p>Arranque: la barra sube del piso a lo alto en un solo movimiento.</p>${window.SEDES.buscaH('po')}</div></div></section>`; },
    vive(v, X) {
      const sec = v.querySelector('.po'), $ = s => sec.querySelector(s), esc = $('.po-e'), sce = [...sec.querySelectorAll('.po-s')], cv = $('canvas'), C = cv.getContext('2d'), pri = $('.po-a'), W_ = $('.po-w'), le = [...W_.children], hh = $('.po-h'), tx = $('.po-t'), fi = $('.po-f'), gr = $('.po-g'), so = $('.po-k'), red = navigator.connection || {};
      const floja = red.saveData || /2g/.test(red.effectiveType || ''), PASO = floja ? 3 : 1; let W = 0, H = 0, mov = 0, k = 1, sx = 0, sy = 0, REC = 1, cur = 0, meta = 0, pp = 0, yy = -1, sucio = 1, dentro = true, viva = true, ult = -1, hb = 0, hAl = 0, LX = [], LS = 1, LH = 0, pT = .6;
      /* carga: uno de cada ocho, luego el comienzo y después lo que esté más cerca del scroll */
      const blob = [], bmp = new Map(), dec = new Set(), falla = {}, cola = [], pon = i => { if (i < N && !cola.includes(i)) cola.push(i); };
      for (let i = 0; i < N; i += 8) pon(i); for (let i = 1; i < 14; i++) pon(i); pon(N - 1); let fijos = cola.length; for (let i = 0; i < N; i += PASO) pon(i);
      const sig = () => { if (fijos > 0) { fijos--; return cola.shift(); } let q = 0, m = 1e9; cola.forEach((i, j) => { const d = i >= cur ? i - cur : (cur - i) * 1.6; if (d < m) { m = d; q = j; } }); return cola.splice(q, 1)[0]; };
      const baja = async () => { while (viva && cola.length) { const i = sig(); try { const r = await fetch(`at/l/${nn(i)}.webp`); if (!r.ok) throw 0; blob[i] = await r.blob(); sucio = 1; } catch { falla[i] = (falla[i] || 0) + 1; if (falla[i] < 3) { await new Promise(z => setTimeout(z, 500)); cola.push(i); } } } };
      const abre = i => { if (i < 0 || i >= N || !blob[i] || bmp.has(i) || dec.has(i) || dec.size > 5) return; dec.add(i); createImageBitmap(blob[i]).then(b => { dec.delete(i); if (!viva) return b.close(); bmp.set(i, b); sucio = 1; }).catch(() => dec.delete(i)); };
      const cercano = (i, t = N) => { for (let d = 0; d <= t; d++) { if (bmp.has(i - d)) return i - d; if (bmp.has(i + d)) return i + d; } return -1; };
      const ventana = i => { const n = mov ? 8 : 12; abre(i); for (let d = 1; d <= n; d++) { abre(i + d); abre(i - d); } if (dec.size < 2) for (let d = n; d < N; d++) if (blob[i + d] && cercano(i + d, 6) < 0) { abre(i + d); break; } for (const [q, b] of bmp) if (Math.abs(q - i) > n + 6 && q % 8) { b.close(); bmp.delete(q); } };
      const mide = () => {
        W = esc.clientWidth; H = esc.clientHeight; mov = W < 900 && H > W * .98; sec.classList.toggle('mov', mov); const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cab')) || 64;
        k = mov ? Math.min(W / 800, (H - cab) * .72 / CH) : Math.max(W / CW, (H - cab - 10) / 790); sx = lim(W / 2 - CX * k, W - CW * k, 0); if (mov) sx = W / 2 - CX * k; sy = H - CH * k;
        sce.forEach(e => e.style.transform = `translate3d(${sx.toFixed(2)}px,${sy.toFixed(2)}px,0) scale(${k.toFixed(5)})`); REC = Math.round(Math.min(Math.max(H, 640), 1050) * (mov ? 2.5 : 2.8)); sec.style.height = `calc(100svh + ${REC}px)`;
        window.TIENDA.cabHasta = mov ? REC + 6 : REC + H - 90; window.TIENDA.cabFuera = mov ? REC + 6 : REC + H * .6;
        if (mov) { const an = (W - 2 * 18) / k; LS = an / PORTADA.an; LX = PORTADA.xj.map(x => CX - an / 2 + (x - LE.A[1]) * LS); } else { /* en pantallas menos anchas el nombre se achica hasta entrar completo */ const e = ALTO / 1000, ax = sx + CX * k, li = (Math.min(ax, W - ax) - Math.max(16, W * .018)) / k - HUECO / 2, la = Math.max(-PORTADA.x[0], PORTADA.x[7] + LE.E[0]) * e - HUECO / 2, f = lim(li / la, .3, 1); LS = e * f; LX = PORTADA.x.map((x, i) => { const z = (i < 4 ? -1 : 1) * HUECO / 2; return CX + z + (x * e - z) * f; }); } LH = 1000 * LS;
        le.forEach((e, i) => { const w = LE[PAL[i]][0] + 120; e.style.width = w * LS + 'px'; e.style.height = 1030 * LS + 'px'; e.style.left = LX[i] - 60 * LS + 'px'; e.style.top = PISO - 1000 * LS - 20 * LS + 'px'; });
        /* si el buscador del final chocara con el nombre, se queda sin su frase */
        fi.classList.remove('sola'); if (mov && fi.offsetTop + fi.offsetHeight + 10 > sy + (barra(N - 1) - DISCO - 12 - LH) * k) fi.classList.add('sola');
        hh.style.transform = 'none'; const r = hh.getBoundingClientRect(), q = esc.getBoundingClientRect(); hb = r.bottom - q.top; hAl = r.height; pT = .6; if (mov) for (let p = .1; p < .6; p += .01) if (Math.min(...le.map((e, i) => sy + (PISO + sube(i, tramo(TR, p))[0] - LH) * k)) < hb + 14) { pT = Math.max(.06, p - .1); break; } yy = -1; sucio = 1;
      };
      const sube = (i, j) => { const d = Math.abs(i - 3.5), y = barra(j - (d - .5) * 1.7), q = lim((Y0 - y) / (Y0 - Y1), 0, 1.02); return [mov ? mez(LH * 1.04, y - DISCO - 12 - PISO, sua(q / .62)) : (1 - q) * LH * 1.02, q]; };
      const textos = (p, j) => {
        const o = 1 - sua((p - .03) / .1); tx.style.opacity = o.toFixed(3); tx.style.transform = mov ? '' : `translate3d(0,${((1 - o) * -14).toFixed(1)}px,0)`; if (tx.inert !== o < .3) tx.inert = o < .3; tx.style.visibility = o > .01 ? '' : 'hidden';
        const tope = sy + (barra(j) - DISCO) * k; if (!mov) { const s = Math.min(0, tope - 16 - hb), a = 1 - sua(-s / (hAl * .5)); hh.style.transform = `translate3d(0,${s.toFixed(1)}px,0)`; hh.style.opacity = a.toFixed(3); hh.style.visibility = a > .01 ? '' : 'hidden'; }
        const f = sua(mov ? (p - .79) / .1 : (p - .85) / .1); fi.style.opacity = f.toFixed(3); fi.style.visibility = f > .01 ? 'visible' : 'hidden'; if (fi.inert !== f < .5) fi.inert = f < .5;
        /* letras: las del centro suben con la barra y las de los lados la siguen un instante después */
        let m = 0; le.forEach((e, i) => { const [t, q] = sube(i, j); e.style.transform = `translate3d(0,${t.toFixed(1)}px,0)`; e.style.visibility = q > .004 ? 'visible' : 'hidden'; m = Math.max(m, q); });
        /* celular: el titular se va antes de que el nombre lo toque */
        if (mov) { const a = 1 - sua((p - pT) / .1); hh.style.opacity = a.toFixed(3); hh.style.visibility = a > .01 ? '' : 'hidden'; }
        so.style.opacity = sua(m * 1.6).toFixed(3);
      };
      const pinta = () => { const i = Math.round(cur); ventana(i); const q = cercano(i); if (q < 0) return; C.globalCompositeOperation = 'copy'; C.drawImage(bmp.get(q), 0, 0, CAJ[2], CAJ[3]); if (ult < 0) { cv.style.visibility = 'visible'; pri.style.visibility = 'hidden'; } ult = q; };
      const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(-sec.getBoundingClientRect().top / REC), pinto = () => { pinta(); textos(pp, Math.abs(ult - cur) > 1.2 && ult >= 0 ? ult : cur); };
      X.oye(window, 'resize', () => { if (esc.clientWidth !== W || Math.abs(esc.clientHeight - H) > 90) mide(); }); X.aLaVista(sec, d => { dentro = d; }, '120px'); mide(); document.fonts?.ready.then(() => viva && mide()); for (let q = 0; q < 8; q++) baja();
      sec.querySelectorAll('[data-ir]').forEach(b => X.oye(b, 'click', () => { const e = v.querySelector(b.dataset.ir); if (!e) return; const y = e.getBoundingClientRect().top + scrollY; X.lenis ? X.lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: 'smooth' }); }));
      cur = tramo(TR, leer());
      X.cuadro((t, dt) => {
        if (!dentro) return; dt = Math.min(dt || .016, .05); const p = leer(); if (p !== yy) { yy = p; meta = tramo(TR, p); sucio = 1; }
        const an = cur, d = meta - cur; cur = Math.abs(d) < .02 ? meta : cur + d * (1 - Math.exp(-dt * 14)); pp += (p - pp) * (1 - Math.exp(-dt * 14)); if (Math.abs(p - pp) < .0004) pp = p; else sucio = 1;
        if (cur !== an || sucio) { sucio = 0; pinto(); }
      });
      PORTADA.ya = p => { yy = p; meta = cur = tramo(TR, p); pp = p; pinto(); };
      X.alSalir(() => { viva = false; for (const b of bmp.values()) b.close(); bmp.clear(); });
      window.ARRANCA = { get cur() { return cur; }, get p() { return pp; }, get listos() { return blob.filter(Boolean).length; }, get ult() { return ult; }, get k() { return k; }, get sy() { return sy; }, N };
    }
  };
})();
