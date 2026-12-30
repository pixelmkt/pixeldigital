/* x-suscribe.js: comprar una vez o que el frasco llegue cada 2, 3 o 6 meses. El año se ve en una repisa: cada frasco parado en su fecha
   y su perfume bajando hasta que llega el siguiente */
window.SUSCRIBE = (() => {
const D = document, CADA = [2, 3, 6], MENOS = 10, N = 6; let T = null, prend = 0, cada = 3;
const precio = v => Math.round(v * (100 - MENOS) / 100);
/* el mismo dia del mes, n meses despues; si ese mes es mas corto, su ultimo dia */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = (n, larga) => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: larga ? 'long' : 'short' }).replace('.', '');

const bloque = p => `<div class="su" data-su-b style="--n:${N}">
  <div class="su-o" role="group" aria-label="Cómo lo compras"><button type="button" data-sm="0" aria-pressed="true"><b>Una vez</b><span data-s1></span></button><button type="button" data-sm="1" aria-pressed="false"><b>Suscripción</b><span class="su-d">${MENOS} % menos</span></button></div>
  <div class="su-a" inert><div><div class="su-c" role="group" aria-label="Cada cuánto llega"><span>Te llega cada</span>${CADA.map(n => `<button type="button" data-sc="${n}" aria-pressed="false" aria-label="Cada ${n} meses">${n}</button>`).join('')}<span>meses</span></div>
    <div class="su-t" aria-hidden="true">${Array.from({ length: N }, (_, i) => `<i class="su-v" style="--i:${i}"></i>`).join('')}${Array.from({ length: N }, (_, i) => `<span class="su-f" style="--i:${i}"><img src="img/fr-${p.k}.webp" alt="" draggable="false"><em></em></span>`).join('')}</div>
    <p class="su-n"><b data-sn></b> <a href="#/i/suscripcion">Cómo funciona</a></p></div></div></div>`;

function vive(p, c, v, X) {
  const b = X.$('[data-su-b]', v); if (!b) return; const { $, $$, sol } = X, tam = () => $('[data-ta][aria-pressed=true]', v)?.dataset.ta || (p.tallas?.length === 1 ? p.tallas[0] : p.sel);
  const pinta = nace => {
    const t = tam(), v0 = X.pre(p, c, t), v1 = precio(v0), en = prend ? v1 : v0;
    b.classList.toggle('on', !!prend); $('.su-a', b).inert = !prend; $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-sc]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === cada));
    $('[data-s1]', b).textContent = sol(v0); $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 300); } });
    const pr = $('.pd-pr .pr', v), h = prend ? `<b class="of">${sol(v1)}</b> <s>${sol(v0)}</s>` : sol(v0); if (pr.innerHTML !== h) { pr.innerHTML = h; if (!nace) pr.animate?.([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 260); }
    const n = 12 / cada; $('[data-sn]', b).textContent = `${n} frascos al año, a ${sol(v1)} cada uno.`;
    $$('.su-f', b).forEach((x, i) => { const ya = prend && i < n; x.classList.toggle('ya', !!ya); x.style.setProperty('--x', Math.min(i, n - 1) / n); if (i < n) $('em', x).textContent = i ? fecha(i * cada) : 'hoy'; });
    $$('.su-v', b).forEach((x, i) => { x.classList.toggle('ya', !!(prend && i < n)); x.style.setProperty('--x', Math.min(i, n - 1) / n); x.style.setProperty('--w', 1 / n); });
  };
  b.addEventListener('click', e => {
    const m = e.target.closest('[data-sm]'), q = e.target.closest('[data-sc]'); if (!m && !q) return; if (m) prend = +m.dataset.sm; else cada = +q.dataset.sc; pinta();
    /* al abrirse, el boton de agregar no se queda fuera de la pantalla */
    if (m && prend && innerWidth > 899) setTimeout(() => { const r = $('.pd-b', v).getBoundingClientRect(), f = r.bottom + 22 - innerHeight; if (f > 0) X.lenis ? X.lenis.scrollTo(scrollY + f, { duration: .7 }) : scrollBy({ top: f, behavior: 'smooth' }); }, 430);
  });
  v.addEventListener('click', e => { if (e.target.closest('[data-ta]')) pinta(); }); pinta(1); SUSCRIBE.pinta = pinta; X.alSalir(() => { SUSCRIBE.pinta = null; });
}

/* en la bolsa: cada frasco dice si llega una vez o cada cuantos meses, y se cambia ahi mismo */
const enBolsa = (i, j) => `<label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cada cuánto llega</span><select data-su="${j}">${[0, ...CADA].map(n => `<option value="${n}"${(i.s || 0) === n ? ' selected' : ''}>${n ? `Cada ${n} meses` : 'Una sola vez'}</option>`).join('')}</select></label>`;
/* lo que se cobra despues de hoy */
const luego = (l, corto) => { const X = window.X, g = {}; l.forEach(i => { if (i.s) g[i.s] = (g[i.s] || 0) + precio(X.pre(X.P[i.id], X.col(X.P[i.id], i.c), i.t)) * i.n; }); const k = Object.keys(g); if (!k.length) return '';
  return corto ? `<br>Después, ${k.map(n => `${X.sol(g[n])} cada ${n} meses`).join(' y ')}.` : `<p class="su-r">${k.map(n => `<span>Próximo cobro, ${fecha(+n, 1)}<b>${X.sol(g[n])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></p>`; };

function pon(t) {
  T = t; const k0 = T.extraP, v0 = T.viveP; T.trasP = k0; T.extraP = bloque; T.viveP = (p, c, v, X) => { v0?.(p, c, v, X); vive(p, c, v, X); };
  T.sus = { precio, enBolsa, luego, fecha, get cada() { return prend ? cada : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
  T.paginas.suscripcion = { t: 'Suscripción', h: `<p>Eliges el perfume, su tamaño y cada cuánto lo quieres: 2, 3 o 6 meses. Cada frasco te cuesta ${MENOS} % menos que comprarlo suelto.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>El envío</h2><p>Con cada cobro se crea un pedido nuevo y sale como cualquier otro: sellado y con su muestra de 2 ml.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p>` };
  D.addEventListener('change', e => { const s = e.target.closest?.('[data-su]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+s.dataset.su], n = +s.value; if (!i) return; n ? i.s = n : delete i.s;
    const y = B.find(o => o !== i && o.id === i.id && o.c === i.c && o.t === i.t && (o.s || 0) === n); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
}
/* el asesor abre un perfume con la suscripcion ya marcada */
const marca = n => { prend = n ? 1 : 0; if (n) cada = n; SUSCRIBE.pinta?.(); };
return { pon, marca, pinta: null, CADA, MENOS };
})();
