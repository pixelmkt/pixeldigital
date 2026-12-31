/* x-portada.js: la barra. Un mostrador de mármol visto desde arriba corre de lado con el scroll; tu bandeja se queda y se llena con comida de verdad, pieza por pieza */
window.PORTADA = (() => {
const T = window.TIENDA, A = window.PLATOS, lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2;
/* las tres que se arman a la vista, en el orden en que cada ingrediente pasa por la barra */
const M = [['75', 'pavo', ['vainitas', 'blanco', 'pavo']], ['76', 'tofu', ['brocoli', 'papas', 'tofu']], ['77', 'salmon', ['esparragos', 'integral', 'salmon']]], PASO = 6, RATIO = 1400 / 958, CR = 612 / 860;
const FILA = { '-6': 'camote', '-5': 'quinua', '-4': 'esparragos', '-3': 'integral', '-2': 'penne', '-1': 'pure', 3: 'camote', 4: 'quinua', 5: 'penne', 9: 'pure', 10: 'camote', 11: 'quinua', 15: 'camote', 16: 'quinua', 17: 'penne' }; M.forEach((m, i) => m[2].forEach((n, j) => { FILA[i * PASO + j] = n; }));
/* el tiempo, en alturas de pantalla: entra, se llena, se queda un momento, se va con el mostrador */
const LL = [.95, .82, .82], QU = .3, IR = .34, A0 = .16, A1 = .66, F = []; { let u = A1; LL.forEach((l, i) => { F.push({ a: u, b: u + l, c: u + l + QU, d: u + l + QU + IR }); u += l + QU + IR; }); } const Z0 = F[2].c, Z1 = Z0 + .74, UT = Z1 + .42;
const B0 = -3.4, EN = -.55, SA = 2.45, REP = 2.6;
const barra = u => { if (u <= A1) return mez(B0, EN, sua((u - A0) / (A1 - A0))); for (let i = 0; i < 3; i++) { const f = F[i], o = i * PASO; if (u <= f.b) return o + mez(EN, SA, (u - f.a) / (f.b - f.a)); if (u <= f.c || i === 2) return o + mez(SA, REP, lim((u - f.b) / QU)); if (u <= f.d) return o + mez(REP, PASO + EN, sua((u - f.c) / IR)); } };
const GRI = T.SUR.variada[2];
const az = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const ficha = (m, i, X) => { const p = X.P[m[1]], g = T.GR.Regular; return `<div class="po-k" data-k="${i}"><h2>${p.n}</h2><ul>${m[2].map(n => { const j = p.r.indexOf(n); return `<li><span>${T.ING[n][0]}</span><b>${g[j]} g</b></li>`; }).join('')}</ul><div class="po-c"><p>${X.sol(p.precio)}<small>${p.kcal} kcal</small></p><button class="b" data-rapida="${p.id}/u">Agregar</button></div></div>`; };
const html = X => `<section class="po" aria-label="Bandejas de comida congelada"><div class="po-e"><canvas class="po-m" role="img" aria-label="Una barra de comida vista desde arriba: la bandeja se va llenando con cada ingrediente"></canvas>
  <span class="po-ej">Tienda y datos de ejemplo</span>
  <div class="po-a"><h1>Calienta y almuerza.</h1><p>Bandejas completas, cocinadas en Lima y congeladas el mismo día. Cuatro minutos en el microondas y a la mesa.</p><div><a class="b" href="#/c/bandejas">Ver las bandejas</a><button class="b b2" data-baja=".ar">Arma la tuya</button></div></div>
  ${M.map((m, i) => ficha(m, i, X)).join('')}
  ${window.CAJON.html(X)}
</div></section>`;
function vive(v, X) {
  const s = X.$('.po', v), e = X.$('.po-e', s), cv = X.$('canvas', s), g = cv.getContext('2d'), ta = X.$('.po-a', s), tk = X.$$('.po-k', s), tz = X.$('.po-z', s), nm = X.$('.po-n', s), li = tk.map(k => X.$$('li', k)), pr = tk.map(k => X.$('.po-c', k)); let W = 0, H = 0, cab = 64, k = 1, mov = false, G = {}, dentro = true, ult = -1, sucio = 1, cur = -1, lis = T.dentro(CAJON.k, CAJON.n + ''), cam = null;
  s.style.height = `calc(${(UT * 100).toFixed(1)}svh + 100svh - var(--cab))`;
  /* ---------- fotos ---------- */
  const I = {}, trae = (n, f = n) => { if (I[n]) return; const i = new Image(); I[n] = { i, ya: 0 }; i.onload = () => { const o = I[n]; (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => { o.ya = 1; sucio = 1; if (n === 'p77' || n === 'marmol') { const l = !!(I.p77?.ya && I.marmol?.ya); cv.classList.toggle('ya', l); if (l) resto(); } }); }; i.src = `at/${f}.webp`; }, hay = n => I[n]?.ya ? I[n].i : null;
  ['marmol', 'som', 'p77'].forEach(n => trae(n)); let van = 0; const resto = () => { if (van) return; van = 1; ['vacia', 'c-vainitas', 'c-blanco', 'c-pavo', 'a75', 'p75', 'c-pure', 'c-penne', 'c-camote', 'c-quinua', 'c-integral', 'c-esparragos'].forEach(n => trae(n)); X.espera(500).then(() => ['c-brocoli', 'c-papas', 'c-tofu', 'a76', 'p76', 'c-salmon', 'a77', ...GRI.map(x => 'm-' + x)].forEach(n => trae(n))); }; X.espera(3500).then(resto);
  /* sombra suave para lo que está en el aire */
  const so = document.createElement('canvas'); so.width = so.height = 96; { const q = so.getContext('2d'), d = q.createRadialGradient(48, 48, 4, 48, 48, 48); d.addColorStop(0, 'rgba(24,16,14,.62)'); d.addColorStop(.45, 'rgba(24,16,14,.34)'); d.addColorStop(1, 'rgba(24,16,14,0)'); q.fillStyle = d; q.fillRect(0, 0, 96, 96); }
  function mide() {
    W = e.clientWidth; const Hs = e.clientHeight; if (!W || !Hs) return; H = Hs; cab = 0; mov = W < 900 && H > W * .9; s.classList.toggle('mov', mov); const corta = !mov && H < 440; s.classList.toggle('corta', corta); k = Math.min(devicePixelRatio || 1, mov ? 2.4 : 1.7); cv.width = Math.round(W * k); cv.height = Math.round(H * k); g.imageSmoothingQuality = 'high'; const mar = parseFloat(getComputedStyle(ta).left) || 20;
    if (mov) { const hk = Math.max(...tk.map(d => d.offsetHeight)), TW = Math.min(W * .93, H * .38 * RATIO, (H - hk - 46) / 1.063), CW = TW * .7, CH = CW * CR, cx = W / 2, TH = TW / RATIO, cy = CH * .76 + 24 + TH / 2, b = ta.offsetTop + ta.offsetHeight, T0 = Math.min(W * .97, Math.max(200, H - b - 14) * RATIO); const zh = tz.offsetHeight, ah = lim(H - zh - 44, H * .24, W * 1.02); G = { TW, TH, CW, CH, cx, cy, yr: CH * .26, P: CW * 1.05, T0, x0: W / 2, y0: b + (H - b) * .5, aw: W - 20, ah, gx: W / 2, gy: 30 + ah / 2 }; s.style.setProperty('--yk', `${Math.round(Math.min(H - hk - 8, cy + TH / 2 + (H - cy - TH / 2 - hk) * .42))}px`); s.style.setProperty('--yz', `${Math.round(G.gy + ah / 2 + 8)}px`); }
    else { const TW = Math.min(W * .37, H * .555 * RATIO), CW = TW * .715, CH = CW * CR, cx = W * .645, TH = TW / RATIO, cy = CH * .79 + H * .055 + TH / 2, T0 = Math.min(W * .555, H * .9 * RATIO); G = { TW, TH, CW, CH, cx, cy, yr: CH * .29, P: Math.max(CW * 1.045, (cx + TW / 2 + 50) / (PASO + EN - REP)), T0, x0: W - mar - T0 / 2, y0: H / 2, aw: Math.min(W * (corta ? .56 : .6), H * 1.62), ah: H * .9, gx: 0, gy: H / 2 }; G.gx = W - Math.max(mar * .7, (W * .62 - G.aw) / 2) - G.aw / 2; s.style.setProperty('--yk', `${Math.round(CH * .79 + H * .055)}px`); }
    sucio = 1;
  }
  const cel = n => { const o = n === 6 ? [3, 2] : n === 12 ? [4, 3] : [5, 4]; return [o, [o[1], o[0]], [n / 2, 2]].slice(0, mov ? 3 : 1).map(([c, f]) => { const gw = Math.min(G.aw / c, G.ah / f * RATIO / 1.04, W * (mov ? .4 : .2)); return { c, f, gw, gh: gw / RATIO * 1.04 }; }).sort((a, b) => b.gw - a.gw)[0]; };
  const im = (o, x, y, w, h) => g.drawImage(o, x - w / 2, y - h / 2, w, h);
  function bandeja(n, x, y, w, al = 1) { const o = hay(n); if (!o || x < -w || x > W + w) return; const h = w / RATIO, sm = hay('som'); g.globalAlpha = al; if (sm) im(sm, x, y, w * 800 / 700, w * 579 / 700); im(o, x, y, w, h); g.globalAlpha = 1; }
  function pinta(p) {
    const u = p * UT, B = barra(u), en = sua((u - .1) / (A1 - .14)), z = sua((u - Z0) / (Z1 - Z0)), Z = mez(G.T0 / G.TW, 1, en), P = G.P;
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);
    /* mármol: la plancha y su espejo, así no se ve el corte */
    const mm = hay('marmol'), esc = mez(Z, .62, z), cx = mez(mez(G.x0, G.cx, en), G.gx, z), cy = mez(mez(G.y0, G.cy, en), G.gy, z); if (mm) { const mw = Math.max(Math.max(W, H * 1.5) * 1.02 * mez(1.28, 1, en) * mez(1, mov ? 1 : .8, z), H * 1.53), mh = mw / 1.5, dx = ((B - B0) * P * esc) % (mw * 2), y = H / 2 - mh / 2; for (let i = -1; i < 4; i++) { const x = cx - mw / 2 - dx + i * mw; if (x > W || x + mw < 0) continue; g.save(); if (i & 1) { g.translate(x + mw, y); g.scale(-1, 1); g.drawImage(mm, 0, 0, mw + 1, mh); } else g.drawImage(mm, x, y, mw + 1, mh); g.restore(); } }
    /* la fila de recipientes */
    const cw = G.CW * Z, y1 = cy - (G.cy - G.yr) * Z, yr = mez(Math.min(y1 - G.CH * 1.1, -G.CH * Z * .6), y1, sua((u - .16) / .42)) - lim(z * 2.6) * G.CH * 1.7;
    if (yr > -G.CH) for (let i = Math.floor(B) - 5; i <= B + 6; i++) { const n = FILA[i], x = cx + (i - B) * P * Z; if (!n || x < -cw || x > W + cw) continue; const o = hay('c-' + n); if (o) im(o, x, yr, cw * 940 / 860, cw * 692 / 860); if (Z < 1.12 && z < .1) { g.fillStyle = '#201a1c'; g.globalAlpha = (1 - z / .1) * lim((1.12 - Z) / .1) * .9; g.font = `600 ${mov ? 13 : Math.round(lim(H * .0195, 14, 17))}px ${letra}`; g.textAlign = 'center'; g.fillText(T.ING[n][0], x, yr + G.CH / 2 + (mov ? 17 : H * .0315)); g.globalAlpha = 1; } }
    /* la caja: las otras llegan cuando la cámara se aleja. Si cambias el surtido, una se va y la otra entra */
    if (z > 0) { const g2 = cel(lis.length), w = mez(G.TW, g2.gw * .955, z);
      if (z < 1) { const hy = lis.indexOf('salmon'), mia = hy >= 0 ? hy : Math.floor(lis.length / 2), c0 = mia % g2.c, f0 = Math.floor(mia / g2.c), abx = 1 + (1 - z) * (Math.max(cx, W - cx) + G.TW * .56 - g2.gw) / g2.gw, aby = 1 + (1 - z) * (Math.max(cy, H - cy) + G.TW * .56 / RATIO - g2.gh) / g2.gh, ox = cx - z * ((g2.c - 1) / 2 - c0) * g2.gw, oy = cy - z * ((g2.f - 1) / 2 - f0) * g2.gh; lis.forEach((id, i) => { if (i !== mia) bandeja('m-' + id, ox + (i % g2.c - c0) * g2.gw * abx, oy + (Math.floor(i / g2.c) - f0) * g2.gh * aby, w); }); if (hy < 0) bandeja('m-' + lis[mia], ox, oy, w); bandeja('p77', ox, oy, w, hy < 0 ? 1 - z : 1); }
      else { const q = cam ? lim((performance.now() - cam.t0) / 760) : 1, caja = (l, si, de) => { const r = cel(l.length); l.forEach((id, i) => { const c = i % r.c, f = Math.floor(i / r.c), t = sua((q * 1.36 - (mov ? c : r.c - 1 - c) * .36 / r.c)), v = (si ? 1 - t : -t) * (mov ? W : H * 1.08); bandeja('m-' + id, G.gx + (c - (r.c - 1) / 2) * r.gw + (mov ? v : 0), G.gy + (f - (r.f - 1) / 2) * r.gh + (mov ? 0 : v), r.gw * .955); }); }; if (cam && q < 1) { caja(cam.l, 0); sucio = 1; } else cam = null; caja(lis, 1); }
    }
    else {
      if (B < EN) { bandeja('p77', cx - (B - B0) * P * Z, cy, G.TW * Z); bandeja('vacia', cx + (EN - B) * P * Z, cy, G.TW * Z); }
      M.forEach((m, i) => { const o = i * PASO, t = B - o; if (t < EN || t > PASO + EN) return; const x = cx - Math.max(0, t - REP) * P; if (i < 2 && t > REP) bandeja('vacia', cx + (PASO + EN - t) * P, cy, G.TW); if (i === 0 && t === EN && u < A1) return; arma(m, i, t, x, cy); });
    }
    /* textos */
    const q = 1 - sua((u - .05) / .17); pon(ta, q, mov ? 0 : -(1 - q) * 26); tk.forEach((d, i) => { const f = F[i], a = sua((u - f.a + .02) / .14) * (1 - sua((u - (i === 2 ? Z0 - .05 : f.c)) / .11)); pon(d, a, 0); const t = barra(u) - i * PASO; li[i].forEach((l, j) => l.classList.toggle('ya', t > j + .1)); pr[i].classList.toggle('ya', t > 2.28); }); pon(tz, sua((u - Z1 + .14) / .2), 0);
    cur = p;
  }
  /* una bandeja llenándose: t va de -.55 a 2.45 mientras pasan sus tres recipientes */
  function arma(m, i, t, x, y) {
    const w = G.TW, d = A[m[0]], at = hay('a' + m[0]), lle = hay('p' + m[0]), E = w / 1200, x0 = x - w / 2, y0 = y - w / RATIO / 2, aire = []; if (t >= 2.44 && lle) return bandeja('p' + m[0], x, y, w); bandeja('vacia', x, y, w); if (!at) return;
    const n = [0, 0, 0], c = [0, 0, 0]; d.p.forEach(q => n[q[0]]++);
    d.p.forEach((q, j) => {
      const r = q[0], h = c[r]++, uno = n[r] === 1, dur = uno ? .82 : .46, a = lim((t - (r - .5)) / .93), b = lim((a - (n[r] > 1 ? h / (n[r] - 1) * (1 - dur) : .06)) / dur); if (b <= 0) return; const [, sx, sy, pw, ph, px, py] = q, dx = x0 + (px + pw / 2) * E, dy = y0 + (py + ph / 2) * E; if (b >= 1) { g.drawImage(at, sx, sy, pw, ph, x0 + px * E, y0 + py * E, pw * E, ph * E); return; }
      const ee = b < .5 ? 2 * b * b : 1 - Math.pow(-2 * b + 2, 2) / 2, ox = x + (r - t) * G.P + (uno ? 0 : (az(j) - .5) * G.CW * .6), oy = G.yr + (uno ? G.CH * .05 : (az(j + 50) - .3) * G.CH * .5), al = Math.sin(Math.PI * Math.min(1, b * 1.02)), z = mez(.92, 1, ee) * (1 + al * (uno ? .2 : .42)); aire.push([al, at, sx, sy, pw, ph, mez(ox, dx, ee), mez(oy, dy, ee), z * E, (1 - ee) * (az(j + 9) - .5) * (uno ? .5 : 2.6), lim(b / .1), lim((b - .3) / .5)]);
    });
    aire.sort((a, b) => a[0] - b[0]); aire.forEach(q => { const [al, , , , pw, ph, X1, Y1, z, , , sb] = q; if (sb <= 0) return; g.globalAlpha = sb * (.75 - al * .38); im(so, X1 + al * w * .035, Y1 + al * w * .06 + 3, pw * z * (1.16 + al * .3), ph * z * (1.2 + al * .3)); }); g.globalAlpha = 1;
    aire.forEach(q => { const [, a, sx, sy, pw, ph, X1, Y1, z, ro, ap] = q, co = Math.cos(ro) * z * k, si = Math.sin(ro) * z * k; g.globalAlpha = ap; g.setTransform(co, si, -si, co, X1 * k, Y1 * k); g.drawImage(a, sx, sy, pw, ph, -pw / 2, -ph / 2, pw, ph); }); g.globalAlpha = 1; g.setTransform(k, 0, 0, k, 0, 0);
    if (lle && t > 2.3) { g.globalAlpha = lim((t - 2.3) / .12); im(lle, x, y, w, w / RATIO); g.globalAlpha = 1; }
  }
  const pon = (d, a, y) => { const on = a > .01; d.style.opacity = a.toFixed(3); d.style.visibility = on ? 'visible' : 'hidden'; d.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : ''; const b = a > .6; if (d.inert === b) d.inert = !b; }, letra = getComputedStyle(document.body).fontFamily;
  const avance = () => { if (window.FILMA_P != null) return window.FILMA_P; const r = s.getBoundingClientRect(), t = r.height - H; return lim((parseFloat(getComputedStyle(e).top) - r.top) / t); };
  mide(); X.oye(window, 'resize', mide); document.fonts?.ready.then(() => { mide(); }); X.aLaVista(s, d => { dentro = d; sucio = 1; }, '80px');
  X.cuadro(() => { if (!dentro) return; const p = avance(); if (p === ult && !sucio) return; ult = p; sucio = 0; pinta(p); });
  X.oye(s, 'click', ev => { const b = ev.target.closest('[data-baja]'); if (!b) return; const d = X.$(b.dataset.baja, v); if (!d) return; const y = d.getBoundingClientRect().top + scrollY - 40; X.lenis ? X.lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' }); });
  /* el nombre de cada bandeja de la caja, y un clic lleva a su ficha */
  const cual = ev => { if (cam || cur * UT < Z1 - .01 || ev.target.closest('button,a,label,select,.po-z')) return null; const b = e.getBoundingClientRect(), r = cel(lis.length), c = Math.floor((ev.clientX - b.left - G.gx) / r.gw + r.c / 2), f = Math.floor((ev.clientY - b.top - G.gy) / r.gh + r.f / 2); return c < 0 || f < 0 || c >= r.c || f >= r.f ? null : { id: lis[f * r.c + c], x: G.gx + (c - (r.c - 1) / 2) * r.gw, y: G.gy + (f - (r.f - 1) / 2) * r.gh + r.gw / RATIO / 2 }; };
  const dice = q => { nm.classList.toggle('on', !!q); cv.style.cursor = q ? 'pointer' : ''; if (q) { nm.textContent = T.D[q.id].n; nm.style.left = `${lim(q.x, 90, W - 90)}px`; nm.style.top = `${q.y}px`; } }; X.oye(e, 'pointermove', ev => { if (ev.pointerType !== 'touch') dice(cual(ev)); }); X.oye(e, 'pointerleave', () => dice(null)); X.oye(e, 'click', ev => { const q = cual(ev); if (q) X.ir(`#/p/${q.id}/u`); }); X.oye(window, 'scroll', () => { if (nm.classList.contains('on')) dice(null); });
  CAJON.vive(s, X, l => { l.forEach(i => trae('m-' + i)); if (cur * UT >= Z1 - .01) cam = { l: lis, t0: performance.now() }; lis = l; sucio = 1; });
  X.alSalir(() => { delete window.MEDIO; }); window.MEDIO = { donde: () => { const b = e.getBoundingClientRect(), r = cel(lis.length); return lis.map((id, i) => [`at/m-${id}.webp`, b.left + G.gx + (i % r.c - (r.c - 1) / 2) * r.gw - r.gw * .4775, b.top + G.gy + (Math.floor(i / r.c) - (r.f - 1) / 2) * r.gh - r.gw * .955 / RATIO / 2, r.gw * .955]); }, get cur() { return cur; }, F, UT, Z0, Z1, A0, A1, G: () => G, I, ya: () => Object.values(I).every(o => o.ya), N: () => Object.keys(I).length };
  const po = s.offsetTop + s.offsetHeight; T.cabFuera = po - innerHeight * .3; T.cabHasta = 0;
}
return { html, vive, UT, F, Z0, Z1, A0, A1, ya: () => window.MEDIO?.ya() };
})();
