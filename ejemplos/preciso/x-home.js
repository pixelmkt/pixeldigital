/* x-home.js: lo que sigue a la portada, la galería de las fichas, el vuelo a la bolsa y la foto de gracias */
(() => {
const T = window.TIENDA, C = window.CARRO, D = document, LARGO = [14, 16, 17, 18, 20, 22, 24, 26, 28];
const vars = (X, l) => l.map(i => { const [id, k] = i.split('/'), p = X.P[id]; return [p, k ? X.col(p, k) : p.colores[0]]; });
/* lo que más se pregunta: abre a Hugo con la pregunta ya hecha */
const PRE = [['¿Qué lleva un Yaris 2015?', 'mide|todo|Toyota|Yaris|2015'], ['¿Cuántos litros de aceite necesito?', 'litros'], ['Mi carro no prende, ¿qué llevo?', 'bateria'], ['Mi carro no está en la lista', 'nocarro']];
const miPlumilla = () => { const c = C.elegido, n = +(c?.pl.split('-')[0] || 22); return Math.max(0, LARGO.indexOf(n)); };
T.inicio = X => ({
  t: '',
  html: PORTADA.html(X) +
    `<section class="sec ba-s"><header class="sec-h"><h2>Van con cualquier carro</h2><a href="#/c/todo">Ver todo</a></header>${X.rejilla(vars(X, ['medidor', 'alfombras', 'timon/camel', 'parasol', 'cobertor', 'cables', 'martillo', 'llave']), { tam: '(min-width:1000px) 24vw, 50vw' })}</section>` +
    `<section class="me" aria-labelledby="me-t"><div class="me-i"><h2 id="me-t">¿Cuánto mide tu plumilla?</h2><p>Pon un centímetro sobre la hoja, de punta a punta. Mueve la marca hasta tu medida.</p><label class="me-n" for="me-r"><b data-me="n"></b><span data-me="c"></span></label><input id="me-r" type="range" min="0" max="8" step="1" value="${miPlumilla()}"><div class="me-e" aria-hidden="true"><span>14″</span><span>28″</span></div><div class="me-p"><button type="button" class="b" data-me-ag><span>Agregar una</span><b data-me="p"></b></button><small data-me="t"></small></div></div><div class="me-f">${LARGO.map(n => `<img data-n="${n}" alt="" width="1200" height="1200">`).join('')}</div></section>` +
    `<section class="hu"><img src="img/hugo-g.webp" srcset="img/hugo-m.webp 900w, img/hugo-g.webp 1600w" sizes="(min-width:900px) 58vw, 100vw" alt="Una mano mide la profundidad del dibujo de una llanta" loading="lazy"><div><h2>¿Dudas con una medida?</h2><p>Hugo es el asesor digital de la tienda. Dile la marca, el modelo y el año, y te arma el pedido.</p><div class="hu-p">${PRE.map(p => `<button type="button" data-asesor="${p[1]}" data-as-di="${p[0]}">${p[0]}</button>`).join('')}</div></div></section>` +
    `<section class="sec"><header class="sec-h"><h2>Para trabajar en tu cochera</h2><a href="#/c/taller">Ver taller</a></header>${X.carrusel(vars(X, ['piso', 'caballetes', 'herramientas', 'banco/rojo', 'dados', 'inflador', 'botella', 'taburete/azul']))}</section>` +
    X.beneficios() + X.boletin(),
  vive(v) {
    PORTADA.vive(v, X);
    /* la regla: mueves la marca y cambia la plumilla, con su medida y su precio */
    const s = v.querySelector('.me'), r = s.querySelector('input'), im = [...s.querySelectorAll('.me-f img')], pon = (k, t) => { s.querySelector(`[data-me="${k}"]`).textContent = t; }, p = X.P.plumilla; let cerca = false;
    const foto = i => { if (!i.getAttribute('src')) { i.sizes = '(min-width:900px) 54vw, 100vw'; i.srcset = `img/plumilla-${i.dataset.n}-m.webp 640w, img/plumilla-${i.dataset.n}-g.webp 1200w`; i.src = `img/plumilla-${i.dataset.n}-g.webp`; } return i; };
    const muestra = () => {
      const n = LARGO[+r.value], cm = Math.round(n * 2.54), c = C.elegido, l = c ? c.pl.split('-').map(Number) : []; pon('n', n + '″'); pon('c', cm + ' cm'); pon('p', X.sol(X.pre(p, X.col(p, String(n)), 'Única'))); r.setAttribute('aria-valuetext', `${n} pulgadas, ${cm} centímetros`);
      pon('t', l[0] === n ? `Es la del piloto de ${c.tu}.` : l[1] === n ? `Es la del copiloto de ${c.tu}.` : 'Vienen sueltas, de a una.');
      if (!cerca) return; const a = foto(im[+r.value]), on = () => { if (+a.dataset.n === LARGO[+r.value]) im.forEach(i => i.classList.toggle('on', i === a)); }; a.complete && a.naturalWidth ? on() : a.addEventListener('load', on, { once: true });
    };
    X.oye(r, 'input', muestra); X.oye(D, 'carro', () => { r.value = miPlumilla(); muestra(); }); X.oye(s.querySelector('[data-me-ag]'), 'click', () => X.agrega('plumilla', String(LARGO[+r.value]), 'Única', 1, im[+r.value]));
    X.aLaVista(s, d => { if (d && !cerca) { cerca = true; muestra(); im.forEach(foto); } }, '700px'); muestra();
  }
});
/* ficha: la primera foto entra completa; en el aceite, la foto sigue al envase */
T.galeria = (p, c) => `<div class="gal"><div class="gal-p">${c.fotos.map((f, i) => `<figure>${window.X.foto(f, '(min-width:900px) 58vw, 100vw', i ? '' : p.n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`).join('')}</div><div class="gal-n">${c.fotos.map((f, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`;
T.alTalla = (p, c, t, v) => { if (p.id !== 'aceite') return; const g = v.querySelectorAll('.gal figure'), i = t === '1 litro' ? 1 : 0; if (g.length < 2) return; g.forEach((f, j) => { f.style.order = j === i ? 0 : 1; }); const z = g[i].parentNode; if (z.scrollLeft) z.scrollTo({ left: 0 }); };
/* a la bolsa */
T.vuela = async (desde, { id }, X) => {
  const b = X.$('[data-bolsa]').getBoundingClientRect(), r = desde.getBoundingClientRect(), src = desde.currentSrc || desde.src; X.$('.cab').classList.remove('fuera'); if (!r.width || !src || r.bottom < 0 || r.top > innerHeight) return;
  const w = Math.min(r.width, 420), x = r.left + (r.width - w) / 2, y = Math.max(-40, Math.min(r.top + (r.height - w) / 2, innerHeight - w * .6)), m = new Image(); m.src = src; m.alt = ''; m.className = 'vuelo vf'; m.style.cssText = `left:${x}px;top:${y}px;width:${w}px;aspect-ratio:1`; D.body.append(m);
  const dx = b.left + b.width / 2 - x - w / 2, dy = b.top + b.height / 2 - y - w / 2;
  await (m.animate?.([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .22}px,${dy * .12 - 26}px) scale(.82)`, opacity: 1, offset: .32 }, { transform: `translate(${dx}px,${dy}px) scale(${26 / w})`, opacity: .4 }], { duration: 760, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' }).finished || Promise.resolve()).catch(() => { }); m.remove();
};
/* gracias: lo que pediste, a la vista */
T.graciasH = u => { const X = window.X, l = u.l.slice(0, 4); return `<div class="gr-f gr-${l.length}">${l.map(i => X.foto(T.fotoL ? T.fotoL(i) : X.col(X.P[i.id], i.c).fotos[0], l.length > 1 ? '(min-width:900px) 300px, 50vw' : '(min-width:900px) 560px, 100vw', '')).join('')}</div>`; };
T.graciasT = 'Tu pedido está en camino.';
})();
