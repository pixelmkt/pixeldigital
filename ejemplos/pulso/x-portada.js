/* x-portada.js: las teclas de un teclado real saltan y escriben cada sección de la tienda; también se puede escribir con ellas */
window.PORTADA = (() => {
const lim = (v, a, b) => Math.min(b, Math.max(a, v)), sua = (a, b, v) => { v = lim((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, mez = (a, b, k) => a + (b - a) * k;
/* medidas en unidades de la foto (1500 de ancho): recorte de la base, tamaño de tecla, y por tecla su lugar y sus dos dibujos en el atlas */
const CAJA = [149.918, 269.853, 1374.886, 899.782], TE = [84.77, 84.23], CEL = [234, 232], ATL = [1968, 1708], C0 = [761.8, 504.7], TW = 1096.6, TH = 399;
const TEC = { Q: [323.01, 331.18, 6, 6, 498, 738], W: [411.05, 330.91, 252, 6, 744, 738], E: [499.36, 330.91, 498, 6, 990, 738], R: [588.5, 330.64, 744, 6, 1236, 738], T: [677.63, 330.91, 990, 6, 1482, 738], Y: [766.76, 330.64, 1236, 6, 1728, 738], U: [855.35, 330.64, 1482, 6, 6, 982], I: [944.76, 330.91, 1728, 6, 252, 982], O: [1032.26, 331.18, 6, 250, 498, 982], P: [1116.48, 330.91, 252, 250, 744, 982], A: [346.17, 419.77, 498, 250, 990, 982], S: [433.95, 419.77, 744, 250, 1236, 982], D: [522.26, 420.04, 990, 250, 1482, 982], F: [611.39, 419.5, 1236, 250, 1728, 982], G: [700.53, 419.77, 1482, 250, 6, 1226], H: [789.39, 419.5, 1728, 250, 252, 1226], J: [878.25, 418.95, 6, 494, 498, 1226], K: [966.56, 419.77, 252, 494, 744, 1226], L: [1053.52, 419.23, 498, 494, 990, 1226], Z: [390.61, 508.63, 744, 494, 1236, 1226], X: [478.65, 508.63, 990, 494, 1482, 1226], C: [566.96, 508.63, 1236, 494, 1728, 1226], V: [656.1, 508.63, 1482, 494, 6, 1470], B: [745.78, 508.63, 1728, 494, 252, 1470], N: [833.55, 508.09, 6, 738, 498, 1470], M: [921.59, 507.27, 252, 738, 744, 1470] };
const LET = Object.keys(TEC), CASA = {}; LET.forEach(c => { CASA[c] = [TEC[c][0] + TE[0] / 2 - C0[0], TEC[c][1] + TE[1] / 2 - C0[1]]; });
const ENT = [1186 - C0[0], 506 - C0[1], 1293 - C0[0], 594 - C0[1]];   /* la tecla roja de Enter */
const PAL = ['MOUSE', 'MANDO', 'AUDIO'], OBJ = ['raton', 'mando', 'audio'], OM = [[563, 1060], [1060, 694], [1053, 1060]];
const QUI = .16, TR = .8, HO = .5, TOT = QUI + (TR + HO) * 4, LLE = i => QUI + (TR + HO) * i + TR;   /* en altos de pantalla; LLE(i): cuando la parada i ya está puesta */

/* ---------- dibujo ---------- */
const VS = 'attribute vec4 p;attribute vec4 u;attribute vec4 c;varying vec4 vu;varying vec4 vc;varying vec2 vs;uniform vec2 R;void main(){vu=u;vc=c;vec2 q=p.xy/p.w;vs=q;gl_Position=vec4((q.x/R.x*2.-1.)*p.w,(1.-q.y/R.y*2.)*p.w,0.,p.w);}';
const FS = `precision highp float;varying vec4 vu;varying vec4 vc;varying vec2 vs;uniform sampler2D A;uniform float M,G;uniform vec4 L,K;uniform vec3 T;uniform vec2 R;
float er(float x){float a=abs(x),q=1.+a*(.278393+a*(.230389+a*(.000972+a*.078108)));q*=q;return sign(x)*(1.-1./(q*q));}
float bx(float x,float w,float s){return .5*(er((x+w)/s)-er((x-w)/s));}
float ru(vec2 x){return fract(sin(dot(x,vec2(12.9898,78.233)))*43758.5453);}
float luz(){vec2 d=(vs-L.xy)/L.zw;float a=exp(-dot(d,d)*.5);vec2 e=(vs-vec2(R.x*.5,R.y*1.12))/vec2(R.x*.42,R.y*.3);return (a+K.y*exp(-dot(e,e)*.5))*G;}
void main(){float l=luz();
if(M<.5){vec3 t=texture2D(A,(vs-T.xy)/T.z).rgb*2.;float q=dot(t,vec3(.333));t=mix(vec3(q),t,.7);t=1.+(t-1.)*K.z;vec3 b=vec3(.345,.152,.126)*l+vec3(.075,.03,.016)*l*l*l;b*=t;b+=(ru(vs)-.5)*.012;gl_FragColor=vec4(b,1.);}
else if(M<1.5){vec4 a=texture2D(A,vu.xy);float s=mix(K.x,1.,min(l,1.1))*vc.y;gl_FragColor=vec4(a.rgb*s,a.a)*vc.z;}
else if(M<2.5){vec4 a=mix(texture2D(A,vu.xy),texture2D(A,vu.zw),vc.x);float s=mix(mix(K.x,1.,min(l,1.1)),1.04,vc.x*.72)*vc.y;gl_FragColor=vec4(a.rgb*s,a.a)*vc.z;}
else if(M<3.5){gl_FragColor=vec4(0.,0.,0.,bx(vu.x,vu.z,vc.x)*bx(vu.y,vu.w,vc.x)*vc.z);}
else{gl_FragColor=vec4(0.,0.,0.,texture2D(A,vu.xy).a*vc.z);}}`;
const motor = cv => {
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }) || cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return null; const dos = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
  let P, V, loc, tx = {}, img = {}, W = 1, H = 1, da = new Float32Array(12 * 6 * 40), n = 0;
  const arma = () => { const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }; P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return false; gl.useProgram(P); loc = {}; 'R A M G L K T'.split(' ').forEach(k => loc[k] = gl.getUniformLocation(P, k)); V = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, V); ['p', 'u', 'c'].forEach((k, i) => { const a = gl.getAttribLocation(P, k); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 48, i * 16); }); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1i(loc.A, 0); return true; };
  if (!arma()) return null;
  const sube = (k, im, rep) => { img[k] = [im, rep]; const t = tx[k] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !(typeof ImageBitmap !== 'undefined' && im instanceof ImageBitmap)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); const w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (dos || rep) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); };
  const o = { ok: true, mide(w, h, k) { const a = Math.round(w * k), b = Math.round(h * k); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } W = w; H = h; }, tex: sube, hay: k => !!tx[k],
    marco(l, g, k, t) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(loc.R, W, H); gl.uniform4f(loc.L, ...l); gl.uniform1f(loc.G, g); gl.uniform4f(loc.K, ...k, 0); gl.uniform3f(loc.T, ...t); },
    /* q: cuatro esquinas [x,y,w] en orden ia, da, ib, db; a y b: recuadros de textura; c: mezcla, brillo, alfa */
    cuad(q, a, b, c) { if (n + 72 > da.length) { const z = new Float32Array(da.length * 2); z.set(da); da = z; } for (const j of [0, 1, 2, 2, 1, 3]) { const [x, y, w] = q[j], i = j & 1, k = j >> 1; da[n++] = x * w; da[n++] = y * w; da[n++] = 0; da[n++] = w; da[n++] = i ? a[2] : a[0]; da[n++] = k ? a[3] : a[1]; da[n++] = b.length === 2 ? b[0] : i ? b[2] : b[0]; da[n++] = b.length === 2 ? b[1] : k ? b[3] : b[1]; da[n++] = c[0]; da[n++] = c[1]; da[n++] = c[2]; da[n++] = 0; } },
    echa(m, k) { if (!n) return; if (k) { if (!tx[k]) { n = 0; return; } gl.bindTexture(gl.TEXTURE_2D, tx[k]); } gl.uniform1f(loc.M, m); gl.bufferData(gl.ARRAY_BUFFER, da.subarray(0, n), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, n / 12); n = 0; },
    quita() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, alVolver: null };
  cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { tx = {}; if (arma()) { for (const k in img) sube(k, ...img[k]); o.alVolver?.(); } });
  return o;
};
const carga = s => new Promise(ok => { const i = new Image(); i.decoding = 'async'; i.onload = () => { if (!window.createImageBitmap) return ok(i); createImageBitmap(i, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' }).then(ok, () => ok(i)); }; i.onerror = () => ok(null); i.src = s; });

/* ---------- textos ---------- */
const PAN = [
  ['aire', 'u', 'Liviano y sin cable. La batería dura 70&nbsp;horas.', 'Ver mouse', 'mouse'],
  ['dualshock', 'u', 'El mando de la PS4. En la PS5 sirve solo con juegos de PS4; en la PC, con un cable micro-USB.', 'Ver mandos', 'mandos'],
  ['calma', 'u', 'Con su cable van al mando de la Play. Por Bluetooth, a tu celular.', 'Ver audio', 'audio']];
const sirve = (p, T) => `<ul class="sv" aria-label="Sirve en">${T.EQ.map(([k, n]) => `<li data-e="${k}" class="${!p.sv[k] ? 'no' : p.me === k ? 'me' : ''}">${n}<span class="sr">${!p.sv[k] ? ': no' : p.me === k ? ': solo con juegos de PS4' : ': sí'}</span></li>`).join('')}</ul>`;
const html = X => { const T = X.T, f = p => X.sol(X.pre(p, p.colores[0])), te = X.P.p40;
  return `<section class="po con-cab" aria-label="Portada"><div class="po-e"><canvas class="po-c" aria-hidden="true"></canvas>
<div class="po-t po-h" data-po="h"><h1><span>Pulsa cualquier </span><span>tecla</span></h1><div class="po-r"><p>Teclados, mouse, mandos y audio para PS5, PS4 y PC. ${X.tactil ? 'Toca las teclas, escribe lo que buscas y dale Enter.' : 'Escribe lo que buscas y dale Enter.'}</p><div class="po-ac"><a class="b" href="#/c/todo">Ver la tienda</a><button class="b b2" data-asesor>Preguntar a Bruno</button></div></div></div>
<div class="po-w" hidden><button type="button" class="b" data-bu></button><button type="button" class="b b2" data-bo>Borrar</button></div>
${PAN.map(([id, k, t, b, c], i) => { const p = X.P[id]; return `<div class="po-t po-p" data-po="${i}"><h2><span class="sr">${PAL[i].toLowerCase()}: </span>${p.n}</h2><p class="po-d">${t}</p>${sirve(p, T)}<div class="po-ac"><a class="b" href="${X.url(p, p.colores[0])}">${f(p)}<i></i>Ver</a><a class="b b2" href="#/c/${c}">${b}</a></div></div>`; }).join('')}
<div class="po-t po-f" data-po="f"><div><h2>El teclado también está en la tienda</h2><p class="po-d">${te.n}. Sale una tecla, sale su interruptor y pones otro, sin soldar.</p></div><div class="po-ac"><button type="button" class="b" data-mete="${te.id}">Agregar por ${f(te)}</button><a class="b b2" href="${X.url(te, te.colores[0])}">Ver el teclado</a></div></div>
<p class="po-n">Tienda y datos de ejemplo</p></div></section>`; };

const vive = (v, X) => {
  const { D } = X, $ = s => v.querySelector(s), sec = $('.po'), e = $('.po-e'), cv = $('.po-c'), tx = ['h', 0, 1, 2, 'f'].map(k => $(`[data-po="${k}"]`)), pw = $('.po-w'), L = motor(cv); const FIL = window.FILMA || typeof window.FILMA_P === 'number'; let viva = true, W = 1, H = 1, REC = 1, g = {}, sucio = 1, dentro = true, yy = -1, tE = -1, ENC = FIL ? 1 : 0, esc = [], ms = [0, 0], mo = [0, 0], opr = {}, oEn = 0, tem = null;
  if (!L) { sec.classList.add('sin'); return { mide() { } }; }
  const poseCam = (x, y, k) => ({ x, y, k }), aM = (c, x, y) => [(x - W / 2) / c.k + c.x, (y - H / 2) / c.k + c.y];
  const H1 = $('.po-h h1'), ANC = [9, 6.5]; const mideH = () => { const q = [...H1.children]; H1.style.fontSize = '100px'; const w = q.map(x => x.getBoundingClientRect().width / 100); H1.style.fontSize = ''; if (w[0]) { ANC[0] = w[0] + w[1]; ANC[1] = Math.max(...w); } };
  const mide = () => {
    W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; const mov = W < 900 && H > W * .98, corta = !mov && H < 560, cab = W < 900 || H < 520 ? 56 : 68;
    sec.classList.toggle('mov', mov); sec.classList.toggle('corta', corta); REC = Math.round(H * TOT); sec.style.height = H + REC + 'px';
    const dpr = devicePixelRatio || 1; L.mide(W, H, FIL ? Math.min(dpr, 5) : Math.min(dpr, 2, Math.sqrt(4.6e6 / (W * H))));
    const V = (k, v) => sec.style.setProperty('--' + k, v.toFixed(1) + 'px'); let an, ky, cw, px, py, pk, ob, kx0 = 0, fs, hy;
    if (mov) { an = Math.min(W * .985, H * .72); const k0 = an / TW; kx0 = an > W ? (an - W) / 2 / k0 - 4 : 0; fs = Math.min((W - 40) / ANC[1], H * .075); hy = cab + Math.max(10, H * .02); ky = H * .71; cw = Math.min((W - 32) / 5 * .925, H * .083); px = (W - cw * 5 - cw * .075 * 4) / 2; py = cab + 12; pk = H - Math.min(H * .07, 62); const oh = lim(pk - py - cw - 246, H * .24, H * .46); ob = [W / 2, py + cw + 14 + oh / 2, Math.min(W * .86, oh * 1.15), oh]; g = { mov, cab, k0 }; }
    else if (corta) { an = Math.min(W * .74, (H - 156) / (TH / TW), 1260); const k0 = an / TW; ky = (122 + H - 34) / 2; fs = Math.min(H * .115, (W - 352) / ANC[0]); hy = cab + 8; cw = lim(an * .104, 46, 90); px = (W - an) / 2; py = cab + 10; pk = H - 44; const x0 = px + cw * 5.5 + W * .03, x1 = W - Math.max(24, W * .05); ob = [(x0 + x1) / 2, (cab + pk) / 2 + 2, x1 - x0, pk - cab - 20]; g = { mov, cab, k0 }; }
    else { an = Math.min(W * .7, H * .5 / (TH / TW), 1260); const k0 = an / TW; ky = H - TH * k0 / 2 - Math.max(30, H * .055); fs = Math.min(an / ANC[0], H * .135); const to = ky - TH * k0 / 2, al = fs * 1.02 + Math.max(12, H * .02) + 58; hy = cab + Math.max(4, (to - cab - al) * .46); cw = lim(an * .104, 50, 136); px = (W - an) / 2; py = cab + Math.max(14, H * .075); pk = H - lim(H * .1, 44, 104); const x0 = px + cw * 5.5 + W * .03, x1 = W - Math.max(24, W * .05); ob = [(x0 + x1) / 2, (cab + pk) / 2 + 4, x1 - x0, pk - cab - 36]; g = { mov, cab, k0 }; }
    g.k1 = cw / TE[0]; Object.assign(g, { an, cw, px, py, fs, hy, c0: poseCam(kx0, -(ky - H / 2) / g.k0, g.k0), c1: poseCam(0, -TH / 2 - (pk - H / 2) / g.k1, g.k1), ob });
    /* la última parada: el teclado sube al centro, un poco más cerca */
    const af = mov ? Math.min(W - 12, H * .7) : corta ? Math.min(W * .74, (H - 162) / (TH / TW), 1400) : Math.min(W * .74, H * .54 / (TH / TW), 1400), kf = af / TW, yf = mov ? H * .36 : corta ? (H - 38) / 2 : cab + (H - cab - 150) * .47; g.cf = poseCam(0, -(yf - H / 2) / kf, kf); g.ff = [af, yf + TH * kf / 2];
    g.pal = PAL.map(w => [...w].map((c, i) => aM(g.c1, px + cw / 2 + i * cw * 1.075, py + cw / 2)));
    g.obs = OM.map(([w, h], i) => { const k = Math.min(ob[2] / w, ob[3] / h) * (i === 2 ? .94 : 1); return { c: aM(g.c1, ob[0], ob[1]), w: w * k / g.k1, h: h * k / g.k1 }; });
    V('kx', mov ? 20 : px); V('kw', mov ? W - 40 : an); V('fs', fs); V('hy', hy); V('ty', py + cw + (mov ? 14 + ob[3] + 12 : corta ? 12 : lim(H * .035, 14, 34))); V('tw', cw * 5.3); const mr = corta ? lim(W * .027, 20, 52) : 20; V('fx', mov || corta ? mr : (W - af) / 2); V('fw', mov || corta ? W - mr * 2 : af); V('fy', g.ff[1] + (corta ? 12 : lim(H * .045, 18, 42))); V('hr', fs * 1.02 + Math.max(12, H * .02)); sucio = 1; };
  const pon = (el, o, y = 0) => { const q = o < .004 ? 0 : o > .996 ? 1 : +o.toFixed(3); if (el._o === q && el._y === y) return; el._o = q; el._y = y; el.style.opacity = q; el.style.transform = y ? `translateY(${y.toFixed(1)}px)` : 'none'; el.style.visibility = q ? 'visible' : 'hidden'; };
  const nom = ['h', ...PAL];
  /* lugar de una tecla en la parada j (0 = en el teclado, 1 a 3 = palabra, 4 = en el teclado) */
  const lug = (c, j) => { const i = j > 0 && j < 4 ? PAL[j - 1].indexOf(c) : -1; return i < 0 ? [...CASA[c], 0] : [...g.pal[j - 1][i], 1]; };
  const F = 2100;
  const tecla = (cam, s) => { /* s: x,y,z,rx,ry,rz,esc → esquinas en pantalla con perspectiva */
    const cx = Math.cos(s.rx), sx = Math.sin(s.rx), cy = Math.cos(s.ry), sy = Math.sin(s.ry), cz = Math.cos(s.rz), sz = Math.sin(s.rz), a = TE[0] / 2 * s.e, b = TE[1] / 2 * s.e, r = [];
    for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { let x = i * a, y = j * b, z = 0; [x, y] = [x * cz - y * sz, x * sz + y * cz]; [y, z] = [y * cx, y * sx]; [x, z] = [x * cy + z * sy, -x * sy + z * cy]; const w = F / (F - s.z - z); r.push([((s.x + x - cam.x) * w) * cam.k + W / 2, ((s.y + y - cam.y) * w) * cam.k + H / 2, 1 / w]); } return r; };
  const rect = (cam, x, y, w, h, gi = 0, z = 0) => { const c = Math.cos(gi), s = Math.sin(gi), q = F / (F - z); return [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => { const a = i * w / 2, b = j * h / 2; return [((x + a * c - b * s - cam.x) * q) * cam.k + W / 2, ((y + a * s + b * c - cam.y) * q) * cam.k + H / 2, 1]; }); };
  const ss = t => { t = lim(t, 0, 1); return t * t * (3 - 2 * t); }, ino = t => { t = lim(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2; };
  const paso = (t, dt, y) => {
    const s = y / H, u = lim(s, 0, TOT), ca = lim((u - QUI) / (TR + HO), 0, 3.9999), j = Math.floor(ca), f = lim((u - QUI - j * (TR + HO)) / TR, 0, 1), fin = u >= TOT - .0001; let va = false;
    /* cámara: se acerca cuando saltan las primeras teclas y vuelve al final */
    const k0 = ss((u - QUI * .4) / (TR * .92)), k4 = ss((u - QUI - 3 * (TR + HO) - TR * .06) / (TR * .94)), mzc = (a, b, k) => { /* el desplazamiento en pantalla va parejo con el acercamiento */ const z = Math.exp(mez(Math.log(a.k), Math.log(b.k), k)), r = Math.abs(b.k - a.k) < 1e-6 ? k : lim((z - a.k) / (b.k - a.k) * b.k / z, 0, 1); return { x: mez(a.x, b.x, r), y: mez(a.y, b.y, r), k: z }; };
    let cam = mzc(g.c0, g.c1, k0); if (k4 > 0) cam = mzc(g.c1, g.cf, k4);
    /* luz */
    const en = ENC ? 1 : tE < 0 ? 0 : sua(0, 1.1, t - tE); if (!ENC && en < 1) va = true; else if (en >= 1) ENC = 1;
    const ob = g.ob, l0 = [W * .5, H * .16, W * (g.mov ? .62 : .33), H * .5], l1 = g.mov ? [W * .5, ob[1], W * .62, H * .42] : [ob[0] - W * .04, ob[1], W * .36, H * .62], l2 = [W * .5, H * .3, W * .4, H * .5], li = l0.map((q, i) => mez(mez(q, l1[i], k0), l2[i], k4)), ga = mez(mez(.86, 1.16, k0), 1, k4) * (1 - (1 - en) ** 2);
    L.marco(li, ga, [mez(.9, .78, k0) * (.25 + .75 * en), .5 * (1 - k0) + .4 * k4, .95], [W / 2 - cam.x * cam.k, H / 2 - cam.y * cam.k, 560 * cam.k]);
    L.cuad([[0, 0, 1], [W, 0, 1], [0, H, 1], [W, H, 1]], [0, 0, 1, 1], [0, 0], [0, 1, 1]); L.echa(0, 'cuero');
    const bc = [(CAJA[0] + CAJA[2]) / 2 - C0[0], (CAJA[1] + CAJA[3]) / 2 - C0[1]]; L.cuad(rect(cam, bc[0], bc[1], CAJA[2] - CAJA[0], CAJA[3] - CAJA[1]), [0, 0, 1, 1], [0, 0], [0, 1.12, 1]); L.echa(1, 'base');
    /* objetos: el mouse entra deslizándose, el mando baja, los audífonos entran girando */
    for (let i = 0; i < 3; i++) { const b = QUI + i * (TR + HO), ent = ss((u - b - TR * .28) / (TR * .68)), sal = ss((u - b - TR - HO - TR * .02) / (TR * .56)); if (ent <= 0 || sal >= 1 || !L.hay(OBJ[i])) continue; const q = g.obs[i], lej = (g.mov ? W * 1.0 : W - ob[0] + q.w * cam.k * .9) / g.k1; let x = q.c[0], yo = q.c[1], z = 0, gi = 0, w = q.w, h = q.h, al = 1;
      if (i === 0) { x += lej * (1 - ent) ** 1.3; gi = .5 * (1 - ent) + .1; if (!g.mov) { mo[0] += (ms[0] - mo[0]) * (window.FILMA ? 1 : 1 - Math.exp(-dt * 9)); mo[1] += (ms[1] - mo[1]) * (window.FILMA ? 1 : 1 - Math.exp(-dt * 9)); if (Math.hypot(ms[0] - mo[0], ms[1] - mo[1]) > .002) va = true; x += mo[0] * 46 / g.k1; yo += mo[1] * 30 / g.k1; gi += mo[0] * .05; } }
      if (i === 1) { z = 560 * (1 - ent); yo -= 260 * (1 - ent); gi = -.16 * (1 - ent) - .07; al = lim(ent * 5, 0, 1); }
      if (i === 2) { x += lej * .9 * (1 - ent) ** 1.3; yo += 90 * (1 - ent); gi = .9 * (1 - ent) + .06; }
      if (sal > 0) { x += lej * 1.15 * sal * sal; gi += .35 * sal; z += 120 * Math.sin(sal * 3.14); }
      const zz = z + 20, es = 256 / 176 * Math.max(w, h) * (1 + z / 1500); L.cuad(rect(cam, x + 2, yo + 12 + zz * .5, es, es, gi, z * .3), [i / 3, 0, (i + 1) / 3, 1], [0, 0], [0, 1, .82 * al * (1 - z / 1100)]); L.echa(4, 'sombras');
      L.cuad(rect(cam, x, yo, w, h, gi, z), [0, 0, 1, 1], [0, 0], [0, i === 0 ? 1.3 : 1.05, al]); L.echa(1, OBJ[i]); }
    /* teclas */
    const E = [], ES = {}; esc.forEach((q, i) => { (ES[q.c] = ES[q.c] || []).push(q); });
    const fue = sua(QUI * .5, QUI * 1.5, u);
    LET.forEach((c, n) => {
      const a = lug(c, j), b = lug(c, j + 1), mv = a[0] !== b[0] || a[1] !== b[1], S = { c, x: a[0], y: a[1], z: 0, rx: 0, ry: 0, rz: 0, e: 1, m: a[2], so: a[2], al: 1 };
      if (mv && f > 0) { const sal = b[2] === 0, i = sal ? PAL[j - 1]?.indexOf(c) ?? 0 : b[2] ? PAL[j].indexOf(c) : 0, r = sal ? i * .05 : (a[2] ? .1 : .16) + i * .075, q = lim((f - r) / (sal ? .56 : .54), 0, 1), xy = ino(lim((q - .07) / .8, 0, 1)), di = Math.hypot(b[0] - a[0], b[1] - a[1]), al = lim(di * .5, 120, g.mov ? 210 : 420); S.x = mez(a[0], b[0], xy); S.y = mez(a[1], b[1], xy); const up = Math.sin(Math.PI * lim(q, 0, 1)) ** .85; S.z = al * up; const d = Math.sign(b[0] - a[0]) || 1; S.rz = d * .22 * Math.sin(Math.PI * q) * ((n % 3) - 1 || .6); S.rx = .34 * Math.sin(Math.PI * 2 * q) * .8; S.ry = -d * .3 * Math.sin(Math.PI * q); S.m = mez(a[2], b[2], ss(q * 1.4 - (sal ? .4 : 0))); S.so = S.m;
        /* al encajar, la tecla baja de más y rebota */ if (sal && q > .93) S.z -= 9 * Math.sin((q - .93) / .07 * Math.PI); }
      if (fin || (j === 3 && f >= 1)) { S.x = CASA[c][0]; S.y = CASA[c][1]; S.z = 0; S.m = S.so = 0; S.rx = S.ry = S.rz = 0; }
      const pr = opr[c]; if (pr) { const d = t - pr; if (d < .2) { va = true; if (S.m < .01) S.z = -11 * Math.sin(lim(d / .2, 0, 1) * Math.PI); } else delete opr[c]; }
      E.push(S); });
    /* lo que escribe la visita: la tecla sale de su sitio y va a la línea del título */
    for (let i = esc.length - 1; i >= 0; i--) { const q = esc[i]; const ir = q.va && fue < 1 ? 1 : 0; q.k += ((ir - q.k) > 0 ? 1 : -1) * Math.min(Math.abs(ir - q.k), dt / (ir ? .46 : .34)); if (q.k !== ir) va = true; if (q.k <= 0 && !ir) { esc.splice(i, 1); va = true; } }
    const nv = esc.filter(q => q.va).length || esc.length, cu = Math.min(g.fs * (g.mov ? 1.5 : 1.02), (g.mov ? W - 40 : g.an) / Math.max(g.mov ? 5 : 1, nv) / 1.075), cx0 = g.mov ? 20 : g.px, cy0 = g.hy + (g.mov ? g.fs * 1.02 : g.fs * .51);
    esc.forEach(q => { const k = ino(q.k), h = CASA[q.c], n = q.i, d = aM(cam, cx0 + cu / 2 + n * cu * 1.075, cy0), tam = cu / (TE[0] * cam.k), pri = esc.find(w => w.c === q.c) === q, S = pri ? E.find(w => w.c === q.c) : { c: q.c, rx: 0, ry: 0, rz: 0, al: 1 }; if (pri && S.m > .01) return; S.x = mez(h[0], d[0], k); S.y = mez(h[1], d[1], k); S.e = mez(1, tam, k); S.z = Math.sin(Math.PI * q.k) * 230; S.rz = Math.sin(Math.PI * q.k) * .2 * (n % 2 ? 1 : -1); S.rx = .3 * Math.sin(Math.PI * 2 * q.k); S.m = S.so = ss(q.k * 1.5); if (!pri) { S.al = lim(q.k * 6, 0, 1); E.push(S); } });
    const uv = (a, b) => [(a + .5) / ATL[0], (b + .5) / ATL[1], (a + CEL[0] - .5) / ATL[0], (b + CEL[1] - .5) / ATL[1]], qu = E.filter(q => q.m < .01 && Math.abs(q.z) < .5), vu = E.filter(q => !(q.m < .01 && Math.abs(q.z) < .5)).sort((a, b) => a.z - b.z);
    const dib = q => { const d = TEC[q.c]; L.cuad(tecla(cam, q), uv(d[2], d[3]), uv(d[4], d[5]), [lim(q.m, 0, 1), (q.z < 0 ? 1 + q.z * .012 : 1) * 1.1, q.al]); };
    qu.forEach(dib); L.echa(2, 'teclas');
    vu.forEach(q => { const z = Math.max(0, q.z), m = lim(q.so, 0, 1), bl = 9 * m + z * .24 + 2, w = TE[0] / 2 * q.e, h = TE[1] / 2 * q.e, o = bl * 2, px = q.x + z * .04, py = q.y + 13 * m + z * .46, fu = lim(.9 * m + z * .02, 0, .9) * (1 - lim(z / 900, 0, .55)) * q.al, c = rect(cam, px, py, (w + o) * 2, (h + o) * 2, q.rz); L.cuad(c, [-(w + o), -(h + o), w + o, h + o], [w, h], [bl, 12, fu]); }); L.echa(3);
    vu.forEach(dib); L.echa(2, 'teclas');
    /* textos */
    const hay = esc.some(q => q.va) && u < QUI * 1.2, sh = (1 - sua(.03, QUI + TR * .2, u)); oEn += ((hay ? 1 : 0) - oEn) * (window.FILMA ? 1 : 1 - Math.exp(-dt * 14)); if (Math.abs((hay ? 1 : 0) - oEn) > .004) va = true; else oEn = hay ? 1 : 0;
    pon(tx[0], sh * (1 - oEn)); pw.hidden = !(oEn > .01); pon(pw, sh * oEn);
    for (let i = 0; i < 3; i++) { const b = QUI + i * (TR + HO); pon(tx[i + 1], sua(b + TR * .88, b + TR * 1.1, u) * (1 - sua(b + TR + HO * .94, b + TR + HO + TR * .16, u)), 0); }
    pon(tx[4], sua(QUI + 3 * (TR + HO) + TR * .74, QUI + 3 * (TR + HO) + TR * 1.02, u), 0); return va; };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P * REC : lim(-sec.getBoundingClientRect().top, 0, REC);

  /* ---------- escribir: con el teclado de la visita o tocando las teclas de la foto ---------- */
  const lee = () => esc.filter(q => q.va).sort((a, b) => a.i - b.i).map(q => q.c).join('').toLowerCase();
  const pinW = () => { const w = lee(); if (w) $('[data-bu]').textContent = `Buscar «${w}»`; sucio = 1; };
  const ahora = () => X.ahora ? X.ahora() : tem ?? 0;
  const oprime = c => { opr[c] = tem ?? 0; sucio = 1; };
  const pulsa = c => { if (!TEC[c]) return; const viv = esc.filter(q => q.va); if (viv.length >= 10) return; oprime(c); esc.push({ c, i: viv.length, k: 0, va: 1 }); pinW(); };
  const borra = () => { const q = esc.filter(q => q.va).sort((a, b) => b.i - a.i)[0]; if (q) { q.va = 0; pinW(); } };
  const limpia = () => { esc.forEach(q => { q.va = 0; }); sucio = 1; };
  const busca = () => { const w = lee(); X.abre('busca'); const i = D.querySelector('#q'); if (i && w) { i.value = w; i.dispatchEvent(new Event('input', { bubbles: true })); } setTimeout(limpia, 500); };
  const libre = () => leer() < H * QUI * .9 && !D.documentElement.classList.contains('fijo') && !D.querySelector('.as.on') && !/^(input|textarea|select)$/i.test(D.activeElement?.tagName || '');
  X.oye(window, 'keydown', ev => { if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat || !libre()) return; const k = ev.key; if (/^[a-zA-Z]$/.test(k)) { pulsa(k.toUpperCase()); return; } if (/^ñ$/i.test(k)) return pulsa('N'); const s = k.normalize ? k.normalize('NFD')[0] : k; if (k.length === 1 && /^[a-zA-Z]$/.test(s)) return pulsa(s.toUpperCase()); if (k === 'Backspace') { if (lee()) { ev.preventDefault(); borra(); } } else if (k === 'Escape') limpia(); else if (k === 'Enter' && lee() && !ev.target.closest?.('a,button')) { ev.preventDefault(); busca(); } });
  $('[data-bu]').onclick = busca; $('[data-bo]').onclick = limpia;
  const cual = ev => { const r = e.getBoundingClientRect(), y = leer() / H; if (y > QUI * .9) return null; const [x, yv] = aM(g.c0, ev.clientX - r.left, ev.clientY - r.top), m = g.mov ? 6 : 1; if (x > ENT[0] - m && x < ENT[2] + m && yv > ENT[1] && yv < ENT[3]) return '↵'; return LET.find(c => Math.abs(CASA[c][0] - x) < TE[0] / 2 + m && Math.abs(CASA[c][1] - yv) < TE[1] / 2 + m) || null; };
  e.addEventListener('pointerdown', ev => { if (ev.target !== cv || ev.button) return; const c = cual(ev); if (!c) return; if (ev.pointerType === 'mouse') { c === '↵' ? busca() : pulsa(c); } else e._t = [c, ev.clientX, ev.clientY]; });
  e.addEventListener('pointerup', ev => { const q = e._t; e._t = null; if (q && Math.hypot(ev.clientX - q[1], ev.clientY - q[2]) < 9) q[0] === '↵' ? busca() : pulsa(q[0]); });
  e.addEventListener('pointermove', ev => { if (ev.pointerType !== 'mouse') return; cv.style.cursor = ev.target === cv && cual(ev) ? 'pointer' : ''; ms = [ev.clientX / W * 2 - 1, ev.clientY / H * 2 - 1]; const s = leer() / H; if (s > QUI + TR * .3 && s < QUI + TR * 1.7 + HO) sucio = 1; });
  sec.addEventListener('click', ev => { const b = ev.target.closest('[data-mete]'); if (b) { const p = X.P[b.dataset.mete]; X.agrega(p.id, p.colores[0].k, p.tallas[0], 1, null); } });

  mide(); const ch = () => (W * Math.min(2, devicePixelRatio || 1) * (g.mov ? 1 : .76) > 1560 || ENC ? '' : '-m');
  const qb = ch(); paso(0, 1, leer());
  Promise.all([carga('at/cuero.webp'), carga(`at/base${qb}.webp`), carga('at/teclas.webp')]).then(([c, b, t]) => { if (!viva || !c || !b || !t) { if (viva) sec.classList.add('sin'); return; } L.tex('cuero', c, true); L.tex('base', b); L.tex('teclas', t); tE = ENC ? 0 : -2; sucio = 1; cv.classList.add('ya');
    Promise.all([carga('at/sombras.webp'), ...OBJ.map(o => carga(`at/${o}.webp`))]).then(([s, ...r]) => { if (!viva) return; if (s) L.tex('sombras', s); let i = 0; const sig = () => { if (!viva || i >= 3) return; if (r[i]) L.tex(OBJ[i], r[i]); i++; sucio = 1; requestAnimationFrame(sig); }; sig(); }); });
  L.alVolver = () => { sucio = 1; };
  X.cuadro((t, dt) => { tem = t; const y = leer(), m = y !== yy; if (tE === -2) tE = t; if (!dentro && !sucio) return; if (!m && !sucio) return; yy = y; sucio = 0; if (paso(t, Math.min(.05, dt || .016), y)) sucio = 1; });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '60px');
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) mide(); });
  X.alSalir(() => { viva = false; removeEventListener('resize', re); L.quita(); });
  return { mide, pulsa, borra, limpia, busca, lee, get g() { return g; }, get rec() { return REC; }, LLE };
};
return { html, vive, sirve, LLE, TOT, PAN, TEC };
})();
