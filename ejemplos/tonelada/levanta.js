/* levanta.js: la portada. Bajas la pagina y la atleta levanta la barra: las letras crecen con el peso y, cuando el disco toca el piso, su color inunda la pantalla */
(() => {
'use strict';
const C = window.CUADROS, L = window.LETRAS, HX = { t: '#E9ECEE', r: '#E0232E', a: '#1457C8', y: '#FFC60A', v: '#0FA14B', n: '#15171A' };
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t, sua = t => { t = lim(t); return t * t * (3 - 2 * t); };
/* fondo, letras y disco de cada repeticion: el fondo es siempre el color del disco anterior */
const ES = [
  { w: ['TONELADA'], m: ['TONE', 'LADA'], f: HX.t, l: HX.r, d: '25', kg: 65 }, { w: ['POSTURA'], m: ['POS', 'TURA'], f: HX.r, l: HX.t, d: '20', kg: 55 },
  { w: ['FUERZA'], m: ['FUER', 'ZA'], f: HX.a, l: HX.y, d: '15', kg: 45 }, { w: ['COSTUMBRE'], m: ['COSTUM', 'BRE'], f: HX.y, l: HX.a, d: '10', kg: 35 }];
const GO = [132, 197, 263], AL = [96, 162, 229, C.n - 1];
/* recorrido: cuanto se baja (en pantallas) y hasta que cuadro llega */
const RU = [[.10, 7, 0], [.44, 49, 1], [.05, 52, 0], [.62, AL[0], 1], [.09, 98, 0], [.40, GO[0], 2], [.52, AL[1], 1], [.08, 164, 0], [.36, GO[1], 2], [.52, AL[2], 1], [.08, 231, 0], [.36, GO[2], 2], [.46, AL[3], 1], [.22, AL[3], 0]];
const CV = [t => t, t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, t => t ** 1.7];
let ac = 0; const TR = RU.map(([d, c, k], i) => { const o = { a: ac, b: ac += d, de: i ? RU[i - 1][1] : 0, c, k }; return o; }), LARGO = ac;
const cuadroEn = s => { const t = TR.find(x => s <= x.b) || TR[TR.length - 1]; return mez(t.de, t.c, CV[t.k](lim((s - t.a) / (t.b - t.a)))); };
const SG = GO.map(g => TR.find(t => t.c === g).b), SA = AL.map(g => TR.find(t => t.c === g).b);
const val = (A, i) => { const a = Math.floor(i), b = Math.min(C.n - 1, a + 1); return mez(A[a], A[b], i - a); };
/* altura de la palabra, de 0 (aplastada) a 1 (arriba): primero sigue su cuerpo al agacharse y despues sigue la barra */
const yP = C.y[50], yB = GO.map(g => C.y[g]), yA = AL.map(g => C.y[g]);
function sube(i, e) { if (i <= 50) return 1 - sua((val(C.t, i) - C.t[4]) / (C.t[46] - C.t[4])); const y = val(C.y, i), bajo = e ? (i < AL[e] ? yB[e - 1] : yB[e] ?? yB[2]) : i < AL[0] ? yP : yB[0]; return lim((bajo - y) / (bajo - yA[e])); }

/* la misma palabra que se estira, para usarla en otros lienzos (pie de pagina) */
function suelta(c, w, x, y, an, h) { const p = L.p[w], sx = an / p.an, nat = sx * L.cap, s = Math.max(.12, h / nat), k = s >= 1 ? s ** .34 : s, r = s - k; for (let i = 0; i < w.length; i++) { const x0 = x + p.x[i] * sx; c.beginPath(); for (const q of L.g[w[i]]) { for (let j = 0; j < q.length; j += 3) { const X = x0 + q[j] * sx, Y = y - (q[j + 1] * k + q[j + 2] * r) * nat; j ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.closePath(); } c.fill(); } }
window.Levanta = { LARGO, HX, ES, SG, SA, fila: suelta, monta(caja, o = {}) {
  const cv = caja.querySelector('canvas'), x = cv.getContext('2d', { alpha: false }), dir = o.dir || 'lev/';
  let W = 0, H = 0, D = 1, cel = false, vivo = true, visto = true, s = 0, si = 0, pinto = -1, t0 = performance.now(), sucio = true;
  const A = {}, cel2 = () => W < H * .86;
  /* ---- discos, tiza y cuadros ---- */
  const im = (k, u) => { const i = new Image(); i.decoding = 'async'; i.src = u; i.decode().then(() => { A[k] = i; sucio = true; }).catch(() => {}); }; for (const e of ES) im('d' + e.d, `img/disco-${e.d}.webp`); im('tz', 'img/tiza.webp');
  const IM = new Array(C.n), BM = new Array(C.n), ES2 = new Array(C.n).fill(0); let cola = [], ocup = 0;
  const num = i => String(i).padStart(3, '0'), pide = i => { if (ES2[i]) return; ES2[i] = 1; ocup++; const m = new Image(); m.decoding = 'async'; m.onload = () => { IM[i] = m; ES2[i] = 2; ocup--; sigue(); if (Math.abs(i - si) < 14) abre(i); }; m.onerror = () => { ES2[i] = 0; ocup--; setTimeout(sigue, 1200); }; m.src = `${dir}${num(i)}.webp`; };
  const orden = () => { const v = []; for (let k = 0; k < C.n; k += 24) v.push(k); for (let k = 0; k < C.n; k += 6) v.push(k); for (let k = 0; k < C.n; k++) v.push(k); return [...new Set(v)]; };
  const TODO = orden(); let tk = 0; const sigue = () => { if (!vivo) return; while (ocup < 8) { let i = -1; for (let d = 0; d < 26; d++) { const a = Math.round(si) + d; if (a < C.n && !ES2[a]) { i = a; break; } } if (i < 0) { while (tk < TODO.length && ES2[TODO[tk]]) tk++; if (tk >= TODO.length) return; i = TODO[tk]; } pide(i); } };
  const abre = i => { if (BM[i] || !IM[i] || BM[i] === 0) return; BM[i] = 0; const l = b => { if (!vivo || Math.abs(i - si) > 30) { b.close?.(); BM[i] = undefined; return; } BM[i] = b; sucio = true; }; (window.createImageBitmap ? createImageBitmap(IM[i]) : IM[i].decode().then(() => IM[i])).then(l, () => { BM[i] = IM[i]; sucio = true; }); };
  const ventana = () => { const c = Math.round(si); for (let d = 0; d < 13; d++) { if (c + d < C.n) abre(c + d); if (c - d >= 0) abre(c - d); } for (let i = 0; i < C.n; i++) if (BM[i] && Math.abs(i - c) > 22) { BM[i].close?.(); BM[i] = undefined; } };
  const cerca = i => { const c = Math.round(i); for (let d = 0; d < C.n; d++) { if (BM[c + d]) return c + d; if (BM[c - d]) return c - d; } return -1; };
  /* ---- luz de estudio: una sola vez por tamaño ---- */
  const G = {}; let luz = null; const mide = () => { const r = caja.getBoundingClientRect(); G.top = parseFloat(getComputedStyle(caja).top) || 0; W = Math.round(r.width); H = Math.round(r.height); D = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.6); cv.width = Math.round(W * D); cv.height = Math.round(H * D); cel = cel2(); const q = luz = document.createElement('canvas'); q.width = Math.max(2, W >> 2); q.height = Math.max(2, H >> 2); const c = q.getContext('2d'), g = c.createRadialGradient(q.width * .5, q.height * .36, 0, q.width * .5, q.height * .42, Math.hypot(q.width, q.height) * .62); g.addColorStop(0, 'rgba(255,255,255,.20)'); g.addColorStop(.38, 'rgba(255,255,255,.05)'); g.addColorStop(.62, 'rgba(0,0,0,.03)'); g.addColorStop(1, 'rgba(0,0,0,.30)'); c.fillStyle = g; c.fillRect(0, 0, q.width, q.height); geo(); sucio = true; };
  const geo = () => { const pie = o.pie ? o.pie() : 0, h = H - pie; let fh = Math.min(h * (cel ? .97 : .955), (W * (cel ? 1.06 : .5)) / C.w * C.h); G.f = fh; G.k = fh / C.h; G.x = W * .5 - C.w * .5 * G.k + (cel ? fh * .015 : 0); G.y = h - fh - (cel ? 2 : h * .004); G.piso = G.y + 966 * G.k; G.tope = cel ? h * .045 : h * .05; G.R = C.r * G.k; G.h = h; };
  /* ---- palabra que se estira: las barras de cada letra casi no engordan, crece lo de en medio ---- */
  const raton = { x: -1e4, y: -1e4, f: 0 };
  function fila(w, y, h, onda, c = x) {
    const p = L.p[w], m = W * (cel ? .028 : .012), sx = (W - m * 2) / p.an, nat = sx * L.cap;
    for (let i = 0; i < w.length; i++) {
      const g = L.g[w[i]], x0 = m + p.x[i] * sx, cx = x0 + .42 * sx; let hh = h * (1 + onda(cx, i)); const s1 = Math.max(.12, hh / nat), k = s1 >= 1 ? s1 ** .34 : s1, r = s1 - k;
      c.beginPath(); for (const q of g) { for (let j = 0; j < q.length; j += 3) { const X = x0 + q[j] * sx, Y = y - (q[j + 1] * k + q[j + 2] * r) * nat; j ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.closePath(); } c.fill();
    }
  }
  function palabra(e, u, onda) {
    const f = cel ? e.m : e.w, y = G.piso, alto = y - G.tope, sep = cel ? Math.max(7, W * .022) : 0; x.fillStyle = e.l;
    if (f.length === 1) { const nat = (W * .976) / L.p[f[0]].an * L.cap, mn = Math.min(nat * .92, alto * .30); fila(f[0], y, mez(mn, alto, u), onda); }
    else { const mn = alto * .10, h = mez(mn, (alto - sep) / 2, u); fila(f[1], y, h, onda); fila(f[0], y - h - sep, h, onda); }
  }
  /* ---- sombra de la atleta en la pared ---- */
  const so = document.createElement('canvas'), sb = document.createElement('canvas'); so.width = 84; so.height = 185; sb.width = 42; sb.height = 93; const xo = so.getContext('2d'), xb = sb.getContext('2d');
  function sombra(b, cx, cy) { const q = 84 / C.w; xo.globalCompositeOperation = 'source-over'; xo.clearRect(0, 0, 84, 185); xo.drawImage(b, 0, 0, 84, 185); xo.beginPath(); xo.arc(cx * q, cy * q, C.r * q, 0, 7); xo.fill(); xo.globalCompositeOperation = 'source-in'; xo.fillStyle = '#000'; xo.fillRect(0, 0, 84, 185); xb.clearRect(0, 0, 42, 93); xb.drawImage(so, 0, 0, 42, 93); xo.globalCompositeOperation = 'source-over'; xo.clearRect(0, 0, 84, 185); xo.drawImage(sb, 0, 0, 84, 185); }
  const mancha = (cx, cy, rx, ry, a) => { x.save(); x.translate(cx, cy); x.scale(1, ry / rx); const g = x.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.45, `rgba(0,0,0,${a * .62})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx, 0, 7); x.fill(); x.restore(); };
  function disco(k, cx, cy, r, g) { const i = A['d' + k]; if (!i) { x.fillStyle = ES.find(e => e.d === k).d === '25' ? HX.r : HX.a; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); return; } x.save(); x.translate(cx, cy); x.rotate(g * Math.PI / 180); x.drawImage(i, -r, -r, r * 2, r * 2); x.restore(); }
  function polvo(q, cx, y, esc, a) { const t = A.tz; if (!t || q <= 0 || q >= 1) return; const n = 28, f = Math.min(n - 1, 4 + Math.floor(q * (n - 4))), w = t.naturalWidth / 7, h = t.naturalHeight / 4, sx = (f % 7) * w, sy = Math.floor(f / 7) * h, z = esc * (.62 + .62 * (1 - (1 - q) ** 2)), al = a * Math.min(1, q * 9) * (1 - sua((q - .55) / .45)), f2 = Math.min(n - 1, f + 2), s2 = (f2 % 7) * w, y2 = Math.floor(f2 / 7) * h; x.globalAlpha = al; x.drawImage(t, sx, sy, w, h, cx - w * z + w * z * .16, y - h * z * .93, w * z, h * z); x.save(); x.translate(cx, 0); x.scale(-1, 1); x.drawImage(t, s2, y2, w, h, -w * z * 1.12 + w * z * .16, y - h * z * .98, w * z * 1.12, h * z * 1.05); x.restore(); x.globalAlpha = 1; }
  /* ---- un cuadro: todo depende de cuanto se bajo, por eso tambien funciona hacia atras ---- */
  function dibuja(ahora) {
    const i = si, e = GO.filter((g, j) => s > SG[j]).length, ent = o.entra ? o.entra(ahora) : 1, t = ahora / 1000;
    const j = e - 1, q = j >= 0 ? (s - SG[j]) / .36 : 2, ola = 1 - (1 - lim(q)) ** 2.2, dx = val(C.x, i), dy = val(C.y, i), cx = G.x + dx * G.k, cy = G.y + dy * G.k, R0 = G.R;
    const gol = j >= 0 ? GO[j] : 0, gx = G.x + C.x[gol] * G.k, gy = G.y + (C.y[gol] + C.r * .4) * G.k, rm = Math.max(Math.hypot(gx, gy), Math.hypot(W - gx, gy), Math.hypot(gx, H - gy), Math.hypot(W - gx, H - gy)) + 30, rr = mez(R0 * .9, rm, ola);
    const tem = j >= 0 && q < 1.2 ? Math.exp(-q * 7) * Math.sin(q * 46) * Math.min(9, H * .010) : 0;
    x.setTransform(D, 0, 0, D, 0, tem * D);
    const vida = (X, n) => { let a = .010 * Math.sin(t * 1.5 + n * .8); if (raton.f > .01) { const d = (X - raton.x) / (W * .13); a -= .30 * raton.f * Math.exp(-d * d); } return a; };
    const salto = X => { if (j < 0 || q > 1.4) return 0; const d = Math.abs(X - gx) / W, z = q * 1.7 - d * 1.1; return z > 0 ? Math.exp(-z * 4.2) * Math.sin(z * 13) * .22 : 0; };
    const u = sube(i, e), entraL = (X, n) => ent >= 1 ? 0 : (sua(ent * 1.9 - n * .11) - 1) * .98;
    const pared = (k, U, onda) => { x.fillStyle = ES[k].f; x.fillRect(0, -20, W, H + 40); palabra(ES[k], U, onda); };
    if (ola < 1 && j >= 0) { pared(j, 0, (X, n) => vida(X, n) + salto(X) * .4); x.save(); x.beginPath(); x.arc(gx, gy, rr, 0, 7); x.clip(); pared(e, u, (X, n) => vida(X, n) + salto(X)); x.restore(); x.lineWidth = Math.max(2, (1 - ola) * 26); x.strokeStyle = `rgba(255,255,255,${.55 * (1 - ola)})`; x.beginPath(); x.arc(gx, gy, rr, 0, 7); x.stroke(); }
    else pared(e, u, (X, n) => vida(X, n) + salto(X) + entraL(X, n));
    /* piso y luz */
    const pg = x.createLinearGradient(0, G.piso, 0, G.h); pg.addColorStop(0, 'rgba(0,0,0,.20)'); pg.addColorStop(.12, 'rgba(0,0,0,.10)'); pg.addColorStop(1, 'rgba(0,0,0,.03)'); x.fillStyle = pg; x.fillRect(0, G.piso, W, H - G.piso + 20); x.drawImage(luz, 0, -20, W, H + 40);
    const c = cerca(i); if (c < 0) { x.setTransform(1, 0, 0, 1, 0, 0); return false; } const b = BM[c], ax = C.x[c], ay = C.y[c], X0 = G.x, Y0 = G.y, Cx = X0 + ax * G.k, Cy = Y0 + ay * G.k;
    x.save(); x.beginPath(); x.rect(0, -20, W, G.piso + 20); x.clip(); sombra(b, ax, ay); x.globalAlpha = .30; const ox = G.f * .036, oy = G.f * .014; x.drawImage(so, X0 + ox, Y0 + oy, C.w * G.k * 1.01, G.f * 1.01); x.globalAlpha = 1; x.restore();
    const alza = lim((C.y[0] - ay) / (C.y[0] - yA[0])), ys = mez(1084, 984, sua(alza * 2.4)); mancha(X0 + 236 * G.k, Y0 + 984 * G.k, 150 * G.k, 17 * G.k, .50); mancha(Cx, Y0 + ys * G.k, C.r * G.k * mez(.80, 1.02, alza), 17 * G.k * mez(1, 1.25, alza), mez(.62, .30, alza));
    polvo(q * .72, Cx, Y0 + 1004 * G.k, G.f / 760, .95);
    /* el disco cambia de color desde el centro en el momento del golpe */
    const z = j >= 0 ? sua((s - SG[j] + .012) / .085) : 1, g = val(C.g, i) * .25 + (o.giro || 0); if (z < 1) { disco(ES[j].d, Cx, Cy, R0, g); x.save(); x.beginPath(); x.arc(Cx, Cy, R0 * z * 1.02, 0, 7); x.clip(); disco(ES[e].d, Cx, Cy, R0, g); x.restore(); } else disco(o.suelta && o.suelta() ? '25' : ES[e].d, Cx, Cy, R0, g);
    x.drawImage(b, X0, Y0, C.w * G.k, G.f); polvo(q * .80, Cx, Y0 + 1052 * G.k, G.f / 980, .42);
    x.setTransform(1, 0, 0, 1, 0, 0); G.cx = Cx; G.cy = Cy; return true;
  }
  let id; const bucle = n => { id = requestAnimationFrame(bucle); if (!visto || document.hidden) return; const r = caja.parentElement.getBoundingClientRect(), vh = r.height - H > 0 ? (r.height - H) / LARGO : H, S = lim((G.top - r.top) / vh, 0, LARGO); s = S; const a = cuadroEn(S); if (Math.abs(a - si) > .01) { si = a; sucio = true; ventana(); sigue(); } raton.f += ((raton.on ? 1 : 0) - raton.f) * .09; if (sucio || n - pinto > 30 || raton.f > .02) { if (dibuja(n) && !o._ya) { o._ya = 1; caja.classList.add('ya'); o.listo?.(); } pinto = n; sucio = false; } o.alPaso?.(S, GO.filter((g, j) => S > SG[j]).length, si, G); };
  const io = new IntersectionObserver(l => { visto = l[l.length - 1].isIntersecting; }, { rootMargin: '20% 0px' }); io.observe(caja); const ro = new ResizeObserver(mide); ro.observe(caja); mide(); pide(0); ventana(); sigue(); id = requestAnimationFrame(bucle);
  const mv = ev => { if (ev.pointerType === 'touch') return; const r = caja.getBoundingClientRect(); raton.x = ev.clientX - r.left; raton.y = ev.clientY - r.top; raton.on = raton.y > 0 && raton.y < H; }, fu = () => { raton.on = false; }; caja.addEventListener('pointermove', mv); caja.addEventListener('pointerleave', fu);
  return { G, mide, geo: () => { geo(); sucio = true; }, get s() { return s; }, listos: () => ES2.filter(v => v === 2).length, quita() { vivo = false; cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); caja.removeEventListener('pointermove', mv); caja.removeEventListener('pointerleave', fu); BM.forEach(b => b?.close?.()); } };
} };
})();
