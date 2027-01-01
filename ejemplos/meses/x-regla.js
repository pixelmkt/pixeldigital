/* La regla: una cinta métrica se acomoda bajo el bebé de la portada y lo mide según sus meses (medianas de la OMS). Lo que se escoge aquí vale en toda la tienda. */
window.REGLA = (() => {
const T = window.TIENDA, D = document, M = T.MES, lim = (x, a, b) => Math.min(b, Math.max(a, x)), $ = s => D.querySelector(s);
const CAB = [.232, .893], GIR = [.1295, .9133]; // coronilla y talón: en la foto de la portada (alto) y en el recorte acostado del celular (ancho)
const DE = [[1, ['panal', 'kimono', 'envol', 'hombro']], [3, ['panal', 'punto', 'saco', 'muse']], [6, ['panal', 'punto', 'saco', 'banda']], [9, ['panal', 'punto', 'babero', 'saco/elefantes']], [12, ['panal', 'punto', 'reja', 'babero/azul']], [18, ['panal', 'bota', 'saco/buhos', 'babero/celeste']], [24, ['panal', 'lona', 'cruz', 'reja']]];
const ini = () => T.edad() ?? 5, lista = m => DE.find(x => m <= x[0])[1];
const NB = '\u00a0', dice = m => T.dice(m).replace(' ', m ? NB : ' ');
const ropa = t => t === 'RN' ? 'de recién nacido' : 'de ' + t.replace('–', ' a ') + NB + 'meses';
const frase = m => { const x = T.medida(m); return [`Le toca ropa ${ropa(x.ropa)} y pañal${NB}${x.panal}.`, `${m === 0 ? 'Al nacer' : m === 1 ? 'Al mes' : 'A los ' + dice(m)} suele medir unos ${x.cm}${NB}cm y pesar unos ${x.kg}${NB}kg.`]; };
const todo = m => m ? `Ver todo para ${dice(m)}` : 'Ver todo para recién nacido';
const cartas = (X, m) => lista(m).map(r => { const [id, k] = r.split('/'), p = X.P[id]; return X.tarjeta(p, k ? X.col(p, k) : p.colores[0], { tam: '(min-width:900px) 23vw, 48vw', sinMu: 1 }); }).join('');
const html = X => { const m = ini(), f = frase(m), x = T.medida(m); return `<section class="rg" id="regla" aria-labelledby="rg-t">
<figure class="rg-f"><img src="img/rg-bebe-m.webp" srcset="img/rg-bebe-m.webp 900w, img/rg-bebe-g.webp 1800w" sizes="100vw" width="1800" height="1140" alt="Bebé acostado sobre una cama, con gorro y conjunto de punto" decoding="async"></figure>
<div class="rg-t"><div class="rg-c" aria-hidden="true"><canvas></canvas><b data-rg-h>${x.cm}${NB}cm</b></div>
<div class="rg-k"><div class="rg-q"><div class="rg-e"><h2 id="rg-t"><label for="rg-m">¿Cuántos meses tiene?</label></h2><output for="rg-m" data-rg-o>${dice(m)}</output></div>
<div class="rg-s"><button type="button" data-rg="-1" aria-label="Menos meses">${X.ico('menos')}</button><div><input id="rg-m" type="range" min="0" max="${M.length - 1}" step="1" value="${M.indexOf(m)}" aria-valuetext="${T.dice(m)}"><ol aria-hidden="true">${M.map((n, i) => `<li${[0, 3, 6, 9, 12, 18, 24].includes(n) ? '' : ' class="no"'} style="--i:${i / (M.length - 1)}">${n}</li>`).join('')}</ol></div><button type="button" data-rg="1" aria-label="Más meses">${X.ico('mas')}</button></div></div>
<div class="rg-x"><div aria-live="polite"><p class="rg-a" data-rg-a>${f[0]}</p><p class="rg-b" data-rg-b>${f[1]}</p></div><p class="rg-l"><a href="#/i/guia">Medianas de la OMS, niñas y niños</a><button type="button" data-asesor="mide" data-as-di="Mide o pesa distinto">¿Mide o pesa distinto?</button></p></div></div></div>
<div class="rg-p"><div class="rej" data-rg-p>${cartas(X, m)}</div><a class="b b2" data-rg-v href="#/c/m${m}">${todo(m)}</a></div></section>`; };

let vivo = null;
/* lo que la regla tapa de la portada cuando sube; lo pide la cámara para dejarle sitio */
const alto = () => { const t = $('.rg .rg-t'); return t ? Math.min(t.offsetHeight, innerHeight * .46) : 0; };
const acomoda = h => { const s = $('.rg'); if (!s) return; s.style.marginTop = h ? -h + 'px' : ''; s.classList.toggle('ver', innerWidth <= innerHeight * 1.05); vivo?.mide(); };
const ve = () => { const s = $('.rg'), X = window.X; if (!s) return X.ir('#/');
  const c = $('.cab')?.offsetHeight || 0, r = $('.rg .rg-t').getBoundingClientRect(), a = s.classList.contains('ver'), y = scrollY + (a ? $('.rg-f').getBoundingClientRect().top - c : Math.max(r.bottom - innerHeight, r.top - innerHeight * .62)), ya = () => $('#rg-m')?.focus({ preventScroll: true });
  if (X.quieto || matchMedia('(prefers-reduced-motion:reduce)').matches) { scrollTo(0, y); ya(); } else if (X.lenis) X.lenis.scrollTo(y, { duration: 2.2, easing: u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u), onComplete: ya }); else { scrollTo({ top: y, behavior: 'smooth' }); setTimeout(ya, 900); } };

const vive = (v, X) => {
  const s = X.$('.rg', v), cv = X.$('canvas', s), cx = cv.getContext('2d'), caj = X.$('.rg-c', s), h = X.$('[data-rg-h]', s), en = X.$('#rg-m', s), C = getComputedStyle(D.documentElement), TI = C.getPropertyValue('--tinta').trim(), FU = C.getPropertyValue('--ft').trim() || 'sans-serif';
  let W = 0, H = 0, DP = 1, x0 = 0, x1 = 1, m = ini(), meta = T.OMS[m][0], cm = meta, sucio = 1, dentro = true, dig = 0, visto = 0;
  const mide = () => { W = caj.clientWidth; H = caj.clientHeight; if (!W) return; DP = Math.min(devicePixelRatio || 1, 3); cv.width = Math.round(W * DP); cv.height = Math.round(H * DP);
    if (s.classList.contains('ver')) { x0 = W * GIR[0]; x1 = W * GIR[1]; } else if (window.PO?.punto) { x0 = window.PO.punto(.5, CAB[0])[0]; x1 = window.PO.punto(.5, CAB[1])[0]; } else { x0 = W * .23; x1 = W * .89; } sucio = 1; };
  const pinta = () => { const px = (x1 - x0) / cm, ch = W < 700; cx.setTransform(DP, 0, 0, DP, 0, 0); cx.clearRect(0, 0, W, H); cx.fillStyle = TI; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic'; cx.font = `520 ${ch ? 17 : 21}px ${FU}`;
    for (let c = 0; c < 130; c++) { const x = x0 + c * px; if (x > W + 30) break; const d = c % 10 ? c % 5 ? 0 : 1 : 2, a = (d ? 1 : lim((px - 2.9) / 2.2, 0, 1)) * (c > cm + .3 ? .34 : 1); if (a < .02) continue;
      cx.globalAlpha = a; const g = d ? 1.8 : 1.2; cx.fillRect(x - g / 2, 0, g, H * [.17, .27, .38][d]); if (d === 2 && Math.abs(x - x1) > (ch ? 34 : 50)) cx.fillText(c, x, H * .38 + (ch ? 19 : 25)); }
    cx.globalAlpha = 1; h.style.transform = `translate3d(${x1.toFixed(1)}px,0,0)`; const t = Math.round(cm) + NB + 'cm'; if (h.textContent !== t) h.textContent = t; h.style.setProperty('--co', Math.min(0, W - 10 - h.offsetWidth / 2 - x1).toFixed(1) + 'px'); };
  const cambia = () => { const g = X.$('[data-rg-p]', s); if (!g?.isConnected) return; const q = cartas(X, m); if (g.dataset.m === String(m)) return; g.dataset.m = m; if (!visto) { visto = 1; return; } g.innerHTML = q; if (!X.quieto) g.animate?.([{ opacity: .15 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' }); };
  const pon = (n, guarda) => { m = n; meta = T.OMS[m][0]; sucio = 1; const f = frase(m), i = M.indexOf(m), vv = X.$('[data-rg-v]', s); if (+en.value !== i) en.value = i; en.setAttribute('aria-valuetext', T.dice(m)); en.style.setProperty('--p', i / (M.length - 1));
    X.$('[data-rg-o]', s).textContent = dice(m); X.$('[data-rg-a]', s).textContent = f[0]; X.$('[data-rg-b]', s).textContent = f[1]; X.$$('[data-rg]', s).forEach(b => { b.disabled = +b.dataset.rg < 0 ? !i : i === M.length - 1; }); vv.href = '#/c/m' + m; vv.textContent = todo(m);
    if (guarda) T.ponEdad(m); clearTimeout(dig); if (visto) dig = setTimeout(cambia, 160); else cambia(); };
  en.addEventListener('input', () => pon(M[+en.value], 1)); s.addEventListener('click', e => { const b = e.target.closest('[data-rg]'); if (b) pon(M[lim(M.indexOf(m) + +b.dataset.rg, 0, M.length - 1)], 1); });
  const ed = e => { if (e.detail !== null && e.detail !== m) pon(e.detail); }; D.addEventListener('edad', ed); X.alSalir(() => { D.removeEventListener('edad', ed); clearTimeout(dig); vivo = null; });
  X.aLaVista(s, d => { dentro = d; sucio = 1; }, '40px');
  X.cuadro((t, dt) => { if (window.FILMA_R) sucio = 1; if (!dentro || (!sucio && Math.abs(meta - cm) < .01)) return; const q = meta - cm; cm = Math.abs(q) < .02 || X.quieto ? meta : cm + q * (1 - Math.exp(-(dt || .016) * 7)); sucio = 0; pinta(); });
  const ob = window.ResizeObserver && new ResizeObserver(() => { if (caj.clientWidth !== W || caj.clientHeight !== H) mide(); }); ob?.observe(caj); X.alSalir(() => ob?.disconnect());
  vivo = { mide, pon, get m() { return m; } }; pon(m); window.PO?.mide(); mide(); D.fonts?.ready.then(() => { sucio = 1; });
};
return { html, vive, ve, alto, acomoda, frase, lista, todo, dice, get vivo() { return vivo; } };
})();
