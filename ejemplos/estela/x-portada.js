/* x-portada.js: un perfume se convierte en el siguiente. Capas: foto viva, nombre gigante, frasco recortado, humo filmado */
window.PORTADA = (() => {
const M = [
  { k: 'valentino', a: 'Born in', b: 'Roma', ref: 'valentino-born-in-roma/u', marca: 'Valentino Uomo', tipo: 'Eau de toilette, 100 ml', p: 489, nota: 'Hoja de violeta, jengibre y cedro', caja: [.39427, .19537, .22917, .66852], nx: [0.4221, 0.5966], cx: [0.4656, 0.5458], top: 0.2, y: .43, tx: '#ffe3c4', ac: '#f2a65e', hu: '#d97a45', n: .5 },
  { k: 'acqua', a: 'Acqua di', b: 'Giò', ref: 'acqua-di-gio-profondo/u', marca: 'Giorgio Armani', tipo: 'Profondo, eau de parfum, 100 ml', p: 519, nota: 'Notas marinas y mandarina verde', caja: [.41094, .20648, .17813, .64815], nx: [0.4156, 0.5854], cx: [0.4589, 0.5391], top: 0.2102, y: .46, tx: '#ffffff', ac: '#bfe6ff', hu: '#9fd4ff', n: 0 },
  { k: 'crystal', a: 'Bright', b: 'Crystal', ref: 'versace-bright-crystal/u', marca: 'Versace', tipo: 'Eau de toilette, 90 ml', p: 379, nota: 'Yuzu, granada y acorde de hielo', caja: [.35625, .25648, .2875, .56852], nx: [0.3859, 0.6172], cx: [0.3995, 0.5953], top: 0.2602, y: .53, tx: '#fff1ee', ac: '#ffd3cb', hu: '#ffc9c0', n: 0 },
  { k: 'cedrat', a: 'Cedrat', b: 'Boise', ref: 'mancera-cedrat-boise/u', marca: 'Mancera', tipo: 'Eau de parfum, 120 ml', p: 459, nota: 'Cítricos de Sicilia y grosella negra', caja: [.41979, .17593, .1599, .66852], nx: [0.4234, 0.576], cx: [0.463, 0.5333], top: 0.1796, y: .46, tx: '#f6edc9', ac: '#e9c73b', hu: '#6f7a72', n: .34 },
  { k: 'eros', a: 'Eros', b: 'Flame', ref: 'versace-eros-flame/u', marca: 'Versace', tipo: 'Eau de parfum, 100 ml', p: 429, nota: 'Limón italiano, mandarina y pimienta negra', caja: [.3776, .22685, .24479, .62778], nx: [0.3802, 0.6193], cx: [0.4609, 0.5333], top: 0.2306, y: .47, tx: '#fff0d2', ac: '#ffcf6b', hu: '#e0a24a', n: .3 }
];
/* marco: tamano y lugar de la foto. En celular y en tableta de pie se recoge hacia arriba para que el frasco entre entero, entre el nombre y los botones: nada le queda encima */
const PIE = Math.max(...M.map(m => m.caja[1] + m.caja[3])), ANCHO = Math.max(...M.map(m => m.caja[2])) * 16 / 9;
function marco(por) {
  const w = por.clientWidth, h = por.clientHeight, cel = w < h * .95 || (w < 760 && w < h * 1.2); let ph = Math.max(w * .5625, h), oy = 0;
  if (cel) { const piso = h - por.querySelector('.por-i').offsetHeight - 12; let baja = Math.min(h * .045, 44); ph = Math.max(Math.min((piso - baja) / PIE, (w - 12) / ANCHO), w * .5625); baja += Math.max(0, piso - baja - PIE * ph) * .6; oy = baja + ph / 2 - h / 2; }
  const pw = ph * 16 / 9; por.classList.toggle('cel', cel); por.style.setProperty('--pw', pw.toFixed(2) + 'px'); por.style.setProperty('--oy', oy.toFixed(2) + 'px'); return { w, h, cel, pw, ph, oy };
}
const bruma = (por, m) => por.classList.contains('cel') ? Math.max(m.n, .42) : m.n;
const V = 'v/', sig = i => (i + 1) % M.length, letras = t => [...t].map(c => `<i>${c === ' ' ? '&nbsp;' : c}</i>`).join('');
/* ritmo de cada cambio: velocidad, cuando se va el frasco viejo, cuando ya esta el nuevo y cuando entra el nombre (segundos del video) */
const R = [{ r: 1.22, s: .5, c: 3.45, t: 3.3 }, { r: 1.08, s: .38, c: 2.72, t: 2.6 }, { r: .86, s: .1, c: 2.45, t: 1.75 }, { r: 1.05, s: .36, c: 2.95, t: 2.55 }, { r: 1, s: .2, c: 2.95, t: 2.2 }];
const capas = () => ({
  fondo: `<div class="por-e por-f"><img class="por-p" src="img/e-valentino.webp" alt="">${M.map((m, i) => `<video class="por-v" data-i="${i}" muted playsinline loop preload="${i ? 'none' : 'auto'}" src="${V}vivo-${m.k}.mp4"></video>`).join('')}${M.map((m, i) => `<video class="por-t" data-i="${i}" muted playsinline preload="none" src="${V}${m.k}-${M[sig(i)].k}.mp4"></video>`).join('')}</div>`,
  nombre: `<h1 class="por-n" aria-label="${M[0].a} ${M[0].b}"><span class="na" aria-hidden="true"></span><span class="nb" aria-hidden="true"></span></h1>`,
  frascos: `<div class="por-e por-c">${M.map((m, i) => `<img class="por-r" data-i="${i}" src="img/r-${m.k}.webp" alt="" style="left:${m.caja[0] * 100}%;top:${m.caja[1] * 100}%;width:${m.caja[2] * 100}%">`).join('')}</div>`,
  niebla: `<div class="por-e por-h"><video muted playsinline loop preload="none" src="${V}niebla.mp4"></video><i></i></div>`,
  humo: `<div class="por-e por-s"><video muted playsinline preload="none" src="${V}humo.mp4"></video><i></i></div>`,
  ui: `<div class="por-i"><div class="por-d"><p class="por-m"><span></span></p><p class="por-o"><span></span></p><p class="por-x"><span></span></p><div class="por-b"><button class="b" data-pag>Agregar a la bolsa</button><a class="b b2" data-pve href="#/">Ver el perfume</a></div></div>
    <div class="por-g"><p class="por-y"><span></span></p><div class="por-l" role="group" aria-label="Elige un perfume">${M.map((m, i) => `<button data-pi="${i}" aria-label="${m.a} ${m.b}"><img src="img/m-${m.k}.webp" alt=""><u></u></button>`).join('')}</div></div></div>`
});
function vive(v, X) {
  const { $, $$, sol, cuadro, oye, alSalir, quieto } = X, por = $('.por', v), E = $('.por-f', por), vi = $$('.por-v', por), tr = $$('.por-t', por), re = $$('.por-r', por), na = $('.na', por), nb = $('.nb', por), hum = $('.por-h', por), sal = $('.por-s', por);
  let i = 0, ocupa = 0, ve = true, fin = 0, apura = 0; const HOLD = 2200, api = { quieta: 0, alQuedar: null, get i() { return i; }, get ocupa() { return ocupa; }, get x() { return x; }, get y() { return y; } };
  /* mudo: el celular no deja correr videos (ahorro de bateria). Los cambios se hacen fundiendo un frasco en el otro */
  let mudo = 0; const hn = $('video', hum), hs = $('video', sal), pl = $('.por-p', por), sin = e => { if (e && e.name === 'NotAllowedError') mudo = 1; };
  const toca = x => { const p = x.play(); return p && p.catch ? p.catch(sin) : p; };
  /* los videos se piden en el orden en que se usan: el frasco que se ve, el cambio que sigue, la niebla, el humo y el frasco que llega. En pantallas tactiles hay que tocarlos un instante para que carguen */
  const pide = (y, queda) => { if (!y.dataset.ya) { y.dataset.ya = 1; if (y.preload !== 'auto') { y.preload = 'auto'; y.load(); } if (X.tactil && !queda) { const p = y.play(); p && p.then(() => { if (y !== vi[i] && !(ocupa && (y === tr[i] || y === hs))) { y.pause(); y.currentTime = 0; } }).catch(sin); } } return y; };
  /* lleno: ya bajo entero. «canplaythrough» promete de mas y el video se traba a la mitad */
  const lleno = y => { const b = y.buffered; return y.duration > 0 && b.length > 0 && b.end(b.length - 1) >= y.duration - .15; }, listo = y => lleno(y) || (y.readyState > 3 && y.networkState === 1);
  const luego = (y, ms, f) => { const t0 = performance.now(), g = () => { if (!por.isConnected) return; if (mudo || lleno(y) || performance.now() - t0 > ms) return f(); setTimeout(g, 120); }; g(); };
  const plato = k => { const m = new Image(); m.src = `img/e-${M[k].k}.webp`; return m; };
  const cola = j => { const c = sig(j); luego(pide(vi[j], 1), 3000, () => luego(pide(tr[j]), 9000, () => { pide(hn, 1); if (ve) toca(hn); pide(hs); $$('.por-k video', por).forEach(y => pide(y)); M.forEach((_, k) => plato(k)); luego(pide(vi[c]), 5000, () => pide(tr[c])); })); };
  /* tamano y lugar del nombre: en laptop cada mitad se mete detras del frasco; en celular la segunda linea se abre para dejar pasar la tapa */
  function mide() {
    const m = M[i], { w, h, cel, pw: W, ph: H, oy } = marco(por), X0 = f => w / 2 + (f - .5) * W, Y0 = f => h / 2 + oy + (f - .5) * H, la = $$('i', na), lb = $$('i', nb);
    if (!la.length) return;
    na.style.cssText = nb.style.cssText = 'font-size:100px'; lb.forEach(l => { l.style.marginLeft = ''; });
    const A = na.scrollWidth, B = nb.scrollWidth, an = lb.map(l => l.offsetWidth), suma = l => l.reduce((a, b) => a + b, 0);
    if (cel) {
      const [cl, cr] = m.cx.map(X0), y = Y0(m.top);
      if (cr - cl < w * .42) {
        const T = suma(an); let mej = 0, k = 1, ac = 0;
        for (let q = 1; q < an.length; q++) { ac += an[q - 1]; const z = Math.min((cl - 8) / ac, (w - 10 - cr) / (T - ac)); if (z > mej) { mej = z; k = q; } }
        const s = Math.min(mej * 100, (w - 26) / A * 100, h * .17, (y - 50) / .80), iz = suma(an.slice(0, k)) * s / 100;
        nb.style.cssText = `font-size:${s}px;left:${cl - iz - 2}px;top:${y + s * .37}px;transform:translateY(-50%)`; lb[k].style.marginLeft = (cr - cl + 6) + 'px';
        na.style.cssText = `font-size:${s}px;left:50%;top:${y - s * .43}px;transform:translate(-50%,-50%)`;
      } else {
        const s = Math.min((w - 26) / Math.max(A, B) * 100, h * .155, (y - 50) / 1.22);
        nb.style.cssText = `font-size:${s}px;left:50%;top:${y - s * .06}px;transform:translate(-50%,-50%)`; na.style.cssText = `font-size:${s}px;left:50%;top:${y - s * .88}px;transform:translate(-50%,-50%)`;
      }
      return;
    }
    const oa = la[la.length - 1].offsetWidth * .42, ob = an[0] * .3, xl = X0(m.nx[0]), xr = X0(m.nx[1]), g = w * .034;
    const s = Math.min((xl - g) / (A - oa) * 100, (w - g - xr) / (B - ob) * 100, h * .34), y = Y0(m.y);
    na.style.cssText = `font-size:${s}px;right:${w - xl - oa * s / 100}px;top:${y}px;transform:translateY(-50%)`;
    nb.style.cssText = `font-size:${s}px;left:${xr - ob * s / 100}px;top:${y}px;transform:translateY(-50%)`;
  }
  const curva = 'cubic-bezier(.16,.8,.2,1)';
  function nombre(m, entra) {
    if (entra) { na.innerHTML = letras(m.a); nb.innerHTML = letras(m.b); $('.por-n', por).setAttribute('aria-label', m.a + ' ' + m.b); por.style.setProperty('--tx', m.tx); mide(); }
    if (quieto) return;
    [[na, 1], [nb, -1]].forEach(([e, d]) => { const l = $$('i', e), n = l.length; l.forEach((c, k) => { const o = d > 0 ? n - 1 - k : k;
      entra ? c.animate([{ opacity: 0, transform: `translateX(${d * .55}em) scale(.94)`, filter: 'blur(18px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 1050, delay: 55 * o, easing: curva, fill: 'both' })
        : c.animate([{ opacity: 1, transform: 'none', filter: 'blur(0)' }, { opacity: 0, transform: `translateX(${-d * .35}em)`, filter: 'blur(16px)' }], { duration: 620, delay: 32 * o, easing: 'cubic-bezier(.5,0,.9,.4)', fill: 'both' }); }); });
  }
  let vez = 0;
  function datos(m, ya) {
    const n = ++vez;
    const f = [['.por-m', m.marca], ['.por-o', m.tipo], ['.por-x', sol(m.p)], ['.por-y', m.nota]];
    f.forEach(([s, t], k) => { const e = $(s + ' span', por); e.getAnimations().forEach(a => a.cancel()); if (ya || quieto) { e.textContent = t; return; }
      e.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], { duration: 340, delay: 40 * k, easing: 'cubic-bezier(.6,0,.9,.3)', fill: 'both' }).finished.then(() => { if (n !== vez) return; e.textContent = t; e.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 760, easing: curva, fill: 'both' }); }).catch(() => {}); });
    $('[data-pve]', por).href = '#/p/' + m.ref; por.style.setProperty('--pac', m.ac); hum.style.setProperty('--hu', m.hu); hum.style.opacity = bruma(por, m);
    $$('[data-pi]', por).forEach((b, k) => b.classList.toggle('on', M[k] === m)); por.style.setProperty('--hold', HOLD + 'ms');
  }
  const prende = (e, si, ms = 0) => { e.style.transition = ms ? `opacity ${ms}ms linear` : 'none'; e.style.opacity = si ? 1 : 0; };
  function quedate(j, seg = 0) { i = j; apura = 0; por.dataset.k = M[j].k; prende(re[j], 1); const x = vi[j]; x.currentTime = seg; toca(x); prende(x, 1, 500); vi.forEach((y, k) => { if (k !== j) { prende(y, 0); y.pause(); } }); ocupa = 0; cola(j); fin = performance.now() + HOLD; api.alQuedar && api.alQuedar(j); }
  function pasa(j) {
    if (ocupa || j === i) return; const de = M[i], a = M[j], ant = i, puede = !quieto && !mudo; ocupa = 1; por.classList.remove('corre');
    /* si un video se traba, el cambio termina igual */
    let uc = -1, ut = performance.now(); const corre = c => { const n = performance.now(); if (c !== uc) { uc = c; ut = n; } else if (mudo || n - ut > 1800) apura = 1; };
    if (j === sig(i) && puede && listo(tr[i])) {
      const t = tr[i], q = R[i]; t.currentTime = 0; t.playbackRate = q.r; let f = 0; nombre(de, 0); setTimeout(() => { if (!por.isConnected) return; toca(t); prende(t, 1); ut = performance.now(); requestAnimationFrame(mira); }, 430);
      const mira = () => { corre(t.currentTime); if (apura && t.duration) { try { t.currentTime = t.duration; } catch { } } const c = apura ? 99 : t.currentTime; if (!(f & 1) && c >= q.s) { f |= 1; prende(re[ant], 0, 240); }
        if (!(f & 2) && c >= q.t - .55) { f |= 2; datos(a); } if (!(f & 4) && c >= q.t) { f |= 4; i = j; nombre(a, 1); } if (!(f & 8) && c >= q.c) { f |= 8; prende(re[j], 1, 220); }
        if (t.ended || apura || c >= t.duration - .03) { pl.src = `img/e-${a.k}.webp`; vi.forEach(y => prende(y, 0)); quedate(j); setTimeout(() => prende(t, 0, 420), 60); return; } if (por.isConnected) requestAnimationFrame(mira); }; return;
    }
    if (!puede || !listo(hs)) {
      /* sin video: el frasco que se ve se funde en el que llega */
      const im = plato(j); let f = 0, ok = 0, t0 = performance.now(); (im.decode ? im.decode() : Promise.resolve()).then(() => { ok = 1; }, () => { ok = 1; }); nombre(de, 0);
      const mira = () => { if (!por.isConnected) return; const n = performance.now() - t0; if (!f && (apura || n > 4000 || (ok && n > 420))) { f = 1; t0 = performance.now(); const q = pl.cloneNode(), fuera = () => q.remove(); pl.after(q); q.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: 'ease', fill: 'both' }).finished.then(fuera, fuera); pl.src = im.src; vi.forEach(y => prende(y, 0, 400)); prende(re[ant], 0, 420); prende(re[j], 1, 560); i = j; datos(a); nombre(a, 1); }
        else if (f && (apura || n > 900)) return quedate(j); requestAnimationFrame(mira); }; requestAnimationFrame(mira); return;
    }
    /* salto a uno que no es el vecino: humo filmado por delante */
    const h = hs; plato(j); h.currentTime = 0; h.playbackRate = 1.05; sal.style.setProperty('--hu', a.hu); sal.style.opacity = 1; toca(h); nombre(de, 0); let f = 0;
    const mira = () => { corre(h.currentTime); const c = apura ? 99 : h.currentTime; if (!(f & 1) && c >= .72) { f |= 1; prende(re[ant], 0); vi.forEach(y => prende(y, 0)); $('.por-p', por).src = `img/e-${a.k}.webp`; prende(re[j], 1); i = j; datos(a); }
      if (!(f & 2) && c >= 1.02) { f |= 2; nombre(a, 1); } if (h.ended || apura || c >= h.duration - .03) { sal.style.opacity = 0; quedate(j); return; } if (por.isConnected) requestAnimationFrame(mira); }; requestAnimationFrame(mira);
  }
  datos(M[0], 1); nombre(M[0], 1); re.forEach((r, k) => prende(r, k === 0)); quedate(0); fin = performance.now() + HOLD + 700;
  document.fonts?.ready.then(() => mide()); oye(window, 'resize', mide);
  X.aLaVista(por, si => { ve = si; if (si) { toca(vi[i]); if (hn.dataset.ya) toca(hn); } else { vi[i].pause(); hn.pause(); } });
  cuadro(t => { if (api.quieta) { por.classList.remove('corre'); fin = t + 700; return; } if (!ocupa) { por.classList.toggle('corre', ve); if (ve && t > fin && (mudo || listo(tr[i]) || t > fin + 9000)) pasa(sig(i)); if (!ve) fin = t + 900; } });
  /* el raton mueve el nombre y el humo a distinta velocidad: da profundidad */
  let mx = 0, my = 0, x = 0, y = 0; oye(por, 'pointermove', e => { if (e.pointerType === 'touch') return; const r = por.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
  cuadro((t, dt) => { const k = 1 - Math.exp(-dt * 5); x += (mx - x) * k; y += (my - y) * k; por.style.setProperty('--px', (x * -22).toFixed(2) + 'px'); por.style.setProperty('--py', (y * -14).toFixed(2) + 'px'); por.style.setProperty('--hx', (x * 46).toFixed(2) + 'px'); });
  oye(por, 'click', e => { const b = e.target.closest('[data-pi]'); if (b) return pasa(+b.dataset.pi); if (e.target.closest('[data-pag]')) { const [id, c] = M[i].ref.split('/'), p = X.P[id]; if (p) X.agrega(id, c, p.sel || (p.tallas ? p.tallas[0] : ''), 1, re[i]); } });
  Object.assign(api, { pasa, M, mide, datos, nombre, re, toca, termina() { if (ocupa) apura = 1; },
    pon(j, seg = 0) { if (ocupa) return; if (j === i) { if (seg) vi[i].currentTime = seg; return; } re.forEach((r, k) => prende(r, k === j)); vi.forEach(q => prende(q, 0)); $('.por-p', por).src = `img/e-${M[j].k}.webp`; i = j; datos(M[j], 1); nombre(M[j], 1); quedate(j, seg); },
    anda(si) { if (si) toca(vi[i]); else vi[i].pause(); } });
  window.__portada = api; return api;
}
return { M, capas, vive, marco, bruma };
})();
