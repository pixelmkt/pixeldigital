// Inicio de Temprano: portada, qué mat va contigo, ropa, lo que va al lado del mat (con sombras que se acortan), la suscripción y Clara. Aquí también: las tres respuestas sobre el mat, que se recuerdan en listas, fichas y asesora.
(() => {
const T = window.TIENDA, D = document, NB = '\u00a0', lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const F = (n, alt, tam, w, h, ex = '') => `<img src="img/${n}-m.webp" srcset="img/${n}-m.webp 760w, img/${n}-g.webp 1600w" sizes="${tam}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}"${ex}>`;
const vars = (X, l) => l.map(i => { const [id, k] = i.split('/'), p = X.P[id]; return [p, k ? X.col(p, k) : p.colores[0]]; });
const tarjetas = (X, l, tam) => vars(X, l).map(([p, c]) => X.tarjeta(p, c, { tam, sinMu: 1 })).join('');

/* ---- lo que la persona ya dijo de su práctica: dónde, rodillas, sudor ---- */
const LL = 'tienda-temprano-mat'; let M = null; try { M = JSON.parse(localStorage.getItem(LL)); } catch {} if (!M || !['duro', 'alfombra', 'clase'].includes(M.d)) M = null;
T.miMat = () => M; T.ponMat = x => { M = x ? { d: x.d || M?.d || 'duro', r: x.r ?? M?.r ?? 0, s: x.s ?? M?.s ?? 0 } : null; try { M ? localStorage.setItem(LL, JSON.stringify(M)) : localStorage.removeItem(LL); } catch {} D.dispatchEvent(new CustomEvent('mat')); };
/* la talla que salió con Clara: se marca sola en las fichas de ropa */
const LT = 'tienda-temprano-talla'; let TT = {}; try { TT = JSON.parse(localStorage.getItem(LT)) || {}; } catch {}
T.miTalla = p => TT[p.tallaF] || ''; T.ponTalla = x => { TT = x ? { ...TT, ...x } : {}; try { localStorage.setItem(LT, JSON.stringify(TT)); } catch {} }; T.talla0 = p => p.ropa ? T.miTalla(p) : '';
/* la foto grande que mejor enseña cada mat */
const GRAN = { base: 'base-3', doble: 'doble-negro-3', liviano: 'liviano-negro-2', linea: 'linea-negro-3', gamuza: 'gamuza-negro-2', caucho: 'caucho-3' }, ALT = { base: 'Mat Base extendido, visto desde arriba de los pies', doble: 'Mat Doble enrollado de lado, se ve su grosor', liviano: 'Mat Liviano enrollado, se ve la textura', linea: 'Mat Línea enrollado, negro por los dos lados', gamuza: 'Mat Gamuza enrollado, gris por fuera y negro por dentro', caucho: 'Mat Caucho negro en el piso' };
const PR = [['d', '¿Dónde lo pones?', [['duro', 'Piso duro'], ['alfombra', 'Alfombra'], ['clase', 'En clase']]], ['r', '¿Rodillas o espalda sensibles?', [['0', 'No'], ['1', 'Sí']]], ['s', '¿Sudas bastante?', [['0', 'Poco'], ['1', 'Bastante']]]];
const val = k => { const m = M || { d: 'duro', r: 0, s: 0 }; return String(m[k]); };
const elige = X => { const m = M || { d: 'duro', r: 0, s: 0 }, r = T.cualMat(m.d, m.r, m.s), p = X.P[r.id]; return { ...r, p, c: p.colores[0] }; };
const grupo = ([k, t, o]) => `<fieldset class="qm-q"><legend>${t}</legend><div>${o.map(([v, n]) => `<button type="button" data-qm="${k}|${v}" aria-pressed="${val(k) === v}">${n}</button>`).join('')}</div></fieldset>`;
const mats = X => { const { p, c, por } = elige(X); return `<section class="sec qm" aria-labelledby="qm-t"><figure><img data-qf src="img/${GRAN[p.id]}-g.webp" width="1100" height="1375" loading="lazy" decoding="async" alt="${ALT[p.id]}"></figure>
<div class="qm-d"><h2 id="qm-t">Tres respuestas y sabes qué mat llevar</h2><div class="qm-f">${PR.map(grupo).join('')}</div>
<div class="qm-r" aria-live="polite"><p class="qm-n"><a data-qa href="${X.url(p, c)}"><span data-qn>${p.n}</span></a><b data-qp>${X.sol(X.pre(p, c))}</b></p><p data-qx>${por}</p></div>
<div class="po-ac"><button type="button" class="b" data-qb>Agregar a la bolsa</button><a class="b b2" href="#/i/mats">Comparar los seis</a></div></div></section>`; };

const ROPA = ['top', 'legging/negro', 'polo', 'capri/gris'];
const ropa = X => `<section class="sec ro" aria-labelledby="ro-t"><div class="ro-d"><h2 id="ro-t">Para moverte y para quedarte en calma</h2><p>Nada que apriete al respirar ni que se baje cuando te doblas.</p><div class="rej">${tarjetas(X, ROPA, '(min-width:900px) 24vw, 46vw')}</div><div class="po-ac"><a class="b b2" href="#/c/ropa">Ver la ropa</a><button type="button" class="b b2" data-asesor="talla" data-as-di="¿Qué talla soy?">¿Qué talla soy?</button></div></div><figure>${F('ro-1', 'Mujer sentada con las piernas cruzadas y los ojos cerrados, con su perro al lado', '(min-width:900px) 46vw, 100vw', 1600, 1999)}</figure></section>`;

/* objeto, versión, ancho en su columna, ancho en celular, fondo y lados que la sombra trae de más */
const AL = [['aro', 'u', 1, .86, 900, 836, .1389, .1497], ['cobre', 'u', .42, .3, 247, 900, .5051, .139], ['cojin', 'verde', .98, .88, 900, 724, .1389, .1724], ['acero', 'u', .56, .42, 363, 900, .3448, .139], ['bloques', 'u', 1, .92, 900, 705, .1389, .1773], ['flecos', 'camel', 1, .98, 1000, 588, .1389, .2358]];
const lado = X => `<section class="ald" aria-labelledby="ald-t"><header class="sec-h"><h2 id="ald-t">Al lado del mat</h2><a href="#/c/accesorios">Ver accesorios</a></header><div class="ald-g">${AL.map(([id, k, w, wm, a, h, mx, my]) => { const p = X.P[id], c = X.col(p, k), n = id === 'flecos' ? 'manta' : id; return `<a class="ald-o" href="${X.url(p, c)}" style="--w:${w};--wm:${wm}"><span class="ald-i"><img class="ald-s" src="at/s-${n}.webp" alt="" style="left:${-mx * 100}%;width:${(1 + 2 * mx) * 100}%;bottom:${-my * 100}%" loading="lazy" decoding="async"><img class="ald-f" src="at/o-${n}.webp" width="${a}" height="${h}" alt="${p.n}" loading="lazy" decoding="async"></span><span class="ald-t"><span>${p.n}</span><b>${X.sol(X.pre(p, c))}</b></span></a>`; }).join('')}</div></section>`;

const MES = ['limpiador', 'bruma', 'incienso/sandalo', 'infusion'];
const mes = X => { const S = window.SUSCRIBE; return `<section class="td" aria-labelledby="td-t"><div class="td-f"><picture><source media="(min-width:900px)" srcset="img/ta-1-g.webp"><img src="img/ta-2-g.webp" width="1000" height="1333" loading="lazy" decoding="async" alt="Sombra de una mano que sostiene una varilla de incienso, dentro de la luz de una ventana"></picture><div class="td-d"><h2 id="td-t">Cinco minutos también cuentan</h2><p>Un incienso, una taza, y ya. Lo que se acaba te llega solo cada 1, 2, 3 o 6${NB}meses, con ${S.MENOS}${NB}% menos.</p><a href="#/i/suscripcion">Cómo funciona la suscripción</a></div></div>
<div class="td-g">${vars(X, MES).map(([p, c]) => { const v = X.pre(p, c); return `<a class="td-o" href="${X.url(p, c)}?s=1">${X.foto(c.fotos[0], '(min-width:900px) 23vw, 46vw', p.n)}<h3>${p.n}</h3><p><b>${X.sol(S.precio(v))}</b> cada envío <s>${X.sol(v)}</s></p></a>`; }).join('')}</div></section>`; };

const PC = [['rodillas', 'Me molestan las rodillas en el piso'], ['empiezo', 'Empiezo desde cero, ¿qué necesito?'], ['regalo', 'Busco un regalo para alguien que medita']];
const pregunta = () => `<section class="sec cl" aria-labelledby="cl-t"><div><h2 id="cl-t">Pregúntale a Clara</h2><p>Te dice qué mat va contigo, cuál es tu talla y arma tu pedido en el chat.</p><button type="button" class="b" data-asesor>Abrir el chat</button></div><ul>${PC.map(([k, q]) => `<li><button type="button" data-asesor="${k}" data-as-di="${q}"><span>${q}</span></button></li>`).join('')}</ul></section>`;

T.inicio = X => ({ t: 'Inicio', html: window.PORTADA.html(X) + mats(X) + ropa(X) + lado(X) + mes(X) + pregunta() + X.beneficios() + X.boletin(), vive: v => {
  window.PO = window.PORTADA.vive(v, X); X.alSalir(() => { window.PO = null; });
  /* ---- qué mat ---- */
  const s = X.$('.qm', v), q = a => X.$(a, s), im = q('[data-qf]'); let va = 0, ya = elige(X).id;
  const pinta = async () => { const t = ++va, { p, c, por } = elige(X), f = `img/${GRAN[p.id]}-g.webp`; X.$$('[data-qm]', s).forEach(b => { const [k, x] = b.dataset.qm.split('|'); b.setAttribute('aria-pressed', val(k) === x); });
    if (p.id !== ya) { const i = new Image(); i.src = f; try { await i.decode(); } catch {} if (t !== va) return; if (!X.quieto) im.animate?.([{ opacity: .15 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' }); im.src = f; im.alt = ALT[p.id]; ya = p.id; }
    q('[data-qn]').textContent = p.n; q('[data-qa]').setAttribute('href', X.url(p, c)); q('[data-qp]').textContent = X.sol(X.pre(p, c)); q('[data-qx]').innerHTML = por; };
  s.addEventListener('click', e => { const b = e.target.closest('[data-qm]'); if (b) { const [k, x] = b.dataset.qm.split('|'); T.ponMat({ ...(M || { d: 'duro', r: 0, s: 0 }), [k]: k === 'd' ? x : +x }); } if (e.target.closest('[data-qb]')) { const { p, c } = elige(X); X.agrega(p.id, c.k, 'Única', 1, im); } });
  D.addEventListener('mat', pinta); X.alSalir(() => D.removeEventListener('mat', pinta));
  /* ---- sombras: al bajar, el sol sube y se acortan ---- */
  const a = X.$('.ald', v), g = X.$('.ald-g', a), so = X.$$('.ald-s', a); let dentro = false, ult = -1; X.aLaVista(a, d => { dentro = d; ult = -1; }, '80px');
  so.forEach((n, i) => { const my = AL[i][7]; n.style.transformOrigin = `50% ${(100 * (1 - my / (1 + 2 * my))).toFixed(2)}%`; });
  X.cuadro(() => { if (!dentro && !window.FILMA_R) return; const r = g.getBoundingClientRect(), p = lim((innerHeight * 1.02 - r.top) / (innerHeight * .9 + r.height * .35)); if (Math.abs(p - ult) < .0008) return; ult = p; const k = (1 - p) ** 1.35, sx = .12 + 1.75 * k, ky = .1 + .4 * k; so.forEach(n => { n.style.transform = `matrix(1,0,${(-sx).toFixed(4)},${ky.toFixed(4)},0,0)`; n.style.opacity = (.62 - .2 * k).toFixed(3); }); a.style.setProperty('--am', (1 - p).toFixed(3)); });
} });

/* en «Mats»: se puede ir directo a las tres preguntas; en la ropa, a la talla */
T.sobreC = k => k === 'mats' ? `<p class="ms"><a href="#/i/mats">Comparar los seis</a><button type="button" data-asesor="mat" data-as-di="¿Qué mat va conmigo?">Ayúdame a escoger</button></p>` : k === 'ropa' ? `<p class="ms"><a href="#/i/guia">Guía de tallas</a><button type="button" data-asesor="talla" data-as-di="¿Qué talla soy?">¿Qué talla soy?</button></p>` : '';
T.alAgregar = null;
})();
