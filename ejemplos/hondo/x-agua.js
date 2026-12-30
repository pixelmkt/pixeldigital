/* x-agua.js: la piscina. Agua de verdad (un video corto en 32 cuadros) que mueve las letras de mosaico del fondo. Tu dedo hace ondas y de noche prende la luz */
window.AGUA = (() => {
'use strict';
const D = document, N = 32, FW = 1280, FH = 484, FPS = 7.5, CEL = 160;
let cv, gl, U, tx = {}, fr = [], hay = 0, W = 0, H = 0, d = 1, noche = 0, off = 0, caja = [0, 0, 1, 1], kA = -1, kB = -1, malo = 0, lento = 0, nivel = 1;
let RW = 160, RH = 90, r0, r1, rb, viva = 0, acum = 0, luz = [.5, .5, 0], luzM = [.5, .5, 0], ult = null, pide = 0;

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D a,b,l,r;uniform vec2 res,rt;uniform vec3 luz;uniform float m,off,esc,noche,d,let_;uniform vec4 caja;
vec3 agua(vec2 p){vec2 u=p/(vec2(${FW}.,${FH}.)*esc);u=abs(mod(u+1.,2.)-1.);u=u*.996+.002;return mix(texture2D(a,u).rgb,texture2D(b,u).rgb,m);}
float lu(vec3 c){return dot(c,vec3(.3,.55,.15));}
void main(){
 vec2 v=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/d,p=v+vec2(0.,off),q=v*d/res,e=1./rt;
 vec2 g=vec2(texture2D(r,q+vec2(e.x,0.)).r-texture2D(r,q-vec2(e.x,0.)).r,texture2D(r,q+vec2(0.,e.y)).r-texture2D(r,q-vec2(0.,e.y)).r);
 vec2 w=p-g*120.;vec3 c=agua(w);float s=9.*esc;
 vec2 n=vec2(lu(agua(w+vec2(s,0.)))-lu(agua(w-vec2(s,0.))),lu(agua(w+vec2(0.,s)))-lu(agua(w-vec2(0.,s))));
 float br=lu(c)/.56,bril=(g.x+g.y)*1.6;
 vec3 o=c;
 if(let_>.5){vec2 t=(v+n*46.*esc*.8-g*150.-caja.xy)/caja.zw;if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){vec4 k=texture2D(l,t);vec3 z=k.rgb/max(k.a,.001)*(.42+.72*br*br)+vec3(.0,.03,.05);o=mix(o,z,k.a);}}
 vec3 nc=mix(vec3(.008,.045,.10),vec3(.03,.24,.36),smoothstep(.25,1.05,br));nc+=vec3(.10,.42,.48)*pow(max(br-.92,0.),1.3)*1.1;
 float dl=distance(v,luz.xy*res/d)/(min(res.x,res.y)/d*.62);nc+=(vec3(.10,.55,.60)*(.25+.95*br*br))*exp(-dl*dl*2.2)*luz.z;
 o=mix(o,nc,noche);o+=bril*mix(vec3(.9),vec3(.35,.7,.8),noche);
 gl_FragColor=vec4(o,1.);}`;

function tex(u, f, w, h) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, f, w || 1, h || 1, 0, f, gl.UNSIGNED_BYTE, null); return t; }
const sube = (u, t, im, f = gl.RGB) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, im); };

/* el lienzo recién se ve cuando ya tiene agua; sin WebGL queda la foto quieta */
let visto = 0; const luzca = () => { if (visto) return; visto = 1; cv.classList.add('va'); D.documentElement.classList.add('con-agua'); };
const falla = () => { malo = 1; cv.classList.add('sin'); const im = new Image(); im.onload = luzca; im.src = 'agua/a00.webp'; return false; };
function nace() {
  if (cv) return !malo; cv = D.createElement('canvas'); cv.className = 'agua'; cv.setAttribute('aria-hidden', 'true');
  gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return falla();
  const s = (t, c) => { const x = gl.createShader(t); gl.shaderSource(x, c); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }, P = gl.createProgram();
  gl.attachShader(P, s(gl.VERTEX_SHADER, VS)); gl.attachShader(P, s(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return falla();
  gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const q = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
  U = Object.fromEntries(['a', 'b', 'l', 'r', 'res', 'rt', 'luz', 'm', 'off', 'esc', 'noche', 'd', 'let_', 'caja'].map(n => [n, gl.getUniformLocation(P, n)])); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  tx = { a: tex(0, gl.RGB), b: tex(1, gl.RGB), l: tex(2, gl.RGBA), r: tex(3, gl.LUMINANCE) }; ['a', 'b', 'l', 'r'].forEach((n, i) => gl.uniform1i(U[n], i));
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); falla(); }); carga(); return true;
}
/* el primer cuadro sale apenas llega; los demas entran en orden */
async function carga() {
  const una = async i => { const im = new Image(); im.src = `agua/a${String(i).padStart(2, '0')}.webp`; await im.decode(); return self.createImageBitmap ? createImageBitmap(im).catch(() => im) : im; };
  try { fr[0] = await una(0); hay = 1; pide = 1; const cola = Array.from({ length: N - 1 }, (_, i) => i + 1), va = async () => { while (cola.length) { const i = cola.shift(); try { fr[i] = await una(i); } catch {} let n = 0; while (fr[n]) n++; hay = n; } }; await Promise.all([va(), va(), va()]); } catch { falla(); }
}
/* las letras: mosaico de piscina, pieza por pieza */
function letras(txt, w, fam) {
  const D2 = Math.min(devicePixelRatio || 1, 2), an = Math.min(2048, Math.round(w * D2)), col = innerWidth < 700 ? 92 : 132, z = an / col, a = D.createElement('canvas'), x = a.getContext('2d', { willReadFrequently: true });
  x.font = `100px ${fam}`; const m = x.measureText(txt), fs = 100 * col * .992 / m.width; x.font = `${fs}px ${fam}`; const m2 = x.measureText(txt), up = Math.ceil(m2.actualBoundingBoxAscent) + 1, fil = up + Math.ceil(m2.actualBoundingBoxDescent) + 1, S = 4; a.width = col * S; a.height = fil * S; x.scale(S, S); x.font = `${fs}px ${fam}`; x.fillText(txt, -m2.actualBoundingBoxLeft * -1 + (col - m2.width) / 2, up); const px = x.getImageData(0, 0, col * S, fil * S).data;
  const c = D.createElement('canvas'); c.width = an; c.height = Math.round(fil * z); const g = c.getContext('2d'); let sem = 7; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647, jun = Math.max(.9, z * .085);
  for (let j = 0; j < fil; j++) for (let i = 0; i < col; i++) { let s = 0; for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) s += px[((j * S + v) * col * S + i * S + u) * 4 + 3]; const t = az(), t2 = az(); if (s / (S * S * 255) < .5) continue;
    g.fillStyle = '#8fc4d2'; g.fillRect(i * z, j * z, z + .5, z + .5); const L = t2 > .93 ? 36 : t2 > .82 ? 28 : 18 + t * 7; g.fillStyle = `hsl(${208 + t * 8} ${64 - t * 10}% ${L}%)`; g.fillRect(i * z + jun / 2, j * z + jun / 2, z - jun, z - jun); }
  return { c, r: c.height / c.width };
}
let let_ = 0; function escribe(L, b) { if (malo) return; caja = b; let_ = 1; sube(2, tx.l, L.c, gl.RGBA); pide = 1; }
function mide(w, h) {
  if (malo) return; W = w; H = h; d = Math.min(devicePixelRatio || 1, w < 900 ? 1.75 : 1.5) * nivel; cv.width = Math.round(W * d); cv.height = Math.round(H * d); gl.viewport(0, 0, cv.width, cv.height);
  const c = Math.max(W, H) / CEL; RW = Math.max(8, Math.round(W / c)); RH = Math.max(8, Math.round(H / c)); r0 = new Float32Array(RW * RH); r1 = new Float32Array(RW * RH); rb = new Uint8Array(RW * RH).fill(128); viva = 0; gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tx.r); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, RW, RH, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, rb); pide = 1;
}
/* ondas: un paso de la ecuacion de siempre sobre una rejilla chica */
function onda() { for (let y = 1; y < RH - 1; y++) for (let x = 1, i = y * RW + 1; x < RW - 1; x++, i++) { const v = ((r0[i - 1] + r0[i + 1] + r0[i - RW] + r0[i + RW]) * .5 - r1[i]) * .972; r1[i] = v; } const t = r0; r0 = r1; r1 = t; }
function gota(px, py, f = 1, ra = 2) { if (!r0) return; const cx = Math.round(px / W * RW), cy = Math.round(py / H * RH); for (let y = -ra; y <= ra; y++) for (let x = -ra; x <= ra; x++) { const X = cx + x, Y = cy + y, q = x * x + y * y; if (X < 1 || Y < 1 || X > RW - 2 || Y > RH - 2 || q > ra * ra) continue; r0[Y * RW + X] -= f * (1 - q / (ra * ra + 1)); } viva = 150; }
function toca(x, y, prende) { luzM = [x / W, y / H, prende ? 1 : luzM[2]]; if (ult) { const v = Math.hypot(x - ult[0], y - ult[1]); if (v > 3) gota(x, y, Math.min(.42, .1 + v / 190), 2); } ult = [x, y]; }
const suelta = () => { ult = null; };

let kI = -1; function cuadro(t, dt) {
  if (malo || !hay || !W) return;
  /* si el equipo no llega, menos puntos (antes de pintar: al cambiar de medida el lienzo se borra) */
  if (dt > .034) lento++; else lento = Math.max(0, lento - .5); if (lento > 40 && nivel > .5 && !AGUA.fijo) { nivel *= .75; lento = 0; mide(W, H); }
  if (hay === N || hay > 5) { const n = hay === N ? N : hay, f = t / 1000 * FPS, k = Math.floor(f), ciclo = i => { if (hay === N) return ((i % N) + N) % N; const c = 2 * (n - 1), z = ((i % c) + c) % c; return z < n ? z : c - z; }, A = ciclo(k), B = ciclo(k + 1);
    if (A !== kA || B !== kB) { if (A === kB) { const q = tx.a; tx.a = tx.b; tx.b = q; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx.a); sube(1, tx.b, fr[B]); } else { sube(0, tx.a, fr[A]); sube(1, tx.b, fr[B]); } kA = A; kB = B; }
    const m = f - k; gl.uniform1f(U.m, m); } else if (kA !== 0) { sube(0, tx.a, fr[0]); sube(1, tx.b, fr[0]); kA = kB = 0; gl.uniform1f(U.m, 0); }
  if (viva > 0) { acum = Math.min(.05, acum + dt); while (acum > 1 / 62) { onda(); acum -= 1 / 60; viva--; } if (viva <= 0) { r0.fill(0); r1.fill(0); } for (let i = 0; i < rb.length; i++) { const v = 128 + r0[i] * 90; rb[i] = v < 0 ? 0 : v > 255 ? 255 : v; } gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tx.r); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, RW, RH, gl.LUMINANCE, gl.UNSIGNED_BYTE, rb); }
  const s = 1 - Math.pow(.02, dt); for (let i = 0; i < 3; i++) luz[i] += (luzM[i] - luz[i]) * s;
  gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.rt, RW, RH); gl.uniform3f(U.luz, luz[0], luz[1], luz[2]); gl.uniform1f(U.off, off); gl.uniform1f(U.esc, Math.max(W / FW, H / FH * (W < 700 ? .86 : 1), .8)); gl.uniform1f(U.noche, noche); gl.uniform1f(U.d, d); gl.uniform1f(U.let_, let_); gl.uniform4f(U.caja, ...caja); gl.drawArrays(gl.TRIANGLES, 0, 3); luzca();
}
return { nace, letras, escribe, mide, gota, toca, suelta, cuadro, get el() { return cv; }, get malo() { return malo; }, luz: (x, y, z) => { luzM = [x, y, z]; }, set noche(v) { noche = v; }, set off(v) { off = v; }, set conLetras(v) { let_ = v ? 1 : 0; }, get hay() { return hay; } };
})();
