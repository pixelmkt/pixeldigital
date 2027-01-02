/* Portada de Posdata: un bombón solo en la mesa. Al bajar, la cámara sube, caen los otros 95 y entre todos hacen el mismo corazón. Todo son fotos reales. */
window.PORTADA = (() => {
const P = [[0.0,0.0,0,0],[-0.15,5.66,0,-8],[0.72,5.1,3,-5],[1.45,4.37,1,5],[2.22,3.69,2,2],[3.01,2.98,0,-7],[3.74,2.29,3,-1],[4.46,1.52,1,0],[5.09,0.72,2,-6],[5.67,-0.15,0,4],[5.99,-1.13,3,-7],[6.04,-2.16,1,-2],[5.85,-3.18,2,0],[5.34,-4.09,0,-1],[4.47,-4.66,3,2],[3.46,-4.9,1,4],[2.45,-4.76,2,8],[1.47,-4.4,0,-4],[0.47,-4.16,3,3],[-0.56,-4.36,1,4],[-1.48,-4.77,2,-4],[-2.47,-5.1,0,-9],[-3.51,-5.09,3,8],[-4.43,-4.62,1,-4],[-5.0,-3.76,2,-3],[-5.27,-2.76,0,7],[-5.35,-1.73,3,2],[-5.2,-0.7,1,0],[-4.85,0.27,2,5],[-4.35,1.17,0,-8],[-3.76,2.03,3,4],[-3.13,2.82,1,-2],[-2.43,3.6,2,-7],[-1.73,4.36,0,3],[-1.0,5.11,3,8],[0.46,3.85,10,-5],[1.2,3.2,15,2],[1.95,2.54,18,-4],[2.67,1.87,15,4],[3.38,1.16,8,4],[4.03,0.4,5,-5],[4.6,-0.42,10,6],[4.98,-1.34,15,3],[4.99,-2.34,18,3],[4.64,-3.28,15,6],[3.79,-3.79,8,-1],[2.78,-3.78,18,5],[1.86,-3.43,10,7],[0.88,-3.17,15,-7],[-0.12,-3.17,18,6],[-1.08,-3.44,15,-2],[-2.02,-3.85,8,0],[-2.97,-4.12,5,-6],[-3.88,-3.68,10,4],[-4.23,-2.75,15,-4],[-4.32,-1.73,18,7],[-4.12,-0.73,15,-4],[-3.7,0.19,8,1],[-3.17,1.06,18,-2],[-2.55,1.88,10,2],[-1.89,2.65,15,-6],[-1.19,3.4,18,-6],[-0.49,4.14,15,4],[-0.13,2.91,13,4],[0.66,2.28,16,1],[1.42,1.6,12,8],[2.16,0.9,9,-5],[2.86,0.17,13,6],[3.49,-0.64,6,-6],[3.96,-1.54,13,8],[3.83,-2.55,16,2],[2.83,-2.68,12,2],[1.89,-2.34,9,8],[0.9,-2.13,13,5],[-0.1,-2.13,12,5],[-1.09,-2.33,13,-8],[-2.02,-2.7,16,-2],[-2.95,-3.03,12,-8],[-3.25,-2.06,6,-6],[-3.12,-1.07,13,-5],[-2.69,-0.17,12,6],[-2.16,0.68,13,-7],[-1.53,1.47,16,-4],[-0.86,2.21,12,0],[0.43,1.09,17,6],[1.17,0.41,7,8],[1.87,-0.3,14,4],[2.72,-1.43,17,-5],[1.77,-1.27,11,1],[0.81,-1.08,14,4],[-0.15,-1.1,17,-8],[-1.1,-1.29,11,3],[-2.12,-1.55,4,-2],[-1.72,-0.59,17,2],[-1.18,0.25,11,3],[-0.54,1.02,14,3]];
const AN = 12.4, CX = .355, CY = .26, V = .97, lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sua = (a, b, x) => { const u = lim((x - a) / (b - a)); return u * u * (3 - 2 * u); };   // AN: ancho del corazón grande en bombones · V: lo que ocupa cada bombón en su sitio
const GR = { 17: 'coco', 14: 'yogur', 11: 'lucuma', 7: 'maracuya', 12: 'castana', 16: 'manjar', 13: 'caramelo', 9: 'almendra' };                                                                // los de más cerca se ven grandes al caer: foto de 640
/* a qué altura del recorrido aterriza cada uno: primero los del centro */
const caos = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const Q = P.map(([x, y, n, g], i) => { const d = Math.hypot(x, y); return { x, y, n, g, i, d, l: i ? .2 + .6 * lim((d - 1) / 5.2) ** .8 + .1 * (caos(i) - .5) : 0, r: (caos(i + 200) - .5) * 1.5, D: .2 + .07 * caos(i + 400) }; }), ORD = [...Q].sort((a, b) => b.l - a.l).reverse();

const html = X => { const T = X.T, sv = T.enSV(); return `<section class="po con-cab" aria-label="Portada"><div class="po-e"><img class="po-i" src="at/corazon.webp" width="1080" height="1080" alt="Un bombón de fresa en forma de corazón, pintado a mano" fetchpriority="high"><canvas class="po-c" aria-hidden="true"></canvas>
<div class="po-d"><div class="po-t" data-po="a"><h1>P. D.: te quiero.</h1><p>Escoge nueve bombones, escríbele una carta y llega el ${sv ? '14 de febrero' : 'día que elijas'}.</p><div class="po-b"><a class="b" href="#/i/caja">Armar mi caja</a><a class="b b2" href="#/c/cajas">Ver cajas listas</a></div></div>
<div class="po-t" data-po="b"><h2>Diecisiete sabores. Tú eliges nueve.</h2><div class="po-b"><a class="b" href="#/i/caja">Armar mi caja</a><a class="b b2" href="#/i/sabores">Ver los sabores</a></div></div></div>
<p class="po-n">Tienda y datos de ejemplo</p></div></section>`; };

const TOT = { lado: 1.9, mov: 1.6 }, QUEDA = .2;                                   // pantallas de recorrido, y lo que se queda quieto al final
const trae = u => new Promise(r => { const i = new Image(); i.decoding = 'async'; i.src = u; (i.decode ? i.decode() : new Promise((a, b) => { i.onload = a; i.onerror = b; })).then(() => r(i), () => r(null)); });
const vive = (v, X) => {
  const { D } = X, q = s => v.querySelector(s), sec = q('.po'), e = q('.po-e'), cv = q('.po-c'), im = q('.po-i'), ta = q('[data-po="a"]'), tb = q('[data-po="b"]'), g = cv.getContext('2d');
  const FIL = !!window.FILMA || typeof window.FILMA_P === 'number'; let W = 0, H = 0, lado = true, corta = false, REC = 1, T0 = 1, C = [0, 0], K = 1, viva = true, dentro = true, sucio = 1, ys = -1, pv = -1, listo = 0, I = {}, intro = FIL || X.quieto ? 1 : 0, velo = '';
  const pon = (n, a, dy = 0) => { const o = a < .004 ? 0 : a > .996 ? 1 : +a.toFixed(3); n.style.opacity = o; n.style.visibility = a < .02 ? 'hidden' : 'visible'; n.style.transform = dy ? `translate3d(0,${dy.toFixed(1)}px,0)` : ''; n.inert = a < .5; };
  const mide = () => {
    W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; lado = W > H * 1.12; sec.classList.toggle('mov', !lado); corta = lado && H < 520; sec.classList.toggle('corta', corta); REC = Math.round(H * (lado ? TOT.lado : TOT.mov)); sec.style.height = H + REC + 'px';
    const cab = X.$('.cab')?.offsetHeight || 60;
    if (lado) { T0 = Math.min(W * .47, (H - cab) * (corta ? .8 : .86), 1100); C = [W - Math.max(W * .05, (W * .55 - T0) / 2) - T0 / 2, cab + (H - cab) * (corta ? .44 : .49)]; }
    else { const alto = ta.offsetHeight + 54, z = H - alto - cab; T0 = Math.min(W * .84, z * .96, 620); C = [W / 2, cab + z * .5]; }
    const d = devicePixelRatio || 1; K = FIL ? Math.min(d, 4) : Math.min(d, 2, Math.sqrt(7e6 / (W * H))); cv.width = Math.round(W * K); cv.height = Math.round(H * K); g.imageSmoothingQuality = 'high'; im.style.cssText = `width:${T0 / .84}px;left:${C[0] - T0 / 1.68}px;top:${C[1] - T0 / 1.68}px`; sucio = 1;
  };
  /* ---- dibujo ---- */
  const pieza = (i, sx, sy, sw, x, y, t, a, al) => { g.imageSmoothingQuality = sw === 96 ? 'low' : 'high'; g.globalAlpha = al; g.setTransform(K, 0, 0, K, x * K, y * K); if (a) g.rotate(a); g.drawImage(i, sx, sy, sw, sw, -t / 2, -t / 2, t, t); };
  const pinta = p => {
    if (!I.a) return; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, cv.width, cv.height);
    const u = lim(p / .93), E = 1 - (1 - u) ** 1.45, s0 = T0 / V, s1 = T0 / AN, s = s0 * (s1 / s0) ** E, ox = C[0] - CX * s * E, oy = C[1] - CY * s * E, G = Math.PI / 180, cae = 1 - (1 - intro) ** 3;
    for (const o of ORD) {
      const h0 = o.i ? lim((o.l - p) / o.D) : 1 - cae; if (o.i && h0 >= 1) continue; const h = o.i ? h0 * h0 * (1.6 - .6 * h0) : h0, f = o.i ? 1 / (1 - h * .64) : 1 + h * .16, x = ox + o.x * s, y = oy + o.y * s, px = o.i ? C[0] + (x - C[0]) * f : x, py = o.i ? C[1] + (y - C[1]) * f : y, t = V * s * f;
      if (px < -t || px > W + t || py < -t || py > H + t) continue; const al = o.i ? lim((1 - h0) * 3.2) : lim(cae * 2.4), a = (o.g + o.r * h * 46) * G, c = o.n % 5, r = o.n / 5 | 0, bo = lim(h * 3.4);
      /* sombra: más lejos y más suave cuanto más alto va */
      const so = .1 + h * 1.5, ts = V * s * (1 + h * .7); if (!o.i) pieza(I.cs, 0, 0, 300, x + s * (.035 + h * .2), y + s * (.06 + h * .34), ts / .62, a, .5 * al * (1 - h * .5)); else pieza(I.b, c * 96, (r + 4) * 96, 96, x + s * so * .36, y + s * so * .6, ts / .62, a, .62 * al * (1 - h * .72));
      if (!o.i && t > 190 / K) pieza(I.c, 0, 0, 1080, px, py, t / .84, a, al);
      else { if (bo > .01) pieza(I.b, c * 96, r * 96, 96, px, py, t / .62, a, al * lim(bo * 1.6)); if (bo < .99) { const z = t * K > 200 && I['g' + o.n]; pieza(z || I.a, z ? 0 : c * 232, z ? 0 : r * 232, z ? 640 : 232, px, py, t / .84, a, al * (1 - bo)); } }
    }
    if (!listo) { listo = 1; im.style.visibility = 'hidden'; sec.dataset.lista = '1'; }
  };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(-sec.getBoundingClientRect().top / (REC - H * QUEDA));
  const paso = p => { pinta(p); const a = 1 - sua(.03, .15, p), b = sua(.8, .92, p); pon(ta, a, -(1 - a) * 26); pon(tb, b, (1 - b) * 26); const ve = (sua(.02, .1, p) * (1 - sua(.8, .92, p))).toFixed(2); if (ve !== velo) e.style.setProperty('--ve', velo = ve); };   // el velo de la cabecera, solo mientras pasan bombones por detrás
  mide(); { const p = leer(); ys = pv = p; if (p > .01) intro = 1; paso(p); }
  Promise.all(['corazon', 'corazon-s', 'atlas', 'atlas-b'].map(n => trae(`at/${n}.webp`))).then(async ([c, cs, a, b]) => { if (!viva || !c || !cs || !a || !b) return; I = { c, cs, a, b }; sucio = 1; for (const k in GR) { const i = await trae(`at/g-${GR[k]}.webp`); if (!viva) return; if (i) { I['g' + k] = i; sucio = 1; } } });
  /* la frase se escribe sola al entrar */
  if (!FIL && !X.quieto && pv < .01) q('h1').animate([{ clipPath: 'inset(-20% 100% -20% -5%)' }, { clipPath: 'inset(-20% -8% -20% -5%)' }], { duration: 1150, delay: 420, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'backwards' });
  X.cuadro((t, dt) => { if (window.FILMA_R) sucio = 1; const s = leer(), d = Math.min(.05, dt || .016); let anda = 0; if (intro < 1 && I.a) { intro = Math.min(1, intro + d / .8); anda = 1; } const np = FIL || pv < 0 || Math.abs(s - pv) < .0004 ? s : pv + (s - pv) * (1 - Math.exp(-d * 15)); if (np !== pv) anda = 1; if (!sucio && !anda) return; if (!dentro && !sucio) { pv = np; return; } pv = np; sucio = 0; paso(pv); });
  X.aLaVista(sec, d => { dentro = d; sucio = 1; }, '60px');
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); }; addEventListener('resize', re); D.fonts?.ready.then(() => { if (viva) mide(); });
  X.alSalir(() => { viva = false; removeEventListener('resize', re); });
  return { mide, get p() { return pv; }, get lado() { return lado; }, get c() { return [C, T0]; } };
};
return { html, vive, TOT };
})();
