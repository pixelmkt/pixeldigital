// Inicio de Meses: portada, la regla que mide al bebé, la cuenta de pañales, la cuna, las etapas y la ropa. Aquí también: la edad escogida marca la talla en tarjetas, listas y fichas.
(() => {
const T = window.TIENDA, D = document, NB = '\u00a0';
const F = (n, alt, tam, w, h, ex = '') => `<img src="img/${n}-m.webp" srcset="img/${n}-m.webp 760w, img/${n}-g.webp 1600w" sizes="${tam}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}"${ex}>`;
const vars = (X, l) => l.map(i => { const [id, k] = i.split('/'), p = X.P[id]; return [p, k ? X.col(p, k) : p.colores[0]]; });
const tarjetas = (X, l, tam) => vars(X, l).map(([p, c]) => X.tarjeta(p, c, { tam, sinMu: 1 })).join('');
const dice = m => m === 0 ? 'recién nacido' : m === 1 ? '1' + NB + 'mes' : m + NB + 'meses';

/* si ya se sabe su edad, cada tarjeta dice la talla que le toca */
const bajo0 = T.bajo; let modo = null;
const edadAqui = () => { const m = /^#\/c\/m(\d+)/.exec(location.hash); return modo !== null ? modo : m ? +m[1] : T.edad(); };
T.bajo = p => { const m = edadAqui(), t = m === null ? '' : T.suTalla(p, m); return t ? `<p class="ba">${p.tipo}</p><p class="cx">${p.panal ? 'Talla ' + t : t === 'RN' ? 'Talla recién nacido' : 'Talla ' + t + NB + 'meses'}</p>` : bajo0(p); };

/* cuántos paquetes de pañales al mes */
let pnDia = null, pnTalla = null;
const cuenta = () => { const x = T.medida(T.edad() ?? 5), t = pnTalla || x.panal, d = pnDia ?? x.dia, u = T.UN[t], mes = d * 30, n = Math.ceil(mes / u); return { t, d, u, mes, n }; };
const panales = X => `<section class="sec pn" aria-labelledby="pn-t"><figure>${F('pn-1', 'Manos que abren un pañal limpio junto a un bebé despierto', '(min-width:900px) 54vw, 100vw', 1600, 1200)}</figure>
<div class="pn-d"><h2 id="pn-t">Que no falten pañales</h2><p class="pn-p">Dinos cuántos usa al día y te decimos cuántos paquetes pedir.</p>
<div class="pn-f"><div class="pn-c"><span id="pn-q">Usa al día</span><div class="cnt" role="group" aria-labelledby="pn-q"><button type="button" data-pn="-1" aria-label="Uno menos">${X.ico('menos')}</button><output data-pn-d aria-live="polite"></output><button type="button" data-pn="1" aria-label="Uno más">${X.ico('mas')}</button></div></div>
<div class="pn-c"><span>Talla, por su peso</span><div class="pn-t" role="group" aria-label="Talla del pañal">${T.PANAL.map(([t, a, b]) => `<button type="button" data-pn-t="${t}" aria-pressed="false"><b>${t}</b><small>${a ? `${a} a ${b}` : 'hasta ' + b}${NB}kg</small></button>`).join('')}</div></div></div>
<p class="pn-r" data-pn-r aria-live="polite"></p>
<div class="po-ac"><button type="button" class="b" data-pn-s></button><button type="button" class="b b2" data-pn-u></button></div><p class="pn-n"><a href="#/i/suscripcion">Cómo funciona la suscripción</a></p></div></section>`;

const cuna = X => `<section class="sec cu" aria-labelledby="cu-t"><div class="cu-d"><h2 id="cu-t">En la cuna, solo la sábana</h2><p>Hasta el año, los pediatras de la AAP piden una cuna sin mantas, almohadas ni peluches. Para el frío está el saco de dormir.</p><p><a href="#/i/dormir">Cómo duerme seguro</a></p><div class="rej cu-p">${tarjetas(X, ['sab/gris', 'saco/jirafas'], '(min-width:900px) 23vw, 48vw')}</div></div><figure>${F('cu-1', 'Bebé de pie en una cuna blanca que solo tiene su sábana', '(min-width:900px) 46vw, 100vw', 1600, 1840)}</figure></section>`;

const ET = [['et-0', 1, 'Recién nacido', 'Body que se cruza, envoltura y mucha paciencia.', 'Recién nacido envuelto que duerme'], ['et-6', 6, '6' + NB + 'meses', 'Empieza a comer. El babero deja de ser adorno.', 'Bebé que come sentado en su silla'], ['et-12', 12, '12' + NB + 'meses', 'Se para, se agarra de todo y quiere caminar.', 'Bebé que da sus primeros pasos de la mano de su mamá']];
const etapas = () => `<section class="sec ets" aria-labelledby="et-t"><h2 id="et-t">Cada etapa pide otra cosa</h2><div class="ets-g">${ET.map(([f, m, t, d, alt]) => `<a href="#/c/m${m}" data-pone-edad="${m}">${F(f, alt, '(min-width:900px) 32vw, 78vw', 1200, 1500)}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div></section>`;

const ROPA = ['kimono', 'cami/beige', 'cruz/salvia', 'oso/cafe', 'largo', 'gorros/gris', 'bota/blanco', 'nudo/mostaza'];
const ropa = X => `<section class="sec rp" aria-labelledby="rp-t"><header class="sec-h"><h2 id="rp-t">Ropa que no da pelea</h2><a href="#/c/ropa">Ver toda la ropa</a></header><div class="rej">${tarjetas(X, ROPA, '(min-width:900px) 23vw, 48vw')}</div></section>`;
const regalo = X => `<section class="sec rl" aria-labelledby="rl-t"><figure>${F('rl-1', 'Sonaja de plata con mango doblado', '(min-width:900px) 48vw, 100vw', 1600, 1200)}</figure><div class="rl-t"><h2 id="rl-t">Un regalo que se guarda</h2><p>Sonaja, cubiertos y tacita de plata 925, para el bautizo o para los padrinos.</p><div class="po-ac"><a class="b" href="#/c/regalos">Ver regalos</a><button type="button" class="b b2" data-asesor="regalo" data-as-di="Busco un regalo">Ayúdame a escoger</button></div></div></section>`;
const pregunta = () => `<section class="pr-b" aria-labelledby="pr-t"><div><h2 id="pr-t">¿Ya le queda chico el pañal?</h2><p>Dile a Vera cuánto pesa o cuánto mide. Te da la talla, arma el pedido y te dice qué todavía no necesitas.</p><div class="pr-o"><button type="button" class="b" data-asesor>Preguntar a Vera</button>${[['deja', 'Le deja marca en las piernas', 'El pañal le deja marca en las piernas'], ['lista', 'Nace en dos meses', 'Nace en dos meses, ¿qué compro?'], ['frio', '¿Con qué lo abrigo de noche?', '¿Con qué lo abrigo de noche?']].map(([k, t, q]) => `<button type="button" class="b b2" data-asesor="${k}" data-as-di="${q}">${t}</button>`).join('')}</div></div></section>`;

T.inicio = X => ({ t: 'Inicio', html: window.PORTADA.html(X) + window.REGLA.html(X) + panales(X) + cuna(X) + etapas() + ropa(X) + regalo(X) + pregunta() + X.beneficios() + X.boletin(), vive: v => {
  window.PO = window.PORTADA.vive(v, X); window.REGLA.vive(v, X); X.alSalir(() => { window.PO = null; });
  const s = X.$('.pn', v), q = a => X.$(a, s), S = window.SUSCRIBE;
  const pinta = () => { const c = cuenta(), v0 = X.pre(X.P.panal, X.P.panal.colores[0], c.t), v1 = S.precio(v0); q('[data-pn-d]').textContent = c.d; X.$$('[data-pn]', s).forEach(b => { b.disabled = +b.dataset.pn < 0 ? c.d <= 3 : c.d >= 12; }); X.$$('[data-pn-t]', s).forEach(b => b.setAttribute('aria-pressed', b.dataset.pnT === c.t));
    q('[data-pn-r]').innerHTML = `Son ${c.mes} pañales al mes: <b>${c.n}${NB}${c.n === 1 ? 'paquete' : 'paquetes'} de talla${NB}${c.t}</b>.`; q('[data-pn-s]').textContent = `Que lleguen cada mes, ${X.sol(v1 * c.n)}`; q('[data-pn-u]').textContent = `Comprar una vez, ${X.sol(v0 * c.n)}`; };
  s.addEventListener('click', e => { const a = e.target.closest('[data-pn]'), t = e.target.closest('[data-pn-t]'), su = e.target.closest('[data-pn-s]'), u = e.target.closest('[data-pn-u]'); if (a) { pnDia = Math.min(12, Math.max(3, cuenta().d + +a.dataset.pn)); pinta(); } if (t) { pnTalla = t.dataset.pnT; pinta(); } if (su || u) { const c = cuenta(); X.agrega('panal', 'u', c.t, c.n, X.$('.pn figure img', v), 0, su ? 1 : 0); } });
  const ed = () => { pnDia = pnTalla = null; pinta(); }; D.addEventListener('edad', ed); X.alSalir(() => D.removeEventListener('edad', ed)); pinta();
  X.$$('[data-pone-edad]', v).forEach(a => a.addEventListener('click', () => T.ponEdad(+a.dataset.poneEdad)));
} });

/* en una lista por meses se pasa de un mes a otro; en las demás se puede dejar solo su talla */
T.sobreC = (k, C) => { const M = T.MES; if (C.mes !== undefined) { const i = M.indexOf(C.mes), b = (j, t) => j < 0 || j >= M.length ? `<span aria-disabled="true">${t}</span>` : `<a href="#/c/m${M[j]}" data-pone-edad="${M[j]}">${t} ${M[j] === 0 ? 'recién nacido' : dice(M[j])}</a>`; return `<nav class="ms" aria-label="Otros meses">${i > 0 ? b(i - 1, 'Antes,') : ''}${i < M.length - 1 ? b(i + 1, 'Después,') : ''}</nav>`; }
  return ['todo', 'ropa', 'panales', 'cuna', 'comida', 'regalos', 'paseo'].includes(k) ? `<p class="ms ms-e"><label for="ms-e">¿Cuántos meses tiene?</label><select id="ms-e" data-ms><option value="">Todas las edades</option>${M.map(m => `<option value="${m}"${T.edad() === m ? ' selected' : ''}>${m === 0 ? 'Recién nacido' : dice(m)}</option>`).join('')}</select></p>` : ''; };
/* quien llega a «Para 6 meses» ya dijo la edad: queda guardada para el resto de la visita */
T.viveC = (k, C) => { if (C?.mes !== undefined && T.edad() !== C.mes) T.ponEdad(C.mes); };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-ms]'); if (!s) return; const m = s.value === '' ? null : +s.value; T.ponEdad(m); if (m !== null) window.X.ir('#/c/m' + m); else window.X.repinta(); });
/* en la ficha: por qué sale marcada esa talla */
T.porQue = p => { const m = T.edad(), t = T.suTalla(p); if (!t) return ''; const x = T.medida(m); return p.panal ? `Marcamos ${t} porque ${m ? 'a los ' + dice(m) : 'al nacer'} suele pesar unos ${x.kg}${NB}kg.` : `Marcamos ${t === 'RN' ? 'recién nacido' : t} porque ${m ? 'a los ' + dice(m) : 'al nacer'} suele medir unos ${x.cm}${NB}cm.`; };
T.alAgregar = null;
})();
