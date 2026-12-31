/* x-suscribe.js: un frasco se compra una vez o llega solo cada 1, 2, 3 o 6 meses. Los meses salen de lo que dura el frasco, no de un número al azar */
window.SUSCRIBE = (() => {
const D = document, T = window.TIENDA, CADA = [1, 2, 3, 6], MENOS = 10, ANO = { 1: 'Doce', 2: 'Seis', 3: 'Cuatro', 6: 'Dos' }; let prend = 0, cada = 2, enSus = 0, deQ = '';
/* días que dura un envase según cuánto lo usas: [cómo se dice, días]. El primero es el uso de la ficha */
const USO = {
  gel: [['dos veces al día', 62], ['una vez al día', 125]], leche: [['cada noche', 92], ['una noche sí y otra no', 185]], jabon: [['una vez al día', 60], ['dos veces al día', 30]], exfo: [['dos veces por semana', 87], ['una vez por semana', 175]],
  vitc: [['cada mañana', 60], ['dos veces al día', 30]], hial: [['una vez al día', 60], ['dos veces al día', 30]], rosa: [['cada noche', 90], ['una noche sí y otra no', 180]], crema: [['una vez al día', 60], ['dos veces al día', 30]],
  'solar/50 ml': [['cada mañana', 41], ['dos veces al día', 20]], 'solar/100 ml': [['cada mañana', 83], ['dos veces al día', 41]], parches: [['dos veces por semana', 35], ['una vez por semana', 70]]
};
const uso = (id, t) => USO[id] || USO[`${id}/${t || '50 ml'}`], conviene = d => [...CADA].reverse().find(n => n * 30.4 <= d * 1.15) || 1;
const precio = v => Math.floor(v * (100 - MENOS) / 100);
/* el mismo día del mes, n meses después; si ese mes es más corto, su último día */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = n => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: 'long' }), meses = n => n === 1 ? 'cada mes' : `cada ${n} meses`;
const bloque = p => !p.sus ? '' : `<div class="su" data-su-b><div class="su-o" role="group" aria-label="Cómo lo compras"><button type="button" data-sm="0" aria-pressed="true"><i></i><b>Una sola vez</b><span data-s1></span></button><button type="button" data-sm="1" aria-pressed="false"><i></i><b>Con suscripción <em>${MENOS} % menos</em></b><span data-s2></span></button></div>
  <div class="su-a" inert><div><div class="su-k">Te llega cada<div class="su-c" role="group" aria-label="Cada cuánto llega">${CADA.map(n => `<button type="button" data-sc="${n}" aria-pressed="false">${n === 1 ? '1 mes' : n + ' meses'}</button>`).join('')}</div></div><p class="su-n"><b data-sn></b> <span data-sd></span> <a href="#/i/suscripcion">Cómo funciona</a></p></div></div></div>`;
function vive(p, c, v, X) {
  enSus = !!p.sus; X.alSalir(() => { enSus = 0; SUSCRIBE.pinta = null; }); const b = X.$('[data-su-b]', v); if (!b) return; const { $, $$, sol } = X, talla = () => $('.pd [data-ta][aria-pressed=true]', v)?.dataset.ta || p.tallas[0], m = /[?&]s=(\d)/.exec(location.hash);
  if (deQ !== p.id) { prend = 0; deQ = p.id; } cada = conviene(uso(p.id, talla())[0][1]); if (m) { prend = +m[1] ? 1 : 0; if (CADA.includes(+m[1])) cada = +m[1]; }
  const pinta = nace => {
    const t = talla(), v0 = X.pre(p, c, t), v1 = precio(v0), en = prend ? v1 : v0, d = uso(p.id, t)[0]; b.classList.toggle('on', !!prend); $('.su-a', b).inert = !prend; $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-sc]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === cada)); $('[data-s1]', b).textContent = sol(v0); $('[data-s2]', b).textContent = sol(v1);
    $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0 }, { opacity: 1 }], 300); } });
    const pr = $('.pd-pr .pr', v), h = prend ? `${sol(v1)} <s>${sol(v0)}</s> <small>${meses(cada)}</small>` : sol(v0); if (pr.innerHTML !== h) pr.innerHTML = h;
    $('[data-sn]', b).textContent = `El próximo llega el ${fecha(cada)}.`; $('[data-sd]', b).textContent = `${ANO[cada]} al año, a ${sol(v1)} cada uno. Usándolo ${d[0]}, ${T.tpD(p, t)} dura ${dura(d[1])}.`;
  };
  b.addEventListener('click', e => { const s = e.target.closest('[data-sm]'), q = e.target.closest('[data-sc]'); if (!s && !q) return; if (s) prend = +s.dataset.sm; else cada = +q.dataset.sc; pinta();
    if (s && prend && innerWidth > 899) setTimeout(() => { const r = $('.pd-b', v).getBoundingClientRect(), f = r.bottom + 22 - innerHeight; if (f > 0) X.lenis ? X.lenis.scrollTo(scrollY + f, { duration: .7 }) : scrollBy({ top: f, behavior: 'smooth' }); }, 460); });
  T.alTalla = (q, _, t) => { if (q !== p) return; cada = conviene(uso(p.id, t)[0][1]); pinta(1); }; X.alSalir(() => { T.alTalla = null; }); pinta(1); SUSCRIBE.pinta = pinta;
}
/* «unos 2 meses», «un mes», «tres semanas» */
const dura = d => d < 26 ? 'unas tres semanas' : d < 46 ? 'más o menos un mes' : `unos ${Math.round(d / 30.4)} meses`;
T.tpD = (p, t) => p.id === 'parches' ? 'la caja' : p.id === 'jabon' ? 'la barra' : p.tp ? `el de ${t}` : p.id === 'crema' || p.id === 'exfo' ? 'el pote' : 'el frasco';
/* en la bolsa: cada producto dice si llega una vez o cada cuántos meses, y se cambia ahí mismo */
const enBolsa = (i, j) => !T.productos.find(p => p.id === i.id)?.sus ? '' : `<label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cada cuánto llega</span><select data-su="${j}">${[0, ...CADA].map(n => `<option value="${n}"${(i.s || 0) === n ? ' selected' : ''}>${n ? meses(n).replace('cada', 'Cada') : 'Una sola vez'}</option>`).join('')}</select></label>`;
/* lo que se cobra después de hoy */
const luego = (l, corto) => { const X = window.X, g = {}; l.forEach(i => { if (i.s) g[i.s] = (g[i.s] || 0) + precio(X.pre(X.P[i.id], X.col(X.P[i.id], i.c), i.t)) * i.n; }); const k = Object.keys(g); if (!k.length) return '';
  return corto ? `<br>Después, ${k.map(n => `${X.sol(g[n])} ${meses(+n)}`).join(' y ')}.` : `<div class="su-r">${k.map(n => `<span>Próximo cobro, ${fecha(+n)}<b>${X.sol(g[n])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></div>`; };
T.extraP = bloque; T.viveP = vive;
T.sus = { precio, MENOS, enBolsa, luego, fecha, get cada() { return enSus && prend ? cada : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Suscripción', h: `<p>Un frasco dura lo que dura. En vez de acordarte cuando ya no sale nada, escoges cada cuánto te llega: 1, 2, 3 o 6 meses, con ${MENOS} % menos en cada uno.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>El envío</h2><p>Con cada cobro se crea un pedido nuevo y sale como cualquier otro.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p>` };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-su]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+s.dataset.su], n = +s.value; if (!i) return; n ? i.s = n : delete i.s;
  const y = B.find(o => o !== i && o.id === i.id && o.c === i.c && o.t === i.t && (o.s || 0) === n); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
return { marca: n => { prend = n ? 1 : 0; if (n) cada = n; SUSCRIBE.pinta?.(); }, pinta: null, CADA, MENOS, USO, uso, conviene, dura, mas, fecha, meses, precio };
})();
