/* x-carro.js: el carro del visitante. Un formulario de tres listas (portada, hoja y páginas), el botón de arriba y lo que cambia cuando cambia el carro */
(() => {
const C = window.CARRO, T = window.TIENDA, D = document, op = (l, y) => l.map(v => `<option${v === y ? ' selected' : ''}>${v}</option>`).join('');
const listas = f => ['cm', 'cn', 'ca'].map(k => f.querySelector(`[data-${k}]`));
D.addEventListener('change', e => {
  const f = e.target.closest?.('[data-carro]'); if (!f) return; const [m, n, a] = listas(f);
  if (e.target === m) { if (m.value === 'otra') { m.value = f.dataset.m || C.ve.m; window.X.cierra(); window.HUGO?.A.abre('nocarro'); return; } n.innerHTML = op(C.modelos(m.value)); }
  if (e.target !== a) { const y = +a.value, l = C.anos(m.value, n.value); a.innerHTML = op(l, l.includes(y) ? y : l[0]); }
  f.dataset.m = m.value;
});
D.addEventListener('submit', e => {
  const f = e.target.closest?.('[data-carro]'); if (!f) return; e.preventDefault(); const [m, n, a] = listas(f), va = f.dataset.va; C.pon(m.value, n.value, a.value);
  if (va === 'portada') return window.PORTADA.recorre?.(); window.X.cierra(); if (va) window.X.ir(va); else window.X.avisa(`Listo: ${C.ve.t}`);
});
T.formCarro = (id, va, boton, clase = '') => `<form class="ca-f ${clase}" data-carro data-va="${va}">${C.campos(C.ve, id)}<button class="b"><span>${boton}</span></button></form>`;
T.garaje = (va = '') => {
  const X = window.X, h = X.$('#hoja'), c = C.elegido;
  h.innerHTML = `<header><h2>${c ? 'Tu carro' : '¿Cuál es tu carro?'}</h2><button data-cierra aria-label="Cerrar">${X.ico('x')}</button></header><div class="ga"><p>${c ? 'Cámbialo cuando quieras. Las medidas de toda la tienda cambian con él.' : 'Con la marca, el modelo y el año ya sabemos qué medidas lleva.'}</p>${T.formCarro('ga', va, c ? 'Usar este carro' : 'Ver lo que le queda')}${c ? `<dl class="ga-d">${T.ficha(c).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><a class="ga-a" href="#/c/tu-carro">Ver todo lo que le queda</a>` : ''}<button type="button" class="ga-a" data-asesor="nocarro">Mi carro no está en la lista</button></div>`;
  X.abre('hoja');
};
T.ficha = c => [['Focos', c.foco.toUpperCase()], ['Plumillas', c.pulg], ['Aceite', `${c.grado}${c.di ? ' diésel' : ''}, ${c.li} L`], ['Llantas', `${c.psi} PSI`]];
D.addEventListener('click', e => { const g = e.target.closest?.('[data-garaje]'); if (g) { e.preventDefault(); T.garaje(g.dataset.garaje); } });
/* el botón de arriba y el del menú dicen el carro */
const pinta = () => { const c = C.elegido; D.querySelectorAll('[data-gj]').forEach(s => { s.textContent = c ? `${c.n} ${c.y}` : 'Elige tu carro'; }); D.querySelectorAll('[data-gm]').forEach(s => { s.textContent = c ? `Tu carro: ${c.t}` : 'Elige tu carro'; }); };
D.addEventListener('carro', () => { pinta(); const r = location.hash; if (/^#\/(p|c)\//.test(r)) window.X.repinta(); });
T.siempre = pinta;
/* ficha: le queda o no le queda a tu carro */
T.extraP = (p, c) => {
  const s = C.de[p.id], X = window.X; if (!s) return ''; const m = C.elegido;
  if (!m) return `<div class="le"><p>¿Es la de tu carro?</p><button type="button" data-garaje>Dime cuál es</button></div>`;
  const k = s(m), si = k.includes(c.k), o = p.colores.find(x => x.k === k[0]), cu = { aceite: `Lleva ${m.li} litros con el filtro.`, plumilla: k.length > 1 ? `Piloto ${k[0]}″, copiloto ${k[1]}″.` : '' }[p.id] || '';
  return `<div class="le ${si ? 'si' : 'no'}">${si ? `<p>${X.ico('ok')}<b>Le queda a tu ${m.t}.</b> ${cu}</p>` : `<p><b>No es la de tu ${m.t}.</b> La tuya es ${o.n}.</p><a href="${X.url(p, o)}" data-otro>Ver ${o.n}</a>`}<button type="button" data-garaje>Cambiar de carro</button></div>`;
};
/* la página de tu carro: la tabla de medidas arriba */
T.sobreC = k => k !== 'tu-carro' ? '' : C.elegido ? `<dl class="tu">${T.ficha(C.elegido).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="tu-n">Medidas de la versión más común. Compara con tu manual antes de instalar. <button type="button" data-garaje>Cambiar de carro</button></p>` : `<div class="tu-f">${T.formCarro('tu', '#/c/tu-carro', 'Ver lo que le queda', 'fila')}</div>`;
})();
