/* x-pase.js: el pase de clases, por un mes o con suscripcion. Muestra las ocho fechas que te tocan y cuando se renueva */
window.PASE = (() => {
const D = document, T = window.TIENDA, MENOS = 10; let prend = 0, enPase = 0;
const precio = v => Math.round(v * (100 - MENOS) / 100);
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const larga = d => d.toLocaleDateString('es-PE', { day: 'numeric', month: 'long' }), corta = d => d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' }).replace('.', '');
const FER = ['01-01', '05-01', '06-29', '07-28', '07-29', '08-30', '10-08', '11-01', '12-08', '12-25'];
const ocho = () => { const l = [], d = new Date(); while (l.length < 8) { d.setDate(d.getDate() + 1); if ([2, 4].includes(d.getDay()) && !FER.includes(String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))) l.push(new Date(d)); } return l; };
const bloque = p => p.id !== 'pase' ? '' : `<div class="su" data-su-b><div class="su-o" role="group" aria-label="Cómo lo compras"><button type="button" data-sm="0" aria-pressed="true"><b>Solo un mes</b><span>${window.X.sol(p.precio)}</span></button><button type="button" data-sm="1" aria-pressed="false"><b>Suscripción</b><span>${window.X.sol(precio(p.precio))} cada mes</span><em>${MENOS} % menos</em></button></div>
  <div class="su-f" aria-label="Tus ocho clases">${ocho().map((d, i) => `<span style="--i:${i}"><small>${d.getDay() === 2 ? 'mar' : 'jue'}</small><b>${d.getDate()}</b><small>${corta(d).split(' ').pop()}</small></span>`).join('')}<span class="su-m" style="--i:8"><small>se renueva</small><b>${mas(1).getDate()}</b><small>${corta(mas(1)).split(' ').pop()}</small></span></div>
  <p class="su-n" data-sn></p></div>`;
function vive(p, c, v, X) {
  enPase = p.id === 'pase'; X.alSalir(() => { enPase = 0; PASE.pinta = null; }); const b = X.$('[data-su-b]', v); if (!b) return; const { $, $$, sol } = X; if (/[?&]s=1/.test(location.hash)) prend = 1;
  const pinta = nace => { const v0 = p.precio, v1 = precio(v0), en = prend ? v1 : v0; b.classList.toggle('on', !!prend); $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 300); } });
    const pr = $('.pd-pr .pr', v), h = prend ? `<b class="of">${sol(v1)}</b> <s>${sol(v0)}</s> <small>cada mes</small>` : sol(v0); if (pr.innerHTML !== h) pr.innerHTML = h; $('[data-sn]', b).innerHTML = prend ? `Se cobra solo el ${mas(1).getDate()} de cada mes, con tu tarjeta. <a href="#/i/suscripcion">Cómo funciona</a>` : 'Ocho clases desde mañana. Al terminar el mes, no se renueva.'; };
  b.addEventListener('click', e => { const m = e.target.closest('[data-sm]'); if (m) { prend = +m.dataset.sm; pinta(); } }); pinta(1); PASE.pinta = pinta;
}
const enBolsa = (i, j) => i.id !== 'pase' ? '' : `<label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cómo lo compras</span><select data-su="${j}"><option value="0"${i.s ? '' : ' selected'}>Solo un mes</option><option value="1"${i.s ? ' selected' : ''}>Cada mes</option></select></label>`;
const luego = (l, corto) => { const X = window.X, s = l.reduce((a, i) => a + (i.s ? precio(X.P[i.id].precio) * i.n : 0), 0); if (!s) return ''; return corto ? `<br>Después, ${X.sol(s)} cada mes.` : `<p class="su-r"><span>Próximo cobro, ${larga(mas(1))}<b>${X.sol(s)}</b></span><small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></p>`; };
T.extraP = bloque; T.viveP = vive;
T.sus = { precio, menos: MENOS, enBolsa, luego, fecha: n => corta(mas(n)), get cada() { return enPase && prend ? 1 : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'Suscripción', h: `<p>El pase de clases se puede comprar por un mes o con suscripción. Con suscripción cuesta ${MENOS} % menos y se renueva solo.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo cada mes, siempre en soles.</p><h2>Tus clases</h2><p>Con cada cobro se crea un pase nuevo de ocho clases y te llega al correo.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p>` };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-su]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+s.dataset.su], n = +s.value; if (!i) return; n ? i.s = 1 : delete i.s; const y = B.find(o => o !== i && o.id === i.id && (o.s || 0) === n); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
return { marca: n => { prend = n ? 1 : 0; PASE.pinta?.(); }, pinta: null, MENOS };
})();
