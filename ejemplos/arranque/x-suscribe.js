/* x-suscribe.js: las tres membresías. Se pagan cada 1, 3 o 6 meses y se renuevan solas en esa fecha */
window.SOCIO = (() => {
const D = document, T = window.TIENDA, L = T.productos.filter(p => p.sus), por = id => L.find(p => p.id === id), MES = { 'Cada mes': 1, 'Cada 3 meses': 3, 'Cada 6 meses': 6 }, S = v => window.X.sol(v), corto = p => p.n.replace('Membresía ', '');
/* el mismo día del mes, n meses después; si ese mes es más corto, su último día */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = n => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: 'long' }), alMes = (p, t) => Math.round(p.tp[t] / MES[t]);
/* cada cuánto se paga vale para las tres: si lo cambias en el inicio, la ficha abre igual */
const pon = t => { if (MES[t]) L.forEach(p => { p.sel = t; }); };
/* ---------- en la bolsa y al pagar ---------- */
const enBolsa = (i, j) => por(i.id) ? `<label class="su-l on"><span class="sr">Cada cuánto pagas</span><select data-so-c="${j}">${por(i.id).tallas.map(t => `<option${t === i.t ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` : '';
D.addEventListener('change', e => { const s = e.target.closest?.('[data-so-c]'); if (!s) return; const X = window.X, i = X.E.bolsa[+s.dataset.soC]; if (!i) return; i.t = s.value; i.s = MES[i.t]; X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
const luego = (l, breve) => { const a = l.filter(x => x.s && por(x.id)); if (!a.length) return ''; if (breve) return a.length === 1 ? `<br>La membresía se renueva ${a[0].t.toLowerCase()} a ${S(por(a[0].id).tp[a[0].t])}.` : '<br>Cada membresía se renueva sola en su fecha.';
  return `<div class="su-r">${a.map(i => `<span>${a.length > 1 ? corto(por(i.id)) + ', p' : 'P'}róximo cobro, ${fecha(i.s)}<b>${S(por(i.id).tp[i.t])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para cancelar, escríbenos antes de esa fecha.</small></div>`; };
T.sus = { precio: v => v, MENOS: 0, de: (id, t) => por(id) ? MES[t] || 0 : 0, enBolsa, luego, fecha, cada: 0, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. La membresía se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Cómo se renueva', h: '<p>Pagas una vez y entrenas. Cuando llega la fecha, la membresía se renueva sola y no haces cola en recepción.</p><h2>Cada cuánto</h2><p>Cada mes, cada 3 meses o cada 6. Mientras más largo, menos cuesta cada mes.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>Si quieres parar</h2><p>Escríbenos antes del día de cobro y la cancelamos. Lo que ya pagaste lo usas hasta que termine. No hay un mínimo de meses.</p>' };
/* ---------- la ficha y el gracias ---------- */
const cuenta = (p, t) => t ? `${MES[t] > 1 ? `Sale a ${S(alMes(p, t))} al mes. ` : ''}Si te unes hoy, el próximo cobro es el ${fecha(MES[t])}.` : '';
T.extraP = p => p.sus ? `<p class="eq" data-eq>${cuenta(p, p.sel)}</p>` : p.id === 'hex' ? '<p class="eq" data-eq>Las libras van marcadas; abajo te decimos cuántos kilos son.</p>' : '';
T.graciasH = (u, X) => u.l.some(i => ['membresias'].includes(X.P[i.id].cat[1])) ? `<figure class="gr-f">${X.foto('s-surco', '(min-width:900px) 900px, 100vw', 'La sala de pesas de la sede de Surco')}</figure>` : `<figure class="gr-f gr-e">${u.l.slice(0, 3).map(i => X.foto(X.P[i.id].colores[0].fotos[0], '300px', X.P[i.id].n)).join('')}</figure>`;
return { MES, L, por, corto, mas, fecha, alMes, cuenta, pon };
})();
/* una membresía a la vez: si entra otra, reemplaza a la que ya estaba en la bolsa */
window.TIENDA.alAgregar = (id, c, t, E, X) => { if (!X.P[id].sus) return; const a = E.bolsa.find(i => i.id !== id && X.P[i.id].sus); if (!a) return; E.bolsa = E.bolsa.filter(i => i !== a); setTimeout(() => X.avisa(`Cambiamos ${window.SOCIO.corto(X.P[a.id])} por ${window.SOCIO.corto(X.P[id])}`), 900); };
