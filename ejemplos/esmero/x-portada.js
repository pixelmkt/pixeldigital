/* Portada de Esmero: la toalla está enrollada sobre ella. Al bajar rueda con la página, se tiende y llega hasta los servicios.
   Lo tendido es HTML (fondos que se repiten, el nombre tejido y tres enlaces); el rollo lo dibuja WebGL con esas mismas fotos. */
window.PORTADA = (() => {
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), PI = Math.PI;
const html = X => { const T = X.T; return `<section class="po con-cab" aria-label="Portada"><div class="po-w" aria-hidden="true"><picture><source media="(min-width:700px)" srcset="at/rollo-d.webp"><img class="po-g po-gi" src="at/rollo-m.webp" alt=""></picture><canvas class="po-g po-gc"></canvas></div>
<div class="po-f"><img src="at/ella-m.webp" srcset="at/ella-m.webp 1224w, at/ella-d.webp 1904w" sizes="(min-width:700px) 62vw, 120vw" width="1224" height="1227" alt="Mujer con los ojos cerrados y una toalla amarilla en la cabeza" fetchpriority="high"></div>
<div class="po-t"><h1>Cierra los ojos un rato.</h1><p>Depilación láser, faciales y masajes. Escoges tus sesiones y pagas aquí.</p><button class="b" type="button" data-escoge>Escoger mis sesiones</button><p class="po-n">Tienda y datos de ejemplo</p></div>
<div class="po-l"><div class="po-i"><i class="po-q"></i><i class="po-y"></i><i class="po-h"></i><i class="po-r"></i><picture><source media="(min-width:700px)" srcset="at/nombre-d.webp"><img class="po-m" src="at/nombre-m.webp" alt=""></picture>
<i class="po-r"></i><i class="po-h"></i><i class="po-z"></i><nav class="po-s" aria-label="Servicios">${T.portada.map(s => `<a href="#/c/${s[1]}"><b>${s[0]}</b><span>${s[2]}</span></a>`).join('')}</nav></div></div><i class="po-b"></i></section>`; };

const VS = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
const FS = `#version 300 es
precision highp float;
uniform vec2 uT,uF,uB;uniform float uD,uR,uU,uL,uK,uV,uC;uniform sampler2D tT,tH,tF,tD;out vec4 o;
const float PI=3.14159265;
vec4 sob(vec4 a,vec4 b){return b+a*(1.-b.a);}
/* la toalla plana en el punto (x, m): rizo, dobladillo, franjas y lo tejido */
vec3 tela(float x,float m,float dx,float dy){
  float t=1024.*uK,u=(x-.5*uT.x)/t+.5;vec4 c=vec4(textureGrad(tT,vec2(u,m/t),vec2(dx/t,0.),vec2(0.,dy/t)).rgb,1.);
  float h=92.*uK,f=164.*uK,n=m>uL*.5?uL-m:m;
  if(n<h)c=sob(c,textureGrad(tH,vec2(u,max(n,.5*uK)/h),vec2(dx/t,0.),vec2(0.,dy/h)));
  for(int i=0;i<2;i++){float v=(m-(i==0?uF.x:uF.y))/f+.5;if(v>0.&&v<1.)c=sob(c,textureGrad(tF,vec2(u,v),vec2(dx/t,0.),vec2(0.,dy/f)));}
  float v=(m-uB.x)/(uB.y-uB.x);if(v>0.&&v<1.)c=sob(c,textureGrad(tD,vec2(x/uT.x,v),vec2(dx/uT.x,0.),vec2(0.,dy/(uB.y-uB.x))));
  return c.rgb;}
void main(){
  float x=gl_FragCoord.x/uD,y=uT.y*.5-gl_FragCoord.y/uD,e=1./uD,z=x*390./uT.x;
  float R=uR*(1.+.007*sin(z*.0127+1.3)+.005*sin(z*.031+4.1)+.004*sin(z*.071+.4));y-=uR*.007*sin(z*.017+.6);
  float t=1024.*uK,u=(x-.5*uT.x)/t+.5,q=y/R,s=sign(q);
  /* el filo no es recto: sigue los lazos */
  float ml=uU+R*(s>0.?.5:1.5)*PI,pe=dot(textureLod(tT,vec2(u,ml/t),1.5).rgb,vec3(.3,.6,.1))-.82;
  float Rf=R+clamp(pe*9.,-1.6,1.3)*min(1.,uR/24.),a=clamp((Rf-abs(y))*uD*.8+.5,0.,1.);
  vec4 c=vec4(0.);
  if(a>0.){
    float k=clamp(y/Rf,-.9995,.9995),nz=sqrt(1.-k*k),m=uU+R*(PI-asin(k)),dy=e/max(nz,.09);vec3 b=vec3(0.);
    if(uV>1.5){for(int i=0;i<5;i++)b+=tela(x,m+uV*(float(i)/4.-.5),e,max(dy,uV*.25));b*=.2;}else b=tela(x,m,e,dy);
    vec3 L=normalize(vec3(-.16,-.60,.78));float d=dot(vec3(0.,k,nz),L),w=clamp((d+.42)/1.42,0.,1.),g=mix(.44,1.07,pow(w,1.12));
    /* relieve: al rasar la luz, los surcos pesan más */
    float l=dot(b,vec3(.3,.6,.1));b*=pow(clamp(l/.83,.5,1.25),.28+.45*(1.-w));
    b*=vec3(pow(g,.80),g,pow(g,1.16));
    float fi=pow(1.-nz,3.);b+=vec3(.20,.17,.12)*fi*(s<0.?.62:.10);b+=vec3(.045,.055,.07)*smoothstep(.72,1.,k);
    c=vec4(clamp(b,0.,1.),1.)*a;}
  /* sombras: arriba sobre lo ya tendido, abajo sobre la sábana */
  float d=max(0.,(abs(y)-R)/uR),f=smoothstep(0.,.35,uT.y*.5/uR-abs(y)/uR),al=s<0.?(.40*exp(-d*7.)+.16*exp(-d*2.4)):(.40*exp(-d*8.)+.30*exp(-d*2.3));
  vec3 co=s<0.?vec3(.36,.22,.07):vec3(.20,.17,.23);
  o=(c+vec4(co,1.)*al*f*(1.-c.a))*uC;
}`;
const trae = u => new Promise(r => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => r(i)); i.onerror = () => r(null); i.src = u; });

const vive = (v, X) => {
  const { D } = X, q = s => v.querySelector(s), sec = q('.po'), cv = q('.po-gc'), gi = q('.po-gi'), fo = q('.po-f'), fi = q('.po-f img'), tx = q('.po-t'), pl = q('.po-l'), pi = q('.po-i'), no = q('.po-m'), sv = q('.po-s'), qq = q('.po-q'), lz = [q('.po-y'), q('.po-z')], pb = q('.po-b'), [h1, h2] = v.querySelectorAll('.po-h'), [r1, r2] = v.querySelectorAll('.po-r');
  const FIL = !!window.FILMA || typeof window.FILMA_P === 'number'; let W = 0, H = 0, K = .5, R0 = 60, R1 = 9, Y0 = 0, C0 = 0, U0 = 0, L = 0, G = 1, REC = 1, hc = 0, F = [0, 0], B = [0, 1], DP = 1, viva = true, dentro = true, sucio = 1, pv = -1, ua = -1, listo = 0, gl = null, dib = null, I = null;
  /* ---- medidas: el rollo cae justo encima del texto y el borde de la toalla, bajo la clavícula ---- */
  const mide = () => {
    W = D.documentElement.clientWidth; H = innerHeight; if (!W || !H) return; const an = W >= 700, lado = an && W > H * 1.05, cab = X.$('.cab')?.offsetHeight || 60; sec.classList.toggle('lado', lado);
    const tile = an ? lim(W / 2.2, 512, 860) : 512 * W / 390; K = tile / 1024; R0 = Math.round(lado ? lim(H * .125, 40, 150) : lim(H * .079, 40, 92)); R1 = R0 * .15;
    const ht = tx.offsetHeight, ab = lado ? 0 : lim(H * .026, 12, 34); let yt;
    if (X.quieto) { yt = lado ? 0 : Math.round(H * .58); C0 = 0; Y0 = lado ? H : yt + ht + 40; U0 = 0; }
    else if (lado) { C0 = H - R0 - Math.round(H * .045); U0 = R0 + Math.round(R0 * .3); Y0 = C0 - U0; }
    else { yt = H - ab - ht; C0 = Math.round(yt - lim(H * .024, 10, 26) - R0); U0 = Math.round(R0 * 1.38); Y0 = C0 - U0; }
    /* la foto: el filo derecho del marco es el de la pantalla; la clavícula (1170 de 1100 de ancho) queda en el borde de la toalla */
    const te = lado ? lim(H * .035, 8, 40) : lim(H * .03, 8, 60), e = X.quieto ? Math.min((Y0 - te) / 1400, W * .98 / 1100) : Math.min((Y0 - te) / 1083, W * (lado ? .56 : .99) / 1100), fw = e * 1100 * 1.36, fh = fw * 1227 / 1224, ft = Math.round((X.quieto ? te : Y0 - 1083 * e) - 87 * e);
    fo.style.cssText = `top:${ft}px;height:${Math.round(X.quieto && !lado ? Math.min(fh, yt - 18 - ft) : fh)}px`; fi.style.width = fw.toFixed(1) + 'px'; sec.style.setProperty('--fa', Math.round(e * 1100) + 'px');
    if (lado) { const z = (X.quieto ? H : C0 - R0) - cab; tx.style.top = Math.round(cab + Math.max(0, (z - ht) * .5)) + 'px'; } else tx.style.top = yt + 'px';
    /* la toalla: dobladillo, franjas encima del rollo, el nombre, los tres servicios, franjas y dobladillo */
    const fr = 164 * K, hh = 92 * K, nk = an ? Math.min(K, W * .88 / 1980) : K, nw = (an ? 1980 : 306) * nk, nh = (an ? 274 : 2234) * nk, a = 40 * (an ? 1.5 : 1) * Math.max(1, K * 2);
    F[0] = X.quieto ? hh + fr : U0 + PI * R0; const n0 = Math.max(F[0] + fr * .5 + a * 1.1, X.quieto ? 0 : U0 + PI * 1.5 * R0 + 8); no.style.cssText = `top:${n0.toFixed(1)}px;width:${nw.toFixed(1)}px;height:${nh.toFixed(1)}px;left:${((W - nw) / 2).toFixed(1)}px`;
    const s0 = n0 + nh + a * (an ? 1.3 : 2); sv.style.top = s0.toFixed(1) + 'px'; const s1 = s0 + sv.offsetHeight; F[1] = s1 + a * (an ? 1.4 : 1.8) + fr * .5; L = Math.round(F[1] + fr * .5 + a * .7 + hh); B = [n0 - 2, s1 + 2];
    for (const [i, t, al] of [[h1, 0, hh], [r1, F[0] - fr / 2, fr], [r2, F[1] - fr / 2, fr], [h2, L - hh, hh]]) i.style.cssText = `top:${t.toFixed(2)}px;height:${al.toFixed(2)}px`;
    qq.style.cssText = `inset:${(hh * .42).toFixed(1)}px 0;background-size:${tile}px ${tile}px;background-position:50% ${(-hh * .42).toFixed(1)}px`; for (const i of lz) i.style.inset = `${(hh * .34).toFixed(1)}px 0`; pb.style.top = Y0 + L - Math.round(hh * .2) + 'px'; for (const i of [h1, h2]) i.style.backgroundSize = `${tile}px ${hh}px`; for (const i of [r1, r2]) i.style.backgroundSize = `${tile}px ${fr}px`;
    pl.style.top = Y0 + 'px'; pl.style.height = pi.style.height = L + 'px'; sec.style.height = Y0 + L + 26 + 'px';
    G = (R0 * R0 - R1 * R1) / (L - U0); hc = Math.round(R0 * 4.04); gi.style.height = cv.style.height = hc + 'px';
    REC = Math.max(1, Y0 + L - H + 30);
    const d = devicePixelRatio || 1; DP = FIL ? Math.min(d, 3) : Math.min(d, W < 700 ? 2.5 : 2); if (gl) { lienzo(); dibuja(); } sucio = 1;
  };
  /* ---- dónde va el rollo para un desplazamiento s ---- */
  const est = s => {
    if (X.quieto) return { U: L, R: 0 }; let R = R0, U = 0; const f = 1 - (1 - lim(s / (H * .72))) ** 2;
    for (let i = 0; i < 4; i++) { U = lim(s + C0 + (H - 26 - R - C0) * Math.max(0, f) - Y0, U0 * (s < 0 ? 1 : 0), L); if (s <= 0) U = U0; const k = L - U; R = Math.sqrt(R1 * R1 * lim(k / (R1 * 7)) + k * G); }
    return { U, R };
  };
  const lienzo = () => { cv.width = Math.round(W * DP); cv.height = Math.round(hc * DP); gl.viewport(0, 0, cv.width, cv.height); };
  const pinta = s => {
    const { U, R } = est(s), y = Y0 + U - s, d = U - (ua < 0 ? U : ua), ade = U >= L ? 0 : lim(d * 1.1, -R * .7, R * .8), c = Math.min(L, U + ade); ua = U;
    pl.style.transform = `translate3d(0,${(c - L).toFixed(2)}px,0)`; pi.style.transform = `translate3d(0,${(L - c).toFixed(2)}px,0)`;
    pb.style.opacity = lim(1 - (L - U) / 40).toFixed(3); const ve = R > .6 && y > -R0 * 2.2 && y < H + R0 * 2.2; (listo ? cv : gi).style.visibility = ve ? 'visible' : 'hidden'; if (!ve) return;
    if (!listo) { gi.style.transform = `translate3d(0,${(y - hc / 2).toFixed(2)}px,0) scaleY(${(R / R0).toFixed(4)})`; return; }
    cv.style.transform = `translate3d(0,${(y - hc / 2).toFixed(2)}px,0)`; const u = gl.u;
    gl.uniform2f(u.uT, W, hc); gl.uniform1f(u.uD, cv.width / W); gl.uniform1f(u.uR, R); gl.uniform1f(u.uU, U); gl.uniform1f(u.uL, L); gl.uniform1f(u.uK, K); gl.uniform1f(u.uV, FIL ? 0 : lim(Math.abs(d) * .7, 0, R * .6)); gl.uniform1f(u.uC, lim(R / 5)); gl.uniform2f(u.uF, F[0], F[1]); gl.uniform2f(u.uB, B[0], B[1]);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  /* ---- WebGL ---- */
  const tex = (n, i, rep) => { const t = gl.t[n] || (gl.t[n] = gl.createTexture()); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, rep > 1 ? gl.REPEAT : gl.CLAMP_TO_EDGE); if (gl.an) gl.texParameteri(gl.TEXTURE_2D, gl.an.TEXTURE_MAX_ANISOTROPY_EXT, gl.am); };
  /* el nombre y los tres servicios, tal como están en la página, pasan al rollo */
  const dibuja = () => {
    if (!gl || !I) return; const al = B[1] - B[0], e = Math.min(DP, 2, 4096 / al, 4096 / W); dib = dib || D.createElement('canvas'); dib.width = Math.round(W * e); dib.height = Math.round(al * e); const g = dib.getContext('2d'); g.scale(dib.width / W, dib.height / al); g.imageSmoothingQuality = 'high';
    g.drawImage(no, parseFloat(no.style.left), 2, parseFloat(no.style.width), parseFloat(no.style.height)); const r0 = pi.getBoundingClientRect(); g.textBaseline = 'alphabetic';
    sv.querySelectorAll('b,span').forEach(b => { const r = b.getBoundingClientRect(), c = getComputedStyle(b); g.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; if ('letterSpacing' in g) g.letterSpacing = c.letterSpacing === 'normal' ? '0px' : c.letterSpacing; g.fillStyle = c.color; const m = g.measureText(b.textContent), as = m.fontBoundingBoxAscent || parseFloat(c.fontSize) * .9, de = m.fontBoundingBoxDescent || parseFloat(c.fontSize) * .25; g.fillText(b.textContent, r.left - r0.left, r.top - r0.top - B[0] + (r.height - as - de) / 2 + as); });
    tex(3, dib, 0);
  };
  const arma = async () => {
    const im = await Promise.all([trae('at/tela.webp'), trae('at/borde.webp'), trae('at/franja.webp'), no.decode ? no.decode().then(() => no, () => null) : no, D.fonts?.ready]); if (!viva || im.slice(0, 4).some(i => !i)) return;
    gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power', preserveDrawingBuffer: FIL }); if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); const fs = sh(gl.FRAGMENT_SHADER, FS); gl.attachShader(p, fs); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (window.DEPURA) console.error(gl.getShaderInfoLog(fs)); gl = null; return; }
    gl.useProgram(p); gl.u = {}; for (const n of ['uT', 'uF', 'uB', 'uD', 'uR', 'uU', 'uL', 'uK', 'uV', 'uC']) gl.u[n] = gl.getUniformLocation(p, n); ['tT', 'tH', 'tF', 'tD'].forEach((n, i) => gl.uniform1i(gl.getUniformLocation(p, n), i)); gl.t = []; gl.an = gl.getExtension('EXT_texture_filter_anisotropic'); gl.am = gl.an ? Math.min(8, gl.getParameter(gl.an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1;
    I = im; tex(0, im[0], 2); tex(1, im[1], 1); tex(2, im[2], 1); lienzo(); dibuja(); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); listo = 0; cv.style.visibility = 'hidden'; sucio = 1; }, { once: true });
    listo = 1; gi.style.visibility = 'hidden'; sucio = 1; pinta(Math.max(0, pv)); sec.dataset.lista = '1';
  };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P * REC : -sec.getBoundingClientRect().top;
  mide(); pv = leer(); pinta(pv); if (X.quieto) { gi.remove(); cv.remove(); } else arma();
  let ub = -2; X.cuadro((t, dt) => { if (window.FILMA_R) sucio = 1; if (!dentro && !sucio) return; const s = leer(); if (!sucio && Math.abs(s - pv) < .05 && ua === ub) return; ub = ua; pv = s; sucio = 0; pinta(s); });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '80px');
  /* al girar el teléfono cambia la foto del nombre: se vuelve a dibujar en el rollo cuando llega */
  X.oye(no, 'load', () => { if (viva && gl) { dibuja(); sucio = 1; } });
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); X.lenis?.resize(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) { mide(); X.lenis?.resize(); } });
  X.oye(q('[data-escoge]'), 'click', () => { const e = v.querySelector('[data-servicios]'); if (!e) return; const y = e.getBoundingClientRect().top + scrollY - 8; X.lenis ? X.lenis.scrollTo(y, { duration: 1.9 }) : scrollTo({ top: y, behavior: X.quieto ? 'auto' : 'smooth' }); });
  X.alSalir(() => { viva = false; removeEventListener('resize', re); gl?.getExtension('WEBGL_lose_context')?.loseContext(); });
  return { mide, get p() { return pv / REC; }, get m() { return { Y0, C0, U0, L, R0, K, F, B, REC, W, H, listo }; } };
};
return { html, vive };
})();
