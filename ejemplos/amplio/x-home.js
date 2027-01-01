/* x-home.js: lo que sigue a la portada, el sofá en vivo de la ficha, el vuelo a la bolsa y la foto de gracias */
(() => {
const T = window.TIENDA, S = window.SOFA, CR = window.Crece, D = document, { sua, mez, ancho } = CR;
const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const vars = (X, l) => l.map(i => { const [id, k] = i.split('/'), p = X.P[id]; return [p, k ? X.col(p, k) : p.colores[0]]; });
const ancha = (n, tam, alt, ex = '') => `<img src="img/${n}-g.webp" srcset="img/${n}-m.webp 640w, img/${n}-g.webp 1200w" sizes="${tam}" alt="${alt}" loading="lazy" ${ex}>`;
/* lo que más se pregunta: abre a Elisa con la pregunta ya hecha */
const PRE = [['Mi pared mide 3 metros', 'mide|300'], ['Vivo en un cuarto piso', 'escalera'], ['Tengo un gato', 'mascota'], ['¿Qué tela se ensucia menos?', 'tela|uso']];
T.inicio = X => ({
  t: '',
  html: PORTADA.html(X) +
    `<section class="sec te"><header class="sec-h"><h2>Siete telas, el mismo precio.</h2><a href="#/p/tramo/${S.tela}">Ver el sofá</a></header><div class="te-g">${S.L.map(t => `<a href="#/p/tramo/${t.k}"><figure>${ancha('tela-' + t.k, '(min-width:900px) 14vw, 42vw', '')}</figure><b>${t.n}</b><span>${t.t.split('. ')[0]}</span></a>`).join('')}</div></section>` +
    `<section class="sec ba-s"><header class="sec-h"><h2>Todo va con el Tramo</h2><a href="#/c/todo">Ver todo</a></header>${X.rejilla(vars(X, ['centro', 'sillon/conac', 'arco', 'rombos', 'nido', 'giro/petroleo', 'tv', 'canasta/gris']), { tam: '(min-width:1000px) 24vw, 50vw' })}</section>` +
    `<section class="ll"><div class="ll-t"><h2>Lo subimos a tu piso.</h2><p>Dos personas lo cargan por la escalera, lo dejan armado donde tú digas y se llevan el cartón.</p><a href="#/i/envios">Ver envíos</a></div><video muted loop playsinline preload="none" poster="img/mudanza.webp" data-src="img/mudanza.mp4" aria-label="Dos personas suben un sofá verde por una escalera y lo dejan en una sala"></video></section>` +
    `<section class="el"><img src="img/elisa-g.webp" srcset="img/elisa-m.webp 900w, img/elisa-g.webp 1600w" sizes="(min-width:900px) 58vw, 100vw" alt="Muestras de tela y madera sobre una bandeja blanca" loading="lazy"><div><h2>¿De cuántos cuerpos te conviene?</h2><p>Dile a Elisa cuánto mide tu pared. Ella te dice qué sofá entra, con qué mesa va y cuánto cuesta todo.</p><div class="el-p">${PRE.map(([t, k]) => `<button type="button" data-asesor="${k}" data-as-di="${t}">${t}</button>`).join('')}</div></div></section>` +
    `<section class="sec"><header class="sec-h"><h2>Para cada cuarto</h2></header><div class="cu-g"><a href="#/c/sala">${ancha('tv-2', '(min-width:900px) 60vw, 100vw', '')}<b>Sala</b></a><a href="#/c/comedor">${ancha('redonda-2', '(min-width:900px) 38vw, 100vw', '')}<b>Comedor</b></a><a href="#/c/dormitorio">${ancha('cama-2', '(min-width:900px) 38vw, 100vw', '')}<b>Dormitorio</b></a></div></section>` +
    X.beneficios() + X.boletin(),
  vive(v) {
    PORTADA.vive(v, X);
    const m = v.querySelector('.ll video'); X.aLaVista(m, d => { if (d) { if (!m.src) m.src = m.dataset.src; m.play?.().catch(() => { }); } else m.pause(); }, '200px');
  }
});

/* ---------- la ficha del sofá: la foto es un lienzo que crece con el tamaño y cambia de tela ---------- */
let antes = '';
const cuadro1 = (n, k) => `${S.cu(n)}, ${S.mt(n)} de ancho`;
T.galeria = (p, c) => {
  const X = window.X, im = (f, i, al = '') => `<figure>${X.foto(f, '(min-width:900px) 58vw, 100vw', al, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`, pu = n => `<div class="gal-n" aria-hidden="true">${Array.from({ length: n }, () => '<i></i>').join('')}</div>`;
  if (p.id !== 'tramo') return `<div class="gal"><div class="gal-p">${c.fotos.map((f, i) => im(f, i, i ? '' : p.n)).join('')}</div>${pu(c.fotos.length)}</div>`;
  const n = S.n || 3, t = S.de(c.k);
  return `<div class="gal"><div class="gal-p"><figure class="ga-v" style="--pared:${t.pared}"><canvas class="gal-0" role="img" aria-label="${p.n} en ${t.n}"></canvas>${X.foto(`tramo-${c.k}-${n}`, '(min-width:900px) 58vw, 100vw', '', 'fetchpriority="high"')}<p>${cuadro1(n)}</p></figure>${im(`tramo-${c.k}-l`, 1, `${p.n} de 3 cuerpos, de lado`)}${im(`tramo-${c.k}-e`, 2, `${p.n} de 3 cuerpos, por detrás`)}${im(`tela-${c.k}`, 3, `La tela ${t.n} de cerca`)}</div>${pu(4)}</div>`;
};
/* un lienzo con el sofá: lo usan la ficha y la página de gracias */
const enVivo = (caja, X, { tela, n, palabra = '', desde = '' }) => {
  const cv = caja.querySelector('canvas'), sala = window.Sala(cv, { movil: innerWidth < 900 }), chica = caja.clientWidth * (devicePixelRatio || 1) < 900; let W = 0, H = 0, viva = true, ok = false, va = n, a0 = n, a1 = n, tt = 1, cb = 1, t0 = '', p0 = rgb(S.de(tela).pared), p1 = p0, sucio = 1, L = { z: 1, cx: 0, y: 0 };
  const M = [0, .47, .62, .74, .85], fr = v => { const i = Math.min(3, Math.floor(v)); return mez(M[i], M[i + 1], v - i); };
  const mide = () => { const w = caja.clientWidth, h = caja.clientHeight, d = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt(2.4e6 / Math.max(1, w * h))); if (!w || !h) return; W = w; H = h; sala.mide(Math.round(w * d), Math.round(h * d)); cv._d = d; sucio = 1; };
  const pinto = () => { if (!ok || !W) return; const d = cv._d, z = Math.min(W * fr(va) / ancho(va), H * (palabra ? .44 : .6) / 88), y = H * (palabra ? .83 : .8); L = { z, cx: W / 2, y }; const f = sua(cb); sala.pinta({ n: va, z: z * d, cx: W / 2 * d, y: y * d, tela: t0 && cb < 1 ? t0 : tela, tela2: t0 && cb < 1 ? tela : '', cambio: f, pared: p0.map((c, i) => mez(c, p1[i], t0 ? f : 1)), letra: [255, 255, 255], palabra, alto: 90, cap: 40 }); };
  Promise.all([sala.carga, CR.carga(tela, 'at/', chica), desde && desde !== tela ? CR.carga(desde, 'at/', chica).catch(() => { desde = ''; }) : 0]).then(() => { if (!viva) return; if (desde && desde !== tela) { t0 = desde; cb = 0; p0 = rgb(S.de(desde).pared); } ok = true; mide(); pinto(); caja.classList.add('ya'); }).catch(() => caja.classList.add('no'));
  X.oye(window, 'resize', mide); X.alSalir(() => { viva = false; });
  X.cuadro((t, dt) => { dt = Math.min(dt || .016, .05); if (tt < 1) { tt = X.quieto ? 1 : Math.min(1, tt + dt / .62); va = mez(a0, a1, sua(tt)); sucio = 1; } if (t0) { cb = X.quieto ? 1 : Math.min(1, cb + dt / .72); sucio = 1; if (cb >= 1) { pinto(); t0 = ''; } } if (sucio && ok) { sucio = 0; pinto(); } });
  cv.sofa = () => { const r = cv.getBoundingClientRect(); return { x: r.left + L.cx, y: r.top + L.y, z: L.z, n: va, tela }; };
  return { a(m) { a0 = va; a1 = m; tt = 0; } };
};
let vivo = null;
T.viveP = (p, c, v, X) => {
  vivo = null; if (p.id !== 'tramo') return; const f = v.querySelector('.ga-v'); if (!f) return;
  vivo = enVivo(f, X, { tela: c.k, n: S.n || 3, desde: antes }); antes = c.k; if (S.tela !== c.k) S.pon({ tela: c.k });
};
T.alTalla = (p, c, t, v) => {
  if (p.id !== 'tramo') return; const n = parseInt(t); S.pon({ n }); vivo?.a(n); const f = v.querySelector('.ga-v'); f.querySelector('p').textContent = cuadro1(n);
  const i = f.querySelector('img'); i.srcset = `img/tramo-${c.k}-${n}-m.webp 640w, img/tramo-${c.k}-${n}-g.webp 1200w`; i.src = `img/tramo-${c.k}-${n}-g.webp`; const g = v.querySelector('.gal-p'); if (g.scrollLeft > 20) g.scrollTo({ left: 0, behavior: 'smooth' });
};

/* ---------- a la bolsa: el sofá se pliega a un cuerpo y entra; lo demás vuela con su foto ---------- */
T.vuela = async (desde, { id, c }, X) => {
  const b = X.$('[data-bolsa]').getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2; X.$('.cab').classList.remove('fuera');
  const caja = desde.closest?.('.ga-v'), cv = desde.sofa ? desde : caja?.classList.contains('ya') ? caja.querySelector('canvas') : null, s = cv?.sofa?.();
  if (s && CR.medio[s.tela] && window.PIEZAS) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.ceil(ancho(s.n) * s.z + 20), h = Math.ceil(90 * s.z), q = D.createElement('canvas'), g = q.getContext('2d'); q.width = w * dpr; q.height = h * dpr; q.className = 'vuelo vs';
    const x0 = s.x, y0 = s.y; q.style.cssText = `left:0;top:0;width:${w}px;height:${h}px;transform:translate3d(${x0 - w / 2}px,${y0 - h + 2}px,0)`; g.imageSmoothingQuality = 'high'; D.body.append(q);
    const pinta = n => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, q.width, q.height); CR.sofa(g, s.tela, n, q.width / 2, (h - 2) * dpr, s.z * dpr); }; pinta(s.n);
    await new Promise(ok => { const A = 260 + 130 * Math.max(0, s.n - 1), B = 620; let t0 = 0; const f = t => { t0 = t0 || t; const e = t - t0, u = Math.min(1, e / A), d = Math.min(1, Math.max(0, (e - A * .72) / B)), k = d * d * (3 - 2 * d); pinta(mez(s.n, 1, sua(u))); const es = mez(1, 30 / (105 * s.z), k), x = mez(x0, bx, k), y = mez(y0 - h / 2, by, k) - Math.sin(k * Math.PI) * 46 - sua(u) * 14 * (1 - k); q.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0) scale(${es})`; q.style.opacity = d > .86 ? (1 - d) / .14 : 1; d < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
    q.remove(); return;
  }
  const r = desde.getBoundingClientRect(), src = desde.currentSrc || desde.src; if (!r.width || !src || r.bottom < 0 || r.top > innerHeight) return;
  const w = Math.min(r.width, 420), x = r.left + (r.width - w) / 2, y = Math.max(-40, Math.min(r.top + (r.height - w) / 2, innerHeight - w * .6)), m = new Image(); m.src = src; m.alt = ''; m.className = 'vuelo vf'; m.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${w}px`; D.body.append(m);
  const dx = bx - x - w / 2, dy = by - y - w / 2;
  await (m.animate?.([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .22}px,${dy * .12 - 26}px) scale(.82)`, opacity: 1, offset: .32 }, { transform: `translate(${dx}px,${dy}px) scale(${26 / w})`, opacity: .4 }], { duration: 760, easing: 'cubic-bezier(.5,0,.3,1)' }).finished.catch(() => { }) ?? 0); m.remove();
};

/* ---------- gracias: tu sofá en la pared, y al lado lo demás que pediste ---------- */
T.graciasH = u => {
  const X = window.X, s = u.l.find(i => i.id === 'tramo'), l = u.l.filter(i => i !== s).slice(0, 4), fila = l.length ? `<div class="gr-f gr-${l.length}">${l.map(i => X.foto(T.fotoL?.(i) || X.col(X.P[i.id], i.c).fotos[0], l.length > 1 ? '(min-width:900px) 300px, 50vw' : '(min-width:900px) 900px, 100vw', X.P[i.id].n)).join('')}</div>` : '';
  return (s ? `<div class="gr-s ga-v" style="--pared:${S.de(s.c).pared}"><canvas role="img" aria-label="Sofá Tramo de ${s.t} en ${S.de(s.c).n}"></canvas>${X.foto(`tramo-${s.c}-${parseInt(s.t)}`, '(min-width:900px) 1100px, 100vw', '')}</div>` : '') + fila;
};
const vg = T.viveG; T.viveG = (u, v, X) => { vg?.(u, v, X); const c = v.querySelector('.gr-s'), s = c && u.l.find(i => i.id === 'tramo'); if (!s) return; const n = parseInt(s.t), e = enVivo(c, X, { tela: s.c, n: 1, palabra: 'Gracias' }); setTimeout(() => e.a(n), 520); };
T.graciasT = 'Ya tenemos tu pedido.';
})();
