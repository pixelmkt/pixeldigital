/* Portada: un carro real a oscuras y una sola luz. Dices cuál es el tuyo, bajas, y la luz va de pieza en pieza con la medida de cada una */
(() => {
const C = window.CARRO, T = window.TIENDA, lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t;
/* u: dónde está la pieza en la foto (en anchos de foto). e: dónde va su etiqueta al final. c: en qué punto del scroll se detiene */
const PZ = [
  { t: 'Focos', u: [.275, .272], e: [.155, .115], c: .22, n: c => c.foco.toUpperCase(), d: c => `Par halógeno, 12 V y ${c.foco === 'h4' ? '60/55' : '55'} W.`, k: c => ['focos', c.foco, 'Única', 1], q: c => `Par de focos ${c.foco.toUpperCase()}` },
  { t: 'Aceite', u: [.325, .225], e: [.262, .035], c: .40, n: c => c.grado, d: c => `Tu motor lleva ${c.li} litros con el filtro.`, k: c => ['aceite', c.ac, '4 litros', Math.ceil(c.li / 4)], q: c => `Aceite ${c.grado}, ${Math.ceil(c.li / 4) * 4} litros` },
  { t: 'Plumillas', u: [.375, .201], e: [.405, .012], c: .57, n: c => c.pulg, d: c => { const [a, b] = c.pl.split('-'); return `Piloto de ${a} pulgadas, copiloto de ${b}.`; }, k: c => ['plumillas', c.pl, 'Única', 1], q: () => 'Par de plumillas' },
  { t: 'Llantas', u: [.8705, .3655], e: [.935, .035], c: .75, n: c => c.psi + ' PSI', d: c => c.di ? 'Adelante y atrás, en frío. Confírmala en la etiqueta de la puerta.' : 'En frío. Confírmala en la etiqueta de la puerta.', k: () => ['compacto', 'u', 'Única', 1], q: () => 'Compresor compacto' }];
/* luz de cada parada: x, y, z, fuerza, faros, luz de atrás, ambiente, relleno, sombra para el texto y su borde */
const LZ = [[-3.1, -2, 7.2, 4.6, 1, .4, .03, 0, 0, .5], [-2.6, -1.3, 7.2, 2.4, 1, 0, .012, 0, .55, .46], [-1.6, -1.9, 7.4, 2.5, 1, 0, .012, 0, .74, .5], [-.2, -1.6, 7.7, 2.6, 1, 0, .012, 0, .84, .5], [3.4, -1.3, 9.6, 2.4, .2, 1, .012, 0, .9, .5], [0, -5, 4, 60, 1, 1, .012, .6, .4, .36]];
const PP = [[0, 0], [.05, 0], [.185, 1], [.255, 1], [.365, 2], [.435, 2], [.535, 3], [.605, 3], [.715, 4], [.785, 4], [.925, 5], [1, 5]];
const suma = (X, c) => PZ.reduce((s, z) => { const [i, k, t, n] = z.k(c), p = X.P[i]; return s + X.pre(p, X.col(p, k), t) * n; }, 0);
window.PORTADA = {
  html: X => { const c = C.ve; return `<section class="po con-cab" aria-label="Portada"><div class="po-e"><canvas class="po-m" aria-hidden="true"></canvas><i class="po-v"></i>
<svg class="po-r" aria-hidden="true">${PZ.map(() => '<g><path pathLength="1"/><circle r="10"/><circle class="ce" r="3"/></g>').join('')}</svg>
<p class="po-ej">Tienda y datos de ejemplo</p>
<div class="po-a"><h1>Repuestos a la medida de tu carro.</h1><p>Dinos cuál es y te mostramos sus focos, aceite y plumillas exactos.</p></div>
<div class="po-b">${T.formCarro('po', 'portada', 'Ver lo que le queda', 'fila')}</div>
<div class="po-c"><p class="po-q"><b data-q="t">${c.t}</b><button type="button" data-garaje>Cambiar</button></p><div class="po-ps">${PZ.map((z, i) => `<div class="po-p" data-i="${i}"><h2>${z.t}</h2><p class="po-n"><span data-q="n"></span></p><p class="po-d" data-q="d"></p><div class="po-u"><img alt="" data-q="f" width="96" height="96"><div><b data-q="q"></b><span data-q="p"></span></div><button type="button" class="b" data-po-ag="${i}">Agregar</button></div></div>`).join('')}</div></div>
<div class="po-f"><h2>Ya tienes las medidas de <span data-q="tu"></span>.</h2><p>La foto es de referencia. Las medidas son las de tu carro.</p><div><button type="button" class="b" data-po-todo><span>Agregar los cuatro</span><b data-q="s"></b></button><a href="#/c/tu-carro">Ver todo lo que le queda</a></div></div>
${PZ.map(z => `<p class="po-l" aria-hidden="true"><span>${z.t}</span><b data-q="n"></b></p>`).join('')}
<nav class="po-g" aria-label="Las medidas de tu carro">${PZ.map((z, i) => `<button type="button" data-po-ir="${i}"><span>${z.t}</span><b data-q="n"></b></button>`).join('')}</nav></div></section>`; },
  vive(v, X) {
    const sec = v.querySelector('.po'), $ = s => sec.querySelector(s), $$ = s => [...sec.querySelectorAll(s)], esc = $('.po-e'), cv = $('canvas'), a = $('.po-a'), b = $('.po-b'), co = $('.po-c'), ps = $$('.po-p'), fi = $('.po-f'), nav = $('.po-g'), tabs = [...nav.children], et = $$('.po-l'), gs = $$('.po-r g').map(g => [g, g.children[0], g.children[1], g.children[2]]), svg = $('.po-r'), vel = $('.po-v');
    let W = 0, H = 0, mov = 0, REC = 1, D = 1, pp = 0, yy = -1, sucio = 1, dentro = true, viva = true, enc = 0, KA = [], CO = { x: 0, w: 1 }, mx = 0, my = 0, ax = 0, ay = 0, act = -2, c = C.ve;
    /* los textos del carro elegido */
    const llena = () => { c = C.ve; const pon = (r, k, t) => r.querySelectorAll(`[data-q="${k}"]`).forEach(e => { e.textContent = t; }); pon(sec, 't', c.t); pon(sec, 'tu', c.tu); pon(sec, 's', X.sol(suma(X, c)));
      PZ.forEach((z, i) => { const [id, k, t, n] = z.k(c), p = X.P[id], o = X.col(p, k), m = ps[i]; [m, tabs[i], et[i]].forEach(r => pon(r, 'n', z.n(c))); pon(m, 'd', z.d(c)); pon(m, 'q', z.q(c)); pon(m, 'p', X.sol(X.pre(p, o, t) * n)); const im = m.querySelector('img'), s = `img/${o.fotos[0]}-m.webp`; if (im.getAttribute('src') !== s) im.src = s; });
      const f = b.querySelector('form'); if (f && f.dataset.m !== c.m + c.n + c.y) { f.innerHTML = C.campos(c, 'po') + '<button class="b"><span>Ver lo que le queda</span></button>'; f.dataset.m = c.m; } letra(); sucio = 1; };
    /* la medida ocupa el ancho de la columna: cada una con su propio cuerpo de letra */
    const letra = () => { if (!W) return; const al = mov ? lim(H * .15, 74, 128) : lim(H * .27, H < 430 ? 92 : 130, 300); ps.forEach(m => { const n = m.querySelector('.po-n'), s = n.firstChild; n.style.height = al * .84 + 'px'; n.style.marginTop = -al * .07 + 'px'; s.style.fontSize = '100px'; const w = s.getBoundingClientRect().width || 1; s.style.fontSize = Math.min(al, CO.w / w * 100).toFixed(1) + 'px'; }); };
    const L = window.Luz(cv, { movil: innerWidth < 900, listo: () => { if (!viva) return; if (leer() > .1 || X.quieto) enc = 1; cv.classList.add('ya'); sucio = 1; }, falla: () => sec.classList.add('sin') });
    const cam = (u, sx, sy, z) => [u[0] - (sx - .5) * z, u[1] - (sy - .5) * z * H / W, z];
    const mide = () => {
      W = esc.clientWidth; H = esc.clientHeight; mov = W < 900 && H > W * .98; sec.classList.toggle('mov', !!mov); sec.classList.toggle('corta', !mov && H < 560);
      REC = Math.round(lim(H, 640, 1050) * (mov ? 4 : 4.4)); sec.style.height = `calc(100svh + ${REC}px)`; T.cabHasta = T.cabFuera = REC + 6;
      D = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.6e6 / (W * H))); if (L) L.mide(Math.round(W * D), Math.round(H * D)); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const r = esc.getBoundingClientRect(), caja = e => { const q = e.getBoundingClientRect(); return [q.left - r.left, q.top - r.top, q.width, q.height]; }; const q = caja(co); CO = { x: q[0], w: q[2] }; letra();
      if (mov) { const y1 = a.offsetTop + a.offsetHeight + 6, y2 = b.offsetTop - 4, z = lim(W * .37 / Math.max(90, y2 - y1), .56, 1.06), yt = co.offsetTop, yf = fi.offsetTop, s = (56 + yt) / 2 / H;
        KA = [cam([mez(.34, .5, (z - .6) / .46), .285], .5, (y1 + y2) / 2 / H, z), ...PZ.map(e => cam(e.u, .68, s, .5)), cam([.52, .115], .5, 148 / H, lim(W * .33 / Math.max(90, yf - 158), 1.08, 1.5))];
      } else { const f = Math.sqrt(W / H / 1.6), cab = 64 / H, pie = nav.offsetHeight / H, m = (cab + 1 - pie) / 2; KA = [cam([.5, .25], .62, .54, 1.3 * f), cam(PZ[0].u, .71, m, .62 * f), cam(PZ[1].u, .745, m, .62 * f), cam(PZ[2].u, .76, m, .66 * f), cam(PZ[3].u, .72, m, .62 * f), cam([.52, .25], W < 720 ? .69 : .665, m + .02, 1.42 * Math.max(f, 1) * (W < 720 ? 1.12 : 1))]; }
      yy = -1; sucio = 1;
    };
    const estado = p => { let i = 0; while (i < PP.length - 2 && p > PP[i + 1][0]) i++; const [p0, s0] = PP[i], [p1, s1] = PP[i + 1], t = s0 === s1 ? 0 : sua((p - p0) / (p1 - p0)), A = KA[s0], B = KA[s1], l = LZ[s0], m = LZ[s1], e = l.map((x, j) => j === 3 ? Math.exp(mez(Math.log(x), Math.log(m[j]), t)) : mez(x, m[j], t)), on = sua((enc - .22) / .78);
      return { cx: mez(A[0], B[0], t), cy: mez(A[1], B[1], t), z: mez(A[2], B[2], t), lx: e[0] + ax * .5 - (1 - on) * 3.2, ly: e[1] + ay * .3, lz: e[2], li: e[3] * on, faro: e[4] * sua(enc / .4), stop: e[5], amb: e[6] * on, rel: e[7], gs: mov ? 0 : e[8], gx: e[9] }; };
    const ver = (e, o, y) => { e.style.opacity = o.toFixed(3); e.style.visibility = o > .01 ? 'visible' : 'hidden'; if (e.inert !== o < .5) e.inert = o < .5; if (y !== undefined) e.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : 'none'; };
    /* la etiqueta no se sale de la pantalla ni pasa detrás del aviso de ejemplo */
    const ej = $('.po-ej'), dentro2 = ([x, y], i) => { const w = et[i].offsetWidth / 2, h = et[i].offsetHeight; x = Math.min(x, W - w - 14); const l = ej.offsetLeft, b = ej.offsetTop + ej.offsetHeight; return [x, x + w > l - 8 && y - h < b + 6 ? b + 6 + h : y]; };
    const pinto = () => {
      const p = pp, e = estado(p), aqui = u => [(u[0] - e.cx) / e.z * W + W / 2, (u[1] - e.cy) / e.z * W + H / 2]; if (L) L.pinta(e);
      const o = 1 - sua((p - .03) / .07); ver(a, o, mov ? 0 : (1 - o) * -18); ver(b, o, (1 - o) * 18);
      const cc = sua((p - .125) / .05) * (1 - sua((p - .80) / .035)); ver(co, cc); const f = sua((p - .875) / .05); ver(fi, f, (1 - f) * 16); ver(nav, sua((p - .125) / .05)); vel.style.opacity = Math.max(sua((p - .06) / .1) * (1 - f), mov ? 0 : f).toFixed(3);
      let k = -1; PZ.forEach((z, i) => {
        const d = p - z.c, w = sua((d + .082) / .047) * (1 - sua((d - .036) / .034)), m = ps[i]; ver(m, w); if (w > .01) m.querySelector('.po-n').firstChild.style.transform = `translate3d(0,${((1 - sua((d + .078) / .05)) * 104).toFixed(1)}%,0)`; if (Math.abs(d) < .09) k = i;
        /* la cota: del número a la pieza */
        const [g, tr, r1, r2] = gs[i], [x, y] = aqui(z.u), q = f > 0 ? f : w, es = f > 0; g.style.opacity = (es ? sua((p - .885 - i * .008) / .035) : w).toFixed(3); g.style.visibility = q > .01 ? 'visible' : 'hidden'; if (q <= .01) { et[i].style.visibility = 'hidden'; return; }
        r1.setAttribute('cx', x.toFixed(1)); r1.setAttribute('cy', y.toFixed(1)); r2.setAttribute('cx', x.toFixed(1)); r2.setAttribute('cy', y.toFixed(1)); const R = 10;
        if (es) { const [lx, ly] = mov ? [W * (.125 + i * .25) + (i === 2 ? 4 : 0), 134] : dentro2(aqui(z.e), i), ang = Math.atan2(ly - y, lx - x); tr.setAttribute('d', `M${(x + Math.cos(ang) * R).toFixed(1)} ${(y + Math.sin(ang) * R).toFixed(1)}L${lx.toFixed(1)} ${ly.toFixed(1)}`); tr.style.strokeDashoffset = (1 - sua((p - .89 - i * .008) / .035)).toFixed(3); const l = et[i]; l.style.visibility = 'visible'; l.style.opacity = sua((p - .905 - i * .008) / .03).toFixed(3); l.style.transform = `translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,0) translate(-50%,-100%)`; return; }
        et[i].style.visibility = 'hidden'; const rr = esc.getBoundingClientRect(), nn = m.querySelector('.po-n').getBoundingClientRect(), yb = nn.bottom - rr.top + 8, xa = CO.x, xb = mov ? Math.min(CO.x + CO.w, x) : CO.x + CO.w + 14, an = Math.atan2(yb - y, xb - x); const ini = mov && Math.abs(xb - x) < 4 ? [x, y + R] : [x + Math.cos(an) * R, y + Math.sin(an) * R];
        tr.setAttribute('d', `M${ini[0].toFixed(1)} ${ini[1].toFixed(1)}L${xb.toFixed(1)} ${yb.toFixed(1)}L${xa.toFixed(1)} ${yb.toFixed(1)}`); tr.style.strokeDashoffset = (1 - sua((d + .09) / .06)).toFixed(3);
      });
      const q = f > .5 ? 4 : k; if (q !== act) { act = q; tabs.forEach((t, i) => { t.toggleAttribute('data-on', q === 4 || i === q); if (i === q) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); }); }
    };
    const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(-sec.getBoundingClientRect().top / REC), va = (p, s = 1.5) => { const y = sec.getBoundingClientRect().top + scrollY + REC * p; X.lenis ? X.lenis.scrollTo(y, { duration: s }) : scrollTo({ top: y, behavior: 'smooth' }); };
    PORTADA.recorre = () => va(PZ[0].c, 1.9); PORTADA.REC = () => REC;
    X.oye(window, 'resize', () => { if (esc.clientWidth !== W || Math.abs(esc.clientHeight - H) > 90) mide(); else sucio = 1; }); X.aLaVista(sec, d => { dentro = d; }, '120px'); llena(); mide(); document.fonts?.ready.then(() => viva && mide()); X.oye(document, 'carro', llena);
    X.oye(sec, 'click', e => { const g = e.target.closest('[data-po-ir]'), n = e.target.closest('[data-po-ag]'); if (g) va(PZ[+g.dataset.poIr].c, 1.1); if (n) { const [i, k, t, q] = PZ[+n.dataset.poAg].k(c); X.agrega(i, k, t, q, n.closest('.po-u').querySelector('img')); }
      if (e.target.closest('[data-po-todo]')) (async () => { const l = PZ.map(z => z.k(c)); for (const [i, k, t, q] of l.slice(0, 3)) await X.agrega(i, k, t, q, null, 1); X.agrega(...l[3].slice(0, 3), l[3][3]); })(); });
    if (!X.tactil) X.oye(esc, 'pointermove', e => { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; });
    X.cuadro((t, dt) => {
      if (!dentro) return; dt = Math.min(dt || .016, .05); const p = leer(); if (p !== yy) { yy = p; sucio = 1; }
      if (enc < 1 && L?.ya) { enc = Math.min(1, enc + dt / 1.7); sucio = 1; } pp += (p - pp) * (1 - Math.exp(-dt * 12)); if (Math.abs(p - pp) < .0003) pp = p; else sucio = 1;
      const f = 1 - Math.exp(-dt * 6); if (Math.abs(mx - ax) + Math.abs(my - ay) > .004) { ax += (mx - ax) * f; ay += (my - ay) * f; sucio = 1; }
      if (sucio) { sucio = 0; pinto(); }
    });
    PORTADA.ya = p => { yy = p; pp = p; enc = 1; pinto(); }; pp = leer(); X.alSalir(() => { viva = false; L?.fin(); });
    window.LUCE = { get p() { return pp; }, get ya() { return !!L?.ya && enc >= 1; } };
  }
};
})();
