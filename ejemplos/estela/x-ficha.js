/* x-ficha.js: pagina de cada perfume. Arriba, la foto real con sus ingredientes saliendo de atras del frasco; abajo, la camara baja por el frasco de la salida al fondo */
window.FICHA = (() => {
/* caja del frasco dentro de su foto ancha (x, y, ancho, alto en fraccion) y tamano del frasco en grande */
const CAJA = { valentino: [.39427, .19537, .22917, .66852], acqua: [.41094, .20648, .17813, .64815], crystal: [.35625, .25648, .2875, .56852], cedrat: [.41979, .17593, .1599, .66852], eros: [.3776, .22685, .24479, .62778], opium: [.35521, .19352, .28958, .76204], million: [.42917, .12407, .14271, .79259], twilly: [.31979, .37315, .32396, .60556], scandal: [.38177, .15, .23698, .77222], ombre: [.37656, .1287, .2474, .70463], lemale: [.41719, .11852, .16615, .71852], bleu: [.34219, .1287, .31562, .77778], n5: [.35729, .18333, .28542, .68333], gabrielle: [.35521, .18333, .2901, .66296], drakkar: [.38958, .14444, .22135, .7037], wind: [.24896, .17037, .22396, .62593], bloom: [.38177, .19907, .36875, .79722] };
const DIM = { crystal: [1104, 1228], drakkar: [779, 1400], eros: [940, 1356], gabrielle: [945, 1217], ombre: [871, 1400], opium: [943, 1400], scandal: [762, 1400], valentino: [880, 1444], acqua: [658, 1382], bleu: [1007, 1400], bloom: [849, 1400], cedrat: [590, 1350], lemale: [571, 1387], million: [437, 1400], n5: [867, 1395], twilly: [1053, 1400], wind: [747, 1162] };
const VIVO = new Set(['valentino', 'acqua', 'crystal', 'cedrat', 'eros']), PAR = { wind: .47, bloom: .5 };
/* donde cae cada ingrediente en la foto: lado, cuanto se asoma, y, tamano, giro, cercania */
const S = [[-1, .09, -.20, .30, -14, .8], [1, .07, -.25, .26, 16, 1], [1, .12, .15, .30, -10, 1.3], [-1, .11, .20, .26, 12, 1.1], [-1, .21, .015, .15, 30, .6]], F = [[-.62, .04, .40, 2.4], [.47, .43, .34, 2]], FOCO = { opium: ['jazmin', 'cedro'], ombre: ['ambar', 'jazmin'], wind: ['jazmin'], scandal: ['gardenia', 'gardenia'] };
const SP = { wind: [[-1, .09, -.20, .30, -14, .8], [1, .03, -.31, .24, 16, 1], [1, .13, .37, .26, -10, 1.3], [-1, .06, .24, .26, 12, 1.1]] };
/* al bajar por el frasco: x, y (desde el frasco, en altos de pantalla), tamano, giro, detras o delante */
const Q = [[[.40, -.27, .38, 10, 0], [-.36, .27, .30, -16, 1], [.40, .31, .24, -8, 1], [-.33, -.33, .20, 24, 0]], [[-.38, -.24, .34, -18, 0], [.42, .24, .38, 10, 1], [.42, -.31, .24, 26, 0], [-.31, .33, .22, 8, 1]], [[.44, -.20, .36, 20, 0], [-.37, .20, .34, -10, 1], [.40, .33, .24, 6, 1], [-.30, -.36, .19, -30, 0]]];
/* con un solo nivel de notas, el frasco se ve al medio: las piezas van mas afuera para no tapar la etiqueta */
const U1 = [[.42, -.27, .36, 10, 0], [-.45, .30, .28, -16, 1], [.44, .31, .25, -8, 1], [-.38, -.32, .20, 24, 0]];
const BO = [[.80, .10, .54], [.80, -.10, .56], [.82, .10, .52]];
/* si una nota se repite en la escena, entra otra foto del mismo ingrediente; las ramas van mas grandes y las semillas mas chicas */
const FAM = { cedro: ['cedro', 'cedro5', 'cedro2'], lavanda: ['lavanda', 'lavanda2', 'lavanda'], limon: ['limon', 'rodaja', 'limon2'], jazmin: ['jazmin', 'jazmin2', 'jazmin'], menta: ['menta', 'menta2', 'menta3'], granada: ['granada', 'granada3', 'granada'], hielo: ['hielo', 'hielo3', 'hielo'], vainilla: ['vainilla', 'vainas', 'vainilla'], pimienta: ['pimienta3', 'pimienta2', 'pimienta'] };
const TAM = { lavanda: 1.5, lavanda2: 1.5, romero: 1.35, vainilla: 1.3, vainas: 1.2, jengibre: 1.25, jazmin2: .9, menta2: .8, menta3: .7, pimienta: .2, pimienta2: .2, pimienta3: .22, rosa: 1.2, miel: 1.15 };
/* fondos de madera o de flor sin foto propia: maderas para el guayaco; en los demas solo pasa algo fuera de foco del mismo perfume */
const EXTRA = { 'valentino/Fondo': ['cedro', 'cedro5'] }, LEJOS = { 'opium/Salida': 'jazmin', 'million/Corazón': 'cuero', 'bloom/Fondo': 'jazmin' };
const FIN = [[-.46, -.19, .27, -16], [.46, -.22, .25, 18], [.50, .16, .28, -8], [-.50, .095, .25, 12], [.27, -.36, .16, 34], [-.25, -.37, .15, -30], [.29, .38, .16, 18]];
const NIV = { Salida: 'Lo primero que hueles al aplicarlo.', 'Corazón': 'Aparece cuando la salida se apaga.', Fondo: 'Lo que queda en la piel y en la ropa.', Notas: 'Las notas que lleva.' };
const niveles = p => p.olf.map(([t, l]) => ({ t, l: l.map(DATOS.txt || (x => Array.isArray(x) ? x[0] : x)), i: l.filter(x => Array.isArray(x) && x[1] !== 'pimienta').flatMap(x => x.slice(1)) }));
const ancho = () => innerWidth >= 900;

/* ---------- la foto ---------- */
function galeria(p, c) {
  const k = p.k, q = CAJA[k], bx = PAR[k] ?? q[0] + q[2] / 2, a = X.esc(`${p.marca} ${p.n}`);
  if (!ancho()) return `<div class="gal gc gal-0"><div class="gal-p"><figure><span class="pop viva-n">${X.foto(k, '100vw', a, 'class="pop-f" fetchpriority="high"')}${POP.capa(k)}</span></figure><figure>${X.foto(k + '2', '100vw', a + ', de cerca', 'loading="lazy"')}</figure></div><div class="gal-n"><i class="on"></i><i></i></div></div>`;
  const l = DATOS.productos, j = l.indexOf(p), sig = l[(j + 1) % l.length], ant = l[(j + l.length - 1) % l.length];
  return `<div class="gal gx" data-k="${k}"><div class="gx-z gal-0"><div class="gx-c" style="--bx:${bx.toFixed(4)}"><div class="gx-f"><img src="img/e-${k}.webp" alt="${a}" fetchpriority="high">${VIVO.has(k) ? `<video src="v/vivo-${k}.mp4" muted playsinline loop autoplay preload="auto"></video>` : ''}</div><div class="gx-p" aria-hidden="true"></div><img class="gx-b" src="img/r-${k}.webp" alt="" style="left:${q[0] * 100}%;top:${q[1] * 100}%;width:${q[2] * 100}%"><div class="gx-q" aria-hidden="true"></div></div><img class="gx-d" src="img/${k}2-g.webp" alt="" loading="lazy"></div>
    <div class="gx-t"><button aria-pressed="true" aria-label="Ver la foto completa"><img src="img/${k}-m.webp" alt=""></button><button aria-pressed="false" aria-label="Ver de cerca"><img src="img/${k}2-m.webp" alt=""></button></div>
    <div class="gx-s"><a href="#/p/${ant.id}/u" data-esc aria-label="Anterior: ${X.esc(ant.n)}">${X.ico('izq')}</a><a href="#/p/${sig.id}/u" data-esc aria-label="Siguiente: ${X.esc(sig.n)}">${X.ico('der')}</a></div></div>`;
}

/* ---------- bajar por el frasco ---------- */
function masP(p) {
  const N = niveles(p), d = DIM[p.k], g = `${X.esc(p.n)}&ensp;`;
  return `<section class="ba" data-s="a" style="--tot:${(1.55 + N.length * 1.05).toFixed(2)};--luz:${p.luz}" aria-label="A qué huele ${X.esc(p.n)}"><div class="ba-s">
    <div class="ba-l" aria-hidden="true"></div><p class="ba-g" aria-hidden="true"><span>${g.repeat(3)}</span></p><div class="ba-p" aria-hidden="true"></div>
    <img class="ba-f" src="img/fg-${p.k}.webp" width="${d[0]}" height="${d[1]}" alt="" loading="lazy"><div class="ba-p" aria-hidden="true"></div>
    <div class="ba-h" aria-hidden="true"><video src="v/niebla.mp4" muted playsinline loop preload="none"></video><i></i></div><div class="ba-v" aria-hidden="true"><i></i></div>
    <div class="ba-t"><div class="ba-i ba-a"><h2><span>A qué huele</span></h2></div>${N.map(n => `<div class="ba-i" style="--k:${Math.max(1, (n.l.length + (n.l.length === 4 && n.l.some(x => x.length > 13) ? 1 : 0)) / 4).toFixed(2)}"><h3><span>${n.t}</span></h3><ul>${n.l.map(x => `<li><span>${x}</span></li>`).join('')}</ul><p><span>${NIV[n.t]}</span></p></div>`).join('')}
      <div class="ba-i ba-z"><p class="ba-m"><span>${p.marca}</span></p><h2><span>${p.n}</span></h2><button class="b" data-ag><span>Agregar a la bolsa</span><b data-pv>${X.sol(p.tp && p.sel ? p.tp[p.sel] : p.precio)}</b></button></div></div>
    ${N.length > 1 ? `<div class="ba-b">${N.map((n, i) => `<button data-ni="${i}">${n.t}<i></i></button>`).join('')}</div>` : ''}
  </div></section>`;
}

const vuelta = (n, x) => /^rosa/.test(n) && x < 0 ? ' scaleX(-1)' : '';
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sua = (x, a, b) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mez = (a, b, t) => a + (b - a) * t;
const rebota = t => t <= 0 ? 0 : 1 - Math.exp(-5.2 * t) * Math.cos(7.4 * t);
const pieza = (n, cl = '') => { const i = new Image(); i.src = `img/${n}.webp`; i.alt = ''; i.draggable = false; if (cl) i.className = cl; return i; };

function vive(p, c, v, X) {
  const { $, $$, R, oye, cuadro, alSalir, quieto } = X, k = p.k, tono = p.colores[0].tono;
  /* toda la pagina toma el tono del perfume */
  const m = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const L = { '--fondo': tono, '--piso': m(tono, p.luz, .10), '--lin': m(tono, p.luz, .24), '--sua': m('#e9d9d2', p.luz, .22), '--ac': p.luz, '--luz': p.luz, '--bott': tono }; for (const a in L) R.style.setProperty(a, L[a]); alSalir(() => { for (const a in L) R.style.removeProperty(a); });
  const an = ancho(), mq = matchMedia('(min-width:900px)'); oye(mq, 'change', () => { const h = location.hash; X.repinta?.(h); });
  $$('[data-ta]', v).forEach((b, i, l) => b.insertAdjacentHTML('afterbegin', `<img src="img/fr-${k}.webp" alt="" style="height:${Math.round(50 - (l.length - 1 - i) * (l.length > 2 ? 9 : 12))}px">`));
  const act = []; let my = 0, mx = 0, sx = 0, sy = 0;

  /* ---- arriba ---- */
  if (!an) { const a = $('.gc .pop', v); const t = setTimeout(() => { POP.brota(a, p, k, 5); a.classList.add('viva-p'); a.closest('.gc').classList.add('viva'); }, X.viene ? 250 : 520); alSalir(() => clearTimeout(t)); }
  else {
    const g = $('.gx', v), cam = $('.gx-c', g), q = CAJA[k], W0 = () => Math.max(g.clientWidth, g.clientHeight * 16 / 9), P0 = $('.gx-p', g), P1 = $('.gx-q', g), tz = p.tallas && p.tallas.length > 1 ? p.tallas : null; let W = W0(), H = W * .5625, t0 = null, det = 0, dq = 0;
    const zoom = t => tz ? 1 + Math.max(0, tz.indexOf(t)) * (tz.length > 2 ? .055 : .08) : 1; T.alTalla = (a, b, t) => { cam.style.setProperty('--z', zoom(t)); };
    const cx = q[0] + q[2] / 2, cy = q[1] + q[3] / 2, hw = q[2] / 2 * 16 / 9, l = p.piezas, SS = SP[k] || S, PZ = l.slice(0, g.clientWidth * .31 / H - hw > .33 && SS.length > 4 ? 5 : 4).map((n, i) => { const s = SS[i], e = pieza('i-' + n); P0.append(e); const q = Math.min(1.3, TAM[n] || 1); return { e, v: vuelta(n, s[0]), x: s[0] * (hw + s[1]), y: s[2], z: s[3] * q, r: s[4], h: s[5], d: .07 * i, f: i * 1.7 }; }).concat((FOCO[k] || [l[0], l[1 % l.length]]).map((n, i) => { const s = F[i], e = pieza('b-' + n); P1.append(e); return { e, x: s[0], y: s[1], z: s[2], r: i * 40, h: s[3], d: .22 + i * .1, f: 4 + i, del: 1 }; }));
    const mide = () => { W = W0(); H = W * .5625; const vw = g.clientWidth, c0 = vw * .31 + (cx - (PAR[k] ?? cx)) * W; PZ.forEach(o => { o.tope = (vw * .632 - c0) / H - o.z * .5; o.e.style.width = o.e.style.height = (o.z * H).toFixed(1) + 'px'; }); }; mide(); oye(window, 'resize', mide);
    /* si vienes de la portada, la camara se corre: es la misma toma */
    const ve = $('video', cam); if (X.viene) { if (ve && X.viene.t) ve.currentTime = X.viene.t; const dx = g.clientWidth * .19 + ((PAR[k] ?? cx) - .5) * W; if (!quieto) { cam.animate([{ transform: `translateX(${dx}px) scale(${X.viene.z || 1})` }, { transform: `scale(${zoom(p.sel)})` }], { duration: 1250, easing: 'cubic-bezier(.6,.02,.12,1)' }); $('.gx-z', g).animate([{ '--ma': '100%' }, { '--ma': '0%' }], { duration: 1250, easing: 'cubic-bezier(.6,.02,.12,1)' }); $$('.pd-s>*, .migas, .gx-t, .gx-s', v).forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateX(70px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 330 + i * 45, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' })); } }
    cam.style.transition = 'none'; cam.style.setProperty('--z', zoom(p.sel)); setTimeout(() => { cam.style.transition = ''; }, 900); ve?.play().catch(() => {});
    const esp = X.viene ? 780 : R.dataset.ir === 'foto' ? 560 : 260; X.viene = null;
    oye(g, 'pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }); oye(v, 'pointerleave', () => { mx = my = 0; });
    const bt = $$('.gx-t button', g); bt.forEach((b, i) => b.onclick = () => { det = i; g.classList.toggle('det', !!i); bt.forEach((x, j) => x.setAttribute('aria-pressed', i === j)); });
    act.push((t, dt) => { if (t0 === null) t0 = t + esp; const s = scrollY / innerHeight; if (s > 1.6) return; sx += (mx - sx) * Math.min(1, dt * 4.5); sy += (my - sy) * Math.min(1, dt * 4.5); dq += ((det ? 0 : 1) - dq) * Math.min(1, dt * 7);
      for (const o of PZ) { const u = quieto ? 9 : (t - t0) / 1000 - o.d, e = rebota(u) * dq, fl = u > 0 ? Math.sin(t / 1000 * .7 + o.f) * .010 * o.h : 0; if (u <= 0) { o.e.style.opacity = 0; continue; }
        const x = (cx * W) + (o.del ? o.x * H * mez(1.5, 1, e) : Math.min(o.x, o.tope) * H * e) - sx * o.h * 13, y = (cy + o.y * (o.del ? 1 : e) + fl) * H - sy * o.h * 9 - s * o.h * H * .34; o.e.style.opacity = o.del ? lim(e) : lim(u * 9) * lim(dq * 2.4 - .5);
        o.e.style.transform = `translate(${(x - o.z * H / 2).toFixed(1)}px,${(y - o.z * H / 2).toFixed(1)}px) rotate(${(o.r - (1 - Math.min(1, e)) * 130 + Math.sin(t / 1000 * .5 + o.f) * 3 + s * 24 * (o.x > 0 ? 1 : -1)).toFixed(2)}deg) scale(${o.del ? 1 : mez(.2, 1, lim(e, 0, 1.12)).toFixed(3)})${o.v || ''}`; } });
  }

  /* ---- la camara baja por el frasco ---- */
  const ba = $('.ba', v), st = $('.ba-s', ba), fr = $('.ba-f', ba), gi = $('.ba-g span', ba), lz = $('.ba-l', ba), hu = $('.ba-h', ba), hv = $('video', hu), IT = $$('.ba-i', ba), CP = $$('.ba-p', ba), nb = $$('.ba-b button', ba), N = niveles(p), d = DIM[k], n = N.length, TOT = 1.55 + n * 1.05, ini = i => .5 + i * 1.05; let bW = 0, bH = 0, W = 0, H = 0, Z = 2, y0 = 0, gw = 1, cerca = false, viva = -1, cg = false;
  const PI = []; N.forEach((q, i) => { const w = k + '/' + q.t, l = [...new Set(q.i.length ? q.i : EXTRA[w] || [])], tr = n === 1 ? U1 : Q[i], m = !l.length ? 0 : n === 1 ? 4 : Math.max(3, Math.min(4, l.length)), ve = {};
    for (let j = 0; j < m; j++) { const a = l[j % l.length], g = FAM[a], im = g ? g[(ve[a] = (ve[a] ?? -1) + 1) % g.length] : a, s = tr[j], e = pieza('i-' + im), at = an && n === 1 && !s[4] && /^rosa/.test(im); CP[s[4]].append(e); PI.push({ e, i, at, vu: vuelta(im, at ? -s[0] : s[0]), x: s[0], y: s[1], z: s[2] * (TAM[im] || 1), r: s[3], h: .8 + j % 3 * .35, f: i * 2 + j }); }
    const lj = l.find(x => !/^pimienta/.test(x)) || LEJOS[w]; if (!lj) return; (l.length ? [BO[i]] : [BO[i], [.34, i % 2 ? -.34 : .34, .30], [-.36, i % 2 ? .28 : -.26, .26]]).forEach(([x, y, z], j) => { const e = pieza('b-' + lj); CP[j ? 0 : 1].append(e); PI.push({ e, i, x, y, z: z * Math.min(1.3, TAM[lj] || 1), r: 20 + j * 50, h: j ? 1.1 : 1.9, f: i + 5 + j, bl: 1 }); }); });
  p.piezas.filter(q => !/^pimienta/.test(q)).slice(0, 7).forEach((q, j) => { const s = FIN[j], e = pieza('i-' + q); CP[j === 6 ? 1 : 0].append(e); PI.push({ e, fin: 1, vu: vuelta(q, s[0]), x: s[0], y: s[1], z: s[2] * Math.min(1.35, TAM[q] || 1), r: s[3], h: 1 + j % 3 * .3, f: j * 1.3, j }); });
  const mide = () => { W = st.clientWidth; H = st.clientHeight; const cel = W < 900 && W < H * 1.2; bH = H * (cel ? .47 : .66); bW = bH * d[0] / d[1]; const mw = cel ? W * .74 : W * .56; if (bW > mw) { bH *= mw / bW; bW = mw; } Z = Math.min(k === 'wind' ? 1.7 : cel ? 1.9 : 2.2, W * (cel ? 1.12 : .55) / bW); fr.style.width = (bW * Z).toFixed(1) + 'px'; fr.style.height = (bH * Z).toFixed(1) + 'px'; y0 = ba.getBoundingClientRect().top + scrollY; gw = gi.offsetWidth / 3; PI.forEach(o => { const u = cel ? Math.min(H, W * 1.55) : H; o.u = u; /* la rosa que va detras del frasco asoma por la flor, no por el tallo */ if (o.at) o.x = Math.sign(o.x) * (bW * Z / 2 / u + .085 - .27 * o.z); o.e.style.width = o.e.style.height = (o.z * u).toFixed(1) + 'px'; }); };
  mide(); oye(window, 'resize', mide); const ro = new ResizeObserver(mide); ro.observe(X.D.body); alSalir(() => ro.disconnect()); D.fonts?.ready.then(mide);
  const io = new IntersectionObserver(l => { cerca = l[l.length - 1].isIntersecting; cerca ? hv.play().catch(() => {}) : hv.pause(); }, { rootMargin: '20% 0px' }); io.observe(ba); alSalir(() => io.disconnect());
  nb.forEach((b, i) => b.onclick = () => { const y = y0 + (ini(i) + .62) * H; X.lenis ? X.lenis.scrollTo(y, { duration: 1.3 }) : scrollTo({ top: y, behavior: 'smooth' }); });
  let su = null, ts = -1e9, tv = -1e9; const FO = n === 1 ? [an ? .5 : { ombre: .74, drakkar: .52, bleu: .56 }[k] ?? .5] : n === 2 ? [.2, .82] : [.15, .52, .87];
  act.push((t, dt) => { if (!cerca) return; const cel = W < 900 && W < H * 1.2, meta = lim((scrollY - y0) / H, -1, TOT + 1); su = su === null || quieto ? meta : su + (meta - su) * Math.min(1, dt * 11); const u = su;
    /* camara: acercamiento, altura del frasco que se mira y donde cae en la pantalla */
    let z = 1, f = .5, ax = .5, ay = cel ? .40 : .50, luz = .5; const Ax = cel ? .5 : .655;
    for (let i = 0; i < n; i++) { const e = sua(u, ini(i) - .12, ini(i) + .42); z = mez(z, Z, e); f = mez(f, FO[i], e); ax = mez(ax, Ax, e); ay = mez(ay, (cel ? .34 : .5) + (n > 1 ? (i - 1) * (cel ? .03 : .05) : 0), e); }
    const e = sua(u, ini(n) - .12, ini(n) + .46); z = mez(z, 1, e); f = mez(f, .5, e); ax = mez(ax, .5, e); ay = mez(ay, cel ? .37 : .50, e); z *= 1 + Math.sin(t / 2600) * .006;
    const cx = ax * W, cy = ay * H; fr.style.transform = `translate(${(cx - bW * z / 2).toFixed(2)}px,${(cy - f * bH * z + (1 - sua(u, -.7, .02)) * H * .30).toFixed(2)}px) scale(${(z / Z).toFixed(4)})`;
    lz.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) scale(${mez(1, 1.35, (z - 1) / Math.max(.01, Z - 1)).toFixed(3)})`;
    /* el nombre gigante espera a que la lista de notas termine de irse, aunque se baje de golpe */
    const s = u < ini(0) + .08 ? 0 : u >= ini(n) + .12 ? n + 1 : Math.min(n, 1 + Math.floor((u - ini(0) - .08) / 1.05)), nota = s > 0 && s <= n; if (s !== viva && !nota && viva > 0 && viva <= n) ts = t;
    const go = Math.max(1 - sua(u, .30, .62), sua(u, ini(n) + .16, ini(n) + .46)) * (quieto || nota ? 1 : lim((t - ts - 170) / 230)); gi.parentNode.style.opacity = go.toFixed(3); if (go > 0) gi.style.transform = `translate(${(-((u * .62 * W + t * .018) % gw)).toFixed(1)}px,0)`;
    for (const o of PI) { let a, b; if (o.fin) { a = rebota((u - ini(n) - .10 - o.j * .02) * 2.3); b = 0; } else { a = sua(u, ini(o.i) + .02 + o.f % 3 * .03, ini(o.i) + .50 + o.f % 3 * .03); b = sua(u, ini(o.i + 1) - .10, ini(o.i + 1) + .34); }
      if (a <= .001 || b >= .999) { if (o.v !== 0) { o.e.style.visibility = 'hidden'; o.v = 0; } continue; } if (o.v !== 1) { o.e.style.visibility = 'visible'; o.v = 1; }
      const q = o.u, fl = Math.sin(t / 1000 * .7 + o.f) * .008 * o.h, sc = o.fin ? mez(.2, 1, lim(a, 0, 1.12)) : 1, x = cx + (o.fin ? o.x * a * (cel ? .74 : 1) : o.x * (cel ? .66 : 1)) * q, y = cy + (o.fin ? o.y * a : o.y + (1 - a) * (.62 + o.h * .32) - b * (.62 + o.h * .32) + fl) * q;
      o.e.style.opacity = o.fin ? lim(a * 5).toFixed(2) : o.bl ? (.9 * lim(a * 2.5) * (1 - b)).toFixed(2) : 1; o.e.style.transform = `translate(${(x - o.z * q / 2).toFixed(1)}px,${(y - o.z * q / 2).toFixed(1)}px) rotate(${(o.r + (1 - Math.min(1, a)) * 90 - b * 60 + Math.sin(t / 1000 * .5 + o.f) * 3).toFixed(2)}deg) scale(${sc.toFixed(3)})${o.vu || ''}`; }
    if (s !== viva) { if (cel && s > 0 && s <= n) ba.style.setProperty('--tx', (H - IT[s].firstElementChild.offsetTop) + 'px'); /* una lista que no llego a verse no cruza la pantalla al irse */ IT.forEach((x, i) => { x.classList.toggle('sin', i !== s && (i !== viva || t - tv < 260)); x.classList.toggle('on', i === s); x.classList.toggle('fue', i < s); }); tv = t; viva = s; ba.dataset.s = s === 0 ? 'a' : s > n ? 'z' : 'n'; }
    nb.forEach((b, i) => { const q = lim((u - ini(i) - .08) / 1.05); b.classList.toggle('on', s === i + 1); $('i', b).style.transform = `scaleX(${q.toFixed(3)})`; });
  });
  cuadro((t, dt) => act.forEach(f => f(t, dt)));
  window.__ficha = { va: q => { const y = y0 + q * H; X.lenis ? X.lenis.scrollTo(y, { immediate: true, force: true }) : 0; scrollTo(0, y); su = null; }, ini, n };
}
let T = null; const D = document;
/* volver a la portada en laptop: la misma toma, la camara regresa al centro */
async function deja(id) {
  const g = D.querySelector('.gx'), cam = g?.querySelector('.gx-c'), j = PORTADA.M.findIndex(m => m.ref.split('/')[0] === id); if (!g || !ancho() || j < 0 || g.classList.contains('det')) return null;
  const k = PORTADA.M[j].k, q = CAJA[k], cx = q[0] + q[2] / 2, W = Math.max(g.clientWidth, g.clientHeight * 16 / 9), dx = g.clientWidth * .19 + ((PAR[k] ?? cx) - .5) * W, op = { duration: 760, easing: 'cubic-bezier(.6,.02,.2,1)', fill: 'forwards' }, fu = { duration: 260, easing: 'ease-in', fill: 'forwards' };
  D.querySelectorAll('.pd-s>*, .migas, .gx-t, .gx-s').forEach((e, i) => e.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(56px)' }], { ...fu, delay: i * 14 })); g.querySelectorAll('.gx-p, .gx-q').forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], fu));
  g.querySelector('.gx-z').animate([{ '--ma': '0%' }, { '--ma': '100%' }], op); await cam.animate([{ transform: getComputedStyle(cam).transform }, { transform: `translateX(${dx}px)` }], op).finished.catch(() => {});
  const t = g.querySelector('video')?.currentTime || 0;
  return () => { window.__portada?.pon(j, t); D.querySelectorAll('.por-d>*, .por-g>*').forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 60 + i * 50, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' })); };
}
function pon(t) { T = t; T.galeria = galeria; T.deja = deja; T.masP = masP; T.viveP = vive; const so = T.sobreP; T.sobreP = p => `<p class="pd-m">${p.marca}</p>`; T.extraP = p => `<p class="pd-k">${X.ico('ok')}<span>${p.tallas && p.tallas.length > 1 ? '' : `Frasco de ${p.tallas ? p.tallas[0] : ''}. `}${p.tipo}. Incluye una muestra de 2 ml.</span></p>`;
  T.desdeDonde = a => { const po = a.closest('.por'); if (a.closest('.ni,.nic')) return a.closest('.ni') || D.querySelector('.ni.on') || null; if (a.closest('.nota')) return a.querySelector('img'); if (po && ancho()) { const vi = [...po.querySelectorAll('.por-v')].find(x => +getComputedStyle(x).opacity > .5 && !x.paused); X.viene = { t: vi ? vi.currentTime : 0, z: 1 }; return { corte: 1 }; } if (po && a.matches('[data-pve]')) return po.querySelector('.por-z'); if (a.matches('[data-esc]')) { const g = D.querySelector('.gx-z'); if (g) D.documentElement.dataset.dir = a.matches(':last-child') ? '1' : '-1'; return g; } return null; }; }
return { pon, CAJA, DIM };
})();
