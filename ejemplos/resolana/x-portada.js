// Portada: de la sala al hilo de la tela, y de ahí a otra casa. Todo sale de fotos reales.
(() => {
  const I = 'img/a/', lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => t * t * (3 - 2 * t);
  const TELA = { arena: { n: 'Arena', media: [.6558, .6328, .6219] }, petroleo: { n: 'Petróleo', media: [.2452, .4348, .5005] }, mostaza: { n: 'Mostaza', media: [.7498, .6, .3244] } }, KS = Object.keys(TELA);
  const CASA = {
    arena: { F: [.515, .53], enc: [.42, .66], lado: 1, cm: 190, prof: [.784, 5.728, 3.203], caja: [.05664, .41553, .74805, .93701] },
    petroleo: { F: [.63, .585], enc: [.5, .69], lado: -1, cm: 217, prof: [.674, 4.928, 2.867], caja: [.16553, .47656, .80371, .97998] },
    mostaza: { F: [.4, .555], enc: [.42, .63], lado: 1, cm: 267, prof: [1.115, 6.154, 2.357], caja: [.10156, .47559, .58057, .87256] }
  };
  const TR = [[.05, 1.5], [1.72, 3.17], [3.39, 4.74]], FIN = 5.3, CAJA = [.0444, .096, .9556, .904];
  const lee = u => { for (let i = 0; i < 3; i++) { const [a, b] = TR[i]; if (u < a) return { i, x: 0, q: 0 }; if (u < b) { const p = (u - a) / (b - a); return { i, x: (1 - Math.abs(2 * p - 1) ** 2.2) ** 1.5, q: lim((p - .37) / .26), p }; } } return { i: 3, x: 0, q: 0 }; };
  const esF = f => f.id === 'fin';
  const marco = (f, W, H) => { const c = W < 900;
    if (esF(f)) { const S = c ? Math.min((W - 58) / .911, H * .52) : Math.min(H * .94, W * .5); return c ? [W / 2 + 14 - S / 2, 34, S, S, 1, 1] : [W * .33 - S / 2, H * .53 - S / 2, S, S, 1, 1]; }
    return c ? [0, 0, W, Math.round(Math.min(H * .64, W * 1.35))] : [f.lado > 0 ? Math.round(W * .38) : 0, 0, W - Math.round(W * .38), H]; };
  const linea = `<svg class="ac-l" aria-hidden="true"><g><path class="an" pathLength="1"/><path class="al" pathLength="1"/></g><text class="an"></text><text class="al"></text></svg>`;
  window.PORTADA = {
    html: X => { const { P, sol } = X, p = P['poltrona-loto'], pr = `<p class="ac-pr">${sol(p.precio)}</p>`;
      return `<section class="ac" aria-label="Poltrona Loto"><div class="ac-s">
<div class="ac-t ac-0"><h1>Acércate.</h1><div><p class="ac-g">Poltrona Loto, en tres telas y tres casas. Baja y mírala de cerca.</p><p class="ac-c"><a class="b" href="#/p/poltrona-loto/arena">Ver la poltrona</a><a class="ac-e" href="#/c/todo">Ver la tienda</a></p></div></div>
<div class="ac-t ac-1" inert><h2>Petróleo.</h2><div><p class="ac-g">Contra ladrillo blanco no necesita nada más.</p>${pr}<p class="ac-c"><button class="b" data-ac-mas="petroleo">Agregar en petróleo</button></p></div></div>
<div class="ac-t ac-2" inert><h2>Mostaza.</h2><div><p class="ac-g">Una manta, una lámpara y la tarde está resuelta.</p>${pr}<p class="ac-c"><button class="b" data-ac-mas="mostaza">Agregar en mostaza</button></p></div></div>
<img class="ac-p" src="${I}arena.webp" srcset="${I}arena-s.webp 900w, ${I}arena.webp 1400w" sizes="(max-width: 899px) 135vw, 62vw" alt="Poltrona Loto en tela arena, junto a una ventana y una pared de ladrillo" fetchpriority="high">
<canvas aria-hidden="true"></canvas>
<div class="ac-n" aria-hidden="true">${KS.map(k => `<span data-k="${k}"><i style="background-image:url(${I}t-${k}-s.webp)"></i>${TELA[k].n}</span>`).join('')}</div>
<div class="ac-f" inert>${linea}<div class="ac-v"><h2>Poltrona Loto</h2>${pr}<p class="ac-g">Base de acero inoxidable, asiento ancho y brazos cortos. Mide 86 cm de fondo y llega armada.</p><div class="ac-k" role="radiogroup" aria-label="Tela">${KS.map(k => `<button role="radio" aria-checked="${k === 'mostaza'}" data-k="${k}"><i style="background-image:url(${I}t-${k}-s.webp)"></i>${TELA[k].n}</button>`).join('')}</div><p class="ac-c"><button class="b" data-ac-ag>Agregar a la bolsa</button><button class="ac-e" data-asesor="p|poltrona-loto">¿Entra en mi sala?</button></p></div></div>
<p class="ac-ej">Tienda y datos de ejemplo</p></div></section>`; },
    vive(v, X) {
      const sec = v.querySelector('.ac'), $ = s => sec.querySelector(s), $$ = s => [...sec.querySelectorAll(s)], esc = $('.ac-s'), cv = $('canvas'), pri = $('.ac-p'), tx = $$('.ac-t'), nom = $('.ac-n'), fin = $('.ac-f'), svg = $('.ac-l'), chico = matchMedia('(max-width: 899px)').matches || (navigator.deviceMemory || 8) < 4, sf = chico ? '-s' : '';
      const fotos = KS.map(k => ({ id: k, ...CASA[k], b: 1.55, media: TELA[k].media, c: `${I}${k}-c${sf}.webp`, m: `${I}${k}-m${sf}.webp`, d: `${I}${k}-d.webp`, t: `${I}t-${k}${sf}.webp` })).concat(['mostaza', 'arena', 'petroleo'].map(k => ({ id: 'fin', k, F: [.5, .36], enc: [.5, .5], cm: 110.8, media: TELA[k].media, c: `${I}f-${k}${sf}.webp`, t: `${I}t-${k}${sf}.webp` })));
      let A = null, W = 0, H = 0, sucio = 1, u = -1, ult = '', cual = 3, va = null, raton = [0, 0], rq = [0, 0], dentro = 1, viva = 1;
      try { A = window.Acerca(cv, { fotos, marco, tela: 9.78, cerca: w => w < 900 ? 130 : 190, lista: () => sucio = 1, cae: () => { cv.style.opacity = 0; pri.style.opacity = ''; } }); } catch (e) { A = null; }
      if (!A) sec.classList.add('sin3');
      const mide = () => { const r = esc.getBoundingClientRect(); W = r.width; H = r.height; A?.mide(W, H, Math.min(devicePixelRatio || 1, W < 900 ? 2 : 1.75)); const g = A ? A.G[0] : null, m = marco(fotos[0], W, H); Object.assign(pri.style, { left: m[0] + 'px', top: m[1] + 'px', width: m[2] + 'px', height: m[3] + 'px', objectPosition: g ? `${g.ox - m[0]}px ${g.oy - m[1]}px` : `50% ${CASA.arena.enc[1] * 100}%` }); mideL(); sucio = 1; u = -1; };
      const mideL = () => { const m = marco({ id: 'fin' }, W, H), x0 = m[0] + CAJA[0] * m[2], x1 = m[0] + CAJA[2] * m[2], y0 = m[1] + CAJA[1] * m[3], y1 = m[1] + CAJA[3] * m[3], c = W < 900, g = c ? 13 : 26, t = c ? 5 : 7; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); const [a, b] = svg.querySelectorAll('path'), [ta, tb] = svg.querySelectorAll('text'), xi = x0 - g; a.setAttribute('d', `M${x0} ${y1 + g - t}v${2 * t}M${x0} ${y1 + g}H${x1}M${x1} ${y1 + g - t}v${2 * t}`); b.setAttribute('d', `M${xi - t} ${y0}h${2 * t}M${xi} ${y0}V${y1}M${xi - t} ${y1}h${2 * t}`); ta.textContent = '101 cm'; tb.textContent = '86 cm'; ta.setAttribute('x', (x0 + x1) / 2); ta.setAttribute('y', y1 + g + (c ? 19 : 28)); const ym = (y0 + y1) / 2; tb.setAttribute('x', c ? xi - 9 : xi - 12); tb.setAttribute('y', c ? ym : ym + 5); tb.setAttribute('text-anchor', c ? 'middle' : 'end'); c ? tb.setAttribute('transform', `rotate(-90 ${xi - 9} ${ym})`) : tb.removeAttribute('transform'); };
      const carga = async () => { if (!A) return; const s = f => A.carga(f).then(() => sucio = 1), pausa = () => new Promise(r => setTimeout(r, 60)); try { await s(fotos[0]); pinta(); cv.style.opacity = 1; setTimeout(() => { if (viva && cv.style.opacity !== '0') pri.style.opacity = 0; }, 80); await A.telas(fotos[0]); await pausa(); await s(fotos[1]); await A.telas(fotos[1]); await pausa(); await s(fotos[2]); await A.telas(fotos[2]); await s(fotos[3]); await A.telas(fotos[3]); await pausa(); await s(fotos[4]); await s(fotos[5]); await A.telas(fotos[4]); await A.telas(fotos[5]); } catch (e) { if (viva) sucio = 1; } };
      const on = (e, s, c) => { if (e.classList.contains(c) !== s) { e.classList.toggle(c, s); if (c === 'on') e.inert = !s; } };
      const pinta = () => {
        const e = lee(u), ch = e.q > .5 ? e.i + 1 : e.i, lz = e.x, tv = 1 - lim(W < 900 ? (e.x - .02) / .1 : (e.x - .06) / .17); tx.forEach((t, i) => { on(t, ch === i && tv > .02, 'on'); if (ch === i) t.style.opacity = tv.toFixed(3); }); on(fin, u > TR[2][1] - .1, 'on'); sec.style.setProperty('--ln', lim((u - 4.66) / .4)); on(nom, e.x > .72 && e.i < 2, 'ver'); if (e.x > .5) { const k = KS[Math.min(2, ch)]; if (nom.dataset.k !== k) { nom.dataset.k = k; nom.querySelectorAll('span').forEach(s => s.classList.toggle('si', s.dataset.k === k)); } }
        if (!A) return planB(e); if (!fotos[0].ok) return; A.limpia(); const r = [raton[0], raton[1]];
        if (e.i === 3) { A.pinta(cual, 0); if (va) A.pinta(va.a, 0, { frente: va.q }); return; }
        const j = e.i + 1, lj = fotos[j].ok; if (e.q < 1 || !lj) A.pinta(e.i, lz, { raton: r }); if (e.q > 0 && lj) j === 3 ? A.pinta(cual, lz, { alfa: sua(e.q) }) : A.pinta(j, lz, { frente: e.q, raton: r });
      };
      // sin WebGL: las mismas fotos, con zoom simple
      let pb = null; const planB = e => { if (!pb) { pb = document.createElement('div'); pb.className = 'ac-pb'; pb.innerHTML = KS.map(k => `<div><img src="${I}${k}.webp" alt=""></div>`).join('') + `<div class="ac-pf"><img src="${I}f-mostaza.webp" alt=""></div>`; cv.replaceWith(pb); pri.style.opacity = 0; } [...pb.children].forEach((d, i) => { const f = i < 3 ? fotos[i] : fotos[cual], m = marco(f, W, H), ve = i === e.i ? 1 : i === e.i + 1 ? sua(e.q) : 0, z = Math.exp(e.x * 2.2), k = sua(lim(e.x * 1.4)), l = m[0] * (1 - k), t = m[1] * (1 - k); if (i === 3) { Object.assign(d.style, { opacity: ve, visibility: ve ? '' : 'hidden', left: 0, top: 0, width: W + 'px', height: H + 'px' }); Object.assign(d.firstChild.style, { position: 'absolute', left: m[0] + 'px', top: m[1] + 'px', width: m[2] + 'px', height: m[3] + 'px', objectPosition: `50% ${f.enc[1] * 100}%` }); return; } Object.assign(d.style, { opacity: ve, visibility: ve ? '' : 'hidden', left: (i < 3 ? l : m[0]) + 'px', top: (i < 3 ? t : m[1]) + 'px', width: (i < 3 ? m[2] + (W - m[2]) * k : m[2]) + 'px', height: (i < 3 ? m[3] + (H - m[3]) * k : m[3]) + 'px' }); const g = d.firstChild; g.style.transform = `scale(${z})`; g.style.transformOrigin = `${f.F[0] * 100}% ${f.F[1] * 100}%`; g.style.objectPosition = `50% ${f.enc[1] * 100}%`; }); };
      const tine = k => { const a = fotos.findIndex(f => esF(f) && f.k === k); if (a < 0 || a === cual && !va) return; $$('.ac-k button').forEach(b => b.setAttribute('aria-checked', b.dataset.k === k)); if (!A || !fotos[a].ok) { cual = fotos[a].ok || !A ? a : cual; if (!A && pb) pb.lastChild.firstChild.src = `${I}f-${k}.webp`; sucio = 1; return; } if (va) cual = va.a; va = { a, q: 0 }; };
      const elegida = () => fotos[va ? va.a : cual].k;
      X.oye(sec, 'click', e => { const k = e.target.closest('.ac-k button'), m = e.target.closest('[data-ac-mas]'), g = e.target.closest('[data-ac-ag]'); if (k) return tine(k.dataset.k); if (m) return X.agrega('poltrona-loto', m.dataset.acMas, undefined, 1, caja(m.dataset.acMas === 'petroleo' ? 1 : 2)); if (g) X.agrega('poltrona-loto', elegida(), undefined, 1, caja(cual)); });
      X.oye($('.ac-k'), 'keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const b = $$('.ac-k button'), i = (b.findIndex(x => x.getAttribute('aria-checked') === 'true') + d + 3) % 3; b[i].focus(); tine(b[i].dataset.k); });
      // de dónde sale volando la poltrona cuando se agrega
      const caja = i => { const f = fotos[i], g = A ? A.G[i] : null, m = marco(f, W, H), r = esc.getBoundingClientRect(), c = esF(f) ? CAJA : f.caja, S = g ? g.S : Math.max(m[2], m[3]), ox = g ? g.ox : m[0], oy = g ? g.oy : m[1]; return { getBoundingClientRect: () => ({ left: r.left + ox + c[0] * S, top: r.top + oy + c[1] * S, width: (c[2] - c[0]) * S, height: (c[3] - c[1]) * S, right: r.left + ox + c[2] * S, bottom: r.top + oy + c[3] * S }) }; };
      if (!X.tactil) X.oye(esc, 'pointermove', e => { rq = [(e.clientX / W - .5) * -26, (e.clientY / H - .5) * -16]; });
      X.oye(window, 'resize', mide); X.aLaVista(sec, d => dentro = d, '80px'); mide(); carga();
      X.cuadro((t, dt) => {
        if (!dentro) return; const y = lim(-sec.getBoundingClientRect().top / H, 0, FIN); if (Math.abs(y - u) > .0004) { u = y; sucio = 1; }
        const dx = rq[0] - raton[0], dy = rq[1] - raton[1]; if (Math.abs(dx) + Math.abs(dy) > .06 && u < TR[2][1]) { const k = 1 - Math.exp(-(dt || .016) * 6); raton[0] += dx * k; raton[1] += dy * k; sucio = 1; }
        if (va) { va.q = lim(va.q + (dt || .016) / .9); if (va.q >= 1) { cual = va.a; va = null; } sucio = 1; }
        if (sucio) { sucio = 0; pinta(); }
      });
      X.alSalir(() => { viva = 0; A?.tira(); }); window.ACERCA = { get A() { return A; }, tine, ve: n => scrollTo(0, sec.getBoundingClientRect().top + scrollY + n * H) };
    }
  };
})();
