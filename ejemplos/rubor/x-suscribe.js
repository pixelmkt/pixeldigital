/* x-suscribe.js: la crema se compra una vez o llega sola cada 1, 2 o 3 meses. El año son doce circulos: en cada entrega aparece el frasco */
window.SUSCRIBE = (() => {
const D = document, T = window.TIENDA, CADA = [1, 2, 3], MENOS = 10; let prend = 0, cada = 2, enSus = 0;
const precio = v => Math.round(v * (100 - MENOS) / 100);
/* el mismo dia del mes, n meses despues; si ese mes es mas corto, su ultimo dia */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = (n, larga) => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: larga ? 'long' : 'short' }).replace('.', ''), mes = n => mas(n).toLocaleDateString('es-PE', { month: 'short' }).replace('.', '').slice(0, 3);
const meses = n => n === 1 ? 'cada mes' : `cada ${n} meses`;
const anio = f => `<div class="su-t" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span style="--i:${i}"><i><img src="img/${f}-m.webp" alt="" draggable="false"></i><small>${i ? mes(i) : 'hoy'}</small></span>`).join('')}</div>`;
const botones = () => `<div class="su-c" role="group" aria-label="Cada cuánto llega">${CADA.map(n => `<button type="button" data-sc="${n}" aria-pressed="false">${n === 1 ? '1 mes' : n + ' meses'}</button>`).join('')}</div>`;
const pon = (b, n) => window.X.$$('.su-t span', b).forEach((x, i) => x.classList.toggle('ya', n && i % n === 0));
const bloque = (p, c) => !p.sus ? '' : `<div class="su" data-su-b><div class="su-o" role="group" aria-label="Cómo lo compras"><button type="button" data-sm="0" aria-pressed="true"><b>Una vez</b><span data-s1></span></button><button type="button" data-sm="1" aria-pressed="false"><b>Suscripción</b><span data-s2></span><em>${MENOS} % menos</em></button></div>
  <div class="su-a" inert><div><div class="su-k"><b>Te llega cada</b>${botones()}</div>${anio(c.fotos[0])}<p class="su-n"><b data-sn></b> <a href="#/i/suscripcion">Cómo funciona</a></p></div></div></div>`;
function vive(p, c, v, X) {
  enSus = !!p.sus; X.alSalir(() => { enSus = 0; SUSCRIBE.pinta = null; }); const b = X.$('[data-su-b]', v); if (!b) return; const { $, $$, sol } = X; const m = /[?&]s=(\d)/.exec(location.hash); if (m) { prend = +m[1] ? 1 : 0; if (+m[1]) cada = +m[1]; }
  const pinta = nace => { const v0 = p.precio, v1 = precio(v0), en = prend ? v1 : v0; b.classList.toggle('on', !!prend); $('.su-a', b).inert = !prend; $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-sc]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === cada)); $('[data-s1]', b).textContent = sol(v0); $('[data-s2]', b).textContent = sol(v1);
    $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 300); } });
    const pr = $('.pd-pr .pr', v), viejo = p.antes || v0, h = prend ? `<b class="of">${sol(v1)}</b> <s>${sol(v0)}</s> <small>${meses(cada)}</small>` : p.antes ? `<b class="of">${sol(v0)}</b> <s>${sol(viejo)}</s>` : sol(v0); if (pr.innerHTML !== h) pr.innerHTML = h;
    $('[data-sn]', b).textContent = `La próxima llega el ${fecha(cada, 1)}. ${cada === 1 ? 'Doce' : cada === 2 ? 'Seis' : 'Cuatro'} al año, a ${sol(v1)} cada una.`; pon(b, prend ? cada : 0); };
  b.addEventListener('click', e => { const s = e.target.closest('[data-sm]'), q = e.target.closest('[data-sc]'); if (!s && !q) return; if (s) prend = +s.dataset.sm; else cada = +q.dataset.sc; pinta();
    if (s && prend && innerWidth > 899) setTimeout(() => { const r = $('.pd-b', v).getBoundingClientRect(), f = r.bottom + 22 - innerHeight; if (f > 0) X.lenis ? X.lenis.scrollTo(scrollY + f, { duration: .7 }) : scrollBy({ top: f, behavior: 'smooth' }); }, 430); });
  pinta(1); SUSCRIBE.pinta = pinta;
}
/* en la bolsa: cada crema dice si llega una vez o cada cuantos meses, y se cambia ahi mismo */
const enBolsa = (i, j) => !T.productos.find(p => p.id === i.id)?.sus ? '' : `<label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cada cuánto llega</span><select data-su="${j}">${[0, ...CADA].map(n => `<option value="${n}"${(i.s || 0) === n ? ' selected' : ''}>${n ? meses(n).replace('cada', 'Cada') : 'Una sola vez'}</option>`).join('')}</select></label>`;
/* lo que se cobra despues de hoy */
const luego = (l, corto) => { const X = window.X, g = {}; l.forEach(i => { if (i.s) g[i.s] = (g[i.s] || 0) + precio(X.P[i.id].precio) * i.n; }); const k = Object.keys(g); if (!k.length) return '';
  return corto ? `<br>Después, ${k.map(n => `${X.sol(g[n])} ${meses(+n)}`).join(' y ')}.` : `<p class="su-r">${k.map(n => `<span>Próximo cobro, ${fecha(+n, 1)}<b>${X.sol(g[n])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></p>`; };
T.extraP = bloque; T.viveP = vive;
T.sus = { precio, MENOS, enBolsa, luego, fecha, get cada() { return enSus && prend ? cada : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Suscripción', h: `<p>Las cremas se acaban siempre en mal momento. Con suscripción te llegan solas cada 1, 2 o 3 meses, y cada una cuesta ${MENOS} % menos.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>El envío</h2><p>Con cada cobro se crea un pedido nuevo y sale como cualquier otro.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p>` };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-su]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+s.dataset.su], n = +s.value; if (!i) return; n ? i.s = n : delete i.s;
  const y = B.find(o => o !== i && o.id === i.id && o.c === i.c && (o.s || 0) === n); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
return { marca: n => { prend = n ? 1 : 0; if (n) cada = n; SUSCRIBE.pinta?.(); }, pinta: null, CADA, MENOS, fecha, meses, anio, botones, pon, precio };
})();
