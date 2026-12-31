/* x-caja.js: la portada termina en la caja. Eliges cuántas, cuáles y cada cuánto llegan, y el mármol se vuelve a llenar */
window.CAJON = (() => {
const T = window.TIENDA, NUM = { 6: 'Seis', 12: 'Doce', 20: 'Veinte' }, may = t => t[0].toUpperCase() + t.slice(1), CADA = [[0, 'Una sola vez'], [1, 'Cada mes'], [2, 'Cada 2 meses'], [3, 'Cada 3 meses'], [6, 'Cada 6 meses']];
const C = { k: 'variada', n: 12, s: 0, NUM, may };
const op = (g, v, si, h) => `<label><input type="radio" name="${g}" value="${v}"${si ? ' checked' : ''}><span>${h}</span></label>`;
C.html = () => `<div class="po-z"><h2 data-cz="t"></h2>
  <fieldset class="cz-n"><legend>Cuántas</legend><div>${T.TAM.map(n => op('cz-n', n, n === C.n, n)).join('')}</div></fieldset>
  <fieldset class="cz-s"><legend>Cuáles</legend><div>${Object.entries(T.SUR).map(([k, s]) => op('cz-s', k, k === C.k, `<b>${may(s[0])}</b><small>${s[1]}</small>`)).join('')}</div></fieldset>
  <label class="cz-c"><span>Cada cuánto</span><select>${CADA.map(([n, t]) => `<option value="${n}"${n === C.s ? ' selected' : ''}>${t}${n ? `, ${T.sus.MENOS} % menos` : ''}</option>`).join('')}</select></label>
  <div class="cz-p"><p><span><b data-cz="v"></b> <s data-cz="a"></s></span><small data-cz="u"></small></p><button type="button" class="b" data-cz-ag>Agregar la caja</button></div>
  <a class="cz-u" data-cz="e" href="#/p/caja/variada">Elegir una por una</a></div><span class="po-n" aria-hidden="true"></span>`;
C.vive = (s, X, cb) => {
  const z = X.$('.po-z', s), q = n => X.$(`[data-cz="${n}"]`, z);
  const pinta = () => { const t = T.NT(C.n), v = T.cajaP(T.dentro(C.k, t)), p = C.s ? T.sus.precio(v) : v; q('t').textContent = `${NUM[C.n]} almuerzos en una caja.`; q('v').textContent = X.sol(p); q('a').textContent = C.s ? X.sol(v) : ''; q('u').textContent = `${X.sol(Math.round(p / C.n * 100) / 100)} por bandeja`; q('e').href = `#/p/caja/${C.k}`; };
  X.oye(z, 'change', e => { const i = e.target; if (i.name === 'cz-n') C.n = +i.value; else if (i.name === 'cz-s') C.k = i.value; else C.s = +i.value; pinta(); if (i.name) cb(T.dentro(C.k, T.NT(C.n))); });
  X.oye(X.$('[data-cz-ag]', z), 'click', () => X.agrega('caja', C.k, T.NT(C.n), 1, z, 0, C.s));
  pinta();
};
return C;
})();
