/* x-suscribe.js: la gira. Con las tazas que tomas al dia sale que bolsa pedir y cuantos dias te dura; el cafe llega solo cada 1, 2 o 3 meses.
   El dibujo es una taza por cada dia hasta la proxima entrega: las que no alcanzan se quedan vacias. Aqui vive tambien la molienda */
window.GIRA = (() => {
const D = document, T = window.TIENDA, MOL = T.MOL, CADA = [1, 2, 3], MENOS = 10, MES = 30.4, POR = 8; let prend = 0, cada = 1, enSus = 0, tz = 2, dijo = 0, mol = 'prensa';
const precio = v => Math.round(v * (100 - MENOS) / 100);
/* el mismo dia del mes, n meses despues; si ese mes es mas corto, su ultimo dia */
const mas = n => { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth() + n, 1); d.setDate(Math.min(h.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
const fecha = (n, larga) => mas(n).toLocaleDateString('es-PE', { day: 'numeric', month: larga ? 'long' : 'short' }).replace('.', ''), meses = n => n === 1 ? 'cada mes' : `cada ${n} meses`;
const gramos = t => parseFloat(t) * (/kg/.test(t) ? 1000 : 1), dura = (t, n) => Math.floor(gramos(t) / (POR * n)), rinde = t => Math.floor(gramos(t) / POR), tazas = n => n === 1 ? '1 taza' : `${n} tazas`;
/* la bolsa que mejor calza: que no falte y que sobre poco */
const mejor = n => { let b = null; ['250 g', '500 g', '1 kg'].forEach(t => CADA.forEach(m => { const f = dura(t, n) - m * MES, c = Math.abs(f) + (m - 1) * 4 + (f < -1.5 ? 99 : 0); if (!b || c < b.c) b = { t, m, c }; })); return b; };
const dice = (n, t) => `Con <b>${tazas(n)}</b> al día, ${t} te duran <b>${dura(t, n)} días</b>.`;
const queda = (d, m) => { const f = Math.round(d - m * MES); return f < -2 ? [`Te quedarías ${-f} días sin café.`, 1] : f <= 4 ? ['Llega justo cuando se acaba.', 0] : f > 20 ? [`Te sobraría para ${f} días. Pide una bolsa más chica.`, 1] : [`Te sobra para ${f} días, por si hay visita.`, 0]; };
const TZ = '<svg viewBox="0 0 20 16"><path d="M2 2h12.500v6.500a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V2Z"/><path d="M14.500 4h1a2.500 2.500 0 0 1 0 5h-1.200" fill="none"/></svg>';
const dibujo = (d, m) => { const n = Math.round(m * MES), ll = Math.min(n, d); return `<div class="tzs m${m}" role="img" aria-label="Café para ${Math.min(d, n)} de los ${n} días">${Array.from({ length: n }, (_, i) => `<i${i < ll ? '' : ' class="no"'}>${TZ}</i>`).join('')}</div>`; };
const botones = () => `<div class="su-c" role="group" aria-label="Cada cuánto llega">${CADA.map(n => `<button type="button" data-sc="${n}" aria-pressed="false">${n === 1 ? '1 mes' : n + ' meses'}</button>`).join('')}</div>`;
const regla = () => `<div class="cuan" role="group" aria-label="Tazas al día"><span>¿Cuántas tomas al día?</span><div>${[1, 2, 3, 4].map(n => `<button type="button" data-tz="${n}" aria-pressed="${n === tz}" aria-label="${tazas(n)}">${n}${TZ}</button>`).join('')}</div></div>`;
const moler = () => `<div class="op mol"><p>Molienda: <b data-mn></b><a href="#/i/molienda">¿Cuál pido?</a></p><div class="ta">${MOL.map(([k, t]) => `<button type="button" data-mo="${k}" aria-pressed="${k === mol}">${t}</button>`).join('')}</div></div>`;
const bloque = p => !p.cafe ? '' : `${moler()}<div class="su" data-su-b>
  <div class="su-o" role="group" aria-label="Cómo lo compras"><button type="button" data-sm="0" aria-pressed="true"><b>Una vez</b><span data-s1></span></button><button type="button" data-sm="1" aria-pressed="false"><b>Suscripción</b><span data-s2></span><em>${MENOS}\u00a0% menos</em></button></div>
  <div class="su-a" inert><div>${regla()}<div class="su-k"><b>Te llega cada</b>${botones()}</div><div data-tzs></div><p class="su-n"><b data-sq></b> <span data-sn></span> <a href="#/i/suscripcion">Cómo funciona</a></p></div></div></div>`;
const nomM = () => MOL.find(m => m[0] === mol)[2];
function vive(p, c, v, X) {
  enSus = !!p.sus; X.alSalir(() => { enSus = 0; GIRA.pinta = null; }); const b = X.$('[data-su-b]', v), mo = X.$('.mol', v); if (!b) return; const { $, $$, sol } = X; let toco = 0;
  const h = location.hash, q0 = k => (new RegExp('[?&]' + k + '=([\\w.]+)').exec(h) || [])[1], s0 = q0('s'), z0 = +q0('tz'), m0 = q0('m'), t0 = q0('t'); if (s0) { prend = +s0 ? 1 : 0; if (+s0) cada = +s0; } if (z0) { tz = Math.min(4, Math.max(1, z0)); dijo = 1; } if (MOL.some(m => m[0] === m0)) mol = m0;
  const talla = () => $('[data-ta][aria-pressed=true]', v)?.dataset.ta || p.sel;
  const pinta = nace => { const t = talla(), v0 = p.tp[t], v1 = precio(v0), en = prend ? v1 : v0, d = dura(t, tz), [q, mal] = queda(d, cada); b.classList.toggle('on', !!prend); $('.su-a', b).inert = !prend; $$('[data-sm]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sm === prend)); $$('[data-sc]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.sc === cada)); $$('[data-tz]', b).forEach(x => x.setAttribute('aria-pressed', +x.dataset.tz === tz)); $$('[data-mo]', mo).forEach(x => x.setAttribute('aria-pressed', x.dataset.mo === mol)); $('[data-mn]', mo).textContent = nomM(); $('[data-s1]', b).textContent = sol(v0); $('[data-s2]', b).textContent = sol(v1);
    $$('[data-pv]', v).forEach(x => { if (x.textContent !== sol(en)) { x.textContent = sol(en); if (!nace) x.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 300); } });
    const pr = $('.pd-pr .pr', v), hh = prend ? `<b class="of">${sol(v1)}</b> <s>${sol(v0)}</s> <small>${meses(cada)}</small>` : sol(v0); if (pr.innerHTML !== hh) pr.innerHTML = hh;
    $('[data-tzs]', b).innerHTML = dibujo(d, cada); $('[data-sq]', b).textContent = q; $('[data-sq]', b).classList.toggle('mal', !!mal); $('[data-sn]', b).textContent = `La próxima llega el ${fecha(cada, 1)}, a ${sol(v1)}.`; };
  /* si aun no dijo cuantas toma, la regla arranca en lo que dura un mes la bolsa que eligio */
  const supone = () => { if (dijo || !prend) return; tz = Math.min(4, Math.max(1, Math.round(gramos(talla()) / (POR * MES)))); cada = 1; };
  const elige = () => { const x = mejor(tz); cada = x.m; if (talla() !== x.t) { toco = 1; $(`[data-ta="${x.t}"]`, v)?.click(); toco = 0; } pinta(); };
  mo.addEventListener('click', e => { const m = e.target.closest('[data-mo]'); if (m) { mol = m.dataset.mo; pinta(); } });
  b.addEventListener('click', e => { const s = e.target.closest('[data-sm]'), q = e.target.closest('[data-sc]'), z = e.target.closest('[data-tz]'); if (!s && !q && !z) return; if (z) { tz = +z.dataset.tz; dijo = 1; return elige(); } if (s) { prend = +s.dataset.sm; supone(); } else { cada = +q.dataset.sc; dijo = 1; } pinta();
    if (s && prend && innerWidth > 899) setTimeout(() => { const r = $('.pd-b', v).getBoundingClientRect(), f = r.bottom + 22 - innerHeight; if (f > 0) X.lenis ? X.lenis.scrollTo(scrollY + f, { duration: .7 }) : scrollBy({ top: f, behavior: 'smooth' }); }, 430); });
  T.alTalla = () => { if (!toco) { supone(); pinta(); } }; X.alSalir(() => { T.alTalla = null; });
  if (t0) { const t = p.tallas.find(x => gramos(x) === +t0); if (t && t !== talla()) { toco = 1; $(`[data-ta="${t}"]`, v)?.click(); toco = 0; } } else if (z0) elige(); else supone();
  pinta(1); GIRA.pinta = pinta;
}
/* en la bolsa: la molienda y cada cuanto llega se cambian ahi mismo */
const parte = t => { const i = (t || '').indexOf(', '); return i < 0 ? [t, ''] : [t.slice(0, i), t.slice(i + 2)]; };
const enBolsa = (i, j) => { const p = T.productos.find(x => x.id === i.id); if (!p?.cafe) return ''; const m = parte(i.t)[1]; return `<label class="su-l"><span class="sr">Molienda</span><select data-mb="${j}">${MOL.map(x => `<option value="${x[0]}"${x[2] === m ? ' selected' : ''}>${x[2][0].toUpperCase() + x[2].slice(1)}</option>`).join('')}</select></label><label class="su-l${i.s ? ' on' : ''}"><span class="sr">Cada cuánto llega</span><select data-su="${j}">${[0, ...CADA].map(n => `<option value="${n}"${(i.s || 0) === n ? ' selected' : ''}>${n ? meses(n).replace('cada', 'Cada') : 'Una sola vez'}</option>`).join('')}</select></label>`; };
/* lo que se cobra despues de hoy */
const luego = (l, corto) => { const X = window.X, g = {}; l.forEach(i => { if (i.s) g[i.s] = (g[i.s] || 0) + precio(X.pre(X.P[i.id], X.col(X.P[i.id], i.c), i.t)) * i.n; }); const k = Object.keys(g); if (!k.length) return '';
  return corto ? `<br>Después, ${k.map(n => `${X.sol(g[n])} ${meses(+n)}`).join(' y ')}.` : `<p class="su-r">${k.map(n => `<span>Próximo cobro, ${fecha(+n, 1)}<b>${X.sol(g[n])}</b></span>`).join('')}<small>Se cobra solo con tu tarjeta. Para pausar o cancelar, escríbenos.</small></p>`; };
T.extraP = bloque; T.viveP = vive; T.tallaB = i => parte(i.t)[0];
T.sus = { precio, MENOS, enBolsa, luego, fecha, get cada() { return enSus && prend ? cada : 0; }, pago: ['Tarjeta de crédito o débito', 'Mercado Pago. Con suscripción se paga siempre con tarjeta'] };
T.paginas.suscripcion = { t: 'La gira', h: `<p>Es la suscripción de Cargado. Tu café llega solo cada 1, 2 o 3 meses, molido como lo preparas, y cada bolsa cuesta ${MENOS}\u00a0% menos.</p><h2>El cobro</h2><p>La primera vez pagas con tarjeta en Mercado Pago. Después se cobra solo en cada fecha, siempre en soles.</p><h2>El envío</h2><p>Con cada cobro se crea un pedido nuevo y sale como cualquier otro.</p><h2>Si quieres parar</h2><p>Escríbenos y la pausamos o la cancelamos. No hay un mínimo de meses.</p><h2>Cuánto pedir</h2><table><tr><th>Tazas al día</th><th>Bolsa</th><th>Te dura</th></tr>${[1, 2, 3, 4].map(n => { const x = mejor(n); return `<tr><td>${n}</td><td>${x.t}</td><td>${dura(x.t, n)} días</td></tr>`; }).join('')}</table><p>Contamos ${POR} gramos por taza de 150 mililitros. Si te gusta más cargado, pide un poco más.</p>` };
D.addEventListener('change', e => { const s = e.target.closest?.('[data-su],[data-mb]'); if (!s) return; const X = window.X, B = X.E.bolsa, i = B[+(s.dataset.su ?? s.dataset.mb)]; if (!i) return; if (s.dataset.mb !== undefined) { i.t = `${parte(i.t)[0]}, ${MOL.find(m => m[0] === s.value)[2]}`; } else { const n = +s.value; n ? i.s = n : delete i.s; }
  const y = B.find(o => o !== i && o.id === i.id && o.c === i.c && o.t === i.t && (o.s || 0) === (i.s || 0)); if (y) { y.n += i.n; B.splice(B.indexOf(i), 1); } X.cambia(); if (location.hash === '#/pagar') X.repinta(); });
return { marca: n => { prend = n ? 1 : 0; if (n) cada = n; GIRA.pinta?.(); }, pinta: null, CADA, MENOS, get mol() { return mol; }, set mol(v) { mol = v; }, get tz() { return tz; }, set tz(v) { tz = v; dijo = 1; }, fecha, mas, meses, botones, precio, gramos, dura, rinde, mejor, dice, queda, dibujo, regla, tazas, TZ, nomM };
})();
