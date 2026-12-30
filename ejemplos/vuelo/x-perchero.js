/* x-perchero.js: un riel de bronce y las prendas que cuelgan de el. Cada prenda es una malla de tela: pesa, se atrasa cuando el riel avanza y vuelve sola a su sitio.
   Sirve para la portada (riel que corre), la ficha (una prenda sola) y las gracias. Sin librerias, WebGL2; si no hay, la tienda muestra las fotos */
window.PERCHERO = (() => {
'use strict';
const NX = 11, NY = 15, N = NX * NY, IND = (() => { const a = []; for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) { const k = j * NX + i; a.push(k, k + NX, k + 1, k + 1, k + NX, k + NX + 1); } return new Uint16Array(a); })();
/* resortes: vecinos, diagonales y uno de por medio */
const RES = (() => { const r = []; for (let j = 1; j < NY; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; if (i < NX - 1) r.push([k, k + 1, 1]); if (j < NY - 1) { r.push([k, k + NX, 1]); if (i < NX - 1) r.push([k, k + NX + 1, .55], [k + 1, k + NX, .55]); } if (i < NX - 2) r.push([k, k + 2, .30]); if (j < NY - 2) r.push([k, k + 2 * NX, .30]); } return r; })();
const VT = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 u; uniform mat4 M; uniform vec3 d; out vec2 v; out vec3 nn;
void main(){ v = u; nn = n; gl_Position = M * vec4(p + d, 1.); }`;
const FT = `#version 300 es
precision highp float; in vec2 v; in vec3 nn; uniform sampler2D t; uniform float b, k, a, bri; uniform vec3 cs, mira; uniform vec2 px; out vec4 o;
vec4 toma(){ if (b < .4) return texture(t, v); vec2 r = px * exp2(b) * .85; vec4 c = texture(t, v, b) * .28; c += texture(t, v + r * vec2(1., .35), b) * .18; c += texture(t, v + r * vec2(-1., -.35), b) * .18; c += texture(t, v + r * vec2(-.35, 1.), b) * .18; c += texture(t, v + r * vec2(.35, -1.), b) * .18; return c; }
void main(){ vec4 c = toma(); if (cs.r >= 0.) { c.a *= smoothstep(0., .20, v.x) * smoothstep(1., .80, v.x) * smoothstep(1., .92, v.y); o = vec4(cs * c.a, c.a) * a; return; }
  if (b > .3) { float q = .018 * b; c *= smoothstep(0., q, v.x) * smoothstep(1., 1. - q, v.x) * smoothstep(1., 1. - q * .5, v.y); }
  vec3 n = normalize(nn); float rev = 1.; if (dot(n, mira) < 0.) { n = -n; rev = .74; }
  float l = dot(n, vec3(-.436, .291, .851)), e = pow(max(dot(n, vec3(-.225, .15, .963)), 0.), 26.);
  float s = clamp(.46 + .54 * l / .851, .30, 1.22) + (e - .37) * .16 * bri; o = vec4(c.rgb * s * k * rev, c.a) * a; }`;
const VR = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 u; uniform mat4 M; uniform vec3 d; out vec3 nn; out float w; void main(){ nn = n; w = u.x; gl_Position = M * vec4(p + d, 1.); }`;
const FR = `#version 300 es
precision highp float; in vec3 nn; in float w; uniform vec4 cs; out vec4 o; void main(){ if (cs.a > 0.) { float s = 1. - w * w; o = vec4(cs.rgb, 1.) * cs.a * s; return; }
  vec3 n = normalize(nn); float l = dot(n, vec3(-.35, .82, .45)), e = pow(max(l, 0.), 22.), r = smoothstep(.10, -.55, n.y) * .30; vec3 c = vec3(.80, .60, .29) * (.30 + .72 * max(l, 0.)) + vec3(1., .93, .74) * e * .85 + vec3(.86, .60, .30) * r; o = vec4(c, 1.) * smoothstep(1., .86, abs(w)); }`;
const VF = `#version 300 es
layout(location=0) in vec2 p; out vec2 v; void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
/* el telon: lienzo pintado a mano, teñido con dos tonos; el que viene baja desde arriba con su liston */
const FF = `#version 300 es
precision highp float; in vec2 v; uniform sampler2D t; uniform vec3 a0, a1, b0, b1; uniform vec2 f, oa, ob; uniform float e, asp, mv, li, alto; out vec4 o;
vec3 lienzo(vec2 p, vec3 d, vec3 c, vec2 q){ float g = texture(t, vec2(p.x * asp, p.y) * .60 + q).r; return mix(d, c, clamp((g - .5) * 1.12 + .5 + li, 0., 1.)); }
void main(){ vec2 c = (v - f) * vec2(asp, 1.); float luz = .13 - .34 * dot(c, c) / (.6 + asp * .35); float y = v.y - e; vec3 r;
  if (y < 0.) { float on = sin(v.x * 17. + 1.3) * .5 + sin(v.x * 31. + e * 9.) * .3; r = lienzo(vec2(v.x, y), b0, b1, ob); r *= 1. + on * mv * .10 * smoothstep(-.9, 0., y); r = mix(b0 * .55, r, clamp(1. + luz, 0., 1.4)); }
  else { r = lienzo(v, a0, a1, oa); r = mix(a0 * .55, r, clamp(1. + luz, 0., 1.4)); if (e > -.05) { float s = exp(-y / .055) * .50 + exp(-y / .012) * .25; r *= 1. - s; } }
  float h = alto, q = (y + h * .5) / h; if (e > -.05 && q > 0. && q < 1.) { float z = sqrt(1. - pow(q * 2. - 1., 2.)); vec3 m = mix(vec3(.23, .11, .07), vec3(.60, .33, .19), clamp(z * .8 + (.42 - q) * .75, 0., 1.)); m *= .92 + .16 * texture(t, vec2(v.x * asp * .35, q * .01)).r; r = mix(r, m, smoothstep(0., .12, q) * smoothstep(1., .88, q)); }
  o = vec4(r, 1.); }`;
const mz = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), hexa = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
/* curva suave por puntos parejos */
const curva = (K, i0, v) => { const n = K.length, q = lim(v - i0, 0, n - 1.0001), i = Math.floor(q), f = q - i, a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(n - 1, i + 2)]; return b.map((_, k) => { const m0 = (c[k] - a[k]) / 2, m1 = (d[k] - b[k]) / 2, f2 = f * f, f3 = f2 * f; return (2 * f3 - 3 * f2 + 1) * b[k] + (f3 - 2 * f2 + f) * m0 + (3 * f2 - 2 * f3) * c[k] + (f3 - f2) * m1; }); };

/* ---------- la tela ---------- */
class Prenda {
  constructor(o) { Object.assign(this, { dura: 1, visto: 0, ro: 0, vro: 0, pi: 0, vpi: 0, ox: 0, oy: 0, oz: 0, ya: 0, vx: 0, vz: 0, lista: 0, fuera: 1 }, o);
    this.p = new Float32Array(N * 3); this.q = new Float32Array(N * 3); this.n = new Float32Array(N * 3); this.l = new Float32Array(N * 3); this.uv = new Float32Array(N * 2); this.m = new Float32Array(9); this.sem = (o.sem || 0) * 1.7;
    for (let j = 0; j < NY; j++) { const v = j < 1 ? 0 : this.rig + (1 - this.rig) * (j - 1) / (NY - 2); for (let i = 0; i < NX; i++) { const u = i / (NX - 1), k = j * NX + i, f = lim((v - this.rig) / (1 - this.rig)); this.uv[k * 2] = u; this.uv[k * 2 + 1] = v; this.l[k * 3] = (u - this.cx) * this.w; this.l[k * 3 + 1] = (this.riel - v) * this.h; this.l[k * 3 + 2] = (.018 * Math.sin(u * 13 + this.sem) + .012 * Math.sin(u * 23 + this.sem * 2 + v * 3)) * f * this.blando; } }
    this.lar = RES.map(([a, b, k]) => { const x = this.l[a * 3] - this.l[b * 3], y = this.l[a * 3 + 1] - this.l[b * 3 + 1], z = this.l[a * 3 + 2] - this.l[b * 3 + 2]; return Math.hypot(x, y, z); }); }
  gira() { const cy = Math.cos(this.ya), sy = Math.sin(this.ya), cz = Math.cos(this.ro), sz = Math.sin(this.ro), cx = Math.cos(this.pi), sx = Math.sin(this.pi), m = this.m; m[0] = cy * cz + sy * sx * sz; m[1] = cx * sz; m[2] = -sy * cz + cy * sx * sz; m[3] = -cy * sz + sy * sx * cz; m[4] = cx * cz; m[5] = sy * sz + cy * sx * cz; m[6] = sy * cx; m[7] = -sx; m[8] = cy * cx; }
  meta(k) { const l = this.l, m = this.m, x = l[k], y = l[k + 1], z = l[k + 2]; return [this.ox + m[0] * x + m[3] * y + m[6] * z, this.oy + m[1] * x + m[4] * y + m[7] * z, this.oz + m[2] * x + m[5] * y + m[8] * z]; }
  coloca(x, y, z, ya) { this.ox = x; this.oy = y; this.oz = z; this.ya = ya; this.gira(); for (let k = 0; k < N * 3; k += 3) { const t = this.meta(k); this.p[k] = this.q[k] = t[0]; this.p[k + 1] = this.q[k + 1] = t[1]; this.p[k + 2] = this.q[k + 2] = t[2]; } this.vx = this.vz = this.ro = this.vro = this.pi = this.vpi = 0; this.lista = 1; }
  /* el gancho va a (x,y,z) con giro ya; dt fijo */
  paso(x, y, z, ya, dt, t, viento, it) {
    if (!this.lista) { this.coloca(x, y, z, ya); return; }
    const vx = (x - this.ox) / dt, vz = (z - this.oz) / dt, ax = lim((vx - this.vx) / dt, -26, 26), az = lim((vz - this.vz) / dt, -26, 26), dy = ya - this.ya, c = Math.cos(ya), s = Math.sin(ya), lx = ax * c - az * s, lz = ax * s + az * c;
    this.vx = vx; this.vz = vz; const W = 15.5, D = 1.5;
    this.vro += (-W * this.ro - D * this.vro + lx * .85) * dt; this.ro = lim(this.ro + this.vro * dt, -.42, .42); this.vpi += (-W * this.pi - D * this.vpi - lz * .85) * dt; this.pi = lim(this.pi + this.vpi * dt, -.45, .45);
    /* la tela acompaña una parte del viaje: el resto es su atraso */
    const ac = .72, px = (x - this.ox) * ac, pz = (z - this.oz) * ac, g = dy * ac, cg = Math.cos(g), sg = Math.sin(g), p = this.p, q = this.q; for (let k = NX * 6; k < N * 3; k += 3) { for (const a of [p, q]) { const X = a[k] - this.ox, Z = a[k + 2] - this.oz; a[k] = this.ox + X * cg + Z * sg + px; a[k + 2] = this.oz - X * sg + Z * cg + pz; } }
    this.ox = x; this.oy = y; this.oz = z; this.ya = ya; this.gira();
    for (let k = 0; k < NX * 6; k += 3) { const m = this.meta(k); p[k] = q[k] = m[0]; p[k + 1] = q[k + 1] = m[1]; p[k + 2] = q[k + 2] = m[2]; }
    const am = Math.exp(-dt * 2.1), ks = 1 - Math.exp(-dt * 7.5 * this.dura), m = this.m;
    for (let k = NX * 6; k < N * 3; k += 3) { const f = (Math.floor(k / 3 / NX) - 1) / (NY - 2), u = this.uv[k / 3 * 2], T = this.meta(k), w = viento * f * (Math.sin(t * 1.25 + this.sem * 3 + u * 2.6 + f * 1.8) * .62 + Math.sin(t * 2.3 + this.sem + u * 5.2 - f * 2.9) * .38), wl = viento * f * .30 * Math.sin(t * .9 + this.sem * 2); const F = [m[6] * w + m[0] * wl, -4.2 * (1 - Math.min(1, this.dura * .1)), m[8] * w + m[2] * wl];
      for (let a = 0; a < 3; a++) { const y0 = p[k + a], v = (y0 - q[k + a]) * am; q[k + a] = y0; p[k + a] = y0 + v + F[a] * dt * dt; p[k + a] += (T[a] - p[k + a]) * ks * (1.25 - f * .75); }
      const X = p[k] - T[0], Y = p[k + 1] - T[1], Z = p[k + 2] - T[2], d = Math.hypot(X, Y, Z), M = .02 + .42 * f / Math.sqrt(this.dura); if (d > M) { const e = M / d; p[k] = T[0] + X * e; p[k + 1] = T[1] + Y * e; p[k + 2] = T[2] + Z * e; } }
    for (let n = 0; n < it; n++) for (let e = 0; e < RES.length; e++) { const [a, b, k] = RES[e], A = a * 3, B = b * 3, X = p[B] - p[A], Y = p[B + 1] - p[A + 1], Z = p[B + 2] - p[A + 2], d = Math.sqrt(X * X + Y * Y + Z * Z) || 1e-6, fa = a < NX * 2 ? 0 : 1, fb = b < NX * 2 ? 0 : 1, sw = fa + fb; if (!sw) continue; const c = (d - this.lar[e]) / d * k / sw, ca = c * fa, cb = c * fb; p[A] += X * ca; p[A + 1] += Y * ca; p[A + 2] += Z * ca; p[B] -= X * cb; p[B + 1] -= Y * cb; p[B + 2] -= Z * cb; }
  }
  empuja(x, y, dx, dy, r, fz) { const p = this.p, q = this.q; for (let k = NX * 6; k < N * 3; k += 3) { const X = p[k] - x, Y = p[k + 1] - y, d = Math.sqrt(X * X + Y * Y) / r; if (d < 1) { const g = (1 - d * d) ** 2, f = lim((Math.floor(k / 3 / NX) - 1) / 5); q[k] -= dx * g * f * fz; q[k + 1] -= dy * g * f * fz * .35; q[k + 2] += Math.hypot(dx, dy) * g * f * fz * .75; } } }
  normales() { const p = this.p, n = this.n; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = (j * NX + i) * 3, a = (j * NX + Math.max(0, i - 1)) * 3, b = (j * NX + Math.min(NX - 1, i + 1)) * 3, c = (Math.max(0, j - 1) * NX + i) * 3, d = (Math.min(NY - 1, j + 1) * NX + i) * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[d], vy = p[c + 1] - p[d + 1], vz = p[c + 2] - p[d + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; n[k] = x / l; n[k + 1] = y / l; n[k + 2] = z / l; } }
}

/* ---------- la escena ---------- */
function crea(cv, op = {}) {
  let gl; try { gl = cv.getContext('webgl2', { alpha: false, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.__filma }); } catch (e) { gl = null; } if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u, ok: gl.getProgramParameter(p, gl.LINK_STATUS) }; };
  const PT = pr(VT, FT), PR = pr(VR, FR), PF = pr(VF, FF); if (!PT.ok || !PR.ok || !PF.ok) return null;
  const S = { gl, viva: 1, W: 1, H: 1, prendas: [], tex: {}, rieles: [] }, M = new Float32Array(16); let cierra = 0;
  const bF = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bF); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const vF = gl.createVertexArray(); gl.bindVertexArray(vF); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const iT = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iT); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, IND, gl.STATIC_DRAW);
  const NR = 90, bR = new Float32Array((NR + 1) * 2 * 8), nuevoR = () => { const g = gl.createBuffer(), v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, g); gl.bufferData(gl.ARRAY_BUFFER, bR.byteLength, gl.DYNAMIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o); }); gl.bindVertexArray(null); return { g, v, a: 0, b: 0, y: 0, no: 1 }; };
  const an = gl.getExtension('EXT_texture_filter_anisotropic');
  S.textura = (src, gris) => S.tex[src] ??= (async () => { const im = new Image(); im.decoding = 'async'; im.src = src; try { await im.decode(); } catch { return null; } if (cierra) return null; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !gris); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const w = gris ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return { t, w: im.naturalWidth, h: im.naturalHeight }; })();
  S.cuelga = o => { const p = new Prenda({ blando: 1, ...o }); p.va = gl.createVertexArray(); p.bp = gl.createBuffer(); p.bn = gl.createBuffer(); p.bu = gl.createBuffer(); gl.bindVertexArray(p.va); gl.bindBuffer(gl.ARRAY_BUFFER, p.bp); gl.bufferData(gl.ARRAY_BUFFER, p.p.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, p.bn); gl.bufferData(gl.ARRAY_BUFFER, p.n.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, p.bu); gl.bufferData(gl.ARRAY_BUFFER, p.uv, gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iT); gl.bindVertexArray(null); S.prendas.push(p); if (o.src) S.textura(o.src).then(t => { if (t) { p.t = t; op.llega?.(p); } }).catch(() => op.falta?.(p)); return p; };
  S.quita = p => { S.prendas = S.prendas.filter(x => x !== p); };
  S.mide = (W, H, dpr) => { S.W = W; S.H = H; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height); };
  /* camara: v = { alto: metros que se ven en z 0, arriba: aire sobre el riel, ojo: altura del ojo, lejos: distancia, x } */
  S.camara = v => { S.v = v; const D = v.lejos, n = .25, f = 14, k = n / D, A = S.W / S.H, t = (v.arriba - v.ojo) * k, b = (v.arriba - v.alto - v.ojo) * k, r = v.alto * A / 2 * k; M.fill(0); const P = [n / r, 2 * n / (t - b), (t + b) / (t - b), -(f + n) / (f - n), -2 * f * n / (f - n)]; M[0] = P[0]; M[5] = P[1]; M[9] = P[2]; M[10] = P[3]; M[11] = -1; M[14] = P[4];
    const x = v.x || 0; M[12] = -x * P[0]; M[13] = -v.ojo * P[1] - D * P[2] * 1; M[14] = P[4] - D * P[3]; M[15] = D; };
  S.aPantalla = (x, y, z) => { const w = M[11] * z + M[15], X = M[0] * x + M[8] * z + M[12], Y = M[5] * y + M[9] * z + M[13]; return [(X / w * .5 + .5) * S.W, (.5 - Y / w * .5) * S.H]; };
  S.aMundo = (px, py, z) => { const w = M[15] - z, X = (px / S.W * 2 - 1) * w, Y = (1 - py / S.H * 2) * w; return [(X - M[12] - M[8] * z) / M[0], (Y - M[13] - M[9] * z) / M[5]]; };
  /* riel: punto(s) -> [x,z], s de a a b */
  S.riel = (n, punto, a, b, y0 = 0, R = .0115) => { const rl = S.rieles[n] ??= nuevoR(); Object.assign(rl, { a, b, y: y0, no: 0 }); const v = S.v; for (let i = 0; i <= NR; i++) { const s = mz(a, b, i / NR), p = punto(s), q = punto(s + .02), c = punto(s - .02); let tx = q[0] - c[0], tz = q[1] - c[1], l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; let ex = (v.x || 0) - p[0], ey = v.ojo - y0, ez = v.lejos - p[1]; l = Math.hypot(ex, ey, ez); ex /= l; ey /= l; ez /= l; let lx = -tz * ey, ly = tz * ex - tx * ez, lz = tx * ey; l = Math.hypot(lx, ly, lz) || 1; lx /= l; ly /= l; lz /= l; if (ly < 0) { lx = -lx; ly = -ly; lz = -lz; } [1, -1].forEach((g, j) => { const o = (i * 2 + j) * 8; bR[o] = p[0] + lx * R * g; bR[o + 1] = y0 + ly * R * g; bR[o + 2] = p[1] + lz * R * g; bR[o + 3] = lx * g * .97 + ex * .26; bR[o + 4] = ly * g * .97 + ey * .26; bR[o + 5] = lz * g * .97 + ez * .26; bR[o + 6] = g; bR[o + 7] = s; }); } gl.bindBuffer(gl.ARRAY_BUFFER, rl.g); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bR); };
  const tubo = (rl, a, b, sombra) => { const i0 = Math.max(0, Math.floor((a - rl.a) / (rl.b - rl.a) * NR)), i1 = Math.min(NR, Math.ceil((b - rl.a) / (rl.b - rl.a) * NR)); if (i1 <= i0) return; gl.useProgram(PR.p); gl.uniformMatrix4fv(PR.u.M, false, M); if (sombra) { gl.uniform4f(PR.u.cs, ...sombra.c, sombra.a); gl.uniform3f(PR.u.d, .07, -.055, -.30); } else { gl.uniform4f(PR.u.cs, 0, 0, 0, 0); gl.uniform3f(PR.u.d, 0, 0, 0); } gl.bindVertexArray(rl.v); gl.drawArrays(gl.TRIANGLE_STRIP, i0 * 2, (i1 - i0 + 1) * 2); };
  /* pinta: { a:[osc,cla], b:[osc,cla], e: borde del telon que baja, f: foco de luz } */
  S.pinta = o => { if (window.__salta || !S.viva || gl.isContextLost()) return; const te = S.telon; gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE0);
    gl.useProgram(PF.p); gl.bindVertexArray(vF); const u = PF.u; if (te) gl.bindTexture(gl.TEXTURE_2D, te.t); gl.uniform1i(u.t, 0); gl.uniform3fv(u.a0, hexa(o.a[0])); gl.uniform3fv(u.a1, hexa(o.a[1])); gl.uniform3fv(u.b0, hexa((o.b || o.a)[0])); gl.uniform3fv(u.b1, hexa((o.b || o.a)[1])); gl.uniform2f(u.f, ...(o.f || [.5, .4])); gl.uniform2f(u.oa, ...(o.oa || [0, 0])); gl.uniform2f(u.ob, ...(o.ob || [0, 0])); gl.uniform1f(u.e, o.e ?? -1); gl.uniform1f(u.asp, S.W / S.H); gl.uniform1f(u.mv, o.mv || 0); gl.uniform1f(u.li, o.li || 0); gl.uniform1f(u.alto, Math.max(.012, 15 / S.H)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const L = S.prendas.filter(p => p.t && !p.fuera && p.lista).sort((a, b) => a.s - b.s), sc = hexa(o.sombra || '#1a1430');
    L.forEach(p => { p.normales(); gl.bindBuffer(gl.ARRAY_BUFFER, p.bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, p.p); gl.bindBuffer(gl.ARRAY_BUFFER, p.bn); gl.bufferSubData(gl.ARRAY_BUFFER, 0, p.n); });
    const tela = (p, d, cs, b, a, k) => { const u = PT.u; gl.useProgram(PT.p); gl.bindTexture(gl.TEXTURE_2D, p.t.t); gl.uniform1i(u.t, 0); gl.uniformMatrix4fv(u.M, false, M); gl.uniform3f(u.d, ...d); gl.uniform3f(u.cs, ...cs); gl.uniform1f(u.b, b); gl.uniform1f(u.a, a); gl.uniform1f(u.k, k); gl.uniform1f(u.bri, p.bri ?? 1); gl.uniform2f(u.px, 1 / p.t.w, 1 / p.t.h); const l = Math.hypot(p.ox - (S.v.x || 0), S.v.lejos - p.oz); gl.uniform3f(u.mira, ((S.v.x || 0) - p.ox) / l, 0, (S.v.lejos - p.oz) / l); gl.bindVertexArray(p.va); gl.drawElements(gl.TRIANGLES, IND.length, gl.UNSIGNED_SHORT, 0); };
    const RL = S.rieles.filter(Boolean); RL.forEach(rl => { if (!rl.no) tubo(rl, rl.a, rl.b, { c: sc, a: .26 }); }); L.forEach(p => { const a = (p.som ?? 1) * .34; if (a > .01) { tela(p, [.085, -.06, -.30], sc, 5.2 + Math.log2(p.t.h / 1240), a, 1); tela(p, [.035, -.03, -.14], sc, 4 + Math.log2(p.t.h / 1240), a * .55, 1); } });
    const cuelgan = (l, rl) => { let s0 = rl && !rl.no ? rl.a : 0; l.forEach(p => { if (rl && !rl.no) { tubo(rl, s0, p.s, 0); s0 = Math.max(s0, p.s); } tela(p, [0, 0, 0], [-1, -1, -1], p.bl || 0, 1, p.luz ?? 1); }); if (rl && !rl.no) tubo(rl, s0, rl.b, 0); }; if (RL.length) RL.forEach((rl, n) => cuelgan(L.filter(p => (p.r || 0) === n), rl)); else cuelgan(L); gl.bindVertexArray(null); };
  S.cierra = () => { cierra = 1; S.viva = 0; gl.getExtension('WEBGL_lose_context')?.loseContext(); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); S.viva = 0; if (!cierra) op.cae?.(); });
  S.textura(op.telon || 'img/telon.webp', 1).then(t => { S.telon = t; op.telonListo?.(); }).catch(() => {});
  return S;
}
return { crea, curva, lim, mz };
})();
