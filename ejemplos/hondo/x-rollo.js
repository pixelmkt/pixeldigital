/* x-rollo.js: un mat que se desenrolla. El rollo se dibuja por tiras: se ve el reverso con su textura girando, su luz y su sombra */
window.ROLLO = (() => {
'use strict';
const D = document, hechos = {}, mod = (a, n) => ((a % n) + n) % n;
/* reverso: canales a lo largo y el nombre repetido */
function reverso(w, d, c) {
  const k = [Math.round(w), d, ...c].join(); if (hechos[k]) return hechos[k]; const P = Math.round(w * .62), a = D.createElement('canvas'); a.width = Math.round(w * d); a.height = P * 2 * d; const x = a.getContext('2d'); x.scale(d, d); x.fillStyle = c[0]; x.fillRect(0, 0, w, P * 2);
  x.globalAlpha = .16; x.fillStyle = '#000'; const n = Math.round(w / 6), z = w / n; for (let i = 0; i < n; i++) x.fillRect(i * z, 0, z * .42, P * 2); x.globalAlpha = 1;
  x.fillStyle = c[1]; x.textAlign = 'center'; x.textBaseline = 'middle'; const f = w * .21; x.font = `${f}px Gothic, sans-serif`; for (let j = 0; j < 4; j++) x.fillText('hondo', w / 2 + (j % 2 ? w * .25 : -w * .25), P * (j * .5 + .25)); for (let j = 0; j < 4; j++) x.fillText('hondo', w / 2 + (j % 2 ? -w * .5 : w * .5), P * (j * .5 + .25));
  return hechos[k] = { a, P };
}
/* o: c [oscuro, claro], som [x, y] hacia donde cae la sombra, fz su fuerza */
function crea(cv, o = {}) {
  const x = cv.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2); let L = 1, wM = 1, Rm = 1, pad = 1, ant = '';
  const radio = u => { const q = L - u, r = L * .0068; return Math.sqrt(r * r * Math.min(1, q / (L * .05)) + .0062 * L * q / Math.PI); };
  return {
    radio, mide(l, w) { L = l; wM = w; Rm = radio(0); pad = Math.ceil(Rm * 2.3); cv.width = Math.ceil((w + pad * 2) * d); cv.height = Math.ceil((Rm + pad) * 2 * d); cv.style.width = cv.width / d + 'px'; cv.style.height = cv.height / d + 'px'; ant = ''; },
    /* u: cuanto va desenrollado; (px, py): esquina izquierda del borde; w ancho ahi; g giro */
    pinta(u, px, py, w, g = 0) {
      const R = radio(u), cy = Rm + pad, k = [u.toFixed(1), w.toFixed(1), g.toFixed(4)].join(); cv.style.transform = `translate(${px - pad}px,${py - cy}px) rotate(${g}rad)`; cv.style.transformOrigin = `${pad}px ${cy}px`; if (k === ant) return; ant = k;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); const v = Math.min(1, (L - u) / (L * .025)); if (v <= 0) return; x.scale(d, d); x.globalAlpha = v;
      const [sx, sy] = o.som || [0, .7]; x.save(); x.shadowColor = `rgba(${o.cs || '18,12,8'},${o.fz ?? .55})`; x.shadowBlur = R * (o.bl ?? 1) * d; x.shadowOffsetX = sx * R * d; x.shadowOffsetY = sy * R * d; x.fillStyle = o.c[0]; x.fillRect(pad + 1, cy - R + 1, w - 2, 2 * R - 2); x.restore();
      const t = reverso(wM, d, o.c), n = Math.max(10, Math.min(56, Math.round(R * 1.3))), s = q => u + R * (Math.PI - Math.asin(Math.max(-1, Math.min(1, q / R))));
      for (let i = 0; i < n; i++) { const a = -Math.cos(i / n * Math.PI) * R, b = -Math.cos((i + 1) / n * Math.PI) * R, sa = s(a), sb = s(b); x.drawImage(t.a, 0, mod(-sa, t.P) * d, t.a.width, Math.max(1, (sa - sb) * d), pad, cy + a, w, b - a + .7); }
      const e = x.createLinearGradient(0, cy - R, 0, cy + R); for (const [p, q] of o.luz || [[0, 'rgba(0,0,0,.62)'], [.14, 'rgba(0,0,0,.26)'], [.34, 'rgba(255,255,255,.26)'], [.46, 'rgba(255,255,255,.12)'], [.74, 'rgba(0,0,0,.24)'], [1, 'rgba(0,0,0,.66)']]) e.addColorStop(p, q); x.fillStyle = e; x.fillRect(pad, cy - R, w, 2 * R + .7);
      x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(pad, cy - R, 1, 2 * R); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(pad + w - 1.5, cy - R, 1.5, 2 * R);
    }
  };
}
return { crea };
})();
