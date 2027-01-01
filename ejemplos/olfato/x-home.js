/* x-home.js: lo que va debajo de la portada, la calculadora de ración, la galería y el vuelo a la bolsa */
(() => {
const T = window.TIENDA, RZ = window.RACION, D = document;
const vars = (X, l) => l.map(i => { const [id, k] = i.split('/'), p = X.P[id]; return [p, k ? X.col(p, k) : p.colores[0]]; });
const foto = (n, tam, alt, ex = 'loading="lazy"') => `<img src="img/${n}-g.webp" srcset="img/${n}-m.webp 640w, img/${n}-g.webp 1000w" sizes="${tam}" alt="${alt}" width="1000" height="1000" ${ex}>`;
const PIDE = [['Mi perro pesa 12 kilos', 'racion|12'], ['¿Cómo cambio de comida?', 'cambiar'], ['Tengo un gato y poco espacio', 'espacio'], ['¿Qué talla de arnés?', 'talla|arnes']];
const CADA = n => n === 1 ? 'cada mes' : `cada ${n} meses`;
const racion = () => `<section class="ki" id="racion"><div class="ki-f"><img src="at/cara-g.webp" srcset="at/cara-m.webp 547w, at/cara-g.webp 890w" sizes="(min-width:900px) 40vw, 72vw" alt="El mismo perro de la portada mira a la cámara" width="890" height="1237" loading="lazy"></div>
<div class="ki-c"><h2>¿Cuánto come tu perro?</h2><p class="ki-p">Dinos el peso. Te decimos los gramos, qué bolsa te conviene y cada cuánto pedirla.</p>
<label class="ki-l"><span>Pesa</span><output class="ki-k"><b>12</b> kg</output><input type="range" min="2" max="45" step="1" value="12" aria-label="Peso de tu perro en kilos"></label>
<dl class="ki-d"><div><dt>Come al día</dt><dd data-r="g"></dd></div><div><dt>Le conviene</dt><dd data-r="b"></dd></div><div><dt>Le dura</dt><dd data-r="d"></dd></div></dl>
<a class="b ki-b" href="#/p/pollo?s=2&t=15"></a><p class="ki-n">Para un perro adulto, esterilizado y con actividad normal. Si sube o baja de peso, tu veterinario ajusta la cantidad.</p></div></section>`;
const viveRacion = (v, X) => {
  const s = v.querySelector('.ki'); if (!s) return; const r = s.querySelector('input'), P = X.P.pollo, B = P.tallas.map(t => parseFloat(t)), q = k => s.querySelector(`[data-r="${k}"]`);
  const pinta = () => { const kg = +r.value, m = RZ.sugiere(kg, B), n = m.n || 1, t = `${m.b} kg`, v1 = window.SUSCRIBE.precio(P.tp[t]); s.querySelector('.ki-k b').textContent = kg; r.style.setProperty('--k', (kg - 2) / 43); q('g').textContent = `${RZ.red(RZ.g(kg))} g`; q('b').textContent = `${n > 1 ? n + ' bolsas' : 'Bolsa'} de ${t}`; q('d').textContent = `${m.d} días`; const b = s.querySelector('.ki-b'); b.href = `#/p/pollo?s=${m.c}&t=${m.b}`; b.textContent = `Recibirla ${CADA(m.c)} a ${X.sol(v1)}`; r.setAttribute('aria-valuetext', `${kg} kilos`); };
  r.addEventListener('input', pinta); pinta();
};
T.inicio = X => ({ t: '', html: PORTADA.html(X) + `<div class="ca">
<section class="sec ba-s"><header class="sec-h"><h2>Lo más pedido</h2><a href="#/c/todo">Ver todo</a></header>${X.rejilla(vars(X, ['pollo', 'nube/beige', 'arnes', 'puf/beige', 'tiras/pato', 'asiento', 'lento/laberinto', 'bolsitas']), { tam: '(min-width:1000px) 24vw, 50vw' })}</section>
${racion()}
<section class="sec ba-s"><header class="sec-h"><h2>Para el que manda en casa</h2><a href="#/c/gatos">Ver todo para gatos</a></header>${X.rejilla(vars(X, ['gato-salmon', 'arbol/crema', 'hamaca', 'arenero']), { tam: '(min-width:1000px) 24vw, 50vw' })}</section>
<section class="el"><div class="el-f">${foto('nube-gris', '(min-width:900px) 48vw, 100vw', 'Cama nube gris')}</div><div class="el-c"><h2>¿No sabes cuál escoger? Pregúntale a Teo.</h2><p>Es nuestro asesor digital. Conoce cada producto, cuánto cuesta y qué queda. Te arma el pedido y te dice cuándo llega.</p><ul class="el-l">${PIDE.map(([t, k]) => `<li><button data-asesor="${k}" data-as-di="${t}">${t}</button></li>`).join('')}</ul></div></section>
${X.beneficios()}${X.boletin()}</div>`, vive(v) { PORTADA.vive(v, X); viveRacion(v, X); } });
/* la ficha: las fotos en fila en el teléfono y de a dos en la computadora */
T.galeria = (p, c) => { const X = window.X, l = c.fotos, n = `${p.n}${c.n ? ', ' + c.n.toLowerCase() : ''}`; return `<div class="gal${l.length === 1 ? ' sola' : ''}"><div class="gal-p">${l.map((f, i) => `<figure>${X.foto(f, '(min-width:900px) 58vw, 100vw', i ? `${n}, foto ${i + 1}` : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`).join('')}</div>${l.length > 1 ? `<div class="gal-n" aria-hidden="true">${l.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>` : ''}</div>`; };
const vp = T.viveP; T.viveP = (p, c, v, X) => {
  vp?.(p, c, v, X);
  const t = location.hash.match(/[?&]t=([\d.]+)/); if (t) { const b = [...v.querySelectorAll('.ta [data-ta]')].find(b => parseFloat(b.dataset.ta) === +t[1]); b?.click(); }
};
T.alTalla = () => window.SUSCRIBE.pinta?.();
T.vuela = async (desde, _, X) => {
  const b = X.$('[data-bolsa]').getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2; X.$('.cab').classList.remove('fuera'); if (!desde) return; const r = desde.getBoundingClientRect(), src = desde.currentSrc || desde.src; if (!r.width || !src || r.bottom < 0 || r.top > innerHeight) return;
  const w = Math.min(r.width, 420), x = r.left + (r.width - w) / 2, y = Math.max(-40, Math.min(r.top + (r.height - w) / 2, innerHeight - w * .6)), m = new Image(); m.src = src; m.alt = ''; m.className = 'vuelo vf'; m.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${w}px`; D.body.append(m); const dx = bx - x - w / 2, dy = by - y - w / 2;
  await (m.animate?.([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .22}px,${dy * .12 - 26}px) scale(.82)`, opacity: 1, offset: .32 }, { transform: `translate(${dx}px,${dy}px) scale(${26 / w})`, opacity: .4 }], { duration: 760, easing: 'cubic-bezier(.5,0,.3,1)' }).finished.catch(() => {}) ?? 0); m.remove();
};
T.graciasH = u => { const X = window.X, l = [...new Map(u.l.map(i => [i.id + i.c, i])).values()].slice(0, 4); return `<div class="gr-f gr-${l.length}">${l.map(i => { const p = X.P[i.id], c = X.col(p, i.c); return `<figure>${foto(c.fotos[0], '(min-width:900px) 24vw, 46vw', p.n, '')}</figure>`; }).join('')}</div>`; };
})();
