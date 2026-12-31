// Acerca: una cámara que entra en fotos reales. Cada foto trae su mapa de profundidad y el mueble por separado;
// de cerca, el tejido sale de la foto macro de esa misma tela.
(() => {
  const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mez = (a, b, t) => a + (b - a) * t, sua = t => t * t * (3 - 2 * t);
  const VS = `#version 300 es
precision highp float;
in vec2 a; uniform sampler2D uD; uniform vec4 uCaja, uProf; uniform vec2 uF, uC, uR, uM; uniform float uS, uZ, uG, uCapa; out vec2 v;
void main() {
  vec2 uv = mix(uCaja.xy, uCaja.zw, a), d2 = textureLod(uD, uv, 1.).rg;
  float d = mix(uProf.x, uProf.y, uCapa < .5 ? d2.r : d2.g), Zs = uProf.w, z = Zs + (1. / (d + uProf.z) - Zs) * uG, t = Zs * (1. - 1. / uZ), q = max(z - t, Zs * .004), m = z / q;
  vec2 p = uC + (uv - uF) * uS * m + uM * ((Zs - t) / q - 1.);
  v = uv; gl_Position = vec4(p.x / uR.x * 2. - 1., 1. - p.y / uR.y * 2., clamp(q / (Zs * 6.), 0., 1.) * 1.8 - .9, 1.);
}`;
  const FS = `#version 300 es
precision highp float;
in vec2 v; out vec4 o; uniform sampler2D uT, uW; uniform vec4 uCaja; uniform vec3 uWm, uTin; uniform vec2 uF, uR, uRad; uniform float uCapa, uDet, uCm, uDes, uFr, uPx, uAlf;
float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
void main() {
  vec2 q = (v - uCaja.xy) / (uCaja.zw - uCaja.xy); vec4 c = texture(uT, q, uDes); if (c.a < .012) discard;
  vec3 col = c.rgb / c.a; float hilo = 1.;
  if (uDet > .001) {
    vec4 b = textureLod(uT, q, 5.); vec3 base = mix(b.rgb / max(b.a, .001), uWm, .35 * uDet), tela; vec2 tu = (v - uF) * uCm; { vec2 gx = dFdx(tu), gy = dFdy(tu); float k = smoothstep(.42, .58, n(tu * 1.15 + 7.3)) * smoothstep(.55, .95, length(tu)); vec3 A = textureGrad(uW, tu + .5, gx, gy).rgb, B = textureGrad(uW, tu * vec2(-1, 1) + vec2(.37, .81), gx * vec2(-1, 1), gy * vec2(-1, 1)).rgb; tela = mix(A, B, k) / uWm; } hilo = dot(tela, vec3(.333));
    float r = 1. - smoothstep(uRad.x, uRad.y, distance(v, uF)); col = mix(col, base * tela, uDet * r);
  }
  float al = c.a * uAlf;
  if (uFr < .999) { vec2 p = gl_FragCoord.xy / uPx; float w = n(p * vec2(.045, .004)) * .5 + n(p * vec2(.004, .05)) * .5, g = p.x / uR.x * .62 + (1. - p.y / uR.y) * .2 + w * .3 + (hilo - 1.) * .22; al *= smoothstep(-.03, .03, uFr * 1.34 - .1 - g); }
  o = vec4(col * al, al);
}`;
  window.Acerca = (lienzo, o) => {
    const gl = lienzo.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
    let P, U = {}, malla = {}, muerto = 0, W = 1, H = 1, D = 1; const N = o.malla || 200, tx = {}, ESP = {};
    const arma = () => {
      P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P)); gl.useProgram(P);
      U = {}; for (let i = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(P, i).name; U[n] = gl.getUniformLocation(P, n); }
      const p = new Float32Array((N + 1) * (N + 1) * 2), x = new Uint32Array(N * N * 6); let k = 0; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { p[k++] = i / N; p[k++] = j / N; } k = 0;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; x[k++] = a; x[k++] = b; x[k++] = a + 1; x[k++] = a + 1; x[k++] = b; x[k++] = b + 1; }
      malla.v = gl.createVertexArray(); gl.bindVertexArray(malla.v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, p, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, x, gl.STATIC_DRAW); malla.n = x.length;
      gl.uniform1i(U.uT, 0); gl.uniform1i(U.uD, 1); gl.uniform1i(U.uW, 2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); gl.clearColor(0, 0, 0, 0);
    };
    const AN = gl.getExtension('EXT_texture_filter_anisotropic');
    const sube = (m, prof) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !prof); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, prof ? gl.NONE : gl.BROWSER_DEFAULT_WEBGL);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m); gl.generateMipmap(gl.TEXTURE_2D); const e = prof === 0 ? gl.REPEAT : gl.CLAMP_TO_EDGE;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, e); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, e); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (AN && !prof) gl.texParameterf(gl.TEXTURE_2D, AN.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t;
    };
    const IM = {};
    const trae = (u, prof) => ESP[u] = ESP[u] || new Promise((si, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => 0) : Promise.resolve()).then(() => { if (muerto) return; IM[u] = [i, prof]; if (!gl.isContextLost()) tx[u] = sube(i, prof); si(); o.lista?.(); }); i.onerror = () => { delete ESP[u]; no(u); }; i.src = u; });
    const F = o.fotos; let listo = 0;
    const carga = f => Promise.all([trae(f.c), f.m && trae(f.m), f.d && trae(f.d, 1)].filter(Boolean)).then(() => f.ok = 1), telas = f => f.t && trae(f.t, 0).then(() => f.okT = 1);
    arma(); { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255])); gl.generateMipmap(gl.TEXTURE_2D); tx.gris = x; }
    const geo = f => {
      const r = o.marco(f, W, H), S = Math.max(r[2], r[3]) * (r[4] || 1), ox = r[5] ? r[0] + (r[2] - S) / 2 : lim(r[0] + r[2] / 2 - f.enc[0] * S, r[0] + r[2] - S, r[0]), oy = r[5] ? r[1] + (r[3] - S) / 2 : lim(r[1] + r[3] / 2 - f.enc[1] * S, r[1] + r[3] - S, r[1]);
      const Zs = f.prof ? 1 / (f.prof[2] + f.b) : 1, Zf = f.prof ? 1 / (f.prof[0] + f.b) : 1; return { r, S, ox, oy, Zs, Zf, tope: Math.log(o.cerca(W, H) * f.cm / S), c0: [ox + f.F[0] * S, oy + f.F[1] * S] };
    };
    let G = [];
    const mide = (w, h, d) => { W = w; H = h; D = d; lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); G = F.map(geo); };
    // x: 0 en reposo, 1 pegado a la tela
    const pinta = (i, x, op = {}) => {
      const f = F[i], g = G[i]; if (!f.ok) return 0; const lz = g.tope * x, z = Math.exp(lz), gr = f.prof ? 1 - sua(lim(lz / Math.log(8))) : 0, k = sua(lim(x * 1.25)), cx = mez(g.c0[0], W / 2, k), cy = mez(g.c0[1], H / 2, k), Zf = g.Zs + (g.Zf - g.Zs) * gr, t = g.Zs * (1 - 1 / z), mf = Zf / (Zf - t), M = op.raton || [0, 0], hol = f.prof ? Math.hypot(M[0], M[1]) * .5 * (1 - x) : 0;
      const e = (u, F0, c, s) => c + (u - F0) * g.S * mf + s * hol, x0 = Math.max(0, e((g.r[0] - g.ox) / g.S, f.F[0], cx, 1)), x1 = Math.min(W, e((g.r[0] + g.r[2] - g.ox) / g.S, f.F[0], cx, -1)), y0 = Math.max(0, e((g.r[1] - g.oy) / g.S, f.F[1], cy, 1)), y1 = Math.min(H, e((g.r[1] + g.r[3] - g.oy) / g.S, f.F[1], cy, -1));
      const X0 = Math.round(x0 * D), X1 = Math.round((x1 > W - hol - 1 ? W : x1) * D), Y0 = Math.round((y0 < hol + 1 ? 0 : y0) * D), Y1 = Math.round((y1 > H - hol - 1 ? H : y1) * D); if (X1 <= X0 || Y1 <= Y0) return 1;
      if (f.prof) { gl.enable(gl.SCISSOR_TEST); gl.scissor(X0, lienzo.height - Y1, X1 - X0, Y1 - Y0); } else gl.disable(gl.SCISSOR_TEST);
      const det = f.okT ? sua(lim((lz - Math.log(2.3)) / Math.log(3))) : 0; gl.uniform2f(U.uRad, ...(f.prof ? [.13, .25] : [.17, .31])); gl.bindVertexArray(malla.v); gl.uniform2f(U.uF, f.F[0], f.F[1]); gl.uniform2f(U.uC, cx, cy); gl.uniform2f(U.uR, W, H); gl.uniform1f(U.uS, g.S); gl.uniform1f(U.uZ, z); gl.uniform1f(U.uG, gr); gl.uniform4f(U.uProf, ...(f.prof ? [f.prof[0], f.prof[1], f.b] : [0, 0, 1]), g.Zs); gl.uniform1f(U.uPx, D); gl.uniform1f(U.uCm, f.cm / o.tela); gl.uniform1f(U.uFr, op.frente ?? 1); gl.uniform1f(U.uAlf, op.alfa ?? 1); gl.uniform2f(U.uM, M[0], M[1]); gl.uniform3f(U.uWm, ...(f.media || [1, 1, 1]));
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, f.d ? tx[f.d] : tx.gris); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, f.okT ? tx[f.t] : tx.gris);
      const capa = (u, caja, n, d, des) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx[u]); gl.uniform4f(U.uCaja, ...caja); gl.uniform1f(U.uCapa, n); gl.uniform1f(U.uDet, d); gl.uniform1f(U.uDes, des); gl.drawElements(gl.TRIANGLES, malla.n, gl.UNSIGNED_INT, 0); };
      gl.clear(gl.DEPTH_BUFFER_BIT); if (f.m) { gl.disable(gl.DEPTH_TEST); if (det < .999 || gr > .02) capa(f.c, [0, 0, 1, 1], 0, 0, 2.6 * sua(lim((lz - .3) / 1.4))); gl.enable(gl.DEPTH_TEST); capa(f.m, f.caja, 1, det, 0); gl.disable(gl.DEPTH_TEST); } else capa(f.c, [0, 0, 1, 1], 0, det, 0);
      return 1;
    };
    const limpia = () => { gl.disable(gl.SCISSOR_TEST); gl.viewport(0, 0, lienzo.width, lienzo.height); gl.clear(gl.COLOR_BUFFER_BIT); };
    lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); o.cae?.(); }); lienzo.addEventListener('webglcontextrestored', () => { arma(); for (const u in IM) tx[u] = sube(...IM[u]); o.lista?.(); });
    return { gl, mide, pinta, limpia, carga, telas, F, get G() { return G; }, tira() { muerto = 1; for (const u in tx) gl.deleteTexture(tx[u]); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
  };
})();
