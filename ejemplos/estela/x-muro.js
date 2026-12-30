/* x-muro.js: muro de perfumes. Al pasar el mouse (o al centro en celular) el frasco sale de su foto y sus notas salen de atras */
window.POP = (() => {
const { CAPAS, ANCLA } = DATOS;
/* donde cae cada ingrediente alrededor del frasco: x, y (fraccion de la losa), tamano (fraccion del lado corto), giro */
const S = [[-.36, -.20, .34, -16], [.36, -.26, .30, 18], [.37, .17, .34, -10], [-.37, .24, .28, 12], [.10, -.42, .20, 34], [-.16, -.44, .16, -30], [-.02, .40, .18, 20]];
/* el Twilly llena casi toda su foto: sus rosas van a los claros de la tela para que se vean enteras */
const SITIO = { twilly: [[.41, -.42, .36, 16], [-.36, -.25, .34, -78], [.44, .20, .32, 4], [-.33, -.56, .27, -62]] };
/* capa del frasco con el mismo encuadre que su foto */
const capa = f => { const c = CAPAS[f]; return c ? `<img class="pop-b" src="img/p-${f}.webp" alt="" aria-hidden="true" loading="lazy" draggable="false" style="--ox:${(ANCLA[f] || c)[0]}%;--oy:${(ANCLA[f] || c)[1]}%">` : ''; };
function brota(a, p, f, n = 5) {
  if (!a || a.dataset.br) return; a.dataset.br = 1; const c = CAPAS[f], cx = c[0], cy = c[1] - c[2] / 2, b = a.querySelector('.pop-b'), an = a.clientWidth / a.clientHeight, lado = an > 1 ? 'cqh' : 'cqw'; { const q = ANCLA[f] || c; a.style.setProperty('--ox', q[0] + '%'); a.style.setProperty('--oy', q[1] + '%'); }
  p.piezas.slice(0, n).forEach((q, i) => { const s = (SITIO[f] || S)[i], k = an > 1 ? 1 / an * 1.3 : 1, z = s[2] * (an > 1 ? 145 : 100), im = new Image(); im.alt = ''; im.className = 'pin'; im.draggable = false; im.src = `img/i-${q}.webp`; im.style.cssText = `width:${z.toFixed(1)}${lado};height:${z.toFixed(1)}${lado};--x0:${cx}cqw;--y0:${cy}cqh;--x:${(cx + s[0] * 100 * k).toFixed(1)}cqw;--y:${(cy + s[1] * 100).toFixed(1)}cqh;--r:${s[3]}deg;--i:${i}`; b.before(im); });
  void a.offsetWidth;
}
const prende = X => { if (X.tactil) return; X.D.addEventListener('pointerover', e => { const t = e.target.closest?.('.tj[data-id]'); if (t && !t.dataset.br) { t.dataset.br = 1; const p = X.P[t.dataset.id]; brota(t.querySelector('.pop'), p, t.dataset.f || p.k); } }, { passive: true }); };
return { capa, brota, prende };
})();

window.MURO = (() => {
/* losa: clave del perfume, zona, foto (si no es la suya), pocas o muchas piezas */
const L = [['twilly', 'tw'], ['lemale', 'lm'], ['opium', 'op'], ['gabrielle', 'ga', 'gabriellea'], ['scandal', 'sc'], ['drakkar', 'dr'], ['n5', 'nc', 'n5a'], ['ombre', 'om'], ['million', 'mi'], ['bloom', 'bl'], ['wind', 'wf'], ['bleu', 'be']];
const D = { lm: 1, op: 2, ga: 1, dr: 1, nc: 2, mi: 1, bl: 2, be: 1 }, GR = new Set(['tw', 'bl']), AN = new Set(['ga', 'nc']);
const html = X => `<section class="muro" aria-labelledby="mur-t"><header class="mur-h"><h2 id="mur-t" aria-label="Elige el tuyo">${['Elige', 'el tuyo'].map(t => `<span aria-hidden="true"><i>${t}</i></span>`).join(' ')}</h2><a class="b b2" href="#/c/todo">Ver los 17 perfumes</a></header>
  <div class="mur-c"><div class="mur-g">${L.map(([k, z, f]) => { const p = X.P[DATOS.idDe[k]], c = p.colores[0], g = GR.has(z), a = AN.has(z), fo = f || k; return `<article class="tj mt${g ? ' mt-g' : a ? ' mt-w' : ''}" data-id="${p.id}" data-c="u" data-f="${fo}" style="grid-area:${z};--d:${D[z] || 0};--tono:${c.tono};--luz:${p.luz}">
    <a class="mt-a" href="${X.url(p, c)}" aria-label="${X.esc(p.marca + ' ' + p.n)}, desde ${X.sol(p.precio)}"><span class="mt-f f1 pop">${X.foto(fo, g || a ? '(min-width:760px) 50vw, 100vw' : '(min-width:760px) 25vw, 50vw', '', 'class="pop-f" loading="lazy"')}${POP.capa(fo)}<span class="mt-s"></span></span>
      <span class="mt-t"><b>${p.marca}</b><strong>${p.n}</strong><span class="mt-n">${p.tres}</span>${precio(X, p)}</span></a>
    <button class="tj-mas" data-rapida="${p.id}/u" aria-label="Agregar ${X.esc(p.n)}">${X.ico('mas')}</button></article>`; }).join('')}</div></div></section>`;
const precio = (X, p) => `<span class="pr">${p.tp ? '<small>Desde</small> ' : ''}${X.sol(p.precio)}</span>`;
function vive(v, X) {
  const { $, $$, cuadro, alVer, aLaVista, lim, quieto, tactil } = X, m = $('.muro', v), T = $$('.mt', m), H = $('.mur-h', m); let si = false, viva = null, H0 = innerHeight;
  if (quieto) { m.classList.add('ya'); T.forEach(t => t.classList.add('ya')); } else { alVer(H, () => m.classList.add('ya')); alVer(T, t => { t.classList.add('ya'); }, { threshold: 0, rootMargin: '0px 0px 5% 0px' }); }
  const io = new IntersectionObserver(l => { si = l[l.length - 1].isIntersecting; }, { rootMargin: '80% 0px' }); io.observe(m); X.alSalir(() => io.disconnect());
  const caja = T.map(t => ({ t, f: $('.pop-f', t), b: $('.pop-b', t), y: 0, h: 0, ya: 9 })); const mide = () => { H0 = innerHeight; const s = scrollY; caja.forEach(c => { const r = c.t.getBoundingClientRect(); c.y = r.top + s; c.h = r.height; c.x = r.left + r.width / 2; }); }; mide(); X.oye(window, 'resize', mide); const ro = new ResizeObserver(mide); ro.observe(m); ro.observe(X.D.body); X.alSalir(() => ro.disconnect());
  /* bajando rapido la cortina no alcanza a abrirse: la foto se abre antes de entrar, para que nunca pase un recuadro vacio */
  let sA = scrollY, tA = performance.now(), vel = 0, faltan = quieto ? 0 : caja.length;
  const pronto = c => { if (c.t.classList.contains('ya')) { c.ok = 1; return; } c.ok = 1; c.t.style.setProperty('--dt', Math.round(lim(420 / vel, 60, 420)) + 'ms'); c.t.classList.add('ra', 'ya'); setTimeout(() => c.t.classList.remove('ra'), 700); };
  cuadro(() => { const n = performance.now(), dt = n - tA; if (dt > 50) { const d = Math.abs(scrollY - sA), w = Math.min(6, d / dt); vel = d > H0 * 1.2 ? 0 : w > vel ? w : vel + (w - vel) * .5; sA = scrollY; tA = n; }
    if (!si) return; const s = scrollY, mitad = s + H0 * .5; let cerca = null, dm = 1e9;
    if (faltan && vel > 1) { faltan = 0; for (const c of caja) if (!c.ok) { faltan++; if (c.y < s + H0 + vel * 300 && c.y + c.h > s - vel * 300) pronto(c); } }
    for (const c of caja) { const q = lim((c.y + c.h / 2 - mitad) / ((H0 + c.h) / 2), -1, 1); if (tactil) { const d = Math.abs(c.y + c.h / 2 - mitad - (c.x > innerWidth / 2 ? 60 : -60) * (c.t.matches('.mt-g,.mt-w') ? 0 : 1)); if (d < dm) { dm = d; cerca = c; } } if (Math.abs(q - c.ya) < .0015) continue; c.ya = q; c.t.style.setProperty('--q', q.toFixed(4)); }
    if (tactil && cerca && cerca.t !== viva && dm < H0 * .3 && !X.R.dataset.ir) { viva?.classList.remove('viva'); viva = cerca.t; POP.brota($('.pop', viva), X.P[viva.dataset.id], viva.dataset.f, 5); viva.classList.add('viva'); } });
}
return { html, vive };
})();
