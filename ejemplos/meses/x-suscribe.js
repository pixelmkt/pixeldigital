/* x-suscribe.js: pañales y toallitas se compran una vez o llegan solos cada 1, 2, 3 o 6 meses */
window.SUSCRIBE = (() => {
const D = document, T = window.TIENDA, CADA = [1, 2, 3, 6], MENOS = 10, NB = '\u00a0', ANO = { 1: 'Doce envíos', 2: 'Seis envíos', 3: 'Cuatro envíos', 6: 'Dos envíos' }; let prend = 0, cada = 1, enSus = 0, deQ = '';
const precio = v => Math.floor(v * (100 - MENOS) / 100);
/* el mismo día del mes, n meses después; si ese mes es más corto, su último día */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = n => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: 'long' }), meses = n => n === 1 ? 'cada mes' : `cada ${n}${NB}meses`;
/* la talla del siguiente envío: si para esa fecha ya le tocaría otra, se avisa */
const sigue = (p, t) => { const m = T.edad(); if (!p.panal || m === null) return ''; const x = T.medida(T.cerca(Math.min(24, m + cada))), o = ['RN', 'P', 'M', 'G', 'XG']; return o.indexOf(x.panal) > o.indexOf(t) ? `Para esa fecha es probable que ya use ${x.panal}: escríbenos y empiezas otra con la talla nueva.` : ''; };
const bloque = p => !p.sus ? '' : `<div class="su" data-su-b><div class="su-o" role="group" aria-label="Cómo los compras"><button type="button" data-sm="0" aria-pressed="true"><i></i><b>Una sola vez</b><span data-s1></span></button><button type="button" data-sm="1" aria-pressed="false"><i></i><b>Con suscripción <em>${MENOS}${NB}% menos</em></b><span data-s2></span></button></div>
  <div class="su-a" inert><div><div class="su-k">Te llega cada<div class="su-c" role="group" aria-label="Cada cuánto llega">${CADA.map(n => `<button type="button" data-sc="${n}" aria-pressed="false">${n === 1 ? '1 mes' : n + ' meses'}</button>`).join('')}</div></div><p class="su-n"><b data-sn></b> <span data-sd></span> <a href="#/i/suscripcion">Cómo funciona</a></p></div></div></div>`;
function vive(p, c, v, X) {
  enSus = !!p.sus; X.alSalir(() => { enSus = 0; SUSCRIBE.pinta = null; }); const b = X.$('[data-su-b]', v); if (!b) return; const { $, $$, sol } = X, talla = () => $('.pd [data-ta][aria-pressed=true]', v)?.dataset.ta || p.sel || p.tallas[0], m = /[?&]s=(\d)/.exec(location.hash);
  if (deQ !== p.id) { prend = 0; deQ = p.id; } if (m) { prend = +m[1] ? 1 : 0; if (CADA.includes(+m[1])) cada = +m[1]; }
  const pinta = nace => {
    const t = talla(), v0 = X.pre(p, c, t), v1 = precio(v0), en = prend ? v1 : v0; b.classList.toggle('on', !!prend); $('.su-a', b).inert = !prend; $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-sc]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === cada)); $('[data-s1]', b).textContent = sol(v0); $('[data-s2]', b).textContent = sol(v1);
    $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0 }, { opacity: 1 }], 300); } });
    const pr = $('.pd-pr .pr', v), h = prend ? `${sol(v1)} <s>${sol(v0)}</s> <small>${meses(cada)}</small>` : sol(v0); if (pr && pr.innerHTML !== h) pr.innerHTML = h;
    $('[data-sn]', b).textContent = `El próximo llega el ${fecha(cada)}.`; $('[data-sd]', b).textContent = `${ANO[cada]} al año, a ${sol(v1)} cada uno. ${sigue(p, t)}`;
  };
  b.addEventListener('click', e => { const s = e.target.closest('[data-sm]'), q = e.target.closest('[data-sc]'); if (!s && !q) return; if (s) prend = +s.dataset.sm; else cada = +q.dataset.sc; pinta();
    if (s && prend && innerWidth > 899) setTimeout(() => { const r = $('.pd-b', v)?.getBoundingClientRect(); if (!r) return; const f = r.bottom + 22 - innerHeight; if (f > 0) X.lenis ? X.lenis.scrollTo(scrollY + f, { duration: .7 }) : scrollBy({ top: f, behavior: 'smooth' }); }, 460); });
  pinta(1); SUSCRIBE.pinta = pinta;
}
/* en la bolsa: cada cosa dice si llega una vez o cada cuántos meses, y se cambia ahí mismo */
const enBolsa = (i, j) => !window.X.P[i.id]?.sus ? '' : `<label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cada cuánto llega</span><select data-su="${j}">${[0, ...CADA].map(n => `<option value="${n}"${(i.s || 0) === n ? ' selected' : ''}>${n ? meses(n).replace('cada', 'Cada') : 'Una sola vez'}</option>`).join('')}</select></label>`;
/* lo que se cobra después de hoy */
const luego = (l, corto) => { const X = window.X, g = {}; l.forEach(i => { if (i.s) g[i.s] = (g[i.s] || 0) + precio(X.pre(X.P[i.id], X.col(X.P[i.id], i.c), i.t)) * i.n; }); const k = Object.keys(g); if (!k.length) return '';
  return corto ? `<br>Después, ${k.map(n => `${X.sol(g[n])} ${meses(+n)}`).join(' y ')}.` : `<div class="su-r">${k.map(n => `<span>Próximo cobro, ${fecha(+n)}<b>${X.sol(g[n])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></div>`; };
const nota = p => { const q = T.porQue?.(p); return `<p class="pq" data-pq>${q || ''}</p>`; };
T.extraP = p => (p.ropa || p.panal ? nota(p) : '') + bloque(p); T.viveP = (p, c, v, X) => { vive(p, c, v, X); const q = X.$('[data-pq]', v), su = T.suTalla(p); if (q) q.hidden = !q.textContent || X.$('.pd [data-ta][aria-pressed=true]', v)?.dataset.ta !== su; };
T.alTalla = (p, c, t, v) => { SUSCRIBE.pinta?.(); const q = (v || D).querySelector?.('[data-pq]'); if (q) q.hidden = !q.textContent || t !== T.suTalla(p); };
T.sus = { precio, MENOS, enBolsa, luego, fecha, get cada() { return enSus && prend ? cada : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Suscripción', h: `<p>Escoges pañales o toallitas una vez y te llegan solos cada 1, 2, 3 o 6${NB}meses, con ${MENOS}${NB}% menos. La ropa y lo demás se compra como siempre.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>El envío</h2><p>Con cada cobro se crea un pedido nuevo y sale como cualquier otro.</p><h2>Cuando cambia de talla</h2><p>Crece rápido. Escríbenos antes de la siguiente fecha: cancelamos esa suscripción y empiezas otra con la talla nueva.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p><div class="po-ac"><a class="b" href="#/p/panal/u?s=1">Ver los pañales</a></div>` };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-su]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+s.dataset.su], n = +s.value; if (!i) return; n ? i.s = n : delete i.s;
  const y = B.find(o => o !== i && o.id === i.id && o.c === i.c && o.t === i.t && (o.s || 0) === n); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
return { marca: n => { prend = n ? 1 : 0; if (n) cada = n; SUSCRIBE.pinta?.(); }, pinta: null, CADA, MENOS, mas, fecha, meses, precio };
})();
