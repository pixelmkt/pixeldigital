/* x-perro.js: el perro de la calle. Dos hojas de cuadros sacadas de un video real: perro (un paso completo) y mira (voltea y te mira).
   Las patas avanzan segun lo que avanza la vereda. Si dejas de bajar, da los pasos que le faltan, se para y te mira.
   La correa es una cuerda de verdad: cae por su peso, arrastra por la vereda y, si acercas el mouse, la llevas tu */
window.PERRO = (() => {
'use strict';
const J = {"w":856,"h":556,"pie":492.5,"d":[0.0,15.5,28.6,40.4,53.8,66.7,81.1,97.0,115.6,135.7,155.1,170.6,184.4,198.6,211.6,223.9,235.8,249.5,262.8,279.9,300.1,319.1,338.0,358.5,379.9,398.9],"a":[[672,208],[670,205],[671,205],[673,206],[676,209],[678,209],[680,207],[680,206],[678,207],[676,208],[674,208],[674,205],[675,201],[675,198],[675,196],[677,194],[680,194],[683,196],[685,198],[686,203],[684,210],[682,214],[682,216],[681,217],[677,214]],"b":[[679,208],[672,208],[664,206],[661,205],[658,204],[654,204],[650,204],[646,204],[642,203],[639,203],[637,204],[634,207],[631,211],[628,218],[625,227],[623,236],[620,238],[618,235],[615,234],[612,235],[608,235],[605,236],[602,240],[600,239],[597,237],[596,236],[596,239],[599,244],[604,248],[608,250],[610,249],[610,245],[608,243],[604,242],[600,241]]}, N = 25, PASO = J.d[N], MIRA = 14, FIN = 34, lim = (v, a, b) => v < a ? a : v > b ? b : v;
const dist = f => { const i = Math.floor(f), t = f - i; return J.d[i] + (J.d[i + 1] - J.d[i]) * t; };
const cuad = s => { let i = 0; while (i < N - 1 && J.d[i + 1] <= s) i++; return i + (s - J.d[i]) / (J.d[i + 1] - J.d[i]); };
let hojas = null;
const carga = () => hojas ||= (() => { const t = Math.min(innerWidth, innerHeight * 1.6) * Math.min(devicePixelRatio || 1, 1.5) > 1000 ? 'g' : 'm', una = n => new Promise((ok, no) => { const i = new Image; i.decoding = 'async'; i.onload = () => (window.createImageBitmap ? createImageBitmap(i) : Promise.reject()).then(ok, () => ok(i)); i.onerror = no; i.src = `img/${n}-${t}.webp`; });
  return Promise.all([una('mira'), una('perro')]).then(([mira, perro]) => ({ mira, perro, w: perro.width / 5, h: perro.height / 5 })); })().catch(e => { hojas = null; throw e; });

/* o: ancho() del cuadro en px, piso() en px, centro() en px (donde va el lomo), inicia: desde donde entra (px), correa */
function crea(cv, o) {
  const c = cv.getContext('2d'); let H = null, W = 0, A = 0, dpr = 1, p = 9, mt = 0, mira = 0, mez = 0, dir = 1, gira = 1, off = o.inicia || 0, quieto = 0, resp = 0, listo = 0, antes = null, vis = 1;
  const S = { get off() { return off; }, get mira() { return mira && mt > MIRA - .6 && mt < MIRA + .6; }, get listo() { return listo; }, raton: null };
  carga().then(h => { H = h; o.lista?.(); }, () => {});
  const mide = () => { const b = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 1.5); W = b.width; A = b.height; if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(A * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(A * dpr); } };
  mide();
  const anda = dp => { p += dp; while (p >= N) p -= N; if (mira) { mt += dp; if (mt >= 28) { mira = 0; } } };
  const porDist = s => { const a = dist(p) + s, q = Math.floor(a / PASO), n = cuad(a - q * PASO) + q * N; return n - p; };
  /* correa */
  const NU = 22, cu = []; let L = 0;
  const cola = (x, y, lar) => { cu.length = 0; L = lar; for (let i = 0; i < NU; i++) { const t = i / (NU - 1); cu.push({ x: x - dir * t * lar * .82, y: y + t * lar * .5, a: x - dir * t * lar * .82, b: y + t * lar * .5 }); } };
  function cuerda(x, y, piso, dg, dt, w) {
    const lar = w * (o.largo || .98); if (!cu.length || Math.abs(lar - L) > 40) cola(x, y, lar); const seg = lar / (NU - 1), g = 2600 * dt * dt * (w / 540); let m = S.raton;
    for (let i = 1; i < NU; i++) { const n = cu[i], vx = (n.x - n.a) * .965, vy = (n.y - n.b) * .965; n.a = n.x; n.b = n.y; n.x += vx; n.y += vy + g; if (n.y > piso) { n.y = piso; n.b = piso; n.x = n.a + (vx * .1 - dg * .9) * .96; } }
    if (m) { const u = cu[NU - 1], dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, lar * .985 / d), X = x + dx * k, Y = y + dy * k, z = 1 - Math.exp(-dt * 16); u.x += (X - u.x) * z; u.y += (Y - u.y) * z; }
    for (let r = 0; r < 14; r++) { cu[0].x = x; cu[0].y = y; for (let i = 1; i < NU; i++) { const a = cu[i - 1], b = cu[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-3, f = (d - seg) / d, ta = i === 1 ? 0 : .5, tb = m && i === NU - 1 ? 0 : 1 - ta; a.x += dx * f * ta; a.y += dy * f * ta; b.x -= dx * f * tb; b.y -= dy * f * tb; if (b.y > piso) b.y = piso; } }
    const k = w / 540, P = new Path2D; P.moveTo(cu[0].x, cu[0].y); for (let i = 1; i < NU - 1; i++) P.quadraticCurveTo(cu[i].x, cu[i].y, (cu[i].x + cu[i + 1].x) / 2, (cu[i].y + cu[i + 1].y) / 2); const u = cu[NU - 1], v = cu[NU - 4], an = Math.atan2(u.y - v.y, u.x - v.x); P.lineTo(u.x, u.y);
    c.lineCap = c.lineJoin = 'round'; c.save(); c.translate(2 * k, 5 * k); c.strokeStyle = 'rgb(10 16 40/.2)'; c.lineWidth = 9 * k; c.stroke(P); c.restore();
    c.strokeStyle = '#14213a'; c.lineWidth = 8.5 * k; c.stroke(P); c.strokeStyle = 'rgb(255 255 255/.5)'; c.lineWidth = 1.2 * k; c.setLineDash([5 * k, 4 * k]); c.stroke(P); c.setLineDash([]);
    /* el asa, verde como el mordedor */
    c.save(); c.translate(u.x, u.y); c.rotate(an); const e = 34 * k; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(e * .5, -e * .62, e * 1.9, -e * .5, e * 1.9, 0); c.bezierCurveTo(e * 1.9, e * .5, e * .5, e * .62, 0, 0); c.strokeStyle = 'rgb(10 16 40/.25)'; c.lineWidth = 10 * k; c.save(); c.translate(1, 4 * k); c.stroke(); c.restore(); c.strokeStyle = '#d6ef1c'; c.lineWidth = 9 * k; c.stroke(); c.fillStyle = '#14213a'; c.fillRect(-9 * k, -6.5 * k, 15 * k, 13 * k); c.restore();
    c.beginPath(); c.arc(x, y, 5.5 * k, 0, 7); c.fillStyle = '#c9cfd8'; c.fill(); c.lineWidth = 1.6 * k; c.strokeStyle = '#6d7480'; c.stroke();
  }
  /* dg: px que avanza la vereda a la altura del perro (positivo, hacia la derecha) */
  S.cuadro = (dt, dg) => {
    if (!H || !vis) return; const w = o.ancho(), k = w / J.w, piso = o.piso(), X = o.centro(); const suelo = dg; if (antes !== null) dg += X - antes; antes = X; let mov = 0;
    if (Math.abs(dg) > .04) {
      quieto = 0; const d = dg > 0 ? 1 : -1; if (d !== dir) { dir = d; if (mira && mt > 3) mira = 0; }
      const r = off ? -Math.sign(off) * Math.min(Math.abs(off), .45 * Math.abs(dg)) : 0; off += r; mov = dg + r;
      let v = Math.max(0, mov * dir) / k / PASO / dt; v = v > 1.5 ? 1.5 + (v - 1.5) * .3 : v; v = Math.min(v, 2.7); anda(porDist(v * dt * PASO));
    } else if ((quieto += dt) > (listo ? .2 : 0)) {
      if (!mira && p >= 7 && p <= 15) { mira = 1; mt = p - 7; }
      if (!mira) { const dp = 30 * dt, a = dist(p), q = p; anda(dp); let s = dist(p) - a; if (p < q) s += PASO; off += dir * s * k; mov = dir * s * k; if (q < 7 && p >= 7) { mira = 1; mt = p - 7; } }
      else if (mt < MIRA - .001 || mt > MIRA + 2) { const f = MIRA - mt, dp = Math.min(30 * dt * (f > 0 ? lim(f / 3.5, .3, 1) : 1), f > 0 ? f : 9), a = dist(p), q = p; anda(dp); let s = dist(p) - a; if (p < q) s += PASO; off += dir * s * k; mov = dir * s * k; }
      else { if (mt > MIRA) { const b = Math.min(mt - MIRA, 14 * dt); mt -= b; p -= b; if (p < 0) p += N; } listo = 1; resp += dt; }
    }
    if (!S.mira) resp = 0; mez = lim(mez + (mira ? 1 : -1) * dt / .13, 0, 1); gira += (dir - gira) * (1 - Math.exp(-dt * 15)); if (Math.abs(dir - gira) < .01) gira = dir;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, A); const x = X + off, g = Math.abs(gira) < .12 ? .12 * (Math.sign(gira) || 1) : gira, al = 1 + Math.sin(resp * 2.6) * .004 * Math.min(1, resp);
    const pinta = (hoja, i) => c.drawImage(hoja, i % 5 * H.w, (i / 5 | 0) * H.h, H.w, H.h, -w / 2, -J.pie * k, w, J.h * k); c.save(); c.translate(x, piso); c.scale(g, al);
    const iL = Math.floor(p) % N, iM = lim(Math.round(mt), 0, FIN); if (mez < 1) { c.globalAlpha = 1 - mez; pinta(H.perro, iL); } if (mez > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = mez; pinta(H.mira, iM); } c.restore(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (o.correa !== 0) { const a = J.a[iL], b = J.b[iM], u = (a[0] + (b[0] - a[0]) * mez - J.w / 2) * k * g, v = (a[1] + (b[1] - a[1]) * mez - J.pie) * k; cuerda(x + u, piso + v, piso + 12 * k, suelo, Math.min(dt, .033), w); }
    if (!S.pinto) { S.pinto = 1; o.pinta?.(); }
  };
  /* entra caminando: un paso y un poco mas, y se para justo en su sitio */
  S.entra = () => { p = 16; mt = mira = mez = 0; listo = 1; quieto = 1; off = -dir * (PASO + dist(21) - dist(16)) * o.ancho() / J.w; antes = null; };
  S.posa = () => { p = 21; mt = MIRA; mira = mez = 1; off = 0; listo = 1; quieto = 1; antes = null; };
  S.mide = () => { mide(); cu.length = 0; antes = null; }; S.ve = v => { vis = v; }; S.w = () => W;
  return S;
}
return { crea, carga, J };
})();
