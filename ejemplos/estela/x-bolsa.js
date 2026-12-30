/* x-bolsa.js: la bolsa de papel real. El frasco sale de su foto, cae adentro con sus ingredientes y la bolsa se va a tu carrito */
window.BOLSA = (() => {
const D = document, AT = 'img/bo-atras.webp', FR = 'img/bo-frente.webp', AN = 728 / 1100, BOCA = .236;
const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mez = (a, b, t) => a + (b - a) * t, va = t => (t = lim(t), t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), sal = t => 1 - Math.pow(1 - lim(t), 3);
const rebota = (t, c = 1.25) => t <= 0 ? 0 : t >= 1 ? 1 : 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
const G = {}, trae = s => G[s] ||= new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth / i.naturalHeight); i.onerror = () => r(0); i.src = s; });
const imagen = (s, c) => { const i = new Image(); i.alt = ''; i.draggable = false; i.className = c; i.src = s; return i; };

/* de donde sale el frasco: del que se ve en pantalla, este en una foto, en la portada del perfume o en la bajada */
/* cuenta tambien si el frasco ya salio de su foto: agrandado y con un giro leve */
function enFoto(im, c) { const cs = getComputedStyle(im), m = (/matrix\(([^)]+)\)/.exec(cs.transform)?.[1] || '1,0,0,1').split(',').map(Number), r = im.getBoundingClientRect(), w = im.offsetWidth || r.width, h = im.offsetHeight || r.height, e = r.width / (Math.abs(m[0]) * w + Math.abs(m[2]) * h || 1), nw = im.naturalWidth || 4, nh = im.naturalHeight || 5, s = Math.max(w / nw, h / nh), o = cs.objectPosition.split(' ').map(parseFloat);
  const x = (w - nw * s) * (o[0] ?? 50) / 100 + c[0] / 100 * nw * s - w / 2, y = (h - nh * s) * (o[1] ?? 50) / 100 + (c[1] - c[2] / 2) / 100 * nh * s - h / 2; return { x: r.left + r.width / 2 + (m[0] * x + m[2] * y) * e, y: r.top + r.height / 2 + (m[1] * x + m[3] * y) * e, h: c[2] / 100 * nh * s * Math.hypot(m[0], m[1]) * e, g: Math.atan2(m[1], m[0]) * 57.2958 }; }
function origen(d, k) {
  const caja = r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height }), ve = o => o && o.h > 20 && o.y > -innerHeight * .25 && o.y < innerHeight * 1.15 && o.x > 0 && o.x < innerWidth;
  const ba = D.querySelector('.ba'), f = ba?.querySelector('.ba-f'); if (f && !d?.closest?.('.tj, #hoja')) { const r = ba.getBoundingClientRect(); if (r.top < innerHeight * .5 && r.bottom > innerHeight * .5) { const o = caja(f.getBoundingClientRect()); if (ve(o)) return o; } }
  let o = null; const nc = d?.closest?.('.ni'), qn = window.FICHA?.CAJA[k]; if (d?.matches?.('.por-z')) { const e = d.querySelector(`.por-r[src*="r-${k}."]`); if (e) o = caja(e.getBoundingClientRect()); }
  else if (nc && qn) { const r = nc.querySelector('img').getBoundingClientRect(); o = { x: r.left + (qn[0] + qn[2] / 2) * r.width, y: r.top + (qn[1] + qn[3] / 2) * r.height, h: qn[3] * r.height }; }
  else if (d) { const g = d.matches('.gx') ? d : d.closest?.('.gx'), q = window.FICHA?.CAJA[k]; if (g && q) { const r = g.querySelector('.gx-c').getBoundingClientRect(); o = { x: r.left + (q[0] + q[2] / 2) * r.width, y: r.top + (q[1] + q[3] / 2) * r.height, h: q[3] * r.height }; }
    else { let im = d.matches('img') ? d : d.querySelector('.pop-b') || d.querySelector('img'); const pb = im?.closest('.pop')?.querySelector('.pop-b'); if (pb && getComputedStyle(pb).visibility === 'visible') im = pb; const n = im && /\/(?:p-)?([a-z0-9]+)(?:-[mg])?\.webp(?:[?#].*)?$/.exec(im.currentSrc || im.src); if (im) o = n && DATOS.CAPAS[n[1]] ? enFoto(im, DATOS.CAPAS[n[1]]) : caja(im.getBoundingClientRect()); } }
  return ve(o) ? o : null;
}

/* ingredientes alrededor del frasco: x, y, tamano (en altos de frasco) y giro */
const S = [[-.60, -.12, .40, -18], [.62, -.24, .36, 20], [-.50, .36, .30, 14], [.56, .30, .34, -12], [-.98, .10, .28, 30]];
let corre = null;
async function vuela(desde, i, X) {
  corre?.(); const p = X.P[i.id], k = p.k, W = innerWidth, H = innerHeight, cel = W < 760, pz = [...new Set(p.piezas.filter(q => !/^pimienta/.test(q)))].slice(0, 5), o = origen(desde, k);
  D.querySelector('.cab')?.classList.remove('fuera');
  const z = D.createElement('div'); z.className = 'bo'; z.setAttribute('aria-hidden', 'true'); z.style.cssText = `--luz:${p.luz};--fo:${p.colores[0].tono}`; z.innerHTML = '<i class="bo-f"></i>'; D.body.append(z);
  const [a1, a2, af] = await Promise.race([Promise.all([trae(AT), trae(FR), trae(`img/fr-${k}.webp`), ...pz.map(q => trae(`img/i-${q}.webp`))]), new Promise(r => setTimeout(() => r([]), 1400))]);
  if (!a1 || !a2 || !af) { z.remove(); return; }
  const bH = Math.min(H * .66, W * 1.18), bW = bH * AN, by = H * (cel ? .955 : .965) - bH, boca = by + bH * BOCA; let fh = bH * .55, fw = fh * af; if (fw > bW * .60) { fh *= bW * .60 / fw; fw = bW * .60; }
  const hx = W / 2 - bW * .015, hy = Math.max(fh * .5 + 14, boca - bH * .19 - fh * .5), fy = boca + fh * .5 + bH * .05, ini = o || { x: W / 2, y: -fh * .7, h: fh }, ct = { x: (ini.x + hx) / 2, y: Math.min(ini.y, hy) - H * .10 };
  const luz = D.createElement('i'), som = D.createElement('i'), nie = D.createElement('i'), at = imagen(AT, 'bo-a'), fr = imagen(FR, 'bo-b'), bo = imagen(`img/fr-${k}.webp`, 'bo-p'); luz.className = 'bo-l'; som.className = 'bo-s'; nie.className = 'bo-n';
  for (const e of [at, fr]) e.style.cssText = `width:${bW}px;height:${bH}px`; bo.style.cssText = `width:${fw}px;height:${fh}px`; const ab = Math.min(1, (W / 2 - 34) / (fh * .62 + fh * .14));
  const PZ = pz.map((q, j) => { const s = S[j], e = imagen(`img/i-${q}.webp`, 'bo-i'), t = s[2] * fh; e.style.cssText = `width:${t}px;height:${t}px`; return { e, t, x: s[0] * Math.max(1, af * 1.25) * fh * ab, y: s[1] * fh, r: s[3], j, v: /^rosa/.test(q) && s[0] < 0 ? ' scaleX(-1)' : '' }; });
  z.append(luz, som, at, ...PZ.map(q => q.e), bo, nie, fr); z.style.visibility = 'hidden';
  const ic = D.querySelector('.cab [data-bolsa]')?.getBoundingClientRect() || { left: W - 40, top: 40, width: 20, height: 20 }, ix = ic.left + ic.width / 2, iy = ic.top + ic.height / 2, FIN = 2080;
  return new Promise(res => {
    let id = 0, t0 = null, ya = 0; const cuadro = now => {
      if (t0 === null) { t0 = now; z.style.visibility = ''; } const t = now - t0; if (t >= FIN) return fin();
      const u = (t - 1130) / 1000, q = u > 0 ? .055 * Math.exp(-7.5 * u) * Math.cos(25 * u) : 0, e = va((t - 1570) / 470), g = mez(1, 26 / bH, e), sube = (1 - rebota((t - 40) / 640)) * H * .98;
      const cx = mez(W / 2, ix, e), cy = mez(by + bH / 2, iy, sal(e) * .35 + e * .65) + sube, gi = Math.sin(e * Math.PI) * 9 + (u > 0 ? Math.sin(u * 21) * Math.exp(-6 * u) * .9 : 0), tb = `translate(${(cx - bW / 2).toFixed(2)}px,${(cy + bH * g / 2 - bH).toFixed(2)}px) rotate(${gi.toFixed(2)}deg)`;
      at.style.transform = `${tb} scale(${(g * (1 + q * .7)).toFixed(4)},${(g * (1 - q * 1.5)).toFixed(4)})`; fr.style.transform = `${tb} scale(${(g * (1 + q * .7)).toFixed(4)},${(g * (1 - q)).toFixed(4)})`; at.style.opacity = fr.style.opacity = 1 - lim((e - .86) / .14);
      z.firstChild.style.opacity = (lim(t / 300) * (1 - lim((t - 1680) / 360))).toFixed(3); luz.style.opacity = (lim((t - 120) / 420) * (1 - lim((t - 1500) / 300)) * (1 + Math.max(0, .35 * Math.exp(-5 * Math.abs(u))))).toFixed(3); luz.style.transform = `translate(${W / 2}px,${hy}px)`;
      som.style.transform = `translate(${W / 2}px,${by + bH * .965}px) scale(${(bW * (1 + q) / 300).toFixed(3)},${(bW / 300).toFixed(3)})`; som.style.opacity = (lim((t - 300) / 300) * (1 - lim((t - 1570) / 160))).toFixed(3);
      /* el frasco: despega, cuelga un instante y cae */
      const v = va(t / 780), c = lim((t - 850) / 300), n = 1 - v, x = n * n * ini.x + 2 * n * v * ct.x + v * v * hx, y = (n * n * ini.y + 2 * n * v * ct.y + v * v * hy) + (fy - hy) * c * c - Math.sin(lim((t - 780) / 90) * Math.PI) * fh * .02, s = mez(ini.h / fh, 1, sal(v));
      bo.style.transform = `translate(${(x - fw / 2).toFixed(1)}px,${(y - fh / 2).toFixed(1)}px) rotate(${(Math.sin(v * Math.PI) * (ini.x > W / 2 ? 11 : -11) + c * 2.5 + (ini.g || 0) * n).toFixed(2)}deg) scale(${s.toFixed(4)})`; bo.style.opacity = t > 1500 ? 0 : o ? lim(t / 90) : 1;
      for (const w of PZ) { const a = rebota((t - 400 - w.j * 42) / 400, 1.7), b = lim((t - 930 - w.j * 48) / 340), m = b * b; if (a <= 0 || b >= 1) { w.e.style.opacity = 0; continue; } const px = mez(hx + w.x * a, hx + (w.j % 2 ? 1 : -1) * bW * .10, sal(b) * .85 + b * .15), py = mez(hy + w.y * a, boca + w.t * .62, m); w.e.style.opacity = lim(a * 4); w.e.style.transform = `translate(${(px - w.t / 2).toFixed(1)}px,${(py - w.t / 2).toFixed(1)}px) rotate(${(w.r - (1 - Math.min(1, a)) * 110 + b * 130 * (w.x > 0 ? -1 : 1)).toFixed(1)}deg) scale(${mez(.2, 1, lim(a, 0, 1.12)).toFixed(3)})${w.v}`; }
      const f = lim(u / .62); nie.style.opacity = u > 0 ? (Math.sin(Math.min(1, f * 1.0) * Math.PI) * .62).toFixed(3) : 0; nie.style.transform = `translate(${hx}px,${(boca - f * bH * .16).toFixed(1)}px) scale(${(bW / 300 * mez(.55, 1.55, sal(f))).toFixed(3)},${(bW / 300 * mez(.3, 1.2, sal(f))).toFixed(3)})`;
      id = requestAnimationFrame(cuadro); };
    const fin = () => { if (ya) return; ya = 1; corre = null; cancelAnimationFrame(id); removeEventListener('keydown', fin); z.remove(); res(); };
    corre = fin; z.addEventListener('pointerdown', fin); addEventListener('keydown', fin); id = requestAnimationFrame(cuadro);
  });
}

/* ---- de una foto a la pagina del perfume: el frasco viejo y el nuevo se siguen uno encima del otro ---- */
let an = null; const paso = D.createElement('style');
/* la misma curva con que crece la foto: cubic-bezier(.5,0,.1,1) */
const curva = x => { let a = 0, b = 1; for (let i = 0; i < 26; i++) { const s = (a + b) / 2; 1.5 * (1 - s) ** 2 * s + .3 * (1 - s) * s * s + s ** 3 < x ? a = s : b = s; } const s = (a + b) / 2; return 3 * (1 - s) * s * s + s ** 3; };
function midePaso(el, h, nuevo) {
  const R = D.documentElement, re = R.dataset.re, p = DATOS.productos.find(q => q.id === h.split('/')[2]), r = el.getBoundingClientRect(), b = p && origen(el, p.k), m = b && r.width > 20 && r.height > 20 ? { l: r.left, t: r.top, w: r.width, h: r.height, x: b.x - r.left, y: b.y - r.top, a: b.h } : null;
  if (el.matches('.ni') && !R.dataset.dir) { R.dataset.arco = nuevo ? 'c' : 'a'; R.style.setProperty('--ra', (r.width / 2 / r.height * 100).toFixed(2) + '%'); }
  if (!nuevo) { an = R.dataset.dir ? null : m; paso.textContent = ''; if (!paso.isConnected) D.head.append(paso); return; }
  if (!an || !m || R.dataset.dir) return;
  /* donde queda el frasco dentro de la caja que crece: la foto ancha la llena; la de la losa solo sigue su alto */
  const ox = innerWidth < 900 ? .5 : .16, llena = (f, c) => { const q = Math.max(c.w / f.w, c.h / f.h); return [(c.w - f.w * q) * ox + f.x * q, (c.h - f.h * q) * .5 + f.y * q, f.a * q]; }, alto = (f, c) => { const q = c.h / f.h; return [f.x * q, f.y * q, f.a * q]; };
  const N = 24, V = [], W = []; let ok = 1;
  for (let i = 0; i <= N; i++) {
    const e = curva(i / N), z = (a, b) => a + (b - a) * e, c = { l: z(an.l, m.l), t: z(an.t, m.t), w: z(an.w, m.w), h: z(an.h, m.h) }; let x = z(an.l + an.x, m.l + m.x) - c.l, y = z(an.t + an.y, m.t + m.y) - c.t, a = z(an.a, m.a);
    /* mientras la foto ancha se ve sola, cubre toda la caja: ningun borde a la vista */
    { const [fx, fy, fa] = llena(re ? an : m, c), k = lim(re ? (1 - i / N) / .42 : i / N / .2), w = k * k * (3 - 2 * k), s = a / fa, q = mez(s, Math.max(1, s), w), tx = Math.min(0, Math.max(c.w * (1 - q), x - fx * q)), ty = Math.min(0, Math.max(c.h * (1 - q), y - fy * q)); x = mez(x, tx + fx * q, w); y = mez(y, ty + fy * q, w); a = fa * q; }
    for (const [L, f, g] of [[V, an, re ? llena : alto], [W, m, re ? alto : llena]]) { const [fx, fy, fa] = g(f, c), s = a / fa; if (s < .3 || s > 3.3) ok = 0; L.push(`${(i / N * 100).toFixed(3)}%{transform:translate(${(x - fx * s).toFixed(2)}px,${(y - fy * s).toFixed(2)}px) scale(${s.toFixed(5)})}`); }
  }
  if (ok) paso.textContent = `@keyframes pasoV{${V.join('')}}@keyframes pasoN{${W.join('')}}`;
}
/* al volver, la losa o la tarjeta de ese perfume que se ve en pantalla */
function regresa(id) {
  if (window.__portada && scrollY < innerHeight * .3 && D.querySelector('.por')) { const j = __portada.M.findIndex(m => m.ref.split('/')[0] === id); if (j > 0) __portada.pon(j); return innerWidth < 900 && j >= 0 ? D.querySelector('.por-z') : null; }
  const nc = D.querySelector('.nic') && window.__viaje?.nicho(id); if (nc) return nc;
  D.querySelectorAll('.muro .mt').forEach(t => { const r = t.getBoundingClientRect(); if (r.top < innerHeight) { t.style.transition = 'none'; t.querySelectorAll('.mt-f,.pop-f').forEach(e => { e.style.transition = 'none'; e.loading = 'eager'; }); t.classList.add('ya'); setTimeout(() => t.querySelectorAll('.mt-f,.pop-f').forEach(e => { e.style.transition = ''; }), 60); } });
  const l = [...D.querySelectorAll(`.tj[data-id="${id}"] .f1`)].map(e => [e, e.getBoundingClientRect()]).filter(([, r]) => r.width > 40 && r.bottom > innerHeight * .15 && r.top < innerHeight * .85); return l.length ? l[0][0] : null;
}

/* ---- gracias: tus frascos asoman de la bolsa ---- */
const SG = [[-.60, -.30, .20, -14], [.62, -.36, .22, 16], [-.68, .06, .17, 20], [.70, .02, .17, -18], [-.44, -.56, .14, 30], [.40, -.60, .15, -26], [.60, .34, .13, 12]];
const escena = (u, X) => `<div class="bo-g" aria-hidden="true" style="--luz:${X.P[u.l[0].id].luz}"><i class="bo-l"></i><i class="bo-s"></i><img class="bo-a" src="${AT}" alt=""><img class="bo-b" src="${FR}" alt=""><i class="bo-n"></i></div>`;
const nombre = (X, i) => { const p = X.P[i.id]; return `<li><b>${p.marca}</b><span>${p.n}</span><small>${[i.t || (p.tallas ? p.tallas[0] : ''), i.n > 1 && i.n + ' unidades', i.s && 'cada ' + i.s + ' meses'].filter(Boolean).join(', ')}</small>${i.s && X.T.sus ? `<em>Tu próximo frasco sale el ${X.T.sus.fecha(i.s, 1)}</em>` : ''}</li>`; };
const graciasH = (u, X) => `${escena(u, X)}<ul class="bo-li">${u.l.map(i => nombre(X, i)).join('')}</ul>`;
function viveG(u, v, X) {
  const g = v.querySelector('.bo-g'); if (!g) return; const at = g.querySelector('.bo-a'), fr = g.querySelector('.bo-b'), so = g.querySelector('.bo-s'), lz = g.querySelector('.bo-l'), nie = g.querySelector('.bo-n');
  const l = u.l.flatMap(i => Array(Math.min(3, i.n)).fill(X.P[i.id])).slice(0, 3), n = l.length, FX = [[.48], [.34, .63], [.27, .48, .70]][n - 1], AM = [.58, .42, .35][n - 1], AH = [.52, .47, .44][n - 1], RO = [[3], [-6, 6], [-8, 2, 8]][n - 1];
  const F = l.map((p, j) => { const e = imagen(`img/fr-${p.k}.webp`, 'bo-p'); fr.before(e); return { e, k: p.k, j, a: .5 }; }), pz = []; for (let q = 0; pz.length < 7 && q < 8; q++) for (const p of l) { const w = p.piezas.filter(x => !/^pimienta/.test(x))[q]; if (w && !pz.includes(w) && pz.length < 7) pz.push(w); }
  const P = pz.map((q, j) => { const e = imagen(`img/i-${q}.webp`, 'bo-i'); (j === 6 ? g : at.parentNode).insertBefore(e, j === 6 ? nie : at); return { e, s: SG[j], j, v: /^rosa/.test(q) && SG[j][0] < 0 ? ' scaleX(-1)' : '' }; });
  F.forEach(f => trae(`img/fr-${f.k}.webp`).then(a => { f.a = a || .5; })); let W = 0, H = 0, bH = 0, bW = 0, bx = 0, by = 0, mx = 0, my = 0, sx = 0, sy = 0, t0 = null;
  const mide = () => { W = g.clientWidth; H = g.clientHeight; bH = Math.min(H * .84, W * 1.02 / AN * .82); bW = bH * AN; bx = W / 2 - bW * .49; by = H * .97 - bH; g.style.setProperty('--d', (Math.min(W * 1.02, H * .98)).toFixed(0) + 'px'); for (const e of [at, fr]) { e.style.width = bW + 'px'; e.style.height = bH + 'px'; } P.forEach(o => { o.t = o.s[2] * bH * 1.12; o.e.style.width = o.e.style.height = o.t.toFixed(1) + 'px'; }); }; mide(); X.oye(window, 'resize', mide); X.oye(window, 'pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });
  X.cuadro((t, dt) => { if (t0 === null) t0 = t; const w = X.quieto ? 9e4 : t - t0; sx += (mx - sx) * Math.min(1, dt * 4); sy += (my - sy) * Math.min(1, dt * 4); let q = 0; F.forEach((f, j) => { const c = (w - 900 - j * 260) / 1000; if (c > 0) q += .034 * Math.exp(-7 * c) * Math.cos(24 * c); });
    const sb = (1 - rebota((w - 60) / 700)) * H, tb = `translate(${(bx + sx * 5).toFixed(2)}px,${(by + sb).toFixed(2)}px)`; at.style.transform = `${tb} scale(${(1 + q * .7).toFixed(4)},${(1 - q * 1.5).toFixed(4)})`; fr.style.transform = `${tb} scale(${(1 + q * .7).toFixed(4)},${(1 - q).toFixed(4)})`;
    so.style.transform = `translate(${(W / 2).toFixed(1)}px,${(H * .955).toFixed(1)}px) scale(${(bW / 300).toFixed(3)})`; so.style.opacity = lim((w - 350) / 350); lz.style.opacity = lim((w - 200) / 700); lz.style.transform = `translate(${(W / 2 - sx * 8).toFixed(1)}px,${(H * .5 - sy * 6).toFixed(1)}px)`;
    F.forEach((f, j) => { let h = bH * AH, a = h * f.a; if (a > bW * AM) { h *= bW * AM / a; a = bW * AM; } const cx = bx + bW * lim(FX[j], .10 + a / bW / 2 + .02, .865 - a / bW / 2 - .02), c = lim((w - 640 - j * 260) / 260), y = mez(-h, by + bH * BOCA - h * .10, c * c) + sb * 0; f.e.style.width = a.toFixed(1) + 'px'; f.e.style.height = h.toFixed(1) + 'px'; f.e.style.opacity = c > 0 ? 1 : 0; f.e.style.transform = `translate(${(cx - a / 2 + sx * 7).toFixed(2)}px,${(y - h / 2 - q * bH * .25).toFixed(2)}px) rotate(${(RO[j] * c).toFixed(2)}deg)`; });
    const d = 900 + (n - 1) * 260; P.forEach(o => { const s = o.s, a = rebota((w - d - o.j * 55) / 620, 1.5), ax = Math.min(1, (W / 2 - 18 - o.t * .35) / (Math.abs(s[0]) * bH * .86)), x = W / 2 + s[0] * bH * .86 * ax * a - sx * (8 + o.j * 2), y = Math.max(o.t * .56 + 12, by + bH * BOCA + (s[1] + .10) * bH * a) + Math.sin(t / 1000 * .7 + o.j * 1.7) * 7 - sy * (6 + o.j * 1.5); o.e.style.opacity = lim(a * 5); o.e.style.transform = `translate(${(x - o.t / 2).toFixed(1)}px,${(y - o.t / 2).toFixed(1)}px) rotate(${(s[3] - (1 - Math.min(1, a)) * 120 + Math.sin(t / 1000 * .5 + o.j) * 4).toFixed(2)}deg) scale(${mez(.2, 1, lim(a, 0, 1.1)).toFixed(3)})${o.v}`; });
    const f = lim((w - d + 40) / 700); nie.style.opacity = (Math.sin(f * Math.PI) * .6).toFixed(3); nie.style.transform = `translate(${W / 2}px,${(by + bH * (BOCA - f * .14)).toFixed(1)}px) scale(${(bW / 300 * mez(.6, 1.6, sal(f))).toFixed(3)},${(bW / 300 * mez(.3, 1.3, sal(f))).toFixed(3)})`; });
}
function pon(T) { T.vuela = vuela; T.midePaso = midePaso; T.regresa = regresa; T.graciasH = graciasH; T.pagarH = escena; T.viveG = viveG; const f = () => { trae(AT); trae(FR); }; addEventListener('load', () => setTimeout(f, 2500), { once: true }); D.addEventListener('pointerover', e => { const b = e.target.closest?.('[data-ag],[data-rapida],[data-ra]'); if (!b) return; f(); const t = (b.dataset.rapida || b.dataset.ra || '').split('/')[0] || decodeURIComponent(location.hash.split('/')[2] || ''), p = window.X?.P[t]; if (p) trae(`img/fr-${p.k}.webp`); }, { passive: true }); }
return { pon };
})();
