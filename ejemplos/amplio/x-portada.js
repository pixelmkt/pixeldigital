/* Portada: un sofá real que suma cuerpos mientras bajas. La palabra de la pared mide siempre lo mismo que el sofá, y al final llega la sala entera */
(() => {
const S = window.SOFA, T = window.TIENDA, { lim, sua, mez, ancho, trae, carga } = window.Crece;
const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), BL = [255, 255, 255];
/* recortes de la sala, en centímetros: margen del recorte (bx, by), ancho del mueble (aw) y tamaño del recorte (w, h) */
const O = { lampara: { bx: 14, by: 160.5, aw: 50, w: 78, h: 177.33 }, sillon: { bx: 18, by: 99.17, aw: 97.04, w: 133, h: 120.67 }, mesa: { bx: 18, by: 67.37, aw: 110, w: 146, h: 89 }, auxiliar: { bx: 12, by: 58.5, aw: 41, w: 65, h: 73 }, planta: { bx: 12, by: 154.67, aw: 47.87, w: 71.83, h: 169.17 } }, AL = { y: 19.57, w: 466.17, h: 90 };
/* r: recorte, p: producto, x e y: dónde se apoya, e: escala, d: delante del sofá, de: por dónde entra, t: cuándo (pantalla ancha), m: cuándo (celular), l: dónde va su etiqueta */
const SA = [
  { r: 'alfombra', p: 'rombos', x: 0, y: 0, e: 1, de: 'abajo', t: [.67, .765], m: [.66, .73], l: [122, -27] },
  { r: 'planta', p: '', x: 236, y: 3, e: 1, de: 'der', t: [.717, .83], m: [.80, .88] },
  { r: 'lampara', p: 'tripode', x: -186, y: 4, e: 1, de: 'izq', t: [.70, .81], m: [.67, .75], l: [-186, 172] },
  { r: 'auxiliar', p: 'auxiliar', x: 180, y: -2, e: 1, de: 'der', t: [.69, .80], m: [.79, .86], l: [170, 76] },
  { r: 'mesa', p: 'centro', x: 0, y: -45, e: 1.21, d: 1, de: 'abajo', t: [.737, .86], m: [.70, .78], l: [0, 2] },
  { r: 'sillon', p: 'sillon/conac', x: -226, y: -30, e: 1.1, d: 1, de: 'izq', t: [.727, .85], m: [.69, .77], l: [-226, 88] }];
const NP = [[0, 1], [.11, 1], [.215, 2], [.285, 2], [.405, 3], [.475, 3], [.60, 4], [1, 4]], PL = [0, .105, .25, .44, .635];
const tr = (K, p) => { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return x === y ? x : mez(x, y, sua((p - a) / (b - a))); };
const todo = X => [['tramo', S.tela, S.cu(4)], ...['sillon/conac', 'centro', 'auxiliar', 'tripode', 'rombos'].map(r => { const [i, k] = r.split('/'); return [i, k || 'u', 'Única']; })];
const suma = X => todo(X).reduce((s, [i, k, t]) => s + X.pre(X.P[i], X.col(X.P[i], k), t), 0);
/* los botones de tamaño y de tela: los usan la portada y la ficha */
T.telas = (k, a) => S.L.map(t => `<button type="button" data-${a}="${t.k}" aria-pressed="${t.k === k}" aria-label="${t.n}"><i style="background-image:url(img/muestra-${t.k}.webp)"></i></button>`).join('');
window.PORTADA = {
  html: X => `<section class="am con-cab" aria-label="Portada"><div class="am-e"><canvas class="am-m" role="img" aria-label="Un sofá que pasa de uno a cuatro cuerpos"></canvas>
<p class="am-ej">Tienda y datos de ejemplo</p>
<div class="am-a"><h1>Un sofá que crece con tu casa.</h1><p>Empieza con un cuerpo y suma los que necesites.</p><div><button type="button" class="b" data-am-ir="2">Armar mi sofá</button><a href="#/c/todo">Ver muebles</a></div></div>
${SA.filter(o => o.l).map(o => { const [i, k] = o.p.split('/'), p = X.P[i], c = k ? X.col(p, k) : p.colores[0]; return `<a class="am-s" href="${X.url(p, c)}"><span>${p.n}</span><b>${X.sol(X.pre(p, c))}</b></a>`; }).join('')}
<div class="am-f"><h2>La sala completa.</h2><p>Sofá de 4 cuerpos, sillón, dos mesas, lámpara y alfombra.</p><button type="button" class="b" data-am-todo><span>Llevar todo</span><b>${X.sol(suma(X))}</b></button></div>
<div class="am-b"><div class="am-n" role="group" aria-label="Cuántos cuerpos">${[1, 2, 3, 4].map(n => `<button type="button" data-am-ir="${n}" aria-pressed="false" aria-label="${S.cu(n)}">${n}</button>`).join('')}</div><div class="am-t" role="group" aria-label="Tela">${T.telas(S.tela, 'am-t')}</div><p class="am-d"><b data-a="t"></b><span data-a="m"></span></p><p class="am-p" data-a="p"></p><button type="button" class="b" data-am-ag>Agregar</button></div></div></section>`,
  vive(v, X) {
    const sec = v.querySelector('.am'), $ = s => sec.querySelector(s), $$ = s => [...sec.querySelectorAll(s)], esc = $('.am-e'), cv = $('canvas'), a = $('.am-a'), b = $('.am-b'), fi = $('.am-f'), et = $$('.am-s'), con = SA.filter(o => o.l), R = document.documentElement.style, dato = k => $(`[data-a="${k}"]`);
    let W = 0, H = 0, mov = 0, REC = 1, D = 1, pb = 92, pp = 0, yy = -1, sucio = 1, dentro = true, viva = true, KZ = [], KX = [], KY = [], KC = [], nn = 0, ahora = { z: 1, cx: 0, y: 0, n: 1 };
    /* tela: la que se ve; tela2: la que entra barriendo de izquierda a derecha, con su color de pared */
    let tela = S.tela, tela2 = '', cb = 0, turno = 0, par = rgb(S.de(tela).pared), p0 = par, p1 = par, I = {};
    const chica = innerWidth < 900 && (devicePixelRatio || 1) < 1.6, sala = window.Sala(cv, { movil: innerWidth < 900 });
    const sob = k => R.setProperty('--sob', S.de(k).sob); sob(tela); R.setProperty('--pared', S.de(tela).pared);
    const lista = () => { if (!viva) return; cv.classList.add('ya'); sucio = 1; };
    Promise.all([sala.carga, carga(tela, 'at/', chica)]).then(lista).then(() => { Object.keys(O).concat('alfombra').forEach(k => trae(`at/${k}${innerWidth < 900 ? '-m' : ''}.webp`).then(i => { I[k] = i; sucio = 1; }).catch(() => { })); });
    const cambia = async k => { if (k === (tela2 || tela)) return; const f = ++turno; try { await carga(k, 'at/', chica); } catch { return; } if (!viva || f !== turno) return; if (tela2) tela = tela2; tela2 = k; cb = 0; p0 = par; p1 = rgb(S.de(k).pared); R.setProperty('--pared', S.de(k).pared); sucio = 1; };
    const textos = () => { const n = nn, k = S.tela; dato('t').textContent = `${S.cu(n)} en ${S.de(k).n}`; dato('m').textContent = S.mt(n) + ' de ancho'; dato('p').textContent = X.sol(S.precio[n]); $$('.am-n button').forEach((e, i) => e.setAttribute('aria-pressed', i + 1 === n)); $$('.am-t button').forEach(e => e.setAttribute('aria-pressed', e.dataset.amT === k)); };
    const mide = () => {
      W = esc.clientWidth; H = esc.clientHeight; mov = W < 900 && H > W * .98; sec.classList.toggle('mov', !!mov); sec.classList.toggle('corta', !mov && H < 560);
      REC = Math.round(lim(H, 640, 1050) * (mov ? 4.9 : 4.5)); sec.style.height = `calc(100svh + ${REC}px)`; T.cabHasta = T.cabFuera = REC + 6; pb = b.offsetHeight;
      D = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt((mov ? 1.65e6 : 3.6e6) / (W * H))); sala.mide(Math.round(W * D), Math.round(H * D));
      if (mov) {
        const yT = a.offsetTop + a.offsetHeight, c = [0, 42, 46, 54, 62], z = [0, Math.min(3.2, (H - 40 - yT) / 130, W * .9 / 105), Math.min(2.7, W * .92 / 165), W * .94 / 231, W * .955 / 297], m = (92 + H - pb) / 2, y = z.map((v, n) => Math.min(m + (88 + c[n]) * v / 2 + 14, H - pb - 26)), zs = lim(W / 450 * 1.75, 1.3, 2.3), zf = Math.min(W / 346, (H - pb - 250) / 197), ys = H - pb - 47 * zs, M = W / 2;
        KZ = [[0, z[1]], [.11, z[1]], [.215, z[2]], [.285, z[2]], [.405, z[3]], [.475, z[3]], [.60, z[4]], [.66, z[4]], [.76, zs], [.90, zs], [.97, zf], [1, zf]];
        KX = [[0, M], [.66, M], [.76, M + 172 * zs], [.80, M + 172 * zs], [.88, M - 128 * zs], [.90, M - 128 * zs], [.97, M], [1, M]];
        KY = [[0, H - 30], [.03, H - 30], [.10, y[1]], [.11, y[1]], [.215, y[2]], [.285, y[2]], [.405, y[3]], [.475, y[3]], [.60, y[4]], [.66, y[4]], [.76, ys], [.90, ys], [.97, H - pb - 47 * zf], [1, H - pb - 47 * zf]];
        KC = [[0, 42], [.11, 42], [.215, 46], [.285, 46], [.405, 54], [.475, 54], [.60, 62], [1, 62]]; fi.style.top = '86px'; fi.style.height = Math.round(H - pb - 197 * zf - 92) + 'px';
      } else {
        const k = H / 861, al = H < 560 ? 48 : 64, pi = Math.max(18, H * .086), zc = (H - pb - pi - al - 14) / 133, z = [0, 4.9, 4.6, 4.2, 3.9].map((v, n) => n ? Math.min(v * k, zc, W * .86 / ancho(n)) : 0), zs = Math.min(2.62 * k, W * .965 / 571, (H - pb - al - 96) / 177), ys = H - pb - 47 * zs, x0 = W * (W < 1200 ? .71 : .66), y0 = H - Math.max(26, H * .14), y = H - pb - pi, xs = W / 2 + 13 * zs;
        KZ = [[0, z[1]], [.11, z[1]], [.215, z[2]], [.285, z[2]], [.405, z[3]], [.475, z[3]], [.60, z[4]], [.67, z[4]], [.86, zs], [1, zs]];
        KX = [[0, x0], [.03, x0], [.105, W / 2], [.67, W / 2], [.86, xs], [1, xs]]; KY = [[0, y0], [.03, y0], [.105, y], [.67, y], [.86, ys], [1, ys]]; KC = [[0, 42], [1, 42]];
        fi.style.top = al + 'px'; fi.style.height = Math.round(ys - 130 * zs - al) + 'px';
      }
      yy = -1; sucio = 1;
    };
    const ver = (e, o, y) => { e.style.opacity = o.toFixed(3); e.style.visibility = o > .01 ? 'visible' : 'hidden'; if (e.inert !== o < .5) e.inert = o < .5; if (y !== undefined) e.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : 'none'; };
    /* cada mueble llega desde fuera de la pantalla */
    const cosa = (o, p, e) => {
      const i = I[o.r]; if (!i) return null; const t = sua((p - (mov ? o.m : o.t)[0]) / ((mov ? o.m : o.t)[1] - (mov ? o.m : o.t)[0])); if (t <= 0) return null;
      if (o.r === 'alfombra') { const k = 1 + (1 - t) * .9, y = mez(-(H - e.y) / e.z - 4, AL.y, t); return { i, x: -AL.w / 2 * k, y, w: AL.w * k, h: AL.h * k, o: 1 }; }
      const m = O[o.r], w = m.w * o.e, h = m.h * o.e; let x = o.x - (m.bx + m.aw / 2) * o.e, y = o.y + m.by * o.e, k = 1;
      if (o.de === 'izq') x = mez(-e.cx / e.z - w - 8, x, t); else if (o.de === 'der') x = mez((W - e.cx) / e.z + 8, x, t); else { k = 1 + (1 - t) * .35; y = mez(-(H - e.y) / e.z - 4, y, t); x = o.x - (m.bx + m.aw / 2) * o.e * k; }
      return { i, x, y, w: w * k, h: h * k, o: 1 };
    };
    const pinto = () => {
      const p = pp, n = tr(NP, p), e = { n, z: tr(KZ, p), cx: tr(KX, p), y: tr(KY, p) }; ahora = e;
      if (sala.ya) { const L = SA.map(o => [o, cosa(o, p, e)]).filter(l => l[1]); sala.pinta({ n, z: e.z * D, cx: e.cx * D, y: e.y * D, tela, tela2, cambio: sua(cb), pared: par, letra: BL, alto: 88, cap: tr(KC, p), atras: L.filter(l => !l[0].d).map(l => l[1]), delante: L.filter(l => l[0].d).map(l => l[1]) }); }
      const o = 1 - sua((p - .012) / .05); ver(a, o, mov ? 0 : (1 - o) * -18); const q = sua((p - .03) / .055); ver(b, q, (1 - q) * pb);
      const f = mov ? sua((p - .945) / .04) : sua((p - .875) / .05); ver(fi, f, (1 - f) * 14);
      con.forEach((c, i) => { const s = et[i], x = e.cx + c.l[0] * e.z, y = e.y - c.l[1] * e.z, w = s.offsetWidth / 2, t = mov ? sua((p - c.m[1] + .01) / .025) * (1 - sua((p - .895) / .03)) * sua((W / 2 - w - Math.abs(x - W / 2) + 24) / 24) : sua((p - .862 - i * .009) / .035); ver(s, t); if (t > .01) s.style.transform = `translate3d(${(mov ? x : lim(x, w + 12, W - w - 12)).toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`; });
      const m = Math.round(n); if (m !== nn) { nn = m; textos(); }
    };
    const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(-sec.getBoundingClientRect().top / REC), va = (p, s = 1.5) => { const y = sec.getBoundingClientRect().top + scrollY + REC * p; X.lenis ? X.lenis.scrollTo(y, { duration: s }) : scrollTo({ top: y, behavior: 'smooth' }); };
    PORTADA.recorre = () => va(PL[2], 1.9); PORTADA.REC = () => REC;
    X.oye(window, 'resize', () => { if (esc.clientWidth !== W || Math.abs(esc.clientHeight - H) > 90) mide(); else sucio = 1; }); X.aLaVista(sec, d => { dentro = d; }, '120px'); nn = 1; textos(); mide(); document.fonts?.ready.then(() => viva && mide());
    X.oye(document, 'sofa', () => { textos(); cambia(S.tela); });
    cv.sofa = () => { const r = cv.getBoundingClientRect(); return { x: r.left + ahora.cx, y: r.top + ahora.y, z: ahora.z, n: ahora.n, tela: tela2 || tela }; };
    X.oye(sec, 'click', e => {
      const g = e.target.closest('[data-am-ir]'), t = e.target.closest('[data-am-t]'); if (g) { const n = +g.dataset.amIr; if (g.closest('.am-n')) S.pon({ n }); va(PL[n], g.closest('.am-n') ? 1.15 : 1.9); } if (t) S.pon({ tela: t.dataset.amT });
      if (e.target.closest('[data-am-ag]')) X.agrega('tramo', S.tela, S.cu(nn), 1, cv);
      if (e.target.closest('[data-am-todo]')) (async () => { const l = todo(X); for (const i of l.slice(0, -1)) await X.agrega(...i, 1, null, 1); X.agrega(...l[l.length - 1], 1, cv); })();
    });
    X.cuadro((t, dt) => {
      if (!dentro) return; dt = Math.min(dt || .016, .05); const p = leer(); if (p !== yy) { yy = p; sucio = 1; }
      pp += (p - pp) * (1 - Math.exp(-dt * 12)); if (Math.abs(p - pp) < .0003) pp = p; else sucio = 1;
      if (tela2) { cb = X.quieto ? 1 : Math.min(1, cb + dt / .72); const f = sua(cb); par = p0.map((c, i) => mez(c, p1[i], f)); if (cb > .45) sob(tela2); if (cb >= 1) { tela = tela2; tela2 = ''; cb = 0; } sucio = 1; }
      if (sucio) { sucio = 0; pinto(); }
    });
    PORTADA.ya = p => { yy = p; pp = p; pinto(); }; pp = leer(); X.alSalir(() => { viva = false; });
    window.AMPLIO = { get p() { return pp; }, get n() { return ahora.n; }, get ya() { return sala.ya && Object.keys(I).length > 5; } };
  }
};
})();
