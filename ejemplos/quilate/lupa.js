/* lupa.js: una lupa de vidrio con el aro hecho de un anillo de oro real. WebGL2 con la curva del vidrio; si no hay, la misma lupa en 2D */
window.LUPA = (() => {
const DENTRO = .77;   /* radio interior del aro, en medios lados de su foto */
const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D tA,tB,tR;uniform vec4 uA,uB,uF,uV,uM,uO;uniform vec3 uL,uP;uniform float uD;
out vec4 o;
vec3 foto(vec2 q,float g){
  vec2 u=(q-uA.xy)/uA.zw,b=(u-uB.xy)/uB.zw;
  vec3 c=textureGrad(tA,u,vec2(g/uA.z,0.),vec2(0.,g/uA.w)).rgb;
  vec2 e=smoothstep(vec2(0.),vec2(.012),b)*smoothstep(vec2(1.),vec2(.988),b);
  if(uD>.5&&e.x*e.y>0.)c=mix(c,textureGrad(tB,b,vec2(g/uA.z/uB.z,0.),vec2(0.,g/uA.w/uB.w)).rgb,e.x*e.y);
  vec2 f=smoothstep(vec2(-.001),uO.xy,u)*smoothstep(vec2(1.001),vec2(1.)-uO.zw,u);
  return mix(uP,c,f.x*f.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uV.w-gl_FragCoord.y)/uV.z+uV.xy;float g=1./uV.z;bool fo=uM.y>.5;
  vec4 c=fo?vec4(foto(p,g),1.):vec4(0.);
  vec2 d=p-uL.xy;float R=uL.z,r=length(d),q=r/R;
  if(uM.w>0.&&q<2.4){float z=length(d-vec2(.05,.16)*R)/R;float m=(1.-smoothstep(1.02,1.56,z))*uM.w*.46;c=fo?vec4(c.rgb*(1.-m*vec3(.80,.90,1.)),1.):vec4(vec3(.09,.05,.03)*m,m);}
  if(q<1.05&&uM.z>0.){
    float t=min(q,1.),k=uF.w,w=(1.+k*t*t)/uF.z,a=.012*k*t*t;vec3 v;
    v.g=foto(uF.xy+d*w,g*w).g;v.r=foto(uF.xy+d*w*(1.+a),g*w).r;v.b=foto(uF.xy+d*w*(1.-a),g*w).b;
    float s=min(k*3.,1.);
    v*=1.-.40*s*smoothstep(.80,1.02,t);
    vec2 n=d/R;float l=length(n);
    float h=smoothstep(.955,.86,l)*smoothstep(.80,.92,length(n-vec2(.085,.115)))*smoothstep(.25,1.,dot(n/max(l,.001),vec2(-.6,-.8)));
    float j=smoothstep(.965,.90,l)*smoothstep(.86,.95,length(n+vec2(.05,.07)))*smoothstep(.55,1.,dot(n/max(l,.001),vec2(.6,.8)));
    v+=(h*.34+j*.16)*s;
    float e=1.-smoothstep(1.-1.2*g/R,1.+1.2*g/R,q/1.03);c=mix(c,vec4(v,1.),e);}
  if(uM.z>0.){float cs=cos(uM.x),sn=sin(uM.x);vec2 u=mat2(cs,-sn,sn,cs)*d/R*.77;float G=g/R*.385;
    if(max(abs(u.x),abs(u.y))<1.){u=u*.5+.5;vec4 a=textureGrad(tR,u,vec2(G*cs,-G*sn),vec2(G*sn,G*cs))*uM.z;c=vec4(a.rgb+c.rgb*(1.-a.a),a.a+c.a*(1.-a.a));}}
  o=c;}`;
/* mapa: 'alfa' o 'foto' deja la imagen ya abierta fuera del hilo principal, para que subirla a la tarjeta no trabe la página */
const carga = (src, mapa) => new Promise(si => { const m = new Image(), abre = () => { if (!mapa || !window.createImageBitmap) return m; try { return createImageBitmap(m, { premultiplyAlpha: mapa === 'alfa' ? 'premultiply' : 'none', colorSpaceConversion: 'none' }).catch(() => m); } catch { return m; } }; m.decoding = 'async'; m.onload = () => (m.decode ? m.decode().catch(() => 0) : Promise.resolve()).then(abre).then(si); m.onerror = () => si(null); m.src = src; });
const PAPEL = [242 / 255, 241 / 255, 240 / 255];
function crea(cv, { fondo = 1, papel = PAPEL } = {}) {
  let G = null, pr = null, u = {}, T = {}, I = {}, perdido = false, lista = false, W = 1, H = 1, K = 1;
  const opc = { alpha: !fondo, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: !!(window.FILMA || typeof window.FILMA_P === 'number'), powerPreference: 'high-performance' };
  const arma = () => {
    G = window.LUPA_2D ? null : cv.getContext('webgl2', opc); if (!G) return;
    const sh = (t, s) => { const h = G.createShader(t); G.shaderSource(h, s); G.compileShader(h); return h; };
    lista = false; pr = G.createProgram(); G.attachShader(pr, sh(G.VERTEX_SHADER, VS)); G.attachShader(pr, sh(G.FRAGMENT_SHADER, FS)); G.linkProgram(pr);
    /* la portada la necesita ya; las lupas de más abajo esperan a que la tarjeta termine sola, sin trabar el scroll */
    const ex = !fondo && G.getExtension('KHR_parallel_shader_compile'); if (!ex) return ya();
    const g = G, mira = () => { if (G !== g || G.isContextLost()) return; if (!G.getProgramParameter(pr, ex.COMPLETION_STATUS_KHR)) return requestAnimationFrame(mira); ya(); const q = Object.keys(I), sube = () => { if (G !== g) return; const n = q.shift(); if (!n) return api.alVolver?.(); tex(n, I[n]); requestAnimationFrame(sube); }; requestAnimationFrame(sube); }; requestAnimationFrame(mira);
  };
  const ya = () => {
    if (!G.getProgramParameter(pr, G.LINK_STATUS)) { if (!G.isContextLost()) console.warn('lupa', G.getProgramInfoLog(pr)); G = null; return; } G.useProgram(pr);
    const b = G.createBuffer(); G.bindBuffer(G.ARRAY_BUFFER, b); G.bufferData(G.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), G.STATIC_DRAW); const a = G.getAttribLocation(pr, 'a'); G.enableVertexAttribArray(a); G.vertexAttribPointer(a, 2, G.FLOAT, false, 0, 0);
    for (const n of ['tA', 'tB', 'tR', 'uA', 'uB', 'uF', 'uV', 'uM', 'uL', 'uP', 'uD', 'uO']) u[n] = G.getUniformLocation(pr, n); G.uniform1i(u.tA, 0); G.uniform1i(u.tB, 1); G.uniform1i(u.tR, 2); G.uniform3fv(u.uP, papel); T = {}; lista = true;
  };
  const tex = (n, im) => { if (!im) return; I[n] = im; if (!G || !lista || G.isContextLost()) return;
    const q = T[n] || (T[n] = G.createTexture()); G.activeTexture(G.TEXTURE0 + 'ABR'.indexOf(n)); G.bindTexture(G.TEXTURE_2D, q); G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n === 'R');
    G.texImage2D(G.TEXTURE_2D, 0, n === 'R' ? G.RGBA : G.RGB, n === 'R' ? G.RGBA : G.RGB, G.UNSIGNED_BYTE, im); G.generateMipmap(G.TEXTURE_2D); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR_MIPMAP_LINEAR); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE); };
  const mide = (w, h, k) => { const a = Math.max(1, Math.round(w * k)), b = Math.max(1, Math.round(h * k)); W = w; H = h; K = k; if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } };
  /* s: A [x,y,w,h] de la foto en la página · L [x,y,radio] · F [x,y] punto que se ve al centro · z aumento · k curva · giro · aro 0–1 · sombra 0–1 · o [x,y] esquina del lienzo · B [x,y,w,h] zona de la foto de detalle */
  const pinta = s => {
    if (!I.A) return false; const B = s.B || [0, 0, 1, 1], of = s.o || [0, 0];
    if (G) { if (!lista || G.isContextLost() || !T.A) return false; G.viewport(0, 0, cv.width, cv.height); G.useProgram(pr); G.uniform4f(u.uA, ...s.A); G.uniform4f(u.uB, ...B); G.uniform1f(u.uD, I.B && s.B ? 1 : 0); G.uniform4f(u.uO, ...(s.orilla || [.004, .004, .004, .004])); G.uniform3f(u.uL, ...s.L); G.uniform4f(u.uF, s.F[0], s.F[1], s.z, s.k); G.uniform4f(u.uV, of[0], of[1], K, cv.height); G.uniform4f(u.uM, s.giro || 0, fondo, I.R ? s.aro ?? 1 : 0, s.sombra ?? 1); G.drawArrays(G.TRIANGLES, 0, 3); return true; }
    const c = cv.getContext('2d'); if (!c) return false; c.setTransform(K, 0, 0, K, -of[0] * K, -of[1] * K); c.imageSmoothingQuality = 'high'; const [lx, ly, R] = s.L, a = s.aro ?? 1;
    if (fondo) { c.fillStyle = `rgb(${papel.map(x => Math.round(x * 255))})`; c.fillRect(of[0], of[1], W, H); c.drawImage(I.A, ...s.A); } else c.clearRect(of[0], of[1], W, H);
    if (a > 0) {
      if (s.sombra ?? 1) { const q = c.createRadialGradient(lx + .05 * R, ly + .16 * R, R * 1.0, lx + .05 * R, ly + .16 * R, R * 1.56); q.addColorStop(0, `rgba(30,16,8,${.4 * (s.sombra ?? 1)})`); q.addColorStop(1, 'rgba(30,16,8,0)'); c.fillStyle = q; c.beginPath(); c.arc(lx, ly, R * 1.9, 0, 7); c.fill(); }
      c.save(); c.beginPath(); c.arc(lx, ly, R * 1.03, 0, 7); c.clip(); c.fillStyle = `rgb(${papel.map(x => Math.round(x * 255))})`; c.fillRect(lx - R * 1.1, ly - R * 1.1, R * 2.2, R * 2.2); const X = x => lx + (x - s.F[0]) * s.z, Y = y => ly + (y - s.F[1]) * s.z; c.drawImage(I.A, X(s.A[0]), Y(s.A[1]), s.A[2] * s.z, s.A[3] * s.z); if (I.B && s.B) c.drawImage(I.B, X(s.A[0] + B[0] * s.A[2]), Y(s.A[1] + B[1] * s.A[3]), B[2] * s.A[2] * s.z, B[3] * s.A[3] * s.z); c.restore();
      if (I.R) { const m = R / DENTRO; c.save(); c.globalAlpha = a; c.translate(lx, ly); c.rotate(s.giro || 0); c.drawImage(I.R, -m, -m, 2 * m, 2 * m); c.restore(); } }
    return true; };
  const pierde = e => { e.preventDefault(); perdido = true; }, vuelve = () => { perdido = false; arma(); for (const n in I) tex(n, I[n]); api.alVolver?.(); };
  cv.addEventListener('webglcontextlost', pierde); cv.addEventListener('webglcontextrestored', vuelve); arma();
  const api = { tex, mide, pinta, get gl() { return !!G; }, get perdido() { return perdido; }, quita() { cv.removeEventListener('webglcontextlost', pierde); cv.removeEventListener('webglcontextrestored', vuelve); if (G) { Object.values(T).forEach(t => G.deleteTexture(t)); G.getExtension('WEBGL_lose_context')?.loseContext(); } I = {}; G = null; } };
  return api;
}
return { crea, carga, DENTRO };
})();
