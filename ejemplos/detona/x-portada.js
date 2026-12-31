/* x-portada.js: una lata y todo el polvo de su sabor. Al entrar, estalla; al bajar, el polvo vuelve a caber en la lata. Con cada estallido cambia el producto */
(() => {
const T = window.TIENDA, D = document;
const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, st = (a, b, x) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mez = (a, b, t) => a + (b - a) * t, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
/* producto, sabor, polvo (oscuro, medio, claro), nube suelta para quien no tiene WebGL */
const SALE = [['blowup', 'bufresa', ['#9a0c1c', '#f0525c', '#ffe1de'], 'sandia'], ['c4', 'hielo', ['#0d3767', '#4a9bd8', '#d9eefb'], 'hielo'], ['blowup', 'bumojito', ['#3b7f12', '#a3dc3c', '#f2fcd9'], 'mojito']].map(([p, c, r, n]) => ({ p: T.productos.find(x => x.id === p), c: T.productos.find(x => x.id === p).colores.find(x => x.k === c), r: r.map(hex), n }));
/* cada chorro: ángulo, largo, retraso, lado, luz, semilla, brillo, corrida, vela */
const ATRAS = [[-1.4, 1.06, .06, .8, .84, 1, 0], [1.24, .96, .04, -.82, .86, 2, 0], [-.8, 1.04, 0, -.85, .9, 3, 0], [.56, 1.16, .05, .8, .94, 4, 0], [-.12, 1.1, .02, .9, 1, 5, .02], [-2.05, .94, .1, -.8, .9, 6, 0], [2.2, 1.06, .12, .82, .92, 7, 0], [2.85, 1.02, .08, .8, .95, 8, 0], [-2.7, 1.14, .1, -.78, .94, 11, 0], [.12, .8, 0, .86, 1.02, 13, .02, .42, .3]];
const BOCA = [[-1.62, .5, .1, .85, 1.02, 9, .02, .3, .3], [1.86, .54, .12, -.85, 1.04, 10, .02, .3, .3], [.1, .6, .04, .9, 1.03, 22, .02, .1, 0]];
const TAPA = [[-2.25, .92, .1, -.8, .94, 16, 0], [2, .9, .12, .82, .96, 17, 0], [2.8, 1, .05, .8, 1, 18, 0], [-2.85, .94, .07, -.78, .99, 21, 0], [-.35, 1.15, 0, .85, 1.02, 19, .02, .6, .34]];
const POCOS = i => ![1, 5, 9].includes(i);
const chorro = (l, a, L) => { const q = lim((a - l[2]) / (1 - l[2])); return { ang: l[0], l: q > 0 ? L * l[1] * (.12 + .88 * Math.pow(q, .75)) : 0, f: 16 + q * 44, lado: l[3], luz: l[4], sem: l[5], mas: l[6], al: Math.min(1, q * 9), des: (l[7] || 0) * q, vela: (l[8] || 0) * q }; };
/* la historia, según cuánto se bajó: a = polvo de atrás, t = polvo que tapa la lata, i = producto, k = cuánto ya cambió el color */
const VUELTA = [.27, .62];
function momento(p) {
  if (p < VUELTA[0]) return { a: 1 - st(0, .165, p), t: 0, i: 0, k: 0 };
  const n = p < VUELTA[1] ? 0 : 1, z = VUELTA[n], u = p - z, sube = st(0, .085, u), baja = st(.105, .2, u);
  return { a: n ? Math.max(.84, sube) * mez(1, .84, st(.22, .36, u)) : sube * mez(1, .84, st(.22, .35, u)), t: sube * (1 - baja), i: u < .095 ? n : n + 1, k: st(.045, .105, u) * .999, de: n };
}
const HOJA = [[.155, .285], [.44, .635], [.79, 2]];
const hoja = (i, p) => st(HOJA[i][0], HOJA[i][0] + .04, p) * (1 - st(HOJA[i][1] - .03, HOJA[i][1], p));
const panel = (X, s, i) => { const { p, c } = s, t = p.sel || p.tallas[0]; return `<div class="po-f" data-i="${i}" inert style="--sabor:${c.hex}"><h2>${p.n}<br>${c.n}</h2><p>${c.sab}.</p><dl>${c.dat.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="po-b"><button type="button" class="b bs" data-po="${i}"><span>Agregar ${t}</span><b>${X.sol(X.pre(p, c, t))}</b></button><a class="b b2" href="#/p/${p.id}/${c.k}">Ver la ficha</a></div></div>`; };
window.PORTADA = {
  html: X => `<section class="po con-cab" aria-label="Portada"><div class="po-s" style="--sabor:${SALE[0].c.hex}"><canvas class="po-l" aria-hidden="true"></canvas><img class="po-i" src="lata/${SALE[0].c.k}.webp" alt="Lata de Blow Up! de fresa y sandía" width="566" height="1400" fetchpriority="high"><div class="po-t"><h1>Todo esto<br>cabe en<br>una lata.</h1><p>Energizantes, preentreno, proteína y creatina de marcas que ya conoces.</p><div class="po-b"><a class="b bs" href="#/c/todo">Ver todo</a><button type="button" class="b b2" data-asesor>Preguntar a Nico</button></div></div>${SALE.map((s, i) => panel(X, s, i)).join('')}<span class="po-ej">Tienda y datos de ejemplo</span></div></section>`,
  vive(v, X) {
    const po = X.$('.po', v), s = X.$('.po-s', v), cv = X.$('.po-l', v), im = X.$('.po-i', v), tx = X.$('.po-t', v), hs = X.$$('.po-f', v), ej = X.$('.po-ej', v), reposo = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let W = 0, H = 0, mov = 0, G = {}, N = null, dens = 1, dentro = true, listo = false, nace = window.FILMA === 1 ? 1 : 0, corre = false, sucio = 2, pa = -1, tiempo = 1.3, lento = 0, cuantos = 0, sab = '', DOM = null;
    const mide = () => { W = s.clientWidth; H = s.clientHeight; mov = W < H * 1.05 ? 1 : 0; s.classList.toggle('mov', !!mov); const base = mov ? Math.min(.548 * H, H - 18 - Math.max(tx.offsetHeight, ...hs.map(h => h.offsetHeight)) - 34 - .026 * H) : 0, alto = mov ? base * .675 : .555 * H; ej.style.top = mov ? `${base + .026 * H}px` : ''; G = { cx: mov ? W * .5 : W * (W < 1500 ? .7 : .675), y0: mov ? base * .325 : .405 * H, alto, L: mov ? Math.min(.973 * alto, W * .86) : Math.min(.62 * H, W * .37) };
      const r = SALE[0].r0 || 566 / 1400; im.style.cssText = `left:${G.cx - alto * r / 2}px;top:${G.y0}px;width:${alto * r}px;height:${alto}px`;
      const tope = (mov ? 1.15e6 : 2.1e6) * dens, d = Math.min(devicePixelRatio || 1, mov ? 1.75 : 2, Math.sqrt(tope / (W * H))); if (!DOM) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } G.d = d; sucio = 2; };
    const avance = () => window.FILMA_P ?? lim(-po.getBoundingClientRect().top / Math.max(1, po.offsetHeight - H));
    const letras = p => { const a = 1 - st(.085, .15, p); tx.style.opacity = a; tx.style.visibility = a < .02 ? 'hidden' : 'visible'; tx.inert = a < .5; if (!mov) tx.style.transform = `translateY(${-st(.085, .15, p) * 26}px)`; else tx.style.transform = ''; hs.forEach((h, i) => { const o = hoja(i, p); h.style.opacity = o; h.style.visibility = o < .02 ? 'hidden' : 'visible'; h.inert = o < .5; }); };
    const pinta = p => {
      const e = momento(p), n = e.i, m0 = SALE[e.de ?? n], m1 = SALE[(e.de ?? n) + (e.de == null ? 0 : 1)] || m0; let a = listo ? e.a : 0, t = listo ? e.t : 0; if (p < .03) a = Math.min(a, 1 - Math.pow(1 - lim(nace), 3));
      const h = SALE[n].c.hex; if (h !== sab) { sab = h; s.style.setProperty('--sabor', h); }
      if (DOM) return DOM(a, t, n, e);
      if (!N?.latas[0]) return; const falta = !N.latas[n]; if (falta && listo) { a = Math.max(a, .84); t = 1; } const d = G.d, L = G.L * d, la = N.latas[n] || N.latas[0], alto = G.alto * d, an = alto * la.r, boca = [G.cx * d, G.y0 * d + alto * .03], fil = mov ? ATRAS.filter((_, i) => POCOS(i)) : ATRAS, col = [0, 1, 2].map(j => [0, 1, 2].map(q => mez(m0.r[j][q], m1.r[j][q], e.k)));
      const pl = a > .001 ? fil.map(l => chorro(l, a, L)) : [], de = a > .001 ? [...BOCA.map(l => chorro(l, a, L)), ...(t > .001 ? TAPA.map(l => chorro(l, t, L * (mov ? 1.12 : 1))) : [])] : [];
      N.pinta({ t: tiempo + p * 7, mano: boca, lata: [G.cx * d - an / 2, G.y0 * d, an, alto], a: n, b: n, k: 0, giro: 0, m: falta ? 0 : 1 - st(.86, .97, t), c: .32 * st(.05, .6, a) + .5 * st(.1, .7, t), col, tras: pl.length, tapa: null, plumas: [...pl, ...de] });
      if (im.style.opacity !== '0') im.style.opacity = 0;
    };
    /* sin WebGL2: la misma escena con tres imágenes */
    const plano = () => { cv.remove(); const f = c => { const i = D.createElement('img'); i.className = 'po-n'; i.alt = ''; s.insertBefore(i, c); return i; }, at = f(im), de = f(im.nextSibling); listo = true; nace = 1; let v0 = -1; DOM = (a, t, n, e) => { if (n !== v0) { v0 = n; im.src = `lata/${SALE[n].c.k}.webp`; } const q = SALE[e.k > .5 && e.de != null ? e.de + 1 : e.de ?? n].n, z = `img/nb-${q}.webp`; for (const [o, k] of [[at, a], [de, t]]) { if (o.dataset.z !== q) { o.src = z; o.dataset.z = q; } const g = G.L * (mov ? 2 : 2.6); o.style.cssText = `left:${G.cx - g / 2}px;top:${mov ? G.y0 + G.alto * 1.04 - g * 1.25 : G.y0 - g * .56}px;width:${g}px;height:${g * 1.25}px;transform:scale(${.1 + .9 * k});opacity:${lim(k * 5)}`; } im.style.visibility = t > .95 ? 'hidden' : 'visible'; }; };
    try { N = window.Nube && window.Nube(cv, { base: innerWidth < innerHeight * 1.05 ? 'n/c/' : 'n/g/', w: innerWidth < innerHeight * 1.05 ? 320 : 560, h: innerWidth < innerHeight * 1.05 ? 485 : 848, n: 75, latas: SALE.map(x => `lata/${x.c.k}.webp`) }); } catch (e) { N = null; }
    if (!N) plano(); mide(); letras(avance());
    if (N) (async () => { try { await N.lata(0); sucio = 2; N.lata(1).then(() => { sucio = 2; return N.lata(2); }).then(() => { sucio = 2; }).catch(() => {}); const cola = N.lista(); await Promise.all([...Array(6)].map(async () => { while (cola.length) await N.cuadro(cola.shift()); })); listo = true; sucio = 2; if (avance() < .03 && !nace) corre = true; else nace = 1; } catch (e) { if (!N.vivo) return; N.fin(); N = null; plano(); mide(); } })();
    cv.addEventListener('webglcontextlost', e => { if (!N?.vivo) return; e.preventDefault(); N = null; plano(); mide(); });
    X.oye(window, 'resize', mide); D.fonts?.ready.then(() => { if (po.isConnected) mide(); }); X.aLaVista(po, d => { dentro = d; sucio = 2; }, '60px');
    X.cuadro((_, dt) => { if (!dentro) return; const p = avance(); if (corre) { nace += dt / 1.7; if (nace >= 1) { nace = 1; corre = false; } sucio = 2; } const vivo = listo && !reposo && window.FILMA !== 1 && momento(p).a > .02; if (vivo) { tiempo += dt * .5; } if (p === pa && !sucio && !vivo) return; if (p !== pa) letras(p); pa = p; pinta(p); if (sucio) sucio--;
      /* si el equipo no da, se pinta con menos puntos */
      if (N && listo && !window.FILMA) { lento += dt; if (++cuantos === 30) { if (lento / 30 > .024 && dens > .3) { dens *= .7; mide(); } cuantos = lento = 0; } } });
    if (window.FILMA) window.PORTADA.ya = pp => { letras(pp); pinta(pp); };
    X.oye(s, 'click', e => { const b = e.target.closest('[data-po]'); if (!b) return; const { p, c } = SALE[+b.dataset.po]; if (!DOM) im.src = `lata/${c.k}.webp`; X.agrega(p.id, c.k, p.sel || p.tallas[0], 1, im); });
    X.alSalir(() => N?.fin());
  }
};
})();
