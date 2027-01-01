/* Portada de «Temprano»: el sol entra por la ventana mientras bajas. Dos fotos reales; solo cambia su luz, y al final quedan tal como se tomaron. */
window.PORTADA = (() => {
const NB = '\u00a0', lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sua = (a, b, x) => { const u = lim((x - a) / (b - a)); return u * u * (3 - 2 * u); };
/* fotos: E apaisada, F vertical. an/al en píxeles; lugares de las etiquetas en fracciones de la foto */
const FOTO = {
  E: { suf: '-g', r: 2560 / 1239, pared: .6, top: [.322, .5, .378, .43], legging: [.318, .7, .386, .645], mat: [.415, .838, .43, .885], matm: [.335, .853, .365, .885] },
  F: { suf: '-m', r: 1280 / 1918, pared: 1, top: [.5, .645, .065, .6], legging: [.84, .808, .66, .715], mat: [.3, .896, .345, .92] }
};
const LUZ = { top: .44, legging: .5, mat: .64 };

/* a qué hora sale el sol en Lima ese día (fórmula de la NOAA) */
const amanece = d => { const R = Math.PI / 180, g = 2 * Math.PI / 365 * ((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5 - .25), la = -12.05 * R;
  const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g)), de = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * R) / (Math.cos(la) * Math.cos(de)) - Math.tan(la) * Math.tan(de)) / R; return 720 - 4 * (-77.04 + ha) - eq - 300; };
const hora = m => { m = Math.round(m); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}${NB}a.${NB}m.`; };
const SOL = () => amanece(new Date(Date.now() - 5 * 36e5)), reloj = (p, s) => s + (p < .3 ? (p - .3) / .17 * 20 : (p - .3) / .7 * 75);

const html = X => { const et = (k, id, c, t) => { const p = X.P[id], q = X.col(p, c); return `<a class="po-l" data-l="${k}" href="${X.url(p, q)}"><span>${t}</span> <b>${X.sol(X.pre(p, q))}</b></a>`; }, s = SOL();
  return `<section class="po con-cab" aria-label="Portada"><div class="po-e"><div class="po-f"><picture><source media="(min-aspect-ratio:11/10)" srcset="at/noche-g.webp"><img class="po-i" src="at/noche-m.webp" alt="Una mujer practica yoga en el piso de un salón, junto a la ventana, cuando empieza a amanecer" width="1280" height="1918" fetchpriority="high"></picture><img class="po-i po-j" alt="" hidden><canvas class="po-c" aria-hidden="true"></canvas>
${et('top', 'top', 'u', 'Top Umbral')}${et('legging', 'legging', 'oliva', 'Legging Umbral')}${et('mat', 'caucho', 'u', 'Mat Caucho')}</div>
<div class="po-d"><div class="po-t" data-po="a"><h1>El día empieza en tu mat.</h1><p>Mats, ropa y accesorios de yoga.</p><div class="po-b"><a class="b po-b1" href="#/c/mats">Ver los mats</a><button type="button" class="b b-l" data-asesor="mat" data-as-di="¿Qué mat va conmigo?">Ayúdame a escoger</button></div></div>
<div class="po-t" data-po="b"><h2>Buenos días.</h2><p>Hoy el sol salió en Lima a las ${hora(s).replace(/\.$/, '')}.</p><div class="po-b"><a class="b" href="#/c/foto">Ver lo que lleva puesto</a></div></div></div>
<p class="po-h" aria-hidden="true"><svg viewBox="0 0 64 30" width="64" height="30"><defs><clipPath id="po-cl"><path d="M0 0h64v26.4H0z"/></clipPath></defs><g clip-path="url(#po-cl)"><circle data-sol cx="32" cy="40" r="12"/></g><path d="M0 27h64v1.2H0z"/></svg><span data-hora>${hora(reloj(.13, s))}</span></p>
<p class="po-n">Tienda y datos de ejemplo</p></div></section>`; };

const VS = 'attribute vec2 a;uniform vec4 r;varying vec2 u;void main(){vec2 q=a*.5+.5;u=r.xy+vec2(q.x,1.-q.y)*r.zw;gl_Position=vec4(a,0.,1.);}';
const FS = `precision highp float;varying vec2 u;uniform sampler2D I,N,L;uniform float p,bi;
vec3 l(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
vec3 g(vec3 c){c=max(c,0.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 i=l(texture2D(I,u,bi).rgb),n=l(texture2D(N,u,bi).rgb);vec4 m=texture2D(L,u);float A=m.r*.9,S=max(m.g*.3,.002),a=smoothstep(0.,.95,p);
vec3 am=exp(log(vec3(.0529,.08165,.138))*(1.-a));float vi=1.+.9*exp(-u.x*4.5)*(1.-a),s=smoothstep(.06,.9,p);vec3 so=mix(vec3(1.,.58,.27),vec3(1.),s)*(.55+.45*s);
float w=mix(smoothstep(A-S,A+S,p),1.,smoothstep(.88,1.,p));vec3 d=i-n,o=n*am*vi+max(d,0.)*so*w+min(d,0.)*am*w;gl_FragColor=vec4(g(o)+(h(gl_FragCoord.xy)-.5)/255.,1.);}`;

const TOT = { lado: 2.3, mov: 1.9 }; // pantallas de recorrido
const vive = (v, X) => {
  const { D } = X, $ = s => v.querySelector(s), $$ = s => [...v.querySelectorAll(s)], sec = $('.po'), e = $('.po-e'), fo = $('.po-f'), cv = $('.po-c'), im = $('.po-i'), ij = $('.po-j'), ta = $('[data-po="a"]'), tb = $('[data-po="b"]'), h = $('.po-h'), sol = $('[data-sol]'), ho = $('[data-hora]'), ets = $$('.po-l');
  const FIL = !!window.FILMA || typeof window.FILMA_P === 'number', gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }) || cv.getContext('webgl', { alpha: false, antialias: false });
  let W = 0, H = 0, fw = 0, fh = 0, REC = 1, lado = true, corta = false, k = '', rec = [0, 0, 1, 1], viva = true, dentro = true, sucio = 1, ys = -1, pv = -1, intro = FIL ? 1 : 0, lista = 0, pr = null, U = {}, T = {}, sale = SOL(), hv = '', cl = '', yo = 0, ido = false, sv = 0, atras = false;
  const pon = (n, a, dy = 0) => { const o = a < .004 ? 0 : a > .996 ? 1 : +a.toFixed(3); n.style.opacity = o; n.style.visibility = a < .02 ? 'hidden' : 'visible'; n.style.transform = dy ? `translate3d(0,${dy.toFixed(1)}px,0)` : ''; n.inert = a < .5; };
  const mide = () => {
    W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; lado = W > H * 1.45; sec.classList.toggle('mov', !lado); corta = lado && H < 520; sec.classList.toggle('corta', corta);
    REC = Math.round(H * (lado ? TOT.lado : TOT.mov)); sec.style.height = H + REC + 'px'; fw = fo.clientWidth; fh = fo.clientHeight;
    const a = fw / fh, n = a > 1.1 ? 'E' : 'F', r = FOTO[n].r; let w = 1, q = 1, x = 0, y = 0;
    if (a < r) { w = a / r; x = n === 'E' ? 0 : lim(.56 - w / 2, 0, 1 - w); } else { q = r / a; y = n === 'E' ? lim(.56 - q / 2, 0, 1 - q) : lim(.5775 + lim((.66 - q) * .8, 0, .03) - q / 2, 0, 1 - q); }
    rec = [x, y, w, q]; sec.dataset.foto = n; [im, ij].forEach(i => { i.style.cssText = `width:${fw / w}px;height:${fh / q}px;left:${-x * fw / w}px;top:${-y * fh / q}px`; });
    const d = devicePixelRatio || 1, DP = FIL ? Math.min(d, 4) : Math.min(d, 2, Math.sqrt(6e6 / (fw * fh))); cv.width = Math.round(fw * DP); cv.height = Math.round(fh * DP); gl?.viewport(0, 0, cv.width, cv.height);
    /* cada etiqueta va junto a lo que nombra y nunca se sale de la foto */
    ets.forEach(l => { const c = l.dataset.l, [gx, gy, lx, ly] = (!lado && FOTO[n][c + 'm']) || FOTO[n][c], G = [(gx - x) / w * fw, (gy - y) / q * fh], X0 = lim((lx - x) / w * fw, 12, fw - l.offsetWidth - 12), Y1 = lim((ly - y) / q * fh, 60, fh - l.offsetHeight - 8), tapa = G[0] > X0 - 9 && G[0] < X0 + l.offsetWidth + 9 && G[1] > Y1 - 9 && G[1] < Y1 + l.offsetHeight + 9, Y0 = tapa ? Math.max(60, G[1] - l.offsetHeight - 13) : Y1; l.style.left = X0.toFixed(1) + 'px'; l.style.top = Y0.toFixed(1) + 'px'; l.style.setProperty('--gx', (G[0] - X0).toFixed(1) + 'px'); l.style.setProperty('--gy', (G[1] - Y0).toFixed(1) + 'px'); });
    sec.style.setProperty('--mu', lado ? Math.max(0, fw - (FOTO.E.pared - x) / w * fw).toFixed(0) + 'px' : '100vw'); if (n !== k) { k = n; carga(n); } sucio = 1;
  };
  /* ---- luz ---- */
  const pinta = p => { if (!lista || !gl) { if (!gl) { ij.style.opacity = sua(.14, .9, p).toFixed(3); } return; } gl.useProgram(pr); gl.uniform1f(U.p, p); gl.uniform4f(U.r, ...rec); gl.uniform1f(U.bi, T.mip ? -.6 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const trae = s => new Promise(r => { const i = new Image(); i.decoding = 'async'; i.src = s; (i.decode ? i.decode() : new Promise((a, b) => { i.onload = a; i.onerror = b; })).then(() => { if (!window.createImageBitmap) return r(i); createImageBitmap(i, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).then(r, () => r(i)); }, () => r(null)); });
  const cuadro = () => new Promise(r => requestAnimationFrame(r));
  const arma = async () => { const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }; const q = gl.createProgram(), ex = gl.getExtension('KHR_parallel_shader_compile'); gl.attachShader(q, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(q, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(q, 0, 'a'); gl.linkProgram(q);
    if (ex) for (let i = 0; i < 240 && !gl.getProgramParameter(q, ex.COMPLETION_STATUS_KHR); i++) await cuadro(); if (!gl.getProgramParameter(q, gl.LINK_STATUS)) throw 0; pr = q; gl.useProgram(q); ['I', 'N', 'L', 'p', 'r', 'bi'].forEach(n => { U[n] = gl.getUniformLocation(q, n); }); gl.uniform1i(U.I, 0); gl.uniform1i(U.N, 1); gl.uniform1i(U.L, 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); };
  const armado = gl ? arma().catch(() => null) : null;
  const sube = (u, i) => { const dos = !!window.WebGL2RenderingContext && gl instanceof WebGL2RenderingContext, mip = dos && u < 2; gl.activeTexture(gl.TEXTURE0 + u); gl.deleteTexture(T[u] || null); T[u] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T[u]); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); if (mip) gl.generateMipmap(gl.TEXTURE_2D); T.mip = dos; i.close?.(); };
  let turno = 0;
  const carga = async n => { const t = ++turno, s = FOTO[n].suf, ok = () => viva && t === turno; lista = 0; cv.classList.remove('ya'); sec.dataset.lista = '';
    if (!gl) { const i = await trae(`at/dia${s}.webp`); if (ok() && i) { ij.src = `at/dia${s}.webp`; ij.hidden = false; lista = 1; sec.dataset.lista = '1'; sucio = 1; } return; }
    const [is] = await Promise.all([Promise.all([`at/dia${s}.webp`, `at/sombra${s}.webp`, `at/llega${s}.webp`].map(trae)), armado]); if (!ok() || !pr || is.some(x => !x)) return; for (let u = 0; u < 3; u++) { sube(u, is[u]); await cuadro(); if (!ok()) return; }
    lista = 1; sucio = 1; pv = -1; pinta(intro < 1 ? 0 : deS(leer())); cv.classList.add('ya'); sec.dataset.lista = '1'; };
  cv.addEventListener('webglcontextlost', x => { x.preventDefault(); lista = 0; cv.classList.remove('ya'); });
  /* ---- recorrido ---- */
  const leer = () => { yo = -sec.getBoundingClientRect().top; return typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(yo / REC); }, deS = s => .13 + .87 * lim(s / .86);
  const paso = (s, p) => {
    pinta(p); if (Math.abs(s - sv) > .0004) { atras = s < sv; sv = s; }
    /* en teléfono el panel de día sube y tapa al de noche: nunca queda vacío */
    if (lado) { const a = 1 - sua(.2, .31, s), b = sua(.6, .69, s); pon(ta, a, -(1 - a) * 22); pon(tb, b, (1 - b) * 22); if (cl) tb.style.clipPath = cl = ''; }
    else { const b = lim((s - .2) / .18); pon(ta, b < 1 ? 1 : 0); pon(tb, b > 0 ? 1 : 0); ta.inert = b > .5; tb.inert = b <= .5; const q = b > 0 && b < 1 ? `inset(${((1 - b) * 100).toFixed(2)}% 0 0 0)` : ''; if (q !== cl) tb.style.clipPath = cl = q; }
    ets.forEach(l => { const on = p >= LUZ[l.dataset.l] && !(lado && s < (atras ? .4 : .31)) && !(corta && s > .57); if (on !== l.classList.contains('on')) { l.classList.toggle('on', on); l.inert = !on; } });
    const y = (40 - 25.5 * sua(.13, .92, p)).toFixed(2); if (sol.getAttribute('cy') !== y) sol.setAttribute('cy', y); const t = hora(reloj(p, sale)); if (t !== hv) ho.textContent = hv = t;
  };
  mide(); { const s = leer(); ys = s; pv = intro < 1 && s < .01 ? 0 : deS(s); if (s >= .01) intro = 1; paso(s, pv); }
  X.cuadro((t, dt) => { if (window.FILMA_R) sucio = 1; const s = leer(), q = Math.min(.05, dt || .016); if ((yo > REC + 4) !== ido) sec.classList.toggle('ido', ido = !ido); let meta = deS(s), anda = 0;
    if (intro < 1 && lista) { intro = Math.min(1, intro + q / 1.5); anda = 1; } const u = 1 - (1 - intro) ** 3; if (s > .02) meta = Math.max(meta, 0); meta = s < .002 ? .13 * u : Math.max(deS(s) - .13 * (1 - u), 0);
    const np = FIL || pv < 0 || Math.abs(meta - pv) < .0004 ? meta : pv + (meta - pv) * (1 - Math.exp(-q * 14)); if (np !== pv) anda = 1; if (!sucio && !anda && Math.abs(s - ys) < 1e-5) return; if (!dentro && !sucio) return; ys = s; pv = np; sucio = 0; paso(s, pv); });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '60px');
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) mide(); });
  X.alSalir(() => { viva = false; removeEventListener('resize', re); gl?.getExtension('WEBGL_lose_context')?.loseContext(); });
  return { mide, get p() { return pv; }, get lado() { return lado; }, get foto() { return k; }, get sale() { return hora(sale); }, punto: (x, y) => [(x - rec[0]) / rec[2] * fw, (y - rec[1]) / rec[3] * fh] };
};
return { html, vive, TOT, amanece, hora, SOL };
})();
