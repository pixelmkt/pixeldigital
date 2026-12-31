/* x-portada.js: seis latas, seis sabores. Al bajar, la lata gira y el sabor que sigue revienta desde ella: color, nombre, chorro y fruta cambian juntos */
(() => {
const T = window.TIENDA, D = document, PI = Math.PI;
const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, st = (a, b, x) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mez = (a, b, t) => a + (b - a) * t, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
/* curva por puntos: [[u, valor]…] */
const tramo = (l, u) => { if (u <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (u <= l[i][0]) { const q = (u - l[i - 1][0]) / (l[i][0] - l[i - 1][0]); return mez(l[i - 1][1], l[i][1], q); } return l[l.length - 1][1]; };
/* cada sabor: producto, clave, sabor en corto, color (orilla, centro, agua), chorro (toma, giro, lado) y fruta [foto, x, y, tamaño, giro, vuelta, desenfoque, delante, lado]; todo medido en altos de lata desde su centro */
const SALE = [
  ['blowup', 'bufresa', 'Fresa', ['#70081a', '#d4203a', '#ffa3aa'], [0, 0, 1], [['fresa', -.5, -.36, .22, -1.1, .7, 0, 0, -1], ['sandia2', .5, -.31, .3, .5, -.6, 0, 0], ['sandia', -1.1, -.25, .2, .8, .5, 5, 0], ['fresa2', 1.08, -.43, .15, .3, -.7, 5, 0], ['fresa', -.37, .38, .31, .2, .55, 0, 1], ['fresa2', .39, .33, .24, -.6, -.6, 0, 1], ['sandia', .2, .56, .2, 1.9, .6, 3, 1]]],
  ['c4', 'hielo', 'Helado', ['#062b60', '#1a6ac4', '#aed9ff'], [1, .2, 1], [['hielo1', -.51, -.36, .25, .3, -.6, 0, 0], ['hielo1', .52, -.3, .3, -.5, .6, 0, 0, -1], ['hielo1', -1.1, -.26, .17, .9, .5, 5, 0], ['hielo1', 1.12, -.4, .19, 1.4, -.5, 5, 0], ['hielo1', -.38, .37, .34, -.2, .45, 0, 1], ['hielo1', .39, .36, .25, 1, -.6, 0, 1, -1], ['hielo1', .13, .57, .17, .4, .6, 3, 1]]],
  ['blowup', 'bupina', 'Piña', ['#8c4500', '#e0901a', '#ffe6ab'], [0, .35, -1], [['pina3', .53, -.335, .36, .42, -.35, 0, 0], ['pina', -.52, -.36, .25, .3, .6, 0, 0], ['pina2', -1.1, -.26, .2, .9, .5, 5, 0], ['pina', 1.16, -.42, .17, 2, -.6, 5, 0], ['pina', -.38, .37, .34, 2.6, .5, 0, 1, -1], ['pina2', .38, .37, .27, -.4, -.5, 0, 1], ['pina', .1, .58, .18, 1, .6, 3, 1]]],
  ['c4', 'limon', 'Limonada', ['#204b11', '#5f9b24', '#e0f7ad'], [1, -.25, -1], [['limon', -.52, -.35, .27, -.3, .6, 0, 0], ['limon2', .5, -.33, .24, .6, -.6, 0, 0], ['limon2', -1.1, -.26, .16, 0, .5, 5, 0], ['limon', 1.12, -.41, .19, .9, -.5, 5, 0], ['limon2', -.38, .4, .27, .2, .5, 0, 1], ['limon', .375, .36, .28, .25, -.45, 0, 1, -1], ['limon', .08, .59, .18, 2, .6, 3, 1]]],
  ['blowup', 'buuva', 'Uva', ['#2a0f55', '#6c33ab', '#dfc2ff'], [0, -.2, 1], [['uva4', .53, -.335, .42, .35, -.35, 0, 0], ['uva3', -.5, -.4, .13, .6, 1, 0, 0], ['uva3', -.64, -.27, .1, 2.2, -1, 0, 0], ['uva4', -1.1, -.26, .22, -.5, .4, 5, 0], ['uva3', 1.14, -.42, .11, 1, 1, 5, 0], ['uva3', -.36, .36, .18, -.5, .9, 0, 1], ['uva3', .4, .36, .2, 2.6, -.8, 0, 1], ['uva3', -.23, .52, .12, 1.4, 1, 0, 1], ['uva3', .12, .59, .14, .2, 1, 3, 1]]],
  ['blowup', 'bumojito', 'Mojito', ['#04322b', '#0f7d63', '#bdf4de'], [1, .1, -1], [['menta', -.51, -.36, .24, -.6, .8, 0, 0], ['menta3', .5, -.36, .26, .5, -.8, 0, 0], ['limon', -1.1, -.26, .19, .4, .5, 5, 0], ['menta4', 1.12, -.41, .2, .3, -.7, 5, 0], ['menta2', -.4, .36, .28, .5, .7, 0, 1], ['limon', .375, .37, .27, -.2, -.45, 0, 1, -1], ['menta', .06, .58, .16, 1.7, .9, 3, 1]]]
].map(([p, k, corto, r, agua, fruta]) => { const P = T.productos.find(x => x.id === p), c = P.colores.find(x => x.k === k); return { p: P, c, k, corto, css: r, r: r.map(hex), agua, fruta, voz: c.n.split(' ') }; });
const NF = 36, U = SALE.length;
/* cuadro del chorro según el momento del sabor (0 = en su sitio); toma 0 crece hacia delante, toma 1 va al revés */
const CUADRO = [[[-.6, 0], [-.46, 4], [-.3, 11], [-.12, 17], [0, 18], [.36, 20], [.75, 22.5]], [[-.6, 35], [-.46, 33], [-.3, 30.6], [-.12, 28.2], [0, 28], [.36, 26.6], [.75, 25]]];
const panel = (X, s, i) => { const { p, c } = s, t = p.sel || p.tallas[0]; return `<div class="po-f" data-i="${i}" inert><h2><span>${p.n}</span> <span>${c.sab}</span></h2><dl>${c.dat.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="po-b"><button type="button" class="b bw" data-po="${i}"><span>Agregar ${t}</span><b>${X.sol(X.pre(p, c, t))}</b></button><a class="b bl0" href="#/p/${p.id}/${c.k}">Ver la ficha</a></div></div>`; };
window.PORTADA = {
  html: X => `<section class="po con-cab" aria-label="Portada"><div class="po-s" style="--c0:${SALE[0].css[0]};--c1:${SALE[0].css[1]}"><h1 class="sr">Brío: energizantes, preentreno, proteína y creatina</h1><div class="po-v" aria-hidden="true">${SALE.map((s, i) => `<p data-i="${i}"${i ? '' : ' class="va"'}><span>${s.voz[0]}</span> <span>${s.voz[1]}</span></p>`).join('')}</div><img class="po-n" src="agua/r.webp" alt="" aria-hidden="true">${SALE.map((s, i) => `<img class="po-i${i ? '' : ' va'}" data-i="${i}" src="lata/${s.k}.webp" alt="Lata de ${s.p.n} ${s.c.n}" width="566" height="1400"${i ? ' loading="eager" fetchpriority="low"' : ' fetchpriority="high"'}>`).join('')}<canvas class="po-l" aria-hidden="true"></canvas>${SALE.map((s, i) => panel(X, s, i)).join('')}<div class="po-m" role="group" aria-label="Elige el sabor">${SALE.map((s, i) => `<button type="button" data-va="${i}" aria-pressed="${!i}" aria-label="${s.p.n} ${s.c.n}, ${s.c.sab.toLowerCase()}"><img src="lata/p/${s.k}.webp" alt="" width="106" height="260"><span>${s.corto}</span></button>`).join('')}</div><span class="po-ej">Tienda y datos de ejemplo</span></div></section>`,
  vive(v, X) {
    const po = X.$('.po', v), s = X.$('.po-s', v), cv = X.$('.po-l', v), ims = X.$$('.po-i', v), hs = X.$$('.po-f', v), vs = X.$$('.po-v p', v), mi = X.$('.po-m', v), bs = X.$$('[data-va]', v), ag = X.$('.po-n', v), reposo = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let W = 0, H = 0, mov = 0, G = null, N = null, dens = 1, dentro = true, nace = 1, sucio = 3, ve = 0, quie = 1, cuantos = 0, lento = 0, xa = 0, parado = 0, puesto = -1, afloja = 0, salto = null, plano = true, tiempo = 0, fuente = false, dib = -9;
    const medir = D.createElement('canvas').getContext('2d'), letra = (c, px) => { c.font = `780 ${px}px "Mona Sans",system-ui,sans-serif`; if ('letterSpacing' in c) c.letterSpacing = `${-.058 * px}px`; }, ancho = (w, px) => { letra(medir, 100); return medir.measureText(w).width / 100 * px; };
    const mide = () => {
      W = s.clientWidth; H = s.clientHeight; mov = W < H * 1.05 ? 1 : 0; s.classList.toggle('mov', !!mov); const mar = parseFloat(getComputedStyle(s).getPropertyValue('--m')) || Math.min(52, Math.max(20, W * .027)), cab = parseFloat(getComputedStyle(D.documentElement).getPropertyValue('--cab')) || 64, rl = 566 / 1400;
      const largo = Math.max(...SALE.flatMap(x => x.voz).map(w => ancho(w, 1))); let alto, fs, cy;
      if (mov) { const pie = Math.max(...hs.map(h => h.offsetHeight)) + mi.offsetHeight + 34; fs = Math.min((W - mar * 2) / largo, H * .098); const y0 = cab + 24, y2 = y0 + fs * 1.86; alto = Math.min(H - pie - (y2 - fs * .2), H * .52); cy = y2 - fs * .2 + alto / 2; G = { cx: W / 2, cy, alto, fs, mar, y0 }; }
      else { alto = Math.min(.8 * H, W * .5); cy = H * .5 + cab * .32; fs = Math.min((W / 2 - alto * .222 - mar) / largo, H * .22); G = { cx: W / 2, cy, alto, fs, mar }; }
      s.style.setProperty('--ax', `${G.cx}px`); s.style.setProperty('--ny', `${G.y0 || 0}px`); s.style.setProperty('--mh', `${mi.offsetHeight}px`); s.style.setProperty('--ay', `${cy}px`); s.style.setProperty('--al', `${alto}px`); s.style.setProperty('--fs', `${fs}px`);
      const zona = e => { const a = s.getBoundingClientRect(), b = e.getBoundingClientRect(); return [b.left - a.left, b.top - a.top, b.width, b.height]; }; G.z1 = zona(hs[0]); G.z2 = zona(mi);
      T.cabHasta = po.offsetHeight - 70; T.cabFuera = po.offsetHeight + 200;
      const tope = (mov ? 1.2e6 : 2.6e6) * dens, d = window.FILMA_D || Math.min(devicePixelRatio || 1, mov ? 1.75 : 2, Math.sqrt(tope / (W * H))); G.d = d; if (N) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); if (fuente) nombres(); } sucio = 3; };
    /* los nombres se dibujan una vez por sabor y el lienzo los pasa por detrás del agua */
    const nombres = () => { const d = G.d, f = G.fs * d, c = D.createElement('canvas'); c.width = cv.width; c.height = Math.ceil(f * (mov ? 2.3 : 1.36)); G.caja = [0, mov ? G.y0 * d - f * .12 : G.cy * d - f * .72, c.width, c.height];
      SALE.forEach((x, i) => { const k = c.getContext('2d'); k.clearRect(0, 0, c.width, c.height); letra(k, f); k.fillStyle = '#fff'; k.textBaseline = 'alphabetic'; const [a, b] = x.voz; if (mov) { k.textAlign = 'left'; k.fillText(a, (G.mar - G.fs * .05) * d, f * .92); k.fillText(b, cv.width - G.mar * d - ancho(b, f), f * 1.84); } else { k.textAlign = 'left'; const m = G.alto * .216 * d; k.fillText(a, G.cx * d - m - ancho(a, f), f * .98); k.fillText(b, G.cx * d + m, f * .98); } N.texto(i, c); }); };
    const avance = () => window.FILMA_P ?? lim(-po.getBoundingClientRect().top / Math.max(1, po.offsetHeight - H));
    /* lo que se lee y se toca va siempre con la lata que se ve */
    const pon = (i, a) => { if (i !== puesto) { puesto = i; s.style.setProperty('--c0', SALE[i].css[0]); s.style.setProperty('--c1', SALE[i].css[1]); bs.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); vs.forEach((p, j) => p.classList.toggle('va', j === i)); ims.forEach((m, j) => m.classList.toggle('va', j === i)); } hs.forEach((h, j) => { const o = j === i ? a : 0; h.style.opacity = o; h.style.visibility = o < .02 ? 'hidden' : 'visible'; h.inert = o < .5; }); };
    const lista = j => plano ? (ims[j].complete && ims[j].naturalWidth > 0) : !!(N.fotos['l' + j] && N.textos[j]);
    const pinta = (A, B, t) => {
      const vi = t < .56 ? A : B, fuerza = t < .56 ? 1 - st(.38, .5, t) : st(.62, .74, t); pon(vi, A === B ? 1 : fuerza); if (plano) return;
      const d = G.d, al = G.alto * d, o = [G.cx * d, G.cy * d], a = SALE[A], b = SALE[B], ua = t + dib0(t), ub = t - 1; const la = N.fotos['l' + A], lb = N.fotos['l' + B] || la;
      const ola = (x, u) => [cerca(tramo(CUADRO[x.agua[0]], u)), al * 3.45 * (1 + .07 * u), x.agua[1] + (mov ? 1.25 : 0) + u * .05, x.agua[2]], otra = w => [w[0], w[1] * .98, w[2] + .21, -w[3]];
      const wa = ola(a, ua), wb = ola(b, ub), q0 = lim((t - .4) / .36), rm = Math.hypot(Math.max(o[0], cv.width - o[0]), Math.max(o[1], cv.height - o[1])) / .6;
      const gt = lim((t - .28) / .52), gira = gt * gt * gt * (gt * (6 * gt - 15) + 10), vel = 30 * gt * gt * (1 - gt) * (1 - gt) / 1.875, ent = 1 - lim(nace), g = gira * PI * 2 - (ent > 0 ? ent * ent * PI * 2.2 : 0), k = st(.42, .58, gt), r = mez(la.r, lb.r, k);
      const frutas = (x, u, nuevo, capa) => x.fruta.filter(f => (f[7] || 0) === capa && !(mov && f[2] > .5)).map((f, i) => { const sale = u < 0 ? 1 - Math.pow(1 - lim((u + .56) / .46), 2.6) : 1, e = mez(.1, 1, sale) * (1 + .16 * Math.max(0, u)), flota = reposo || window.FILMA === 1 ? 0 : Math.sin(tiempo * .9 + i * 2.1 + (nuevo ? 1 : 0)) * .006, ex = mov ? (Math.abs(f[1]) > .9 ? .5 : .74) : 1, ey = mov ? f[2] < 0 ? .8 : 1.02 : 1, m = f[6] * d * (H / 861);
        return { k: 'f' + f[0], x: o[0] + f[1] * ex * e * al, y: o[1] + (f[2] * ey * e + .2 * Math.pow(Math.max(0, u - .1), 2) + flota) * al, t: f[3] * al * mez(.5, 1, sale) * (mov ? f[2] < 0 ? .82 : .94 : 1), an: -(f[4] + f[5] * u + (1 - sale) * f[5] * 2.4 + flota * 3), bo: m + vel * 1.5 * d * (capa ? 1 : .6), al: st(-.58, -.48, u), luz: x.r[1], nuevo, lado: f[8] || 1, br: capa ? 1 : .94 }; });
      const cambia = A !== B && t > .4;
      N.pinta({ o, q: cambia ? Math.pow(q0, 1.5) * rm : 0, se: 3 + A * 1.7 + B * .9, wa, wb, fa: otra(wa), fb: otra(wb), ta: A, tb: B, ca: G.caja, cb: G.caja, le: mov ? [9, .84] : [15, .7], z1: G.z1.map(x => x * d), z2: G.z2.map(x => x * d), pa: a.r, pb: b.r, lata: [al * r, al], an: -(mez(A % 2 ? .07 : -.07, B % 2 ? .07 : -.07, st(.3, .78, t)) + .1 * Math.sin(PI * gt) * (A % 2 ? 1 : -1)), g: Math.abs(g % (PI * 2)) < .004 ? 0 : g, va: vel * .62 + ent * .3, k, a: 'l' + A, b: 'l' + B, es: 1, atras: [...frutas(a, ua, false, 0), ...(cambia ? frutas(b, ub, true, 0) : [])], delante: [...frutas(a, ua, false, 1), ...(cambia ? frutas(b, ub, true, 1) : [])] });
    };
    /* cuadro del chorro: si todavía no baja, el más cercano de la misma toma; quieto, uno entero (sin bordes dobles) */
    const cerca = f => { f = mez(f, Math.round(f), quie); const a = Math.floor(f), h = N.hay; if (h.has(a) && (f - a < .004 || h.has(a + 1))) return f; const [lo, hi] = f < 24.5 ? [0, 24] : [25, 35]; let m = -1, d = 99; for (const j of h) if (j >= lo && j <= hi && Math.abs(j - f) < d) { d = Math.abs(j - f); m = j; } return m < 0 ? 18 : m; };
    const dib0 = () => nace < 1 ? -.56 * Math.pow(1 - lim(nace), 2.2) : 0;
    /* estado según lo que se ve: nunca adelanta a una lata que todavía no carga */
    const muestra = x => { let i = Math.min(U - 2, Math.floor(x)), t = x - i; if (!lista(i)) { while (i > 0 && !lista(i)) i--; t = 0; } if (t > .3 && !lista(i + 1)) t = .3; return [i, i + 1, t]; };
    const alSitio = j => po.getBoundingClientRect().top + scrollY + (po.offsetHeight - H) * j / (U - 1);
    const va = j => { const y = alSitio(j), de = salto ? salto.a : Math.round(ve); if (de === j) return; if (lista(j) && lista(de)) { salto = { de, a: j, t: .28 }; ve = j; } X.lenis ? X.lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); sucio = 3; };
    const movil = innerWidth < innerHeight * 1.05;
    try { N = window.Agua && window.Agua(cv, { base: movil ? 'agua/c/' : 'agua/g/', w: movil ? 960 : 1920, h: movil ? 540 : 1080, n: NF, parte: 24 }); } catch (e) { N = null; }
    const rinde = () => { plano = true; s.classList.remove('gl'); s.classList.add('pl'); puesto = -1; sucio = 3; };
    if (!N) { cv.remove(); rinde(); } mide();
    const letras = D.fonts?.load ? Promise.race([D.fonts.load('780 100px "Mona Sans"', 'Brío'), new Promise(r => setTimeout(r, 2500))]).catch(() => {}) : Promise.resolve();
    letras.then(() => { if (!po.isConnected) return; fuente = true; mide(); });
    if (N) (async () => { try {
      const primero = SALE[0], reposoF = 18; await Promise.all([letras, N.foto('l0', `lata/${primero.k}.webp`), N.cuadro(reposoF), ...new Set(primero.fruta.map(f => f[0]))].map(x => typeof x === 'string' ? N.foto('f' + x, `fruta/${x}.webp`).catch(() => {}) : x)); if (!N?.vivo) return; if (!fuente) { fuente = true; mide(); }
      /* mientras falten cuadros, el chorro se queda en uno que ya está */
      plano = false; s.classList.add('gl'); sucio = 3; if (!reposo && !window.FILMA && avance() < .02) nace = 0;
      const cola = [...N.lista().filter(i => i !== reposoF).map(i => () => N.cuadro(i)), ...SALE.slice(1).map((x, j) => () => N.foto('l' + (j + 1), `lata/${x.k}.webp`)), ...[...new Set(SALE.slice(1).flatMap(x => x.fruta.map(f => f[0])))].map(f => () => N.foto('f' + f, `fruta/${f}.webp`).catch(() => {}))];
      const lat = cola.splice(NF - 1, U - 1); cola.unshift(...lat);
      await Promise.all([...Array(6)].map(async () => { while (cola.length) { await cola.shift()(); sucio = Math.max(sucio, 1); } }));
    } catch (e) { if (!N?.vivo) return; N.fin(); N = null; cv.remove(); rinde(); mide(); } })();
    cv.addEventListener('webglcontextlost', e => { if (!N?.vivo) return; e.preventDefault(); N = null; cv.remove(); rinde(); mide(); });
    X.oye(window, 'resize', mide); X.aLaVista(po, d => { dentro = d; sucio = 3; }, '60px'); ims.forEach(m => X.oye(m, 'load', () => sucio = 3));
    X.cuadro((_, dt) => {
      if (!dentro) return; if (afloja) { afloja = 0; dens *= .7; mide(); } let x = avance() * (U - 1), mueve = false; parado = Math.abs(x - xa) > .0008 ? 0 : parado + dt; xa = x; let prisa = 3.4; const fr = x - Math.floor(x); if (!window.FILMA && !salto && parado > .12 && fr > .3 && fr < .995) { x = fr > .5 ? Math.ceil(x) : Math.floor(x) + .28; prisa = .95; }
      if (salto) { salto.t += dt / 1.15; if (salto.t >= 1) { ve = salto.a; salto = null; } mueve = true; }
      if (!salto) { const f = x - ve; if (Math.abs(f) > .0004) { const top = dt * prisa; ve += window.FILMA ? f : lim(f * (1 - Math.exp(-dt * (prisa < 1 ? 9 : 20))), -top, top); mueve = true; if (Math.abs(x - ve) < .0005) ve = x; } }
      if (nace < 1) { nace = Math.min(1, nace + dt / 1.35); mueve = true; } const qa = quie; quie = window.FILMA ? 0 : lim(quie + (mueve ? -dt * 9 : dt * 4)); if (quie !== qa) sucio = Math.max(sucio, 1);
      const vivo = !reposo && !plano && !mov && window.FILMA !== 1; if (vivo) tiempo += dt; if (!mueve && !sucio && !vivo) return; if (sucio) sucio--;
      if (salto) pinta(salto.de, salto.a, st(0, 1, salto.t) * .72 + .28); else pinta(...muestra(ve));
      if (N && !plano && !window.FILMA) { lento += dt; if (++cuantos === 30) { if (lento / 30 > .024 && dens > .3) afloja = 1; cuantos = lento = 0; } } });
    if (window.FILMA) window.PORTADA.ya = pp => { ve = pp * (U - 1); pinta(...muestra(ve)); };
    X.oye(s, 'click', e => { const z = e.target.closest('[data-va]'); if (z) return va(+z.dataset.va); const b = e.target.closest('[data-po]'); if (!b) return; const i = +b.dataset.po, { p, c } = SALE[i]; X.agrega(p.id, c.k, p.sel || p.tallas[0], 1, ims[i]); });
    X.alSalir(() => N?.fin());
  }
};
})();
