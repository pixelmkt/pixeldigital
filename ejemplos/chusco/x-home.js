/* x-home.js: la portada es una calle. Cinco fachadas reales en fila; bajas y el perro camina delante de ellas, con las letras pintadas en el muro,
   los productos parados en la vereda y la noche al final. Aqui tambien viven la correa que jala lo que agregas, el perro que entra en cada seccion y las gracias */
(() => {
'use strict';
const T = window.TIENDA, S = window.SUSCRIBE, ALTO = 900, FIN = 8701, ZP = 300;                      // todo se mide en U: la pantalla tiene 900 U de alto
const CAS = [['amarilla', 0, 1599], ['azul', 1599, 1779], ['naranja', 3378, 2083], ['menta', 5461, 1761], ['rosa', 7222, 1479]];
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, mz = (a, b, t) => a + (b - a) * t;
/* lo que esta parado en la vereda: x en la calle, z hacia ti, alto */
const COSAS = [['plato/blanco', 'r-plato', 1360, 176, 92], ['pollo', 'r-pollo', 2795, 130, 330], ['premios', 'r-premios', 4186, 118, 236], ['huesitos', 'r-huesitos', 4378, 168, 214], ['gato', 'r-gato', 6530, 140, 262], ['arena', 'r-arena', 6905, 120, 280], ['cama/crema', 'r-cama', 8285, 150, 196]];
const TAM = { '3 kg': .68, '8 kg': .86, '15 kg': 1.04 };
const M0 = ['amarilla', 'azul', 'menta', 'rosa', 'naranja'];

const calle = X => { const { sol, P, ico } = X, pr = id => P[id]; return `<section class="calle con-cab" aria-label="Un paseo por la calle"><div class="esc">
  <div class="suelo" aria-hidden="true"><div class="losa"></div></div>
  <div class="pared">${CAS.map(([k, x, a], i) => `<div class="cas" style="--x:${x};--an:${a}" data-cas="${k}"${i ? '' : ' data-ya'}></div>`).join('')}
    <div class="le l1"><h1 class="pin az">Sácalo<br>a pasear</h1><p class="pin2">Baja y camina con él.</p><div class="bts"><a class="b" href="#/c/todo">Ver la tienda</a><button class="b b2" data-asesor>Preguntar a Firu</button></div></div>
    <p class="placa" aria-hidden="true">Perro buenísimo.<br>Toque el timbre.</p>
    <div class="le l2"><h2 class="pin bl">Come según<br>lo que pesa</h2><div class="kgs" role="group" aria-label="Cuánto pesa tu perro"><span>¿Cuánto pesa?</span>${[5, 10, 20, 30].map(k => `<button data-kgs="${k}" aria-pressed="${k === 20}">${k} kg</button>`).join('')}</div><p class="pin2" data-kgd></p><a class="b" data-kga href="#/p/pollo/u">Que llegue sola</a></div>
    <p class="le l3b pin bl" aria-hidden="true">Para chuscos y para los otros</p>
    <div class="le l3"><h2 class="pin bl">Lo que lleva<br>en la boca</h2><p class="pin2">Goma dura que flota. Aguanta los dientes.</p><div class="bts"><button class="b" data-mete="mordedor"><span>Agregar el mordedor</span><b>${sol(pr('mordedor').precio)}</b></button><a class="b b2" href="#/c/paseo">Más juguetes</a></div></div>
    <a class="col" href="#/p/soga/u" data-cosa aria-label="Pelota con soga"><img src="img/r-soga.webp" alt="" loading="lazy" draggable="false"><span class="eti">Pelota con soga <b>${sol(pr('soga').precio)}</b></span></a>
    <div class="ven" aria-hidden="true"><img src="img/r-michi.webp" alt="" loading="lazy" draggable="false"></div>
    <div class="le l4"><h2 class="pin nr"><span>Y el que mira</span> <span>desde la ventana</span></h2><p class="pin2">Come pescado, con taurina. Y opina de todo.</p><div class="bts"><a class="b" href="#/c/gato">Todo para gatos</a><button class="b b2" data-asesor="gato">¿Cuánto come?</button></div></div>
  </div>
  <div class="cosas">${COSAS.map(([r, f, , , h], i) => { const p = pr(r.split('/')[0]); return `<a class="cosa" data-c="${i}" href="#/p/${r.includes('/') ? r : r + '/u'}" data-cosa aria-label="${p.n}" style="--h:${h}"><img src="img/${f}.webp" alt="" ${i > 1 ? 'loading="lazy"' : ''} draggable="false"><span class="eti">${p.n} <b>${sol(p.precio)}</b></span></a>`; }).join('')}<span class="cosa pel" aria-hidden="true" style="--h:58"><img src="img/r-pelota.webp" alt="" draggable="false"></span></div>
  <canvas class="perro" aria-hidden="true"></canvas><img class="perro-q" src="img/quieto.webp" alt="Un perro blanco con un mordedor verde en la boca te mira" hidden>
  <div class="noche" aria-hidden="true"></div>
  <div class="pared pared2"><i class="luz lz1"></i><i class="luz lz2"></i><div class="le l5"><h2 class="pin nc">De noche,<br>su cama</h2><p class="pin2">Se hunde y no se le ve.</p><div class="bts"><a class="b" href="#/p/cama/crema">Ver la cama, ${sol(pr('cama').precio)}</a></div></div></div>
</div></section>`; };

function pasea(v, X) {
  const { $, $$, lim } = X, sec = $('.calle', v), esc = $('.esc', sec), pared = $$('.pared', sec), losa = $('.losa', sec), cs = $$('.cosa:not(.pel)', sec), pel = $('.pel', sec), pim = $('img', pel), noche = $('.noche', sec), mic = $('.ven img', sec), cv = $('.perro', sec), qi = $('.perro-q', sec), cas = $$('.cas', sec);
  let u = 1, W = 1440, A = 900, x0 = 0, x1 = 7000, cam = 0, ant = null, kgB = 1, dentro = 1, chico = 0; const camaX = () => chico ? x1 + W * .36 : 8285;
  const AN = () => chico ? .64 * W : Math.min(540, .5 * W);                                          // ancho del cuadro del perro, en U
  const centro = c => { const fijo = chico ? .41 * W : Math.max(.345 * W, 300); return chico ? mz(fijo, .7 * W, sm(x1 - 300, x1, c)) : mz(306, fijo, sm(0, 520, c)); };
  const D1 = PERRO.crea(cv, { ancho: () => AN() * u, piso: () => (405 + 285 * 1200 / (1200 - ZP)) * u, centro: () => centro(cam) * u, pinta: () => { qi.hidden = true; } });
  const mide = () => { A = esc.clientHeight; u = A / ALTO; W = esc.clientWidth / u; chico = W < 760; x0 = chico ? 352 : 0; x1 = chico ? 7536 : FIN - W; esc.style.setProperty('--u', u + 'px'); esc.classList.toggle('chico', !!chico); sec.style.height = A + (x1 - x0) * u / (chico ? 1.45 : 1.18) + 'px'; qi.style.cssText = `width:${AN() * u * .938}px;left:${(centro(0) - AN() / 2) * u}px;top:${785 * u - (492.5 - 99.5) * AN() * u / 856}px`; ant = null; D1.mide(); };
  mide(); X.oye(window, 'resize', () => { if (esc.clientHeight !== A || Math.abs(esc.clientWidth / u - W) > 1) { mide(); X.lenis?.resize(); } });
  const lee = () => { const r = sec.getBoundingClientRect(), t = r.height - A; return x0 + lim(-r.top / t) * (x1 - x0); };
  cam = lee(); if (cam < x0 + 4) D1.entra(); else D1.posa(); setTimeout(() => { if (!D1.pinto && qi.isConnected) { qi.hidden = false; D1.posa(); } }, 2600);
  X.aLaVista(sec, d => { dentro = d; }, '0px');
  /* la correa va en tu mano si tienes mouse */
  X.oye(sec, 'pointermove', e => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); D1.raton = { x: e.clientX - r.left, y: e.clientY - r.top }; }); X.oye(sec, 'pointerleave', () => { D1.raton = null; });
  const pon = (t, dt) => {
    if (!dentro) { ant = null; return; } const c = lee(), dc = ant === null ? 0 : c - ant; ant = cam = c;
    pared.forEach(p => { p.style.transform = `translate3d(${-c * u}px,0,0)`; }); losa.style.transform = `translate3d(${-(c % 1150.4) * u}px,0,0) rotateX(90deg)`;
    cas.forEach((e, i) => { const [, x, a] = CAS[i], v0 = x < c + W + 40 && x + a > c - 40; e.style.visibility = v0 ? '' : 'hidden'; if (x < c + W * 2.4 + 700) e.dataset.ya ??= ''; });
    cs.forEach((e, i) => { const z = COSAS[i][3], x = i === 6 ? camaX() : COSAS[i][2], s = 1200 / (1200 - z), px = W / 2 + (x - c - W / 2) * s, on = px > -420 && px < W + 420; e.style.visibility = on ? '' : 'hidden'; if (on) { const k = i === 1 ? s * kgB : i === 6 && chico ? s * .74 : s; if (i === 6) esc.style.setProperty('--bx', (px * u).toFixed(0) + 'px'); e.style.transform = `translate3d(${px * u}px,${(405 + 285 * s) * u}px,0) translate(-50%,-100%) scale(${k})`; e.classList.toggle('ve', px > W * .1 && px < W * .92); } });
    { const a = sm(2350, 4300, c), x = mz(3050, 4950, a) + (chico ? -260 : 0), z = 210, s = 1200 / (1200 - z), px = W / 2 + (x - c - W / 2) * s, on = px > -90 && px < W + 90; pel.style.visibility = on ? '' : 'hidden'; if (on) { const b = Math.abs(Math.sin(a * 9.4)) * 74 * (1 - a) ** 1.4; pel.style.transform = `translate3d(${px * u}px,${(405 + 285 * s) * u}px,0) translate(-50%,-100%) scale(${s})`; pim.style.transform = `translateY(${-b * u}px) rotate(${x * 1.94}deg)`; } }
    mic.style.transform = `translateY(${(1 - sm(5461 - W * .78, 5461 - W * .3, c)) * 92}%)`;
    const n = sm(7222 - W * .92, 7222 - W * .1, c); noche.style.opacity = n; noche.style.display = n < .01 ? 'none' : ''; esc.style.setProperty('--n', n.toFixed(3));
    D1.cuadro(dt, dc * 1200 / (1200 - ZP) * u);
  };
  X.cuadro(pon);
  /* cuanto come */
  const dic = $('[data-kgd]', sec), ir = $('[data-kga]', sec), pes = k => { const b = S.mejor('pollo', k), g = S.come('pollo', k), n = `${g} g al día. La bolsa de ${b.t} le dura ${S.dura(b.t, g)} días.`; if (dic.textContent && dic.textContent !== n) dic.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 280); dic.textContent = n; ir.href = `#/p/pollo/u?s=${b.m}&kg=${k}`; ir.textContent = `Que llegue sola ${S.meses(b.m)}`; $$('[data-kgs]', sec).forEach(x => x.setAttribute('aria-pressed', +x.dataset.kgs === k));
    const a = kgB, z = TAM[b.t]; let t0; const f = t => { t0 ??= t; const q = Math.min(1, (t - t0) / 520), e = 1 + 2.2 * (q - 1) ** 3 + 1.2 * (q - 1) ** 2; kgB = mz(a, z, e); if (q < 1 && esc.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); $('.eti b', cs[1]).textContent = X.sol(X.P.pollo.tp[b.t]); const im = $('img', cs[1]), u = `img/${S.bolsa(X.P.pollo, b.t)}.webp`; if (im.getAttribute('src') !== u) im.src = u; };
  pes(20); sec.addEventListener('click', e => { const b = e.target.closest('[data-kgs]'), m = e.target.closest('[data-mete]'); if (b) pes(+b.dataset.kgs); if (m) { const p = X.P[m.dataset.mete]; X.agrega(p.id, 'u', '', 1, m); } });
}

/* ---------- debajo de la calle ---------- */
const PEDIDOS = ['pollo/u', 'gato/u', 'correa/u', 'huesitos/u', 'champu/u', 'cama/crema', 'arena/u', 'pelota/u'];
const OPI = [['pollo-3', 'Rocky', 'Desde que le llega sola ya no me despierta con el plato en la boca.', 'Karina, Los Olivos'], ['premios-3', 'Tofu', 'Con los premios aprendió a dar la pata. Ahora la da por todo.', 'Lucía, Magdalena'], ['colchoneta-2', 'Pancha', 'Pesa 3 kilos y ocupa toda la colchoneta.', 'Renzo, Ate']];
const abajo = X => `<section class="pista"><div class="cebra" aria-hidden="true"></div><header><h2 class="pin bl via">Lo más pedido</h2><a class="b b3" href="#/c/todo">Ver toda la tienda</a></header>${X.rejilla(PEDIDOS.map(r => { const [a, b] = r.split('/'); return [X.P[a], X.col(X.P[a], b)]; }), { tam: '(min-width:1100px) 25vw, 50vw' })}</section>
  <section class="muro mu-azul sola"><div class="so"><div class="so-t"><h2>La bolsa llega antes de que se acabe</h2><p>Dinos cuánto pesa. Con eso sale el tamaño y cada cuánto conviene que llegue.</p><div class="so-g" role="group" aria-label="Para quién"><button data-sp="pollo" aria-pressed="true">Perro</button><button data-sp="gato" aria-pressed="false">Gato</button></div><div data-sr></div><p class="so-d" data-sd></p></div>
    <div class="so-s"><div data-si></div><div class="so-k"><span>Te llega cada</span>${S.botones()}</div><p class="so-q"><b data-sq></b> <span data-sn></span></p><button class="b b-ag" data-sa><span></span><b></b></button><small>Se cobra solo con tu tarjeta, siempre en soles. Para pausar o cancelar, escríbenos.</small></div></div>
    <img class="so-b" src="img/r-pollo.webp" alt="" loading="lazy" draggable="false"></section>
  <section class="muro mu-menta firu"><div class="fi-t"><h2 class="pin nr">Pregúntale<br>a Firu</h2><p>Conoce cada bolsa de la tienda, cuánto dura y cuándo te llega. Tú le dices cuánto pesa el tuyo.</p><div class="fi-o"><button data-asesor="perro">Tengo perro</button><button data-asesor="gato">Tengo gato</button><button data-asesor="talla">¿Qué talla le queda?</button><button data-asesor="envio">¿Cuándo llega?</button></div></div><canvas class="fi-c" aria-hidden="true"></canvas></section>
  <section class="muro mu-amarilla vec"><h2 class="pin az">Los del barrio</h2><div class="ves">${OPI.map(([f, n, t, q], i) => `<figure class="afi" style="--i:${i}">${X.foto(f, '(min-width:900px) 26vw, 74vw', n, 'loading="lazy"')}<figcaption><b>${n}</b><p>${t}</p><small>${q}</small></figcaption></figure>`).join('')}</div></section>${X.beneficios()}${X.boletin()}`;
function viveAbajo(v, X) {
  const { $, $$, sol, P } = X, s = $('.sola', v), bo = $('.so-b', s); let id = 'pollo', m = 1, t = '8 kg';
  const pinta = nueva => { const p = P[id], k = S.kg[id], i = $('[data-kg]', s); if (nueva) { const b = S.mejor(id, k); m = b.m; t = b.t; } const g = S.come(id, k), d = S.dura(t, g), [q, mal] = S.queda(d, m), v0 = p.tp[t]; $('output', s).textContent = k + ' kg'; S.llenaR(i); $('[data-sd]', s).innerHTML = S.dice(id, k, t); $('[data-si]', s).innerHTML = S.sierra(d, m, p.r); $('[data-sq]', s).textContent = q; $('[data-sq]', s).classList.toggle('mal', !!mal); $('[data-sn]', s).textContent = `La próxima, el ${S.fecha(m, 1)}.`; $$('[data-sc]', s).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === m)); $('[data-sa] span', s).textContent = `${p.n}, ${t}`; $('[data-sa] b', s).textContent = `${sol(S.precio(v0))} ${S.meses(m)}`; const l = p.tallas.indexOf(t), u = `img/${S.bolsa(p, t)}.webp`; if (bo.getAttribute('src') !== u) bo.src = u; bo.style.setProperty('--e', [.72, .88, 1.04][l]); };
  const pone = n => { id = n; $('[data-sr]', s).innerHTML = S.regla(id); $$('[data-sp]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.sp === id)); pinta(1); };
  s.addEventListener('input', e => { if (e.target.dataset.kg) { S.kg[id] = +e.target.value; pinta(1); } });
  s.addEventListener('click', e => { const a = e.target.closest('[data-sp]'), b = e.target.closest('[data-sc]'); if (a) pone(a.dataset.sp); if (b) { m = +b.dataset.sc; pinta(); } if (e.target.closest('[data-sa]')) X.agrega(id, 'u', t, 1, bo, 0, m); }); pone('pollo');
  entraPerro($('.fi-c', v), X, { ancho: w => Math.min(560, w * .78), centro: w => w > 700 ? w * .5 : w * .46, correa: 1 });
}

/* el perro entra caminando, se para y te mira: seccion del asesor, cabecera de cada categoria y pagina de gracias */
function entraPerro(cv, X, o) {
  if (!cv) return; let w = cv.clientWidth, h = cv.clientHeight, ya = 0; const an = () => o.ancho(w), d = PERRO.crea(cv, { ancho: an, piso: () => h - an() * .062 - 4, centro: () => o.centro(w), correa: o.correa || 0, largo: o.largo });
  const ro = new ResizeObserver(() => { if (cv.clientWidth === w && cv.clientHeight === h) return; w = cv.clientWidth; h = cv.clientHeight; d.mide(); }); ro.observe(cv); X.alSalir(() => ro.disconnect());
  let ve = 0; X.aLaVista(cv, x => { ve = x; if (x && !ya) { ya = 1; d.entra(); } }); X.cuadro((t, dt) => { if (ve && ya) d.cuadro(dt, 0); });
  if (o.correa) { X.oye(cv.parentElement, 'pointermove', e => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); d.raton = { x: e.clientX - r.left, y: e.clientY - r.top }; }); X.oye(cv.parentElement, 'pointerleave', () => { d.raton = null; }); }
}

T.inicio = X => ({ t: '', html: calle(X) + abajo(X), vive(v) { pasea(v, X); viveAbajo(v, X); } });
T.desdeDonde = a => a.dataset.cosa !== undefined ? window.X.$('img', a) : null;

/* ---------- categorias: un muro pintado con su nombre y el perro que llega ---------- */
const MC = { todo: 'azul', perro: 'amarilla', gato: 'menta', comida: 'naranja', paseo: 'rosa', casa: 'azul' };
T.prende = X => Promise.all(['gasto-1', 'gasto-2'].map(n => { const i = new Image(); i.src = `img/${n}.webp`; return i.decode(); })).then(() => X.R.classList.add('gas')).catch(() => {});
T.sobreC = k => `<canvas class="co-cv" aria-hidden="true" data-muro="${MC[k] || 'azul'}"></canvas>`;
T.viveC = (k, C, v, X) => { const h = X.$('.co-h', v); h.classList.add('mu-' + (MC[k] || 'azul')); X.$('h1', h).classList.add('pin', { amarilla: 'az', menta: 'nr', rosa: 'az' }[MC[k]] || 'bl'); entraPerro(X.$('.co-cv', h), X, { ancho: w => innerWidth < 760 ? Math.min(230, w) : Math.min(430, w), centro: w => w * .5 }); };
T.llena = (g, n, X) => { const r = X.$('.rej', g); if (!r || !n) return; const c = getComputedStyle(r).gridTemplateColumns.split(' ').length, f = (c - n % c) % c; for (let i = 0; i < f; i++) r.insertAdjacentHTML('beforeend', `<div class="tj rell"><div class="tj-f mu-${M0[(n + i) % 5]}">${i ? '' : '<p>¿No sabes cuál le toca?</p><button class="b" data-asesor>Preguntar a Firu</button>'}</div><div class="tj-t"></div></div>`); };

/* ---------- ficha: el producto parado en un muro que llena la pantalla; las otras fotos son afiches ---------- */
const IZQ = { mordedor: 1 };
T.galeria = (p, c) => { const X = window.X, n = X.nombre(p, c), af = /^(torre|casa|collar|cama-3)/; return `<div class="gal mu-${c.muro}${IZQ[p.id] ? ' izq' : ''}"><div class="gal-p">${c.fotos.map((f, i) => `<figure class="${i ? 'af' : 'es on' + (af.test(f) ? ' ct' : '')}">${X.foto(f, '(min-width:900px) 46vw, 100vw', i ? '' : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}${!i && p.r && p.tp ? '<img class="gal-t" alt="" hidden draggable="false">' : ''}</figure>`).join('')}</div>${c.fotos.length > 1 ? `<div class="gal-m" role="group" aria-label="Fotos">${c.fotos.map((f, i) => `<button data-gf="${i}" aria-pressed="${!i}" aria-label="Foto ${i + 1}">${X.foto(f, '90px', '')}</button>`).join('')}</div>` : ''}<div class="gal-n">${c.fotos.map((f, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`; };
const viveS = T.viveP; T.viveP = (p, c, v, X) => { viveS(p, c, v, X); const g = X.$('.gal', v); X.$('.pd', v).classList.add('pd-' + c.muro); g.addEventListener('click', e => { const b = e.target.closest('[data-gf]'); if (!b) return; const i = +b.dataset.gf; X.$$('[data-gf]', g).forEach(x => x.setAttribute('aria-pressed', x === b)); X.$$('figure', g).forEach((f, j) => f.classList.toggle('on', i === j || (j === 0 && i === 0))); }); };

/* ---------- agregar: la correa sale de la bolsa, engancha el producto y se lo lleva ---------- */
T.vuela = async (de, it, X) => {
  const D = document, a = de.getBoundingClientRect(), bt = X.$('[data-bolsa]'), p = X.P[it.id]; X.$('.cab').classList.remove('fuera'); if (!a.width) return; const im = de.matches?.('img') ? de : X.$('img', de), q = D.createElement('div'); q.className = 'jala';
  const src = p.r ? `img/${S.bolsa(p, it.t)}.webp` : im?.currentSrc || `img/${X.col(p, it.c).fotos[0]}-m.webp`, h = Math.min(230, innerHeight * .28), x0 = Math.min(innerWidth - 90, Math.max(90, a.left + a.width / 2)), y0 = Math.min(innerHeight - h * .5 - 10, Math.max(h * .6, a.top + Math.min(a.height, innerHeight) * .55));
  q.innerHTML = `<svg><path class="j1"/><path class="j2"/><circle r="6"/></svg><img src="${src}" alt=""${p.r ? '' : ' class="cu"'} style="height:${h}px">`; D.body.append(q); const [p1, p2] = q.querySelectorAll('path'), o = q.querySelector('circle'), i = q.querySelector('img'); let t0; const ez = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  await Promise.race([i.decode().catch(() => {}), X.espera(250)]);
  await new Promise(ok => { const f = t => { t0 ??= t; const T1 = Math.min(1, (t - t0) / 260), T2 = Math.min(1, Math.max(0, (t - t0 - 300) / 640)), b = bt.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2 + 4, e = ez(T2), px = mz(x0, bx, e), py = mz(y0, by, e) - Math.sin(e * Math.PI) * 60, k = mz(1, .12, e ** 1.3), s = 1 - (1 - T1) ** 3, tx = mz(bx, px, s), ty = mz(by, py - h * .38 * k, s), L = Math.hypot(tx - bx, ty - by), g = T2 ? L * .05 : L * .22 * (1 - T1 * .6), d = `M${bx} ${by}Q${(bx + tx) / 2} ${(by + ty) / 2 + g} ${tx} ${ty}`; p1.setAttribute('d', d); p2.setAttribute('d', d); o.setAttribute('cx', tx); o.setAttribute('cy', ty); i.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%) rotate(${Math.sin(T2 * 9) * 9 * (1 - T2)}deg) scale(${k})`; i.style.opacity = Math.min(1, T1 * 3) * (T2 > .92 ? (1 - T2) / .08 : 1); T2 < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); setTimeout(ok, 1500); }); q.remove();
};

/* ---------- gracias ---------- */
T.graciasH = () => '<div class="gw mu-amarilla"><b class="pin az">Gracias</b><canvas aria-hidden="true"></canvas></div>';
T.viveG = (u, v, X) => entraPerro(X.$('.gw canvas', v), X, { ancho: w => Math.min(430, w * .8), centro: w => w > 700 ? w * .62 : w * .5, correa: 1, largo: .8 });
})();
