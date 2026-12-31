/* x-home.js: lo propio de Poro después de la portada: la rutina, las texturas, la cuenta de cuánto dura un frasco y el espejo donde se contesta */
(() => {
const T = window.TIENDA, S = window.SUSCRIBE, D = Object.fromEntries(T.productos.map(p => [p.id, p])), lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t));
/* ---------- la rutina ---------- */
const RU = T.rutina = {
  dia: [['Limpia', 'gel', 'gel-1', 'Una avellana, medio minuto.'], ['Trata', 'vitc', 'vitc-1', 'Cuatro gotas y esperas un minuto.'], ['Hidrata', 'crema', 'crema-1', 'Una almendra, rostro y cuello.'], ['Protege', 'solar', 'solar-1', 'Dos dedos, también si está gris.']],
  noche: [['Retira', 'leche', 'leche-1', 'En seco y con las manos.'], ['Limpia', 'gel', 'gel-3', 'Otra vez, y ahora sí con agua.'], ['Trata', 'hial', 'hial-2', 'Tres gotas en la piel húmeda.'], ['Nutre', 'rosa', 'rosa-1', 'Dos gotas entre las palmas.']]
};
const suma = l => l.reduce((a, x) => a + D[x[1]].precio, 0), fi = (x, i, X) => `<li><a class="ru-f" href="#/p/${x[1]}/u" aria-label="Ver ${D[x[1]].n}">${X.foto(x[2], '(min-width:900px) 25vw, 50vw', '', 'loading="lazy"')}</a><div class="ru-p"><h3>${i + 1}. ${x[0]}</h3><p><a href="#/p/${x[1]}/u">${D[x[1]].n}</a><span>${X.sol(D[x[1]].precio)}</span></p><small>${x[3]}</small></div></li>`;
const ruH = X => `<section class="ru"><div class="ru-h"><h2 class="gt">Cuatro pasos, en este orden.</h2><div class="ru-k" role="group" aria-label="De mañana o de noche"><button aria-pressed="true" data-ru="dia">De mañana</button><button aria-pressed="false" data-ru="noche">De noche</button></div></div><ol class="ru-l">${RU.dia.map((x, i) => fi(x, i, X)).join('')}</ol><div class="ru-b"><button class="b" data-ru-m>Llevar los cuatro, ${X.sol(suma(RU.dia))}</button><p>Y si solo vas a comprar uno, que sea el protector.</p></div></section>`;
const AL = { dia: 'Y si solo vas a comprar uno, que sea el protector.', noche: 'Si no usaste maquillaje ni protector, el primero te lo saltas.' };
const lleva = T.lleva = (l, X) => { l.forEach(id => { const p = D[id]; X.agrega(id, 'u', p.sel || p.tallas[0], 1, null, 1); }); };
function rutina(v, X) {
  const s = X.$('.ru', v), ol = X.$('.ru-l', s); let k = 'dia', oc = 0;
  X.oye(s, 'click', async e => {
    const b = e.target.closest('[data-ru]'); if (b && b.dataset.ru !== k && !oc) { oc = 1; k = b.dataset.ru; X.$$('[data-ru]', s).forEach(x => x.setAttribute('aria-pressed', x === b)); s.classList.add('nieb'); const im = RU[k].map(x => { const i = new Image(); i.src = `img/${x[2]}-${innerWidth > 1100 ? 'g' : 'm'}.webp`; return i.decode().catch(() => {}); }); await Promise.all([X.espera(460), Promise.race([Promise.all(im), X.espera(1500)])]); ol.innerHTML = RU[k].map((x, i) => fi(x, i, X)).join(''); X.$('[data-ru-m]', s).textContent = `Llevar los cuatro, ${X.sol(suma(RU[k]))}`; X.$('.ru-b p', s).textContent = AL[k]; await Promise.all(X.$$('.ru-f img', ol).map(i => { i.loading = 'eager'; return Promise.race([i.decode().catch(() => {}), X.espera(700)]); })); void ol.offsetWidth; s.classList.remove('nieb'); oc = 0; }
    if (e.target.closest('[data-ru-m]')) { lleva(RU[k].map(x => x[1]), X); X.abre('bolsa'); }
  });
}
/* ---------- texturas: tres videos de verdad ---------- */
const TX = [['hial', 'Tres gotas bastan'], ['vitc', 'Una gota y se esparce'], ['crema', 'Ni agua ni manteca']];
const txH = X => `<section class="sec tx"><div class="sec-h"><h2>Así se ven en la piel.</h2></div><ul class="tx-l">${TX.map(([id, t]) => `<li><a class="tx-v" href="#/p/${id}/u" aria-label="Ver ${D[id].n}"><img src="v/t-${id}.webp" alt="" loading="lazy"><video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-v="v/t-${id}.mp4"></video></a><div class="tx-t"><div><h3>${D[id].n}</h3><p>${t}. ${X.sol(D[id].precio)}</p></div><button class="mas" data-rapida="${id}/u" aria-label="Agregar ${D[id].n}">Agregar</button></div></li>`).join('')}</ul></section>`;
/* ---------- más vendidos ---------- */
const TOP = ['solar', 'gel', 'crema', 'hial', 'vitc', 'rosa', 'rodillo', 'caja'];
const toH = X => `<section class="sec"><div class="sec-h"><h2>Lo que más se repite.</h2><a class="en" href="#/c/todo">Ver los quince</a></div><div class="rej">${TOP.map(i => X.tarjeta(X.P[i], X.P[i].colores[0], { tam: '(min-width:1000px) 24vw, 46vw' })).join('')}</div></section>`;
/* ---------- cuánto dura ---------- */
const FR = { gel: 'el gel limpiador', leche: 'la leche desmaquillante', jabon: 'el jabón en barra', exfo: 'el exfoliante', vitc: 'el sérum de vitamina C', hial: 'el sérum hialurónico', rosa: 'el aceite de rosa mosqueta', crema: 'la crema hidratante', 'solar/50 ml': 'el protector de 50 ml', 'solar/100 ml': 'el protector de 100 ml', parches: 'los parches para ojeras' };
const duH = X => `<section class="du"><div class="du-f">${X.foto('gel-3', '(min-width:900px) 38vw, 100vw', '', 'loading="lazy"')}</div><div class="du-p"><h2 class="gt">¿Cuánto te va a durar?</h2><p class="du-q">Uso <select aria-label="Producto" data-du="p">${Object.entries(FR).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select> <select aria-label="Cuántas veces" data-du="u"></select></p><div class="du-r" aria-live="polite"></div></div></section>`;
function dura(v, X) {
  const s = X.$('.du', v), [sp, su] = X.$$('select', s), r = X.$('.du-r', s), f = X.$('.du-f', s); const med = document.createElement('canvas').getContext('2d');
  /* el select se ajusta a lo que dice, como si fuera parte de la frase */
  const ancho = e => { const c = getComputedStyle(e); med.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; const t = e.options[e.selectedIndex]?.text || ''; e.style.width = Math.ceil(med.measureText(t).width + parseFloat(c.letterSpacing || 0) * t.length + 38) + 'px'; };
  const foto = { gel: 'gel-3', leche: 'leche-3', jabon: 'jabon-2', exfo: 'exfo-3', vitc: 'vitc-2', hial: 'hial-1', rosa: 'rosa-2', crema: 'crema-3', solar: 'solar-2', parches: 'parches-1' };
  const sale = nace => {
    const [id, t] = sp.value.split('/'), p = D[id], [, dias] = S.USO[sp.value][su.selectedIndex], n = S.conviene(dias), h = new Date(); h.setDate(h.getDate() + dias); const fe = h.toLocaleDateString('es-PE', { day: 'numeric', month: 'long' }), pr = X.pre(p, p.colores[0], t || p.tallas[0]), poco = dias < 26;
    r.innerHTML = `<div class="${nace ? '' : 'nace'}"><p>Si lo abres hoy, se acaba el</p><span class="du-d">${fe}</span><p>${poco ? `Con ese uso te conviene el de 100 ml: dura el doble y cuesta ${X.sol(p.tp['100 ml'])}.` : `Si prefieres no llevar la cuenta, te llega solo <b>${S.meses(n)}</b> y cada vez pagas <b>${X.sol(S.precio(pr))}</b> en vez de ${X.sol(pr)}.`}</p>${poco ? '<button class="b" data-du-g>Ver el de 100 ml</button>' : `<a class="b" href="#/p/${id}/u?s=${n}" data-du-t="${t || ''}">Que llegue ${S.meses(n)}</a>`}</div>`;
    ancho(sp); ancho(su); const nu = foto[id]; if (f.dataset.f !== nu) { f.dataset.f = nu; const a = X.$('img:last-child', f), d = document.createElement('div'); d.innerHTML = X.foto(nu, '(min-width:900px) 38vw, 100vw', '', ''); const i = d.firstElementChild; i.style.opacity = 0; f.append(i); i.decode().catch(() => {}).then(() => { i.style.opacity = 1; setTimeout(() => a?.remove(), 520); }); }
  };
  const usos = () => { su.innerHTML = S.USO[sp.value].map(([t]) => `<option>${t}</option>`).join(''); }; f.dataset.f = 'gel-3'; usos(); sale(1); document.fonts?.ready.then(() => { ancho(sp); ancho(su); }); X.oye(window, 'resize', () => { ancho(sp); ancho(su); });
  X.oye(sp, 'change', () => { usos(); sale(); }); X.oye(su, 'change', () => sale()); X.oye(s, 'click', e => { if (e.target.closest('[data-du-g]')) { sp.value = 'solar/100 ml'; usos(); su.selectedIndex = 1; sale(); } const a = e.target.closest('[data-du-t]'); if (a?.dataset.duT) D.solar.sel = a.dataset.duT; });
}
/* ---------- un vidrio empañado cualquiera: se escribe con el dedo y se limpia con el mouse ---------- */
function vidrio(el, X, o) {
  const cv = X.$('canvas', el), M = window.Mano, mk = document.createElement('canvas'), mg = mk.getContext('2d'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; let gl = null, W = 0, H = 0, k = 1, listo = 0, dentro = false, sucio = 1, nace = 0, pts = [], ya = 0;
  try { gl = window.Vaho(cv, { borra: 1.05 }); } catch { gl = null; } if (!gl) return null; const im = new Image(); im.onload = () => { gl.fuente(im); listo = 1; sucio = 1; }; im.src = o.foto; el.style.backgroundImage = 'none';
  const mide = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; W = w; H = h; k = W < 700 ? 1.25 : Math.min(1, 1180 / W); mk.width = Math.round(W * k); mk.height = Math.round(H * k); gl.foco(...o.foco(W, H)); gl.talla(W, H, Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.5)); if (listo) gl.vapor(); o.mide(W, H); sucio = 1; };
  const an = () => Math.max(40, H * .06); mide(); X.oye(window, 'resize', mide); gl.vuelve = () => { sucio = 1; }; X.aLaVista(el, d => { dentro = d; }, '60px'); X.alSalir(() => gl.fuera());
  X.oye(el, 'pointermove', e => { if (!e.isPrimary || e.pointerType === 'touch') return; const t = performance.now(), r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, a = pts[pts.length - 1], c = !a || t - a.t > 220; if (a && !c && Math.hypot(x - a.x, y - a.y) < 5) return; pts.push({ x, y, t, i: c ? 1 : 0 }); if (pts.length > 260) pts.shift(); }, { passive: true });
  X.cuadro(t => {
    if (!dentro || !listo) return; if (!nace) { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .72 && r.bottom > 80) nace = t; else if (!ya) { ya = 1; } } pts = pts.filter(p => t - p.t < 5200); const s = quieto ? 99 : nace ? (t - nace) / 1000 : 0; if (!(o.vivo(s) || pts.length || sucio)) return; sucio = pts.length ? 1 : 0;
    mg.setTransform(1, 0, 0, 1, 0, 0); mg.globalCompositeOperation = 'source-over'; mg.globalAlpha = 1; mg.fillStyle = '#000'; mg.fillRect(0, 0, mk.width, mk.height); mg.setTransform(k, 0, 0, k, 0, 0); mg.lineCap = mg.lineJoin = 'round'; mg.globalCompositeOperation = 'lighten'; mg.strokeStyle = '#f00'; o.pinta(mg, s, M);
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if (b.i) continue; const al = 1 - sua(((t - b.t) / 1000 - 2) / 3); if (al <= .02) continue; mg.globalAlpha = al; mg.strokeStyle = '#f00'; const n = [-(b.y - a.y), b.x - a.x], l = Math.hypot(n[0], n[1]) || 1; for (const [d, w] of [[-.34, .33], [0, .37], [.33, .32]]) { mg.lineWidth = an() * w; mg.beginPath(); mg.moveTo(a.x + n[0] / l * d * an(), a.y + n[1] / l * d * an()); mg.lineTo(b.x + n[0] / l * d * an(), b.y + n[1] / l * d * an()); mg.stroke(); } } mg.globalAlpha = 1; gl.mascara(mk); gl.pinta({ vapor: 1, grano: 1 });
  });
  return { toca: () => { sucio = 1; }, mide };
}
/* ---------- qué piel tienes hoy ---------- */
const PI = [['seca', 'Seca', 'Mi piel es seca'], ['mixta', 'Mixta', 'Mi piel es mixta'], ['grasa', 'Grasa', 'Mi piel es grasa'], ['sensible', 'Sensible', 'Mi piel es sensible']];
const piH = () => `<section class="pi"><div class="pi-h"><h2 class="gt">¿Qué piel tienes hoy?</h2><p>Tócala en el espejo. Inés, la asesora, te arma la rutina con precio y todo.</p></div><div class="pi-e" style="background-image:url(v/espejo.webp)"><canvas aria-hidden="true"></canvas>${PI.map(([k, t, d]) => `<button data-asesor="tipo|${k}" data-as-di="${d}">${t}</button>`).join('')}</div></section>`;
function piel(v, X) {
  const s = X.$('.pi', v), el = X.$('.pi-e', s), B = X.$$('button', el), hv = [0, 0, 0, 0], h = [0, 0, 0, 0]; let P = [], le = 60;
  const g = vidrio(el, X, {
    foto: 'v/espejo.webp', foco: (W, H) => W < 760 ? [.557, .5, .5, .5] : [.557, .52, .5, .5],
    mide(W, H) { const M = window.Mano, m = W < 760, col = m ? 1 : 2; le = m ? Math.min(H * .088, W / 6.2) : Math.min(H * .15, W * .068); P = PI.map(([k], i) => { const a = le * (M.ancho(k) + .42), fx = m ? [.3, .66, .34, .62][i] : [.2, .19, .79, .80][i], fy = m ? [.17, .40, .63, .87][i] : [.36, .76, .34, .75][i], x = lim(W * fx - a / 2, le * .3 + 8, W - a - le * .2 - 10), y = H * fy; const T = M.escribe(k, x, y, le), r = [x - le * .3, y - le * 1.75, a + le * .5, le * 2.35]; Object.assign(B[i].style, { left: r[0] + 'px', top: r[1] + 'px', width: r[2] + 'px', height: r[3] + 'px' }); return { T, x, y, a }; }); void col; },
    vivo: t => t < 4.6 || h.some((x, i) => x !== hv[i]),
    pinta(mg, t, M) { P.forEach((p, i) => { h[i] += lim(hv[i] - h[i], -.05, .075); M.trazo(mg, p.T, le * (.15 + h[i] * .03), sua((t - i * .55) / 1.3), le); if (h[i] > .01) { const y = p.y + le * .42, n = 18; mg.lineWidth = le * .16; mg.beginPath(); mg.moveTo(p.x, y + le * .05); for (let j = 1; j <= n * h[i]; j++) { const u = j / n; mg.lineTo(p.x + p.a * u, y + le * .05 - Math.sin(u * Math.PI) * le * .11 - u * le * .05); } mg.stroke(); } }); }
  });
  if (!g) { s.classList.add('sin'); return; } B.forEach((b, i) => { ['pointerenter', 'focus'].forEach(n => X.oye(b, n, () => { hv[i] = 1; g.toca(); })); ['pointerleave', 'blur'].forEach(n => X.oye(b, n, () => { hv[i] = 0; g.toca(); })); });
}
/* ---------- gracias, escrito en el espejo ---------- */
T.graciasH = () => '<div class="gv"><canvas aria-hidden="true"></canvas></div>';
const videos = X => X.$$('.gal-v video, .tx-v video').forEach(e => X.aLaVista(e, d => { if (d) { if (!e.src) e.src = e.dataset.v; e.play().then(() => e.classList.add('ya')).catch(() => {}); } else e.pause(); }, '0px'));
T.siempre = X => { videos(X); const g = X.$('.gv'); if (!g) return; let P = null, le = 60; const r = vidrio(g, X, { foto: 'v/espejo.webp', foco: () => [.557, .5, .5, .52], mide(W, H) { const M = window.Mano; le = Math.min(H * .3, W / (M.ancho('gracias') + 1)); const a = le * (M.ancho('gracias') + .42); P = M.escribe('gracias', (W - a) / 2, H * .5 + le * .5, le); }, vivo: t => t < 2.6, pinta(mg, t, M) { M.trazo(mg, P, le * .15, sua(t / 2.1), le); } }); if (!r) g.remove(); };
/* la ficha: si hay video de la textura, va segundo */
T.galeria = (p, c) => { const X = window.X, m = TX.some(x => x[0] === p.id), n = X.nombre(p, c), t = '(min-width:900px) 32vw, 100vw', L = c.fotos.map((f, i) => `<figure>${X.foto(f, t, i ? '' : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`); if (m) L.splice(1, 0, `<figure class="gal-v"><img src="v/t-${p.id}.webp" alt="" loading="lazy"><video muted loop playsinline preload="none" data-v="v/t-${p.id}.mp4" aria-label="Video corto: ${X.esc(n)} en la piel"></video></figure>`); return `<div class="gal"><div class="gal-p">${L.join('')}</div><div class="gal-n">${L.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`; };
T.trasP = p => p.sus ? `<button class="pd-al" data-asesor="sirve|${p.id}" data-as-di="¿Le va a mi piel?"><b>¿Le va a tu piel?</b><span>Pregúntale a Inés</span></button>` : '';
T.inicio = X => ({ t: '', html: PORTADA.html(X) + ruH(X) + txH(X) + toH(X) + duH(X) + piH() + X.beneficios() + X.boletin(), vive(v) { PORTADA.vive(v, X); rutina(v, X); dura(v, X); piel(v, X); } });
})();
