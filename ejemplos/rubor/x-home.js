/* x-home.js: lo que va despues de la pared pintada. El mosaico, las tres pieles que cambian de tono al bajar y la rutina que llega sola */
(() => {
'use strict';
const T = window.TIENDA, S = window.SUSCRIBE, TN = ['coral', 'canela', 'uva', 'rosa', 'fucsia', 'cereza'];
/* producto/color, foto, si el fondo es oscuro, si ocupa cuatro cuadros */
const MO = [['rubor/frambuesa', 'rubor-2', 1, 1], ['polvo/u', 'polvo-2', 0], ['brochas/u', 'brochas-1', 0], ['noche/u', 'noche-1', 1], ['brillo/rosa', 'brillo-2', 0], ['paleta/u', 'paleta-1', 0], ['crema/u', 'crema-1', 0], ['balsamo/u', 'balsamo-1', 0, 1], ['labial/uva', 'labial-uva', 0], ['desmaq/u', 'desmaq-1', 1]];
T.trasInicio = X => {
  const { P, sol, col, url, foto, ico, esc } = X, r = P.rutina;
  return `<section class="mos"><header><h2>Lo que más se llevan</h2><a href="#/c/todo">Ver todo</a></header><div class="mos-g">${MO.map(([a, f, o, g]) => { const [i, k] = a.split('/'), p = P[i], c = col(p, k); return `<article class="mo${g ? ' mo-g' : ''}${o ? ' mo-o' : ''}" data-id="${i}"><a href="${url(p, c)}" aria-label="${esc(X.nombre(p, c))}">${foto(f, g ? '50vw' : '(min-width:900px) 25vw, 50vw', X.nombre(p, c), 'loading="lazy" class="f1"')}</a><div class="mo-t"><h3>${p.n}</h3><span>${sol(p.precio)}</span></div><button data-rapida="${a}" aria-label="Agregar ${esc(X.nombre(p, c))}">${ico('mas')}</button></article>`; }).join('')}</div></section>
  <section class="tre" data-tre><div class="tre-f">${['a', 'b', 'c'].map((m, n) => `<div>${TN.map((_, i) => { const k = TN[(i + n * 2) % 6]; return `<img src="img/cara-${m}-${k}-${innerWidth > 1100 ? 'g' : 'm'}.webp" alt="${i ? '' : 'Modelo con labial ' + P.labial.colores.find(c => c.k === k).n.toLowerCase()}" loading="lazy" draggable="false" data-i="${i}"${i ? '' : ' class="on"'}>`; }).join('')}</div>`).join('')}</div>
    <div class="tre-t"><h2>¿Qué tono me va?</h2><p>Dile a Lila cómo es tu piel y te muestra dos tonos puestos en alguien parecido a ti.</p><button class="b b-c" data-asesor>Preguntarle a Lila</button></div></section>
  <section class="rut" data-rut><div class="rut-f"><a href="${url(r, r.colores[0])}">${foto('rutina-1', '(min-width:900px) 46vw, 100vw', r.n, 'loading="lazy"')}</a></div><div class="rut-t"><h2>La crema no se acaba</h2><p>Sérum, crema y protector. Tú dices cada cuánto y llegan solos, con ${S.MENOS} % menos.</p>${S.botones()}${S.anio('crema-1')}<p class="rut-p"><b>${sol(S.precio(r.precio))}</b> <s>${sol(r.precio)}</s> <span data-lp></span></p><div class="rut-b"><button class="b b-o" data-lsus>Suscribirme</button><a href="#/i/suscripcion">Cómo funciona</a></div></div></section>${X.beneficios()}`;
};
T.viveInicio = (v, X) => {
  const { $, $$, lim } = X, tr = $('[data-tre]', v), L = $$('.tre-f>div', tr).map(d => $$('img', d)); let ya = 0;
  /* las tres cambian de tono mientras la franja cruza la pantalla */
  X.cuadro(() => { const r = tr.getBoundingClientRect(), H = innerHeight; if (r.bottom < 0 || r.top > H) return; const p = lim((H * .82 - r.top) / (H * .82 + r.height * .55)), i = Math.min(5, Math.floor(p * 6)); if (i === ya) return; ya = i; L.forEach(l => l.forEach((m, j) => m.classList.toggle('on', j === i))); });
  const ll = $('[data-rut]', v); let n = 2; const pinta = () => { $$('[data-sc]', ll).forEach(b => b.setAttribute('aria-pressed', +b.dataset.sc === n)); S.pon(ll, n); $('[data-lp]', ll).textContent = `${S.meses(n)}. La próxima, el ${S.fecha(n, 1)}.`; }; pinta();
  ll.addEventListener('click', e => { const b = e.target.closest('[data-sc]'); if (b) { n = +b.dataset.sc; pinta(); } if (e.target.closest('[data-lsus]')) X.agrega('rutina', 'u', null, 1, $('.rut-f img', ll), 0, n); });
};
/* la ficha se pinta del tono elegido: un trazo real cruza detras del nombre, y abajo las tres pieles lo llevan puesto */
const v0 = T.viveP;
T.masP = (p, c) => p.id !== 'labial' ? '' : `<section class="pie3"><header><h2>${c.n} en tres pieles</h2><button class="b b-l" data-asesor>¿Y en la mía?</button></header><div>${['a', 'b', 'c'].map(m => window.X.foto(`cara-${m}-${c.k}`, '(min-width:900px) 33vw, 70vw', `Labial ${c.n.toLowerCase()} en otra piel`, 'loading="lazy"')).join('')}</div></section>`;
/* el nombre del producto nunca se sale de su columna: si no cabe, baja de cuerpo */
const cabe = (h, s) => { if (!h) return; h.style.fontSize = ''; const an = s.clientWidth || 1, al = h.scrollWidth; const r = document.createRange(); r.selectNodeContents(h); const w = Math.max(al, r.getBoundingClientRect().width + (parseFloat(getComputedStyle(h).paddingLeft) || 0) + (parseFloat(getComputedStyle(h).paddingRight) || 0)) + (parseFloat(getComputedStyle(h).marginLeft) || 0); if (w > an + 1) h.style.fontSize = Math.max(26, parseFloat(getComputedStyle(h).fontSize) * an / w * .985) + 'px'; };
T.viveP = (p, c, v, X) => {
  v0?.(p, c, v, X); X.R.style.setProperty('--fp', c.tono); X.R.style.setProperty('--tn', c.hex); T.brocha?.(c.hex === c.tono ? '#d3186f' : c.hex); X.alSalir(() => X.R.style.removeProperty('--fp'));
  const s = X.$('.pd-s', v), h = X.$('h1', s), lu = [1, 3, 5].reduce((t, i, n) => t + parseInt(c.hex.slice(i, i + 2), 16) / 255 * [.3, .59, .11][n], 0); if (!h || lu > .6) return cabe(h, s); h.classList.add('pin'); if (lu < .42) h.style.setProperty('--ht', '#fffaf5'); cabe(h, s); const cv = document.createElement('canvas'); cv.className = 'tra'; cv.setAttribute('aria-hidden', 'true'); h.append(cv); let ini = 0, fin = 0;
  PINTA.pidePunta().then(() => { if (!cv.isConnected) return; const k = Math.min(devicePixelRatio || 1, 1.5), w = cv.clientWidth, a = cv.clientHeight; cv.width = w * k; cv.height = a * k; const x = cv.getContext('2d'), t = PINTA.tine(c.hex, 1); X.cuadro(tt => { if (fin) return; if (!ini) ini = performance.now(); const q = X.quieto ? 1 : lim((performance.now() - ini - 160) / 760), e = 1 - (1 - q) ** 3; if (q >= 1) fin = 1; x.clearRect(0, 0, cv.width, cv.height); x.save(); x.beginPath(); x.rect(0, 0, cv.width * e, cv.height); x.clip(); x.drawImage(t, 0, 0, cv.width, cv.height); x.restore(); }); }).catch(() => {});
  function lim(n) { return Math.max(0, Math.min(1, n)); }
};
/* tres pasadas de labial cambian de pagina. El tono es el ultimo que miraste */
T.prende = X => {
  const { D, R } = X, L = [1, 2, 3].map(n => { const c = D.createElement('canvas'); c.className = 'bro bro-' + n; c.setAttribute('aria-hidden', 'true'); D.body.append(c); return c; }); let hx = '#ee4a35', w = 0;
  const pinta = () => PINTA.pidePunta().then(() => { const t = PINTA.tine(hx, 1); L.forEach(c => { const k = Math.min(1.25, devicePixelRatio || 1); c.width = Math.round(innerWidth * k); c.height = Math.round(innerHeight * .46 * k); c.getContext('2d').drawImage(t, 0, 0, c.width, c.height); }); }).catch(() => {});
  T.brocha = h => { if (h && h !== hx) { hx = h; pinta(); } }; w = innerWidth; pinta(); addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; pinta(); } });
  D.addEventListener('pointerover', e => { const a = e.target.closest?.('[data-c-hex],.to-p a'); if (a) T.brocha(a.style.getPropertyValue('--c').trim()); }, { passive: true });
};
/* listo: la palabra queda sin pintar dentro del trazo, como los tonos del inicio */
T.graciasH = () => '<div class="lis" aria-hidden="true"><canvas></canvas></div>';
T.viveG = (u, v, X) => {
  (u.l || []).filter(i => i.s).slice(0, 2).reverse().forEach(i => v.querySelector('.gra-p p')?.insertAdjacentHTML('afterend', `<p class="lis-s">Tu próxima ${X.esc(X.P[i.id].n.toLowerCase())} llega el <b>${SUSCRIBE.fecha(i.s, 1)}</b>.</p>`));
  const b = v.querySelector('.lis'); if (!b) return; const cv = b.querySelector('canvas'), it = (u.l || []).find(i => i.id === 'labial'), hx = it ? X.P.labial.colores.find(c => c.k === it.c).hex : '#ee4a35', w = b.clientWidth, h = b.clientHeight, k = Math.min(devicePixelRatio || 1, 2); cv.width = w * k; cv.height = h * k; const x = cv.getContext('2d'); let t0 = 0, id = 0; X.alSalir(() => cancelAnimationFrame(id));
  Promise.all([PINTA.pidePunta(), document.fonts.load('100px Shrik', 'Listo')]).then(() => { const t = PINTA.tine(hx, 1), va = n => { t0 ||= n; const q = X.quieto ? 1 : Math.min(1, Math.max(0, (n - t0 - 200) / 1150)), e = q * q * (3 - 2 * q); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.save(); x.beginPath(); x.rect(0, 0, cv.width * e, cv.height); x.clip(); x.drawImage(t, 0, 0, cv.width, cv.height); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#fffaf5'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `400 ${h * .74 * k}px Shrik`; x.fillText('Listo', cv.width / 2, cv.height * .72); x.restore(); if (q < 1 && cv.isConnected) id = requestAnimationFrame(va); }; id = requestAnimationFrame(va); }).catch(() => {});
};
})();
