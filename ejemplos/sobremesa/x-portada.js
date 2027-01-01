/* x-portada.js: un chorro de café real cae y llena, letra por letra, la palabra «café»; después el café sube y tapa la página */
window.PORTADA = (() => {
const LE = {"c":{"d":"M296 12Q216 12 152 -21Q88 -54 51 -112.5Q14 -171 14 -245Q14 -320 51.5 -378.5Q89 -437 153.5 -470.5Q218 -504 299 -504Q357 -504 403.5 -486Q450 -468 490 -431L367 -308Q354 -320 338 -326Q322 -332 299 -332Q275 -332 255.5 -321.5Q236 -311 224 -292Q212 -273 212 -247Q212 -221 224 -201.5Q236 -182 256 -171Q276 -160 299 -160Q325 -160 342 -168Q359 -176 372 -190L495 -67Q452 -27 405 -7.5Q358 12 296 12Z","av":505,"b":[14,-504,495,12]},"a":{"d":"M252 10Q183 10 130 -23Q77 -56 47 -113.5Q17 -171 17 -246Q17 -321 47 -379Q77 -437 130 -469.5Q183 -502 252 -502Q295 -502 331.5 -487.5Q368 -473 392.5 -447Q417 -421 424 -387V-105Q417 -71 392.5 -45Q368 -19 331.5 -4.5Q295 10 252 10ZM296 -162Q333 -162 355.5 -185.5Q378 -209 378 -246Q378 -271 368 -289.5Q358 -308 339.5 -319Q321 -330 297 -330Q273 -330 254.5 -319Q236 -308 225 -289Q214 -270 214 -246Q214 -222 224.5 -203Q235 -184 254 -173Q273 -162 296 -162ZM372 0V-132L399 -252L372 -371V-492H563V0Z","av":610,"b":[17,-502,563,10]},"f":{"d":"M105 0V-512Q105 -576 133 -628.5Q161 -681 214 -712.5Q267 -744 342 -744Q398 -744 441.5 -726Q485 -708 514 -678L393 -557Q386 -565 375 -568.5Q364 -572 352 -572Q329 -572 315 -558Q301 -544 301 -521V0ZM5 -332V-492H436V-332Z","av":468,"b":[5,-744,514,0]},"é":{"d":"M303 12Q217 12 152 -20.5Q87 -53 50.5 -111.5Q14 -170 14 -246Q14 -321 49.5 -379Q85 -437 147 -470.5Q209 -504 287 -504Q364 -504 423 -472.5Q482 -441 515.5 -385Q549 -329 549 -257Q549 -242 547.5 -225.5Q546 -209 541 -187L97 -184V-304L468 -307L377 -254Q377 -294 367.5 -319.5Q358 -345 339 -358Q320 -371 291 -371Q261 -371 239 -356Q217 -341 205.5 -313Q194 -285 194 -245Q194 -204 206.5 -176.5Q219 -149 243 -135Q267 -121 303 -121Q338 -121 364.5 -132.5Q391 -144 413 -169L511 -72Q474 -30 422 -9Q370 12 303 12ZM202 -532 152 -629 342 -764 425 -612Z","av":561,"b":[14,-764,549,12]}};
const ESP = '29,16,10', JUNTA = -28, TIRA = { g: [960, 300], m: [600, 188] }, CUADROS = 41, CH = [96, 670, 32, 16];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t;
/* el turno de cada letra, de 0 a 1 en el recorrido del llenado, y por dónde le cae el chorro (en milésimas de la letra) */
const TURNO = [[-1, -.5], [0, .27], [.315, .6], [.645, .93]], CAE = [150, 470, 222, 118], HUECO = [[-470, -22], [-492, 0], [-728, 0], [-453, -40]], VENTANA = [.02, .36, .355, .345];
/* al abrir, la «c» ya está llena y la «a» va por la mitad */
const nivel = (j, p) => { const [a, b] = TURNO[j], u = lim((p - a) / (b - a)); return j === 1 ? mez(.4, 1.05, u) : j ? u * 1.05 : 1.05; };
const carga = src => { const m = new Image(); m.decoding = 'async'; m.src = src; return m; };
const html = X => `<section class="po con-cab" aria-label="Portada"><div class="po-e">
<div class="po-t"><div><h1><span class="sr">Café </span>peruano, tostado cada martes.</h1><p>Eliges la molienda y el miércoles sale a tu casa.</p></div><div class="po-ac"><button class="b" data-ir="cafes">Elegir mi café</button><button class="b b2" data-ir="mes">Recibirlo cada mes</button></div></div>
<canvas class="po-c" aria-hidden="true"></canvas>
<p class="po-n">Tienda y datos de ejemplo</p></div></section>`;
const vive = (v, X) => {
  const $ = s => v.querySelector(s), D = document, sec = $('.po'), e = $('.po-e'), cv = $('.po-c'), c = cv.getContext('2d'), tx = $('.po-t'), ga = $('.ga'), ov = $('.ga-o'), o = ov.getContext('2d'), T = window.TIENDA;
  let W = 0, H = 0, k = 1, REC = 1, LLE = 1, S = 1, g = [], pp = -1, yy = -1, sucio = 1, dentro = true, mar = 0, cw = 90, ev = 1, cabe0 = 64, t0 = 0, ow = 0, oh = 0, ok = 1, oDentro = false, viva = true;
  const ch = carga('at/chorro.webp'), va = carga('at/vaso.webp'); let ti = null, tq = 'g'; const ma = []; for (const m of [ch, va]) m.onload = () => { sucio = 1; };
  const pide = q => { if (ti && q === tq) return; tq = q; ti = carga(`at/tira-${q}.webp`); ti.onload = () => { sucio = 1; }; };
  const lista = m => m && m.complete && m.naturalWidth > 0;
  const camino = (d, x, y, s) => { const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix([s, 0, 0, s, x, y])); return p; };
  /* la sombra de adentro: hace que cada letra parezca un vaso. Se pinta una sola vez */
  const vidrio = q => {
    const b = 4, w = Math.ceil((q.w + 2 * b) * k), h = Math.ceil((q.h + 2 * b) * k), hoja = () => { const m = D.createElement('canvas'); m.width = w; m.height = h; const x = m.getContext('2d'); return [m, x]; }, pone = x => { x.setTransform(k, 0, 0, k, 0, 0); x.translate(b - q.x0, b - q.y0); }, u = q.s * 1000;
    const [f, fx] = hoja(); fx.fillRect(0, 0, w, h); fx.globalCompositeOperation = 'destination-out'; pone(fx); fx.fill(q.p);
    const capa = (...l) => { const [m, x] = hoja(); pone(x); x.clip(q.p); x.setTransform(1, 0, 0, 1, 0, 0); for (const [col, bl, dx, dy] of l) { x.shadowColor = col; x.shadowBlur = bl * k; x.shadowOffsetX = dx * k; x.shadowOffsetY = dy * k; x.drawImage(f, 0, 0); } return m; };
    return { m: capa([`rgba(${ESP},.34)`, u * .05, u * .006, u * .012], [`rgba(${ESP},.3)`, u * .012, 0, 0]), l: capa(['rgba(255,255,255,.55)', u * .007, -u * .004, -u * .004]), x: q.x0 - b, y: q.y0 - b, w: w / k, h: h / k };
  };
  const mide = () => {
    W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; const mov = W < 900 && H > W * .98, corta = !mov && H < 520, cab = W < 900 || H < 520 ? 56 : 64; cabe0 = cab; const lado = corta && W < 720; sec.classList.toggle('mov', mov); sec.classList.toggle('corta', corta); sec.classList.toggle('lado', lado);
    mar = parseFloat(getComputedStyle(sec).getPropertyValue('--mp')) || 20; mar = parseFloat(getComputedStyle(tx).paddingLeft) || mar;
    REC = Math.round(H * (mov ? 2.5 : 2.6)); LLE = REC - H * 1.06; sec.style.height = H + REC + 'px'; ga.style.marginTop = -H + 'px';
    /* celular echado: la palabra a la izquierda y el texto a su lado */
    const wl = lado ? Math.round((W - 2 * mar) * .55) : 0; tx.style.left = (lado ? wl + 6 : 0) + 'px'; tx.style.width = (lado ? W - wl - 6 : W) + 'px'; const th = tx.offsetHeight, pie = corta ? 30 : mov ? 48 : 34, sep = corta ? 8 : mov ? 18 : Math.max(14, .03 * H), arr = corta ? 4 : mov ? 14 : 22;
    const alto = H - cab - (lado ? 40 : th + pie + sep + arr), an = lado ? wl : W - 2 * mar, e1 = Math.min(an / 2060, alto / 776), e2 = Math.min(an / 1087, alto / 1338), dos = !lado && e2 > e1 * 1.12; S = dos ? e2 : e1;
    const ww = (dos ? 1087 : 2060) * S, wh = (dos ? 1338 : 776) * S, X0 = !lado && (dos || ww > W * .6) ? (W - ww) / 2 : mar, libre = H - cab - pie - wh - sep - th, Y0 = lado ? cab + (H - cab - wh) * .56 : cab + Math.max(arr, libre * (mov ? .5 : .56));
    tx.style.top = (lado ? cab + (H - cab - th) / 2 : Y0 + wh + sep) + 'px'; if (!lado && !dos && ww > W * .6) { tx.style.left = X0 - mar + 'px'; tx.style.width = ww + 2 * mar + 'px'; }
    const dpr = window.devicePixelRatio || 1; k = typeof window.FILMA_P === 'number' || window.FILMA ? Math.min(dpr, 5) : Math.min(dpr, 2, Math.sqrt(3.6e6 / (W * H))); cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    const L = [...'café']; let x = X0 - 14 * S; g = L.map((l, j) => { const q = LE[l]; if (dos && j === 2) x = X0 - 2 * S; const y = dos ? (j < 2 ? Y0 + 504 * S : Y0 + (504 + 12 + 50 + 764) * S) : Y0 + 764 * S, r = { s: S, x, y, p: camino(q.d, x, y, S), x0: x + q.b[0] * S, y0: y + q.b[1] * S, w: (q.b[2] - q.b[0]) * S, h: (q.b[3] - q.b[1]) * S, cx: x + CAE[j] * S, ha: y + HUECO[j][0] * S, hb: y + HUECO[j][1] * S }; x += (q.av + JUNTA) * S; return r; });
    for (const q of g) q.v = vidrio(q);
    cw = Math.max((dos ? 185 : 122) * S, 44); ev = Math.max(cw / CH[0] * 1.12, (Math.max(...g.map(q => q.hb)) + 12) / CH[1]); pide(g[0].w * k > 250 ? 'g' : 'm');
    /* la ola con la que sube el café */
    ow = W; oh = Math.min(600, Math.max(380, W * .31)); ok = Math.min(k, 1.5, Math.sqrt(2.2e6 / (ow * oh))); if (window.FILMA) ok = k; ov.width = Math.round(ow * ok); ov.height = Math.round(oh * ok); ov.style.height = oh + 'px';
    T.cabFuera = ga.offsetTop + ga.offsetHeight - 40; yy = -1; sucio = 1;
  };
  const onda = (q, ys, A, f, xs, B) => { const pts = [], n = Math.max(14, Math.round(q.w / 7)); for (let i = 0; i <= n; i++) { const x = q.x0 - 2 + (q.w + 4) * i / n, u = (x - q.x0) / (S * 1000); let y = ys + A * (Math.sin(u * 15 + f) + .55 * Math.sin(u * 27 - f * 1.35 + 1)); if (B) { const d = (x - xs) / (cw * .62); y += B * (1.25 * Math.exp(-d * d * 2.6) - .8 * Math.exp(-5 * (Math.abs(d) - 1.1) * (Math.abs(d) - 1.1))); } pts.push([x, y]); } return pts; };
  const traza = (x, P) => { x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); };
  /* el chorro: la misma columna de café, cortada entre dos alturas; la punta cae redonda y la cola, fina */
  const chorro = (x, y0, y1, fr, punta, cola) => {
    if (!lista(ch) || y1 - y0 < 2) return; const i = ((fr % CH[2]) + CH[2]) % CH[2], sx = (i % CH[3]) * CH[0], sy = (i / CH[3] | 0) * CH[1], tira = (a, b, w, al) => { const s0 = Math.max(0, a / ev), s1 = Math.min(CH[1], b / ev); if (s1 <= s0) return; c.globalAlpha = al; c.drawImage(ch, sx, sy + s0, CH[0], s1 - s0, x - w * cw / 2, a, w * cw, b - a); };
    let a = Math.max(0, y0), b = y1; const pu = punta ? Math.min(cw * .55, y1 - y0) : 0, co = cola ? Math.min(cw * 2.4, y1 - y0) : 0;
    if (co) { for (let y = Math.max(0, y0); y < y0 + co; y += 3) { const u = (y - y0) / co; tira(y, Math.min(y + 3.4, y0 + co), .12 + .88 * sua(u), 1); } a = Math.max(a, y0 + co); }
    if (pu) { for (let y = Math.max(a, y1 - pu); y < y1; y += 2) { const u = 1 - (y1 - y) / pu; tira(y, Math.min(y + 2.4, y1), Math.sqrt(Math.max(0, 1 - u * u)), 1); } b = Math.max(a, y1 - pu); }
    if (b > a) tira(a, b + .4, 1, 1); c.globalAlpha = 1;
  };
  const pinto = (t) => {
    const p = pp, f = RM ? yy * .021 : t * 3.1 + yy * .012, fr = RM ? Math.floor(yy / 9) : Math.floor(t * 17); c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
    const cae = [];
    g.forEach((q, j) => {
      const L = nivel(j, p), [a, b] = TURNO[j], lh = 1 - (q.ha - q.y0) / q.h, fin = j ? Math.min(b, a + (b - a) * lim(j === 1 ? (lh - .4) / .65 : lh / 1.05) - .006) : b, echa = p >= a && p <= fin + .004, ys = q.y0 + q.h * (1 - L), y1 = Math.min(Math.max(ys, q.ha), q.hb);
      if (L < 1.045) { if (lista(va)) c.save(), c.clip(q.p), c.drawImage(va, 60 * j, 60, 540, 540 * q.h / q.w, q.x0, q.y0, q.w, q.h), c.restore(); else { c.fillStyle = '#e4e8ed'; c.fill(q.p); } }
      if (L > .004) {
        c.save(); c.clip(q.p); const A = q.h * (echa ? .0075 : .003), P = onda(q, ys, A, f + j * 1.7, q.cx, echa ? q.h * .012 : 0), asien = j ? sua((p - b) / Math.min(.15, .985 - b)) * .92 : .92; c.save(); traza(c, P); c.lineTo(q.x0 + q.w + 4, q.y0 + q.h + 4); c.lineTo(q.x0 - 4, q.y0 + q.h + 4); c.closePath(); c.clip(); c.fillStyle = `rgb(${ESP})`; c.fillRect(q.x0 - 4, ys - 30, q.w + 8, q.y0 + q.h - ys + 40);
        if (lista(ti) && asien < .99) { const [tw, tt] = TIRA[tq], n = Math.round(lim(L) * (CUADROS - 1)), vw = tw * .345, sc = q.w / vw, dy = ys - q.h * .02; c.drawImage(ti, (n % 4) * tw + VENTANA[j] * tw, (n / 4 | 0) * tt + tt * .04, vw, tt * .95, q.x0, dy, q.w, tt * .95 * Math.max(sc, .8)); const d = c.createLinearGradient(0, ys, 0, ys + q.h * .9); d.addColorStop(0, `rgba(${ESP},0)`); d.addColorStop(1, `rgba(${ESP},.9)`); c.fillStyle = d; c.fillRect(q.x0 - 4, ys - 30, q.w + 8, q.h + 40); if (asien > 0) { c.fillStyle = `rgba(${ESP},${asien})`; c.fillRect(q.x0 - 4, ys - 30, q.w + 8, q.h + 60); } }
        c.restore(); if (L < 1.04) { c.lineJoin = 'round'; traza(c, P); c.strokeStyle = 'rgba(214,158,98,.34)'; c.lineWidth = Math.max(5, q.s * 17); c.stroke(); traza(c, P); c.strokeStyle = 'rgba(238,196,142,.95)'; c.lineWidth = Math.max(1.4, q.s * 4.2); c.stroke(); } c.restore();
      }
      const cabe = j ? (p - (a - .028)) / .028 : 1, cola = (p - fin) / .03; if (cabe > 0 && cola < 1) cae.push([q, cabe < 1 ? mez(-cw, y1, cabe * cabe) : y1, cola > 0 ? mez(-10, y1, cola * cola) : -10, cabe < 1, cola > 0, echa && L < 1.02, ys]);
    });
    g.forEach((q, j) => { const L = nivel(j, p); if (L < 1.045) { c.drawImage(q.v.m, q.v.x, q.v.y, q.v.w, q.v.h); c.globalAlpha = lim(1 - L) ** .7; c.drawImage(q.v.l, q.v.x, q.v.y, q.v.w, q.v.h); c.globalAlpha = 1; } });
    for (const [q, y1, y0, punta, cola, hunde, ys] of cae) {
      chorro(q.cx, y0, y1, fr, punta, cola);
      if (hunde && lista(ch) && y1 >= ys - 1) { c.save(); c.clip(q.p); const i = ((fr % CH[2]) + CH[2]) % CH[2], sx = (i % CH[3]) * CH[0], sy = (i / CH[3] | 0) * CH[1], hh = Math.min(q.h * .2, q.y0 + q.h - y1), n = 12; for (let z = 0; z < n; z++) { const u = z / n, w = cw * (1 + 1.15 * u); c.globalAlpha = .62 * (1 - u) ** 1.6; c.drawImage(ch, sx, sy + CH[1] * .55 + u * 90, CH[0], 90 / n, q.cx - w / 2, y1 + u * hh, w, hh / n + .5); } c.restore(); c.globalAlpha = 1; }
    }
    barra(cae.filter(x => x[2] < cabe0 + 20 && x[1] > cabe0).map(x => x[0].cx));
  };
  /* la barra de arriba le da sombra al chorro */
  const barra = xs => { if (!xs.length) return; c.save(); c.globalCompositeOperation = 'source-atop'; const d = c.createLinearGradient(0, cabe0, 0, cabe0 + 34); d.addColorStop(0, `rgba(${ESP},.62)`); d.addColorStop(1, `rgba(${ESP},0)`); c.fillStyle = d; for (const x of xs) c.fillRect(x - cw / 2, cabe0, cw, 34); c.restore(); };
  /* la superficie que sube: la misma toma, con una ola suave arriba */
  const ola = (t) => {
    const r = ga.getBoundingClientRect().top, a = lim(1 - r / H), f = RM ? yy * .0068 : t * 1.1 + yy * .004, n = ma.length; o.setTransform(ok, 0, 0, ok, 0, 0); o.clearRect(0, 0, ow, oh); const A = Math.min(13, H * .014), P = [], m = Math.round(ow / 14); for (let i = 0; i <= m; i++) { const x = ow * i / m, u = x / 1000; P.push([x, 34 + A * (Math.sin(u * 5.2 + f) + .6 * Math.sin(u * 9.7 - f * 1.4 + 2) + .25 * Math.sin(u * 21 + f * 2.2))]); }
    o.save(); traza(o, P); o.lineTo(ow, oh); o.lineTo(0, oh); o.closePath(); o.clip(); o.fillStyle = `rgb(${ESP})`; o.fillRect(0, 0, ow, oh);
    const z = ((RM ? yy / 210 : yy / 210 + t * .5) % n + n) % n, i = Math.floor(z), q = z - i, w = Math.max(ow, 1150), pon = (im, al) => { if (!lista(im)) return; o.globalAlpha = al; o.drawImage(im, 0, 22, 1920, 578, (ow - w) / 2, 24, w, 578 * Math.max(w / 1920, .62)); }; pon(ma[i], 1); pon(ma[(i + 1) % n], sua(q)); o.globalAlpha = 1; o.restore();
    o.lineJoin = 'round'; traza(o, P); o.strokeStyle = 'rgba(214,158,98,.3)'; o.lineWidth = 11; o.stroke(); traza(o, P); o.strokeStyle = 'rgba(238,196,142,.95)'; o.lineWidth = 2.6; o.stroke();
  };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P * REC : lim(-sec.getBoundingClientRect().top, 0, REC + 4 * H);
  const paso = (t, y) => { yy = y; pp = lim(y / LLE); if (y < REC + 4) pinto(t); };
  for (let i = 0; i < 8; i++) ma.push(null); const trae = () => { if (ma[0]) return; for (let i = 0; i < 8; i++) { ma[i] = carga(`at/mar${i}.webp`); ma[i].onload = () => { sucio = 1; }; } };
  mide(); paso(0, leer()); ola(0);
  X.cuadro(t => {
    const y = leer(), m = y !== yy; if (m && y > H * .3) trae();
    const anda = !RM && !window.FILMA_P && t - t0 > .03; if (!m && !sucio && !(anda && (dentro || oDentro))) return; t0 = t; const su = sucio; sucio = 0;
    if (dentro && (m || su || (anda && y < LLE))) paso(t, y); else yy = y; if (oDentro || su) ola(t);
  });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '60px'); X.aLaVista(ov, d => { oDentro = d; if (d) { trae(); sucio = 1; } }, '200px');
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) mide(); });
  sec.addEventListener('click', ev2 => { const b = ev2.target.closest('[data-ir]'); if (!b) return; const d = b.dataset.ir === 'mes' ? D.getElementById('mes') : ga, y = d.getBoundingClientRect().top + scrollY - (b.dataset.ir === 'mes' ? 70 : -12); X.lenis ? X.lenis.scrollTo(y, { duration: 3, easing: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2 }) : scrollTo({ top: y, behavior: 'smooth' }); });
  PORTADA.ya = p => { yy = p * REC; pp = lim(yy / LLE); sucio = 1; pinto(0); };
  X.alSalir(() => { viva = false; removeEventListener('resize', re); });
  window.CAFE = { get p() { return pp; }, get REC() { return REC; }, get LLE() { return LLE; }, get g() { return g.map(q => ({ x0: q.x0, y0: q.y0, w: q.w, h: q.h, cx: q.cx })); } };
};
return { html, vive, ya: null };
})();
