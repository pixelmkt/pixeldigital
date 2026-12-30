/* x-suscribe.js: la comida segun lo que pesa. Con el peso sale cuanto come, cuantos dias dura cada bolsa y cada cuanto conviene que llegue.
   El dibujo es lo que queda en la bolsa: baja dia a dia y sube con cada entrega. Si hay dias sin comida, se ven en rojo */
window.SUSCRIBE = (() => {
const D = document, T = window.TIENDA, CADA = [1, 2, 3], MENOS = 10, MES = 30.4; let prend = 0, cada = 1, enSus = 0;
const PESO = { pollo: [5, 45, 20], cordero: [1, 12, 4], gato: [2, 9, 4] }, kg = { pollo: 20, cordero: 4, gato: 4 };
const precio = v => Math.round(v * (100 - MENOS) / 100);
/* el mismo dia del mes, n meses despues; si ese mes es mas corto, su ultimo dia */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = (n, larga) => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: larga ? 'long' : 'short' }).replace('.', ''), mes = n => mas(n).toLocaleDateString('es-PE', { month: 'short' }).replace('.', '').slice(0, 3);
const meses = n => n === 1 ? 'cada mes' : `cada ${n} meses`;
/* gramos al dia: energia segun el peso (NRC) entre las calorias de la croqueta. Es una guia: manda el veterinario */
const come = (id, k) => Math.round(id === 'gato' ? 75 * k ** .67 / 3.8 : 110 * k ** .75 / 3.7), dura = (t, g) => Math.round(parseFloat(t) * 1000 / g);
const mejor = (id, k) => { const g = come(id, k), p = T.productos.find(x => x.id === id); let b = null; p.tallas.forEach(t => CADA.forEach(m => { const d = dura(t, g), f = d - m * MES, c = Math.abs(f) + (m - 1) * 3 + (f < -2.5 ? 99 : 0); if (!b || c < b.c) b = { t, m, c }; })); return b; };
const dice = (id, k, t) => { const g = come(id, k); return `Come unos <b>${g} g</b> al día. La de ${t} le dura <b>${dura(t, g)} días</b>.`; };
const queda = (d, m) => { const f = Math.round(d - m * MES); return f < -2 ? [`Se quedaría ${-f} días sin comida.`, 1] : f <= 5 ? ['Llega justo cuando se acaba.', 0] : f > 40 ? [`Cada entrega le sobra para ${f} días. Pide una más chica.`, 1] : [`Le sobra para ${f} días en cada entrega.`, 0]; };
/* el dibujo: 6 meses de bolsa */
function sierra(d, m, img) {
  const W = 560, H = 176, y0 = 140, A = 92, F = 6 * MES, x = q => 14 + q / F * (W - 28); let s = 0, mx = 0; const ev = [], seg = [];
  for (let q = 0; q < 6; q += m) { s += d; mx = Math.max(mx, s); const f = Math.min(F, (q + m) * MES), a = q * MES, z = Math.min(f, a + s); seg.push([a, s, z, s - (z - a), f]); s = Math.max(0, s - (f - a)); ev.push(q); }
  const y = v => y0 - v / mx * A; let area = '', linea = '', rojo = '';
  seg.forEach(([a, v, z, w, f]) => { area += `M${x(a)} ${y0}V${y(v)}L${x(z)} ${y(w)}V${y0}Z`; linea += `M${x(a)} ${y(v)}L${x(z)} ${y(w)}`; if (f - z > 2) rojo += `<rect x="${x(z)}" y="${y0 - 26}" width="${x(f) - x(z)}" height="26" class="sr-r"/>`; });
  return `<svg class="sierra" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lo que queda de comida durante seis meses"><path class="sr-a" d="${area}"/>${rojo}<path class="sr-l" d="${linea}"/><path class="sr-p" d="M8 ${y0}H${W - 8}"/>${ev.map((q, i) => `<image href="img/${img}.webp" x="${x(q * MES) - (i ? 13 : 9)}" y="${y(seg[i][1]) - 47}" width="26" height="45"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(q => `<text x="${x(q * MES) + (q ? 0 : -2)}" y="${H - 14}"${q ? ' text-anchor="middle"' : ''}${ev.includes(q) ? ' class="on"' : ''}>${q ? mes(q) : 'hoy'}</text>`).join('')}</svg>`;
}
/* cada bolsa lleva escrito su peso: la del tamaño que no sale en la foto tiene su propio recorte ('r-pollo-150') y su etiqueta para la ficha ('t-pollo-150') */
const FOTO = { pollo: '8 kg', cordero: '3 kg', gato: '3 kg' }, cola = (id, t) => !FOTO[id] || !t || FOTO[id] === t ? '' : '-' + Math.round(parseFloat(t) * 10), bolsa = (p, t) => p.r + cola(p.id, t);
const botones = () => `<div class="su-c" role="group" aria-label="Cada cuánto llega">${CADA.map(n => `<button type="button" data-sc="${n}" aria-pressed="false">${n === 1 ? '1 mes' : n + ' meses'}</button>`).join('')}</div>`;
const regla = id => { const [a, b] = PESO[id]; return `<label class="pes"><span>¿Cuánto pesa?</span><input type="range" min="${a}" max="${b}" step="${id === 'pollo' ? 1 : .5}" value="${kg[id]}" data-kg="${id}"><output>${kg[id]} kg</output></label>`; };
const llenaR = i => i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min));
const bloque = p => !p.sus && !PESO[p.id] ? '' : `<div class="su" data-su-b>${PESO[p.id] ? `<div class="su-p">${regla(p.id)}<p data-dice></p></div>` : ''}
  <div class="su-o" role="group" aria-label="Cómo lo compras"><button type="button" data-sm="0" aria-pressed="true"><b>Una vez</b><span data-s1></span></button><button type="button" data-sm="1" aria-pressed="false"><b>Suscripción</b><span data-s2></span><em>${MENOS} % menos</em></button></div>
  <div class="su-a" inert><div><div class="su-k"><b>Te llega cada</b>${botones()}</div><div data-sierra></div><p class="su-n"><b data-sq></b> <span data-sn></span> <a href="#/i/suscripcion">Cómo funciona</a></p></div></div></div>`;
function vive(p, c, v, X) {
  enSus = !!p.sus; X.alSalir(() => { enSus = 0; SUSCRIBE.pinta = null; }); const b = X.$('[data-su-b]', v); if (!b) return; const { $, $$, sol } = X, kgs = PESO[p.id]; let toco = 0;
  const m = /[?&]s=(\d)/.exec(location.hash), w = /[?&]kg=([\d.]+)/.exec(location.hash), tt = /[?&]t=([\d.]+)/.exec(location.hash); if (m) { prend = +m[1] ? 1 : 0; if (+m[1]) cada = +m[1]; } if (w && kgs) { kg[p.id] = Math.min(kgs[1], Math.max(kgs[0], +w[1])); const i = $('[data-kg]', b); i.value = kg[p.id]; }
  const talla = () => $('[data-ta][aria-pressed=true]', v)?.dataset.ta || p.sel || '';
  const pinta = nace => { const t = talla(), v0 = X.pre(p, c, t), v1 = precio(v0), en = prend ? v1 : v0; b.classList.toggle('on', !!prend); $('.su-a', b).inert = !prend; $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-sc]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === cada)); $('[data-s1]', b).textContent = sol(v0); $('[data-s2]', b).textContent = sol(v1);
    const et = $('.gal-t', v), co = cola(p.id, t); if (et) { et.hidden = !co; if (co && et.getAttribute('src') !== `img/t-${p.id}${co}.webp`) et.src = `img/t-${p.id}${co}.webp`; }
    $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 300); } });
    const pr = $('.pd-pr .pr', v), viejo = p.antes || v0, h = prend ? `<b class="of">${sol(v1)}</b> <s>${sol(v0)}</s> <small>${meses(cada)}</small>` : p.antes ? `<b class="of">${sol(v0)}</b> <s>${sol(viejo)}</s>` : sol(v0); if (pr.innerHTML !== h) pr.innerHTML = h;
    let q = `${cada === 1 ? 'Doce' : cada === 2 ? 'Seis' : 'Cuatro'} al año.`, mal = 0, d = 0; if (kgs) { const i = $('[data-kg]', b); $('output', b).textContent = `${kg[p.id]} kg`; llenaR(i); $('[data-dice]', b).innerHTML = dice(p.id, kg[p.id], t); d = dura(t, come(p.id, kg[p.id])); [q, mal] = queda(d, cada); $('[data-sierra]', b).innerHTML = sierra(d, cada, p.r); }
    $('[data-sq]', b).textContent = q; $('[data-sq]', b).classList.toggle('mal', !!mal); $('[data-sn]', b).textContent = `La próxima llega el ${fecha(cada, 1)}, a ${sol(v1)}.`; };
  const elige = () => { const x = mejor(p.id, kg[p.id]); cada = x.m; if (talla() !== x.t) { toco = 1; $(`[data-ta="${x.t}"]`, v)?.click(); toco = 0; } pinta(); };
  b.addEventListener('input', e => { const i = e.target.closest('[data-kg]'); if (i) { kg[p.id] = +i.value; elige(); } });
  b.addEventListener('click', e => { const s = e.target.closest('[data-sm]'), q = e.target.closest('[data-sc]'); if (!s && !q) return; if (s) prend = +s.dataset.sm; else cada = +q.dataset.sc; pinta();
    if (s && prend && innerWidth > 899) setTimeout(() => { const r = $('.pd-b', v).getBoundingClientRect(), f = r.bottom + 22 - innerHeight; if (f > 0) X.lenis ? X.lenis.scrollTo(scrollY + f, { duration: .7 }) : scrollBy({ top: f, behavior: 'smooth' }); }, 430); });
  T.alTalla = () => { if (!toco) pinta(); }; X.alSalir(() => { T.alTalla = null; });
  if (tt) { const t = p.tallas?.find(x => parseFloat(x) === +tt[1]); if (t && t !== talla()) $(`[data-ta="${t}"]`, v)?.click(); } else if (w && kgs) elige();
  pinta(1); SUSCRIBE.pinta = pinta;
}
/* en la bolsa: cada cosa dice si llega una vez o cada cuantos meses, y se cambia ahi mismo */
const enBolsa = (i, j) => !T.productos.find(p => p.id === i.id)?.sus ? '' : `<label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cada cuánto llega</span><select data-su="${j}">${[0, ...CADA].map(n => `<option value="${n}"${(i.s || 0) === n ? ' selected' : ''}>${n ? meses(n).replace('cada', 'Cada') : 'Una sola vez'}</option>`).join('')}</select></label>`;
/* lo que se cobra despues de hoy */
const luego = (l, corto) => { const X = window.X, g = {}; l.forEach(i => { if (i.s) g[i.s] = (g[i.s] || 0) + precio(X.pre(X.P[i.id], X.col(X.P[i.id], i.c), i.t)) * i.n; }); const k = Object.keys(g); if (!k.length) return '';
  return corto ? `<br>Después, ${k.map(n => `${X.sol(g[n])} ${meses(+n)}`).join(' y ')}.` : `<p class="su-r">${k.map(n => `<span>Próximo cobro, ${fecha(+n, 1)}<b>${X.sol(g[n])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></p>`; };
T.extraP = bloque; T.viveP = vive;
T.sus = { precio, MENOS, enBolsa, luego, fecha, get cada() { return enSus && prend ? cada : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Suscripción', h: `<p>La comida se acaba siempre un domingo por la noche. Con suscripción llega sola cada 1, 2 o 3 meses, y cada bolsa cuesta ${MENOS} % menos.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>El envío</h2><p>Con cada cobro se crea un pedido nuevo y sale como cualquier otro.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p><h2>Cuánto come</h2><p>Lo calculamos por su peso, para un adulto que pasea todos los días. Es una guía: si está creciendo, esperando cachorros o a dieta, manda el veterinario.</p>` };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-su]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+s.dataset.su], n = +s.value; if (!i) return; n ? i.s = n : delete i.s;
  const y = B.find(o => o !== i && o.id === i.id && o.c === i.c && o.t === i.t && (o.s || 0) === n); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
return { marca: n => { prend = n ? 1 : 0; if (n) cada = n; SUSCRIBE.pinta?.(); }, pinta: null, CADA, MENOS, PESO, kg, fecha, meses, botones, precio, come, dura, mejor, dice, queda, sierra, regla, llenaR, bolsa };
})();
