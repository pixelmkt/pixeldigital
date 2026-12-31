/* x-suscribe.js: la membresía. Se paga cada 1, 3 o 6 meses y se renueva sola en esa fecha */
window.SOCIO = (() => {
const D = document, T = window.TIENDA, M = T.productos.find(p => p.id === 'memb'), MES = { 'Cada mes': 1, 'Cada 3 meses': 3, 'Cada 6 meses': 6 }; let nombre = '';
/* el mismo día del mes, n meses después; si ese mes es más corto, su último día */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = n => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: 'long' }), alMes = t => Math.round(M.tp[t] / MES[t]), S = v => window.X.sol(v);
/* ---------- el panel de la portada ---------- */
const boton = () => `Unirme, ${S(M.tp[M.sel])}`;
T.socioH = X => `<h2>Tu membresía</h2><p class="so-p">Todas las clases y la sala de pesas, de lunes a sábado.</p><fieldset class="so"><legend class="sr">Cada cuánto pagas</legend>${M.tallas.map(t => `<label><input type="radio" name="so" value="${t}"${t === M.sel ? ' checked' : ''}><b>${t}</b>${MES[t] > 1 ? `<small>${X.sol(alMes(t))} al mes</small>` : ''}<span>${X.sol(M.tp[t])}</span></label>`).join('')}</fieldset><div class="so-b"><button class="b" data-so-u>${boton()}</button><button class="b b2" data-asesor="cual" data-as-di="¿Cuál membresía me conviene?">¿Cuál me conviene?</button></div><p class="so-n">Se renueva sola con tu tarjeta. Para cancelarla, escríbenos antes de la fecha de cobro.</p>`;
const pon = t => { if (!MES[t]) return; M.sel = t; D.querySelectorAll('.tar-c').forEach(e => { e.textContent = t; }); D.querySelectorAll('[data-so-u]').forEach(e => { e.textContent = boton(); }); const r = D.querySelector(`.so input[value="${t}"]`); if (r) r.checked = true; };
D.addEventListener('change', e => { const r = e.target.closest?.('.so input'); if (r) return pon(r.value);
  const s = e.target.closest?.('[data-so-c]'); if (!s) return; const X = window.X, i = X.E.bolsa[+s.dataset.soC]; if (!i) return; i.t = s.value; i.s = MES[i.t]; pon(i.t); X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
D.addEventListener('click', e => { if (e.target.closest('[data-so-u]')) window.X.agrega('memb', 'u', M.sel, 1, D.querySelector('.po .tar')); });
/* ---------- en la bolsa y al pagar ---------- */
const enBolsa = (i, j) => i.id !== 'memb' ? '' : `<label class="su-l on"><span class="sr">Cada cuánto pagas</span><select data-so-c="${j}">${M.tallas.map(t => `<option${t === i.t ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
const luego = (l, corto) => { const i = l.find(x => x.s); if (!i) return ''; const v = M.tp[i.t]; return corto ? `<br>La membresía se renueva ${i.t.toLowerCase()} a ${S(v)}.` : `<div class="su-r"><span>Próximo cobro, ${fecha(i.s)}<b>${S(v)}</b></span><small>Se cobra solo con tu tarjeta. Para cancelar, escríbenos antes de esa fecha.</small></div>`; };
T.sus = { precio: v => v, MENOS: 0, de: (id, t) => id === 'memb' ? MES[t] || 0 : 0, enBolsa, luego, fecha, cada: 0, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. La membresía se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Cómo se renueva', h: '<p>Pagas una vez y entrenas. Cuando llega la fecha, la membresía se renueva sola y no haces cola en recepción.</p><h2>Cada cuánto</h2><p>Cada mes, cada 3 meses o cada 6. Mientras más largo, menos cuesta cada mes.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>Si quieres parar</h2><p>Escríbenos antes del día de cobro y la cancelamos. Lo que ya pagaste lo usas hasta que termine. No hay un mínimo de meses.</p>' };
/* ---------- la tarjeta con tu nombre: se escribe sola mientras llenas el pago ---------- */
const deja = l => l.find(i => i.id === 'memb'), viva = (el, X) => { window.OCHO.empieza(4); window.TARJA(el, X, { zona: el.parentElement }); };
T.viveG = (u, v, X) => {
  const m = deja(u.l), f = v.querySelector('form');
  if (f) { const n = f.querySelector('input'); nombre = n.value; if (!m) return; const c = D.createElement('div'); c.className = 'ta-c'; c.innerHTML = T.tarjeta({ nombre: X.esc(nombre), cada: m.t }); c.firstChild.classList.add('sola'); v.querySelector('.res').prepend(c); viva(c.firstChild, X); const p = c.querySelector('.tar-n'); X.oye(n, 'input', () => { nombre = n.value.trim(); p.textContent = nombre || 'Tu nombre'; }); return; }
  const c = v.querySelector('.ta-c .tar'); if (c) return viva(c, X);
  /* sin membresía: los ocho dan un salto y se quedan */
  const cv = v.querySelector('.ga canvas'); if (!cv) return; const HO = window.OCHO, g = cv.getContext('2d'); HO.empieza(4); let W = 0, H = 0, d = 1, t0 = 0, sucio = 1; const mide = () => { W = cv.clientWidth; H = cv.clientHeight; d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; sucio = 1; }; mide(); X.oye(window, 'resize', mide); const av = () => { sucio = 1; }; HO.oye.add(av); X.alSalir(() => HO.oye.delete(av));
  X.cuadro(t => { if (HO.van < 24) return; t0 ||= t; const p = Math.min(1, (t - t0) / 2600), k = 1 - (1 - p) ** 3; if (p >= 1 && !sucio) return; sucio = 0; const an = Math.min(W, (H - 10) / HO.SALTO * HO.ancho); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); g.fillRect(0, H - 6, W, 6); HO.pinta(g, (W - an) / 2, H - 6, an, an / HO.ancho, 4 + 128 * k); });
};
T.graciasH = (u, X) => { const m = deja(u.l); return m ? `<div class="ta-c">${T.tarjeta({ nombre: X.esc(nombre || 'Tu nombre'), cada: m.t }).replace('class="tar"', 'class="tar sola"')}</div>` : '<div class="ga"><canvas aria-hidden="true"></canvas></div>'; };
/* ---------- la ficha de la membresía ---------- */
const cuenta = t => t ? `${MES[t] > 1 ? `Sale a ${S(alMes(t))} al mes. ` : ''}Si te unes hoy, el próximo cobro es el ${fecha(MES[t])}.` : '';
T.extraP = p => p.id === 'memb' ? `<p class="eq" data-eq>${cuenta(p.sel)}</p>` : p.id === 'hex' ? '<p class="eq" data-eq>Las libras van marcadas; abajo te decimos cuántos kilos son.</p>' : '';
return { MES, mas, fecha, alMes, cuenta, pon, viva, M };
})();
