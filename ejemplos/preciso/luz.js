// luz.js: una foto real de un carro, su relieve y una sola luz que la recorre. WebGL2, sin librerias
window.Luz = (cv, { base = 'at/', movil = false, listo, falla } = {}) => {
  const g = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FILMA });
  if (!g) { falla && falla(); return null; }
  const V = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;
  const F = `#version 300 es
precision highp float;
uniform sampler2D F, R, K;
uniform vec2 S;      // lienzo en pixeles
uniform vec3 C;      // camara: centro x, y (en anchos de foto) y anchos de foto por pantalla
uniform vec4 L;      // luz: x, y, z, fuerza
uniform vec4 E;      // faro, stop, ambiente, luz de relleno
uniform vec2 G;      // oscurece a la izquierda (texto): fuerza y borde
out vec4 o;
const float A = ${(2400 / 4000).toFixed(4)};
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
float az(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  vec2 q = (gl_FragCoord.xy - .5 * S) / S.x * C.z; vec2 u = vec2(C.x + q.x, C.y - q.y);
  vec2 t = vec2(u.x, u.y / A);
  vec2 bd = smoothstep(vec2(0.), vec2(.02, .012), t) * smoothstep(vec2(0.), vec2(.02, .02), 1. - t);
  float dentro = bd.x * bd.y; vec2 ce = (t - vec2(.53, .715)) / vec2(.50, .285); float charco = pow(smoothstep(1.02, 0., dot(ce, ce)), 1.25) * 1.25;
  vec3 k = texture(K, t).rgb;            // carro, suelo, faros
  vec3 r = texture(R, t).rgb;
  float car = k.r, sue = 1. - car;
  vec3 n = normalize(vec3(r.r * 2. - 1., r.g * 2. - 1., -.02 - sqrt(max(0., 1. - pow(r.r * 2. - 1., 2.) - pow(r.g * 2. - 1., 2.)))));
  float Z = r.b + .6;
  vec3 P = vec3((u.x - .5) * Z * 7.407, (u.y - .55 * A) * Z * 7.407, Z * 10.);
  vec3 f = lin(texture(F, t).rgb);
  vec3 l = L.xyz - P; float d2 = dot(l, l); vec3 ln = l / sqrt(d2);
  float dif = clamp(dot(n, ln) * .72 + .28, 0., 1.);
  float cae = 14. / (pow(d2, 1.72) + 3.);
  // tubo de luz: se refleja en la pintura y dibuja la linea que corre por la carroceria
  vec3 vi = normalize(P); vec3 rf = reflect(vi, n);
  vec3 al = P + rf * (max(.2, P.z - L.z) / max(.25, -rf.z));   // donde el rayo reflejado cruza el plano del tubo
  float s = al.x - L.x; float bri = exp(-s * s * 1.1) * car;
  vec3 c = f * (E.z + L.w * dif * cae);
  float lu = dot(f, vec3(.333)); c += smoothstep(.12, .45, lu) * (lu * .8 + .2) * bri * L.w * .16 * smoothstep(8., 1.5, sqrt(d2));
  c += f * E.w;
  c *= mix(1., .8 * charco, sue);
  // faros encendidos, con su resplandor
  float delante = step(u.x, .5);
  vec3 frio = vec3(1.0, .97, .92), rojo = vec3(1.0, .045, .02);
  float d1 = seg(u, vec2(.2065, .2822), vec2(.3095, .2655)), d3 = min(seg(u, vec2(.8905, .1475), vec2(.9300, .2180)), seg(u, vec2(.9300, .2180), vec2(.9520, .2660)));
  c += k.b * mix(rojo * E.y * 1.3, frio * E.x * 3.4, delante);
  c *= dentro;
  c += frio * E.x * (exp(-d1 * 120.) * .34 + exp(-d1 * 34.) * .05) + rojo * E.y * (exp(-d3 * 110.) * .42 + exp(-d3 * 30.) * .10);
  c = 1. - exp(-c * 1.55);
  c = pow(c, vec3(1. / 2.2));
  float x = gl_FragCoord.x / S.x;
  c *= 1. - G.x * (1. - smoothstep(G.y * .35, G.y, x));
  o = vec4(c + (az(gl_FragCoord.xy) - .5) / 255., 1.);
}`;
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; };
  const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, V)); g.attachShader(p, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { falla && falla(); return null; }
  g.useProgram(p); const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const al = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(al); g.vertexAttribPointer(al, 2, g.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['F', 'R', 'K', 'S', 'C', 'L', 'E', 'G']) U[n] = g.getUniformLocation(p, n);
  g.uniform1i(U.F, 0); g.uniform1i(U.R, 1); g.uniform1i(U.K, 2);
  const maxi = g.getParameter(g.MAX_TEXTURE_SIZE);
  const trae = (i, n, mip) => new Promise((si, no) => {
    const im = new Image(); im.decoding = 'async'; im.onerror = no; im.src = base + n;
    im.onload = async () => { try { await im.decode(); } catch (e) {}
      const tx = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tx); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, g.RGB, g.UNSIGNED_BYTE, im);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      if (mip) { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); } else g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      si(); };
  });
  let ya = false, muerto = false;
  Promise.all([trae(0, movil || maxi < 4096 ? 'm.webp' : 'g.webp', true), trae(1, 'r.webp', false), trae(2, 'k.webp', true)]).then(() => { if (!muerto) { ya = true; listo && listo(); } }, () => falla && falla());
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ya = false; falla && falla(); });
  return {
    get ya() { return ya; },
    mide(w, h) { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; g.viewport(0, 0, w, h); return true; } return false; },
    pinta(e) {
      if (!ya) return;
      g.uniform2f(U.S, cv.width, cv.height); g.uniform3f(U.C, e.cx, e.cy, e.z); g.uniform4f(U.L, e.lx, e.ly, e.lz, e.li); g.uniform4f(U.E, e.faro, e.stop, e.amb, e.rel); g.uniform2f(U.G, e.gs || 0, e.gx || .5);
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
    fin() { muerto = true; ya = false; const x = g.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
  };
};
