/* Vaho: un espejo empañado. Detrás del vapor hay una foto o un video real; donde pasa la mano, se ve nítido.
   La máscara es un lienzo aparte: rojo = limpio, verde = agua. */
(() => {
  const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t));
  const VS = `#version 300 es
in vec2 a; out vec2 v; void main() { v = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;
  const CAB = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
`;
  /* las gotitas se calculan una sola vez y quedan en una textura que se repite */
  const GOTAS = CAB + `
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p, float P) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(mod(i, P)), h(mod(i + vec2(1, 0), P)), f.x), mix(h(mod(i + vec2(0, 1), P)), h(mod(i + 1., P)), f.x), f.y); }
void capa(inout vec3 r, float N, float dens, float mx, float s) {
  vec2 q = v * N, i = floor(q), f = fract(q);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 e = vec2(x, y), w = mod(i + e, N) + s; if (h(w + 1.7) > dens) continue;
    vec2 c = vec2(h(w + 3.1), h(w + 7.7)) * .7 + .15, d = f - e - c; float R = mix(.16, mx, pow(h(w + 11.3), 2.2)); d.x *= 1. + .3 * h(w + 5.2); d.y *= .84 + .25 * h(w + 9.4);
    float l = length(d) / R; if (l < 1.) { float z = sqrt(1. - l * l) * R / N * 60.; if (z > r.z) r = vec3(d / R, z); }
  }
}
void main() {
  vec3 r = vec3(0.); capa(r, 170., .5, .46, 0.); capa(r, 74., .12, .42, 40.);
  float a = n(v * 6., 6.) * .3 + n(v * 24., 24.) * .26 + n(v * 96., 96.) * .24 + h(floor(v * 1024.)) * .2;
  o = vec4(r.xy * .5 + .5, min(r.z, 1.), a);
}`;
  const BAJA = CAB + `uniform sampler2D t; uniform vec4 c; uniform vec2 p; void main() { vec3 s = vec3(0.); for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) s += texture(t, c.xy + (v + (vec2(x, y) - 1.5) * p * .25) * c.zw).rgb; o = vec4(s / 16., 1.); }`;
  const BORRA = CAB + `uniform sampler2D t; uniform vec2 p; void main() { vec3 s = texture(t, v).rgb * .1; float w = .1; for (int i = 1; i < 10; i++) { float k = float(i), g = .1 * exp(-k * k / 34.); s += (texture(t, v + p * k).rgb + texture(t, v - p * k).rgb) * g; w += 2. * g; } o = vec4(s / w, 1.); }`;
  const FIN = CAB + `
uniform sampler2D uV, uB, uG, uM; uniform vec4 uC; uniform vec2 uR, uMt; uniform float uF, uE, uL; uniform vec3 uK;
void main() {
  vec2 px = v * uR / uE; vec4 g = texture(uG, px / 380.), g2 = texture(uG, px / 1370. + .37), g3 = texture(uG, mat2(.829, .559, -.559, .829) * px / 196. + .11);
  vec2 j = (vec2(g.a, g2.a) - .5) * 7. * uMt + (vec2(g3.a, g.a) - .5) * 2.4 * uMt; vec2 m = texture(uM, v + j).rg;
  float e = 2.; vec2 dm = vec2(texture(uM, v + j + vec2(uMt.x * e, 0.)).r - texture(uM, v + j - vec2(uMt.x * e, 0.)).r, texture(uM, v + j + vec2(0., uMt.y * e)).r - texture(uM, v + j - vec2(0., uMt.y * e)).r);
  float mm = m.r + (g3.a - .5) * .34 * smoothstep(0., .25, m.r) * (1. - smoothstep(.8, 1., m.r)), c = smoothstep(.16, .6, mm), fuerte = smoothstep(.12, .5, length(dm)), borde = smoothstep(.04, .26, mm) * (1. - smoothstep(.3, .62, mm)) * (.2 + .8 * fuerte);
  vec2 nn = g.xy * 2. - 1.; float go = g.b;
  /* detrás del vapor */
  vec2 q = uC.xy + v * uC.zw; vec3 b = texture(uB, vec2(v.x, 1. - v.y) + nn * go * .012).rgb;
  vec3 f = mix(b, uK, .64); f *= 1. + (g3.a - .5) * .026 + (g.a - .5) * .03 + (g2.a - .5) * .04;
  float luz = dot(nn, normalize(vec2(-.55, -.83)));
  f += go * (luz * .07 - .03) * smoothstep(.1, .5, go);
  /* donde se limpió: el reflejo, con el agua que queda en el borde */
  float agua = max(m.g, borde) * uF; vec2 re = -dm * .014 * agua + nn * go * .012 * borde;
  vec3 s = texture(uV, q + re * uC.zw).rgb; s = mix(s, s * s * (3. - 2. * s), .3) * uL;
  float br = dot(normalize(dm + 1e-4), normalize(vec2(-.5, -.86))) * fuerte;
  s += (borde * br * .085 + m.g * (.04 + br * .2)) * uF;
  float k = (1. - c) * uF; vec3 r = mix(s, f, k); r *= 1. - borde * uF * .05 * (1. + br);
  o = vec4(r, 1.);
}`;
  window.Vaho = (cv, op = {}) => {
    const gl = cv.getContext('webgl2', { alpha: false, desynchronized: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const BW = 224, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x)); return x; };
    const prog = fs => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
    const tex = (w, h, rep, mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const e = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, e); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, e); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; };
    const lienzo = t => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f; };
    let A = null, W = 1, H = 1, foco = [.5, .5], fw = 16, fh = 9, crop = [0, 0, 1, 1], bh = 126, perdido = 0, ult = null;
    const ata = (i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); };
    const arma = () => {
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      A = { baja: prog(BAJA), borra: prog(BORRA), fin: prog(FIN), V: tex(), M: tex(), G: tex(1024, 1024, 1, 1) };
      const g = prog(GOTAS), f = lienzo(A.G); gl.viewport(0, 0, 1024, 1024); gl.useProgram(g.p); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.deleteFramebuffer(f); gl.deleteProgram(g.p); gl.bindTexture(gl.TEXTURE_2D, A.G); gl.generateMipmap(gl.TEXTURE_2D);
      gl.useProgram(A.fin.p); gl.uniform1i(A.fin.u.uV, 0); gl.uniform1i(A.fin.u.uB, 1); gl.uniform1i(A.fin.u.uG, 2); gl.uniform1i(A.fin.u.uM, 3); borrones();
    };
    const borrones = () => { if (A.b) A.b.forEach(x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); }); A.b = [0, 1].map(() => { const t = tex(BW, bh); return { t, f: lienzo(t) }; }); gl.bindFramebuffer(gl.FRAMEBUFFER, null); };
    /* como object-fit: cover, con el punto de interés donde se pide */
    const recorte = () => { const a = fw / fh, r = W / H, z = r > a ? [1, a / r] : [r / a, 1]; crop = [lim(foco[0] - z[0] * foco[2], 0, 1 - z[0]), lim(foco[1] - z[1] * foco[3], 0, 1 - z[1]), z[0], z[1]]; };
    const borroso = () => { ata(0, A.V); gl.viewport(0, 0, BW, bh); gl.useProgram(A.baja.p); gl.uniform4fv(A.baja.u.c, crop); gl.uniform2f(A.baja.u.p, 1 / BW, 1 / bh); gl.bindFramebuffer(gl.FRAMEBUFFER, A.b[0].f); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.useProgram(A.borra.p); const s = BW / 224 * (op.borra || 1);
      [[1, 0], [0, 1]].forEach((d, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, A.b[1 - i].f); gl.bindTexture(gl.TEXTURE_2D, A.b[i].t); gl.uniform2f(A.borra.u.p, d[0] * s / BW, d[1] * s / BW * (W / H)); gl.drawArrays(gl.TRIANGLES, 0, 3); }); gl.bindFramebuffer(gl.FRAMEBUFFER, null); };
    arma(); foco = [.5, .5, .5, .5];
    const pe = e => { e.preventDefault(); perdido = 1; }, vu = () => { perdido = 0; arma(); if (ult) yo.fuente(ult); yo.vuelve?.(); }; cv.addEventListener('webglcontextlost', pe); cv.addEventListener('webglcontextrestored', vu);
    const yo = {
      talla(w, h, d) { W = w; H = h; const a = Math.round(w * d), b = Math.round(h * d); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } const n = Math.max(48, Math.round(BW * h / w)); if (n !== bh) { bh = n; if (!perdido) borrones(); } recorte(); },
      /* foco: el punto de la imagen (u, v) que debe quedar en el punto (x, y) del espejo, de 0 a 1 */
      foco(u, v, x, y) { foco = [u, v, x, y]; recorte(); },
      donde(u, v) { return [(u - crop[0]) / crop[2] * W, (v - crop[1]) / crop[3] * H]; }, escala() { return [W / crop[2], H / crop[3]]; },
      fuente(el) { ult = el; if (perdido) return; const w = el.videoWidth || el.naturalWidth || el.width, h = el.videoHeight || el.naturalHeight || el.height; if (!w) return; if (w !== fw || h !== fh) { fw = w; fh = h; recorte(); } ata(0, A.V); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, el); } catch { return; } borroso(); yo.hay = 1; },
      vapor() { if (!perdido && yo.hay) borroso(); },
      mascara(c) { if (perdido) return; ata(3, A.M); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); yo.mt = [1 / c.width, 1 / c.height]; },
      pinta({ vapor = 1, grano = 1, luz = .9, velo = [.9, .925, .915] } = {}) { if (perdido || !yo.hay || !yo.mt) return; const u = A.fin.u; gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(A.fin.p); ata(0, A.V); ata(1, A.b[0].t); ata(2, A.G); ata(3, A.M); gl.uniform4fv(u.uC, crop); gl.uniform2f(u.uR, W, H); gl.uniform2fv(u.uMt, yo.mt); gl.uniform1f(u.uF, vapor); gl.uniform1f(u.uE, grano); gl.uniform1f(u.uL, luz); gl.uniform3fv(u.uK, velo); gl.drawArrays(gl.TRIANGLES, 0, 3); },
      fuera() { cv.removeEventListener('webglcontextlost', pe); cv.removeEventListener('webglcontextrestored', vu); perdido = 1; gl.getExtension('WEBGL_lose_context')?.loseContext(); }
    };
    return yo;
  };

  /* ---------- lo que hace la mano sobre la máscara ---------- */
  /* letras de un solo trazo, como con el dedo. Unidad: la altura de la «a» */
  const L = {
    b: { w: .92, t: [[.24, 2.06], [.17, 1.42], [.12, .72], [.13, .12], [.33, -.02], [.60, .10], [.76, .46], [.66, .84], [.42, .98], [.17, .74]] },
    c: { w: .90, t: [[.80, .82], [.62, .99], [.36, .96], [.13, .72], [.05, .40], [.16, .10], [.40, -.02], [.66, .06], [.90, .30]] },
    a: { w: .98, t: [[.80, .86], [.58, 1.0], [.32, .94], [.11, .68], [.05, .34], [.16, .05], [.38, .0], [.60, .20], [.74, .55], [.81, .93], [.77, .52], [.79, .16], [.90, .0], [1.06, .16]] },
    r: { w: .74, t: [[.06, .80], [.16, .98], [.20, .72], [.17, .02], [.20, .52], [.36, .88], [.56, 1.0], [.74, .90]] },
    l: { w: .60, t: [[.05, .44], [.26, 1.02], [.50, 1.62], [.46, 2.10], [.30, 2.08], [.17, 1.50], [.12, .70], [.20, .12], [.38, .0], [.58, .18]] },
    v: { w: .86, t: [[.02, .86], [.12, .99], [.20, .78], [.27, .30], [.38, .0], [.52, .28], [.66, .74], [.74, 1.02], [.80, .90], [.94, .86]] },
    d: { w: 1.02, t: [[.80, .86], [.58, 1.0], [.32, .94], [.11, .68], [.05, .34], [.16, .05], [.38, .0], [.60, .20], [.76, .62], [.88, 1.40], [.94, 2.12], [.86, 1.40], [.80, .60], [.83, .14], [.95, .0], [1.10, .16]] },
    g: { w: .98, t: [[.80, .86], [.58, 1.0], [.32, .94], [.11, .68], [.05, .34], [.16, .05], [.38, .02], [.60, .24], [.76, .62], [.82, .95], [.78, .30], [.70, -.40], [.48, -.84], [.22, -.80], [.18, -.56], [.44, -.28], [.80, -.02], [1.04, .20]] },
    s: { w: .78, t: [[.70, .84], [.52, 1.0], [.28, .96], [.17, .76], [.30, .58], [.54, .44], [.64, .24], [.50, .04], [.26, -.02], [.05, .14]] },
    i: { w: .50, t: [[.05, .50], [.20, .98], [.18, .50], [.20, .12], [.34, .0], [.52, .18]], p: [.30, 1.42] },
    e: { w: .84, t: [[.10, .42], [.40, .50], [.66, .66], [.62, .92], [.40, 1.0], [.16, .80], [.06, .42], [.18, .08], [.44, -.02], [.80, .22]] },
    n: { w: .96, t: [[.05, .80], [.15, .98], [.18, .60], [.16, .02], [.22, .52], [.42, .92], [.62, .96], [.71, .70], [.70, .20], [.80, .0], [.98, .16]] },
    m: { w: 1.36, t: [[.05, .80], [.15, .98], [.18, .60], [.16, .02], [.22, .52], [.38, .92], [.54, .94], [.61, .64], [.59, .02], [.65, .52], [.82, .92], [.99, .94], [1.07, .66], [1.06, .18], [1.18, .0], [1.36, .16]] },
    x: { w: .84, t: [[.06, .92], [.24, .94], [.44, .50], [.64, .06], [.82, .06]], q: [[.76, .98], [.44, .50], [.10, .0]] },
    t: { w: .66, t: [[.26, 1.62], [.24, .90], [.22, .30], [.34, .0], [.60, .16]], q: [[.02, .98], [.30, 1.0], [.58, 1.04]] },
    ' ': { w: .5, t: null }
  };
  const cr = P => { const Q = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < 9; j++) { const t = j / 9, t2 = t * t, t3 = t2 * t, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3); Q.push([f(0), f(1)]); } } Q.push(P[P.length - 1]); return Q; };
  const largo = Q => { let l = 0; Q.forEach((p, i) => { if (i) l += Math.hypot(p[0] - Q[i - 1][0], p[1] - Q[i - 1][1]); p[2] = l; }); return l; };
  const ancho = (pal, sep = .02) => [...pal].reduce((s, k) => s + L[k].w + sep, 0);
  const escribe = (pal, x0, y0, s, inc = .18, sep = .02) => { let x = 0; const T = []; [...pal].forEach((k, n) => { const l = L[k], m = [0, .03, -.02, .015, -.03, .02][n % 6], pt = P => cr(P).map(([a, b]) => [x0 + (x + a + b * inc) * s, y0 - (b * (1 + m) + m) * s]); if (l.t) { T.push(pt(l.t)); if (l.q) T.push(pt(l.q)); if (l.p) { const [a, b] = l.p; T.push([[x0 + (x + a + b * inc) * s, y0 - b * s], [x0 + (x + a + .03 + b * inc) * s, y0 - (b - .02) * s]]); } } x += l.w + sep; }); T.forEach(largo); T.total = T.reduce((a, Q) => a + Q[Q.length - 1][2] + s * .35, 0); return T; };
  /* t: cuánto va escrito, de 0 a 1 */
  const trazo = (g, T, w, t = 1, s = 100) => { let q = T.total * t; g.lineWidth = w; for (const Q of T) { if (q <= 0) break; const fin = Q[Q.length - 1][2]; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i < Q.length; i++) { if (Q[i][2] <= q) g.lineTo(Q[i][0], Q[i][1]); else { const a = Q[i - 1], k = (q - a[2]) / (Q[i][2] - a[2] || 1); g.lineTo(a[0] + (Q[i][0] - a[0]) * k, a[1] + (Q[i][1] - a[1]) * k); break; } } g.stroke(); q -= fin + s * .35; } };
  const az = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* la mano: ida y vuelta de lado a lado, con las estrías que dejan los dedos */
  const barrido = (W, H, b) => { const paso = b * .8, n = Math.ceil((H + b * .2) / paso), P = [], F = []; let l = 0; for (let r = 0; r < n; r++) { const y0 = b * .36 + r * paso, id = r % 2; for (let i = 0; i <= 26; i++) { const u = i / 26, x = -b * .55 + (W + b * 1.1) * (id ? 1 - u : u), y = y0 + Math.sin(u * Math.PI) * b * (id ? .13 : -.13) + (u - .5) * paso * .34 + (az(r * 31 + i) - .5) * b * .02; if (P.length) l += Math.hypot(x - P[P.length - 1][0], y - P[P.length - 1][1]); P.push([x, y, l]); } F.push(l); } const D = Array.from({ length: 19 }, (_, k) => { const d = (k / 18 - .5) * 1.13; return { d, w: b / 16 * (1.15 + az(k * 7.3) * .7), a: k === 0 || k === 18 ? .55 : az(k * 3.9 + 2) < .3 ? .5 + az(k) * .22 : 1, q: d * d * b * 1.25 + az(k * 5.1) * b * .03 }; });
    /* gotas que se juntan abajo de cada pasada y caen */
    const G = []; for (let r = 0; r < n; r++) for (let k = 0; k < Math.max(2, Math.round(W / 330)); k++) { const u = lim((k + .2 + az(r * 13 + k * 7) * .7) / Math.max(2, Math.round(W / 330))), i = Math.round(u * 26), id = r % 2, p = P[r * 27 + (id ? 26 - i : i)]; G.push({ x: p[0] + az(k + r) * 20, y: p[1] + b * .54, l: p[2], h: b * (.3 + az(k * 3 + r * 5) * .7), w: b * (.026 + az(k * 9 + r) * .02), s: k * 3.1 + r }); }
    /* el borde de cada pasada no es una línea: dientes y manchitas */
    const Q = []; for (let r = 0; r < n; r++) for (const o of [-1, 1]) for (let x = 0, i = 0; x < W; i++) { const z = r * 97 + i * 5 + (o > 0 ? 41 : 0), a = b * (.12 + az(z) * .34), u = lim(x / W), id = r % 2, j = Math.min(26, Math.round((u * W + b * .55) / (W + b * 1.1) * 26)), p = P[r * 27 + (id ? 26 - j : j)]; Q.push({ x: x + a * .5, y: p[1] + o * b * (.505 + az(z + 2) * .07), l: p[2], rx: a * .62, ry: b * (.012 + az(z + 1) * .042), g: (id ? -1 : 1) * (p[0] < 0 ? 0 : Math.atan2(P[r * 27 + Math.min(26, j + 1)][1] - P[r * 27 + Math.max(0, j - 1)][1], W / 13)) }); x += a * (.7 + az(z + 3) * .9); }
    return { P, D, G, Q, l, b }; };
  const gota = (g, x, y, h, w, s, a = 1) => { if (h < 2) return; g.globalAlpha = a; g.strokeStyle = '#f00'; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); const n = Math.max(3, Math.ceil(h / 14)); let px = x; for (let i = 1; i <= n; i++) { px = x + Math.sin(i * .9 + s * 5) * w * .32 + Math.sin(i * .37 + s) * w * .5; g.lineTo(px, y + h * i / n); } g.stroke(); g.fillStyle = '#ff0'; g.beginPath(); g.ellipse(px, y + h, w * .72, w * 1.02, 0, 0, 7); g.fill(); g.globalAlpha = 1; };
  const limpia = (g, B, t) => { const q = B.l * t; if (q <= 0) return; g.strokeStyle = '#f00'; for (const k of B.D) { const f = q - k.q; if (f <= 0) continue; g.globalAlpha = k.a; g.lineWidth = k.w; g.beginPath(); let ini = 1; for (let i = 0; i < B.P.length; i++) { const p = B.P[i], y = p[1] + k.d * B.b; if (p[2] <= f) { ini ? g.moveTo(p[0], y) : g.lineTo(p[0], y); ini = 0; } else { const a = B.P[i - 1], u = (f - a[2]) / (p[2] - a[2] || 1); g.lineTo(a[0] + (p[0] - a[0]) * u, y + (a[1] - p[1]) * (1 - u)); break; } } g.stroke(); } g.globalAlpha = 1; g.fillStyle = '#f00'; for (const c of B.Q) { const f = q - c.l - B.b * .3; if (f <= 0) continue; g.globalAlpha = lim(f / (B.b * .4)); g.beginPath(); g.ellipse(c.x, c.y, c.rx, c.ry, c.g, 0, 7); g.fill(); } g.globalAlpha = 1; for (const c of B.G) gota(g, c.x, c.y, sua((q - c.l - B.b * .5) / (B.b * 5)) * c.h, c.w, c.s); };
  window.Mano = { escribe, trazo, ancho, barrido, limpia, gota, az };
})();
