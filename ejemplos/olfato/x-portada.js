/* x-portada.js: un perro real salta por su galleta, la atrapa, cruza la página y se lleva la pared */
window.PORTADA = (() => {
/* cada cuadro: número en la toma, caja del perro (x, y, ancho, alto) y dónde apoya las patas, en 1920 × 1080 */
const CU = [[1,0,262,1006,818],[7,0,261,1007,819],[13,0,261,1008,819],[20,0,261,1009,819],[27,0,264,1011,816],[34,0,265,1015,815],[41,0,268,1018,812],[46,0,270,1020,810],[50,0,271,1021,809],[55,0,271,1023,809],[60,0,271,1023,809],[65,0,270,1025,810],[70,0,267,1027,813],[75,0,265,1024,815],[80,0,268,1018,812],[81,0,270,1015,810],[82,0,271,1013,809],[83,0,272,1010,808],[84,0,273,1007,807],[85,0,274,1005,806],[86,0,276,1001,804],[87,0,280,997,800],[88,0,280,991,800],[89,0,280,986,800],[90,0,275,979,805],[91,0,269,971,811],[92,0,257,962,823],[93,0,238,955,842],[94,0,218,951,862],[95,4,194,945,886],[96,6,167,942,913],[97,9,142,943,938],[98,6,120,952,960],[99,8,93,954,987],[100,18,70,951,1010],[101,40,45,939,1035],[102,74,22,920,1058],[103,98,10,915,1070],[104,127,3,910,1077],[105,150,5,913,1075],[106,169,24,917,1056],[107,185,26,922,1054],[108,201,27,928,1053],[109,215,30,927,1050],[110,220,40,936,1040],[111,222,51,944,1029],[112,214,61,962,1019],[113,205,73,979,1007],[114,188,87,1002,993],[115,166,113,1031,967],[116,148,135,1054,945],[117,129,164,1077,916],[118,110,201,1100,879],[119,92,237,1119,843],[120,73,279,1140,801],[121,55,326,1159,754],[122,41,374,1176,706],[123,31,428,1189,652],[124,27,480,1198,600],[125,23,529,1209,551],[127,32,623,1221,457],[129,61,600,1205,480],[131,106,577,1170,503],[133,135,562,1155,518],[135,162,555,1136,525],[137,169,550,1144,530],[139,185,562,1137,518],[141,218,565,1107,515],[143,251,562,1072,518],[145,259,547,1073,533],[147,255,534,1096,546],[149,255,514,1113,566],[151,272,500,1114,580],[153,280,472,1120,608],[155,305,451,1106,629],[157,323,427,1100,653],[159,353,404,1088,676],[161,379,388,1081,692],[163,376,376,1112,704],[165,386,372,1149,708],[167,405,365,1174,715],[169,411,365,1200,715],[171,418,359,1214,721],[173,420,356,1226,724],[175,431,350,1227,730],[177,449,349,1217,731],[179,455,352,1219,728],[181,474,352,1206,724],[183,493,335,1193,738,761,1485],[185,502,322,1191,747,755,1480],[187,524,308,1182,759,750,1473],[189,547,294,1171,770,745,1466],[191,567,285,1160,776,739,1460],[193,583,277,1151,781,734,1454],[195,604,274,1140,785,730,1449],[197,616,274,1138,782,725,1442],[199,621,274,1148,780,722,1437],[201,621,268,1161,782,719,1441],[203,620,262,1174,785,718,1543],[205,624,254,1181,790,717,1617],[207,636,248,1179,792,717,1674],[209,646,242,1180,795,728,1706],[211,646,241,1191,793,757,1713],[213,647,238,1203,794,936,1706],[215,649,235,1216,794,929,1698],[217,650,229,1230,797,921,1689],[219,655,221,1236,803,913,1679],[221,656,210,1245,812,905,1668],[222,661,204,1245,817,900,1664]];
const N = CU.length, GAL = 24, lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t, nn = i => String(i).padStart(3, '0');
const tramo = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return mez(T[i - 1][1], T[i][1], (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
const jj = k => { if (k <= 1) return 0; for (let i = 1; i < N; i++) if (k <= CU[i][0]) return i - 1 + (k - CU[i - 1][0]) / (CU[i][0] - CU[i - 1][0]); return N - 1; };
/* el paso se repite cada 34 cuadros (del 183 al 217); además avanza lo que avanzaría caminando en el piso */
const VUELTA = 34, PASOX = 213 / VUELTA, corre = V => { const d = V - 139; return d <= 0 ? 0 : 19.3 * (d < 24 ? d * d / 48 : d - 12); };
const real = V => { const c = V > 217 ? Math.floor((V - 183) / VUELTA) : 0; return { c, f: V - VUELTA * c }; };
/* la línea del lomo de atrás, pareja: de ahí cuelga el borde de la pared */
const LOMO = (() => { const l = []; for (let n = 118; n <= 188; n++) { let s = 0, k = 0; for (let d = -9; d <= 9; d++) { const q = CU[Math.round(jj(lim(n + d, 118, 199)))]; s += q[1] + .22 * q[3]; k++; } l.push(s / k); } return l; })();
const lomo = V => corre(V) + (V >= 188 ? LOMO[70] + PASOX * (V - 188) : mez(LOMO[Math.floor(lim(V, 118, 187)) - 118], LOMO[Math.min(70, Math.floor(lim(V, 118, 187)) - 117)], lim(V, 118, 187) % 1));
const CATS = [['Comida', 'comida', 'laberinto-2', 'Desde 1.5 hasta 15 kg', 74], ['Camas', 'camas', 'nube-beige-4', 'Para el que se enrosca y el que se estira', 34], ['Paseo', 'paseo', 'asiento-2', 'A la vuelta o a otra ciudad', 52], ['Gatos', 'gatos', 'puf-beige-3', 'Trepar, rascar y desaparecer', 42]];
const html = X => `<section class="hu con-cab" aria-label="Portada"><div class="hu-e">
<div class="hu-a"><header class="hu-t"><h2>¿Qué necesita hoy?</h2><a href="#/c/todo">Ver todo</a></header><nav class="hu-g" aria-label="Categorías">${CATS.map(([t, k, f, d, x]) => `<a class="hu-k" href="#/c/${k}" style="--ox:${x}%"><i><img src="img/${f}-g.webp" srcset="img/${f}-m.webp 640w, img/${f}-g.webp 1000w" sizes="(min-width:900px) 24vw, 46vw" alt="" width="1000" height="1000"></i><span><b>${t}</b><small>${d}</small></span></a>`).join('')}</nav></div>
<i class="hu-s" aria-hidden="true"></i>
<div class="hu-w"><div class="hu-i"><img class="hu-p" src="at/pared.webp" alt="" width="1600" height="900"><div class="hu-x"><h1><span class="hu-l">Buen <span class="hu-b">olfato</span></span> <span class="hu-l">para elegir.</span></h1><div class="hu-r"><p>Comida, camas y paseo para perros y gatos.</p><div class="hu-ac"><button class="b" data-ir="tienda">Ver la tienda</button><button class="b" data-ir="racion">¿Cuánto come?</button></div></div></div></div></div>
<p class="hu-n">Tienda y datos de ejemplo</p>
<img class="hu-d" alt="Un perro blanco y negro sentado mira una galleta" src="at/m/000.webp" srcset="at/m/000.webp 522w, at/g/000.webp 931w" sizes="(min-width:900px) 46vw, 78vw"><img class="hu-h" alt="Una galleta en forma de hueso" src="at/h00.webp">
<canvas class="hu-c" aria-hidden="true"></canvas>
</div></section>`;
const vive = (v, X) => {
  const $ = s => v.querySelector(s), sec = $('.hu'), e = $('.hu-e'), A = $('.hu-a'), w = $('.hu-w'), inn = $('.hu-i'), som = $('.hu-s'), cv = $('.hu-c'), c = cv.getContext('2d'), tx = $('.hu-x'), h1 = $('.hu h1'), bola = $('.hu-b'), resto = $('.hu-r'), D0 = $('.hu-d'), H0 = $('.hu-h'), T = window.TIENDA;
  const red = navigator.connection || {}, PASO = red.saveData || /2g/.test(red.effectiveType || '') ? 3 : 1;
  let viva = true, dentro = true, W = 0, H = 0, S = 1, off = 0, REC = 1, k = 1, mov = false, Q = 'g', cur = 0, V = 1, meta = 1, yy = -1, pp = 0, sucio = 1, TR = [[0, 1], [1, 217]], K = {}, g = {}, ult = -1, puesto = false, tapa = null, inerte = null;
  const gal = Array.from({ length: GAL }, (_, i) => { const m = new Image(); m.onload = () => { m.ya = 1; sucio = 1; }; m.src = `at/h${String(i).padStart(2, '0')}.webp`; return m; });
  /* la sombra bajo las patas, pintada una sola vez */
  const pie = document.createElement('canvas'); pie.width = 256; pie.height = 64; { const q = pie.getContext('2d'); q.scale(1, .25); const r = q.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(18,28,48,.42)'); r.addColorStop(.45, 'rgba(18,28,48,.2)'); r.addColorStop(1, 'rgba(18,28,48,0)'); q.fillStyle = r; q.fillRect(0, 0, 256, 256); }
  /* carga: uno de cada ocho, luego el comienzo y después lo que esté más cerca del scroll */
  const blob = [], bmp = new Map(), dec = new Set(), falla = {}, cola = [], pon = i => { if (i < N && !cola.includes(i)) cola.push(i); };
  for (let i = 0; i < N; i += 8) pon(i); for (let i = 1; i < 14; i++) pon(i); pon(N - 1); let fijos = cola.length; for (let i = 0; i < N; i += PASO) pon(i);
  const sig = () => { if (fijos > 0) { fijos--; return cola.shift(); } let q = 0, m = 1e9; cola.forEach((i, j) => { const d = i >= cur ? i - cur : (cur - i) * 1.6; if (d < m) { m = d; q = j; } }); return cola.splice(q, 1)[0]; };
  const baja = async () => { while (viva && cola.length) { const i = sig(); try { const r = await fetch(`at/${Q}/${nn(i)}.webp`); if (!r.ok) throw 0; blob[i] = await r.blob(); sucio = 1; } catch { falla[i] = (falla[i] || 0) + 1; if (falla[i] < 3) { await new Promise(z => setTimeout(z, 500)); cola.push(i); } } } };
  const abre = i => { if (i < 0 || i >= N || !blob[i] || bmp.has(i) || dec.has(i) || dec.size > 5) return; dec.add(i); createImageBitmap(blob[i]).then(b => { dec.delete(i); if (!viva) return b.close(); bmp.set(i, b); sucio = 1; }).catch(() => dec.delete(i)); };
  const cercano = (i, t = N) => { for (let d = 0; d <= t; d++) { if (bmp.has(i - d)) return i - d; if (bmp.has(i + d)) return i + d; } return -1; };
  const ventana = i => { const n = mov ? 8 : 12; abre(i); for (let d = 1; d <= n; d++) { abre(i + d); abre(i - d); } if (dec.size < 2) for (let d = n; d < N; d++) if (blob[i + d] && cercano(i + d, 6) < 0) { abre(i + d); break; } for (const [q, b] of bmp) if (Math.abs(q - i) > n + 6 && q % 8) { b.close(); bmp.delete(q); } };
  const mide = () => {
    W = e.clientWidth; H = e.clientHeight; if (!W || !H) return; mov = W < 900 && H > W * .98; sec.classList.toggle('mov', mov); sec.classList.toggle('corta', !mov && H < 520);
    S = mov ? Math.min(W / (W < 430 ? 1255 : 1180), .56 * H / 1080) : Math.min(.9 * H / 1080, .47 * W / 1006); off = -6 * S; REC = Math.round(H * (mov ? 2.5 : 3)); sec.style.height = H + REC + 'px'; T.cabHasta = T.cabFuera = REC + 6;
    const dpr = window.devicePixelRatio || 1; k = typeof window.FILMA_P === 'number' ? Math.min(dpr, 5) : Math.min(dpr, 2, Math.sqrt(3.2e6 / (W * H))); cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    const q = S * k > .6 ? 'g' : 'm'; if (q !== Q && !blob.length) Q = q;
    /* el titular entra entre el perro y el borde */
    const mar = parseFloat(getComputedStyle(A).paddingLeft) || 20, cab = mov || H < 520 ? 56 : 64, L = mov ? mar : Math.max(.42 * W, off + 1006 * S + .026 * W); h1.style.fontSize = '100px'; const an = Math.max(...[...h1.querySelectorAll('.hu-l')].map(l => l.offsetWidth)) / 100;
    const fs = Math.min((W - L - mar) / an, mov ? .096 * H : .152 * H, mov ? 200 : .067 * W); h1.style.fontSize = fs + 'px'; tx.style.left = L + 'px'; tx.style.width = W - L - mar + 'px';
    const th = tx.offsetHeight, top = mov ? cab + Math.max(10, (H - cab - th - 818 * S) * .3) : Math.max(cab + 6, (H - th) * (H < 520 ? .62 : .58)); tx.style.top = top + 'px';
    const er = e.getBoundingClientRect(), br = bola.getBoundingClientRect(), hr = h1.getBoundingClientRect(), rr = resto.getBoundingClientRect();
    g.mx = off + 1000 * S; g.my = H - 1006 * S; g.zm = 128 * S;
    if (mov) { /* la galleta nunca tapa la cara: al lado del hocico si entra; si no, sobre la cabeza */ const nx = off + (CU[0][1] + CU[0][3]) * S, fin = rr.bottom - er.top, hue = H - 818 * S - fin, lado = (W - nx - 8) / .76; let z = Math.min(.4 * W, .27 * H), y; if (lado >= .27 * W) { z = Math.min(z, lado); y = Math.max(fin + .42 * z, H - 800 * S); } else { z = Math.max(64, Math.min(.36 * W, (hue - 16) / .79)); y = fin + hue / 2; }
      g.z0 = z; g.x0 = W - .36 * z; g.ya = Math.max(hr.bottom - er.top + .2 * z, g.my - .17 * H); g.y0 = Math.max(y, g.ya + 2); }
    else { g.z0 = Math.min((H < 360 ? .36 : .46) * H, .24 * W); g.x0 = W - .29 * g.z0; g.y0 = cab + 10 + .415 * g.z0; g.z1 = .46 * g.z0; g.x1 = br.left - er.left + br.width * .52; g.y1 = br.top - er.top + fs * .045 - .165 * g.z1; g.ya = Math.max(.33 * g.z1, Math.min(g.y1, g.my) - .1 * H); }
    let q2 = 176; while (q2 < 900 && off + izq(q2) * S < W + 46) q2++; K = mov ? { a: .08, b: .08, c: .52, w0: .63, w1: .76, in: .66 } : { a: .1, b: .28, c: .46, w0: .56, w1: .66, in: .6 };
    TR = mov ? [[0, 1], [.1, 41], [.32, 75], [.44, 95], [.52, 104], [.6, 118], [.75, 160], [1, q2]] : [[0, 1], [.08, 41], [.3, 75], [.4, 95], [.46, 104], [.54, 118], [.62, 168], [1, q2]];
    const b = CU[0]; D0.style.cssText = `left:${off + b[1] * S}px;top:${H - (1080 - b[2]) * S}px;width:${b[3] * S}px`; const h = hueso(0); H0.style.cssText = `left:${h.x - h.z / 2}px;top:${h.y - h.z / 2}px;width:${h.z}px;transform:rotate(${h.r}rad)`;
    yy = -1; sucio = 1;
  };
  const izq = V => { const { c: q, f } = real(V); return CU[Math.round(jj(f))][1] + 213 * q + corre(V); };
  /* dónde está la galleta: cae, rebota en la palabra y vuela a la boca. En el teléfono, sube y baja */
  const hueso = p => {
    if (mov) { const u = lim((p - K.a) / (K.c - K.a)), d = g.y0 - g.ya, h = g.my - g.ya, t = Math.sqrt(d) / (Math.sqrt(d) + Math.sqrt(Math.max(h, 1))), y = u < t ? g.y0 - d * (1 - (1 - u / t) ** 2) : g.ya + h * ((u - t) / (1 - t)) ** 2; return { x: mez(g.x0, g.mx, u), y, z: mez(g.z0, g.zm, sua(u)), r: mez(-.72, -.2, u) - p * .6, s: u * 1.5 }; }
    if (p < K.b) { const u = lim((p - K.a) / (K.b - K.a)); return { x: mez(g.x0, g.x1, u), y: mez(g.y0, g.y1, u * u), z: mez(g.z0, g.z1, sua(u)), r: mez(-.86, -.05, u) + Math.min(p, K.a) * 1.2 * (1 - u), s: u }; }
    const u = lim((p - K.b) / (K.c - K.b)), d = g.y1 - g.ya, h = g.my - g.ya, t = Math.sqrt(d) / (Math.sqrt(d) + Math.sqrt(Math.max(h, 1))), y = u < t ? g.y1 - d * (1 - (1 - u / t) ** 2) : g.ya + h * ((u - t) / (1 - t)) ** 2; return { x: mez(g.x1, g.mx, u), y, z: mez(g.z1, g.zm, sua(u)), r: mez(-.05, -.3, u), s: 1 + u };
  };
  const pone = (ff, x, y, a = 1) => { const i = Math.round(jj(ff)), q = cercano(i, PASO > 1 ? 4 : 2), m = q < 0 ? cercano(i) : q; if (m < 0) return false; const b = CU[m], im = bmp.get(m), dx = V > 150 ? PASOX * (ff - b[0]) : 0; c.globalAlpha = a; c.drawImage(im, (off + (b[1] + x + dx) * S) * k, (H - (1080 - b[2] - y) * S) * k, b[3] * S * k, b[4] * S * k); c.globalAlpha = 1; ult = m; return true; };
  const galleta = p => { if (V > 105.5 || p > K.c + .03) return; const h = hueso(p), i = ((Math.round(h.s * GAL) % GAL) + GAL) % GAL, m = gal[i].ya ? gal[i] : gal[0]; if (!m.ya) return; c.save(); c.translate(h.x * k, h.y * k); c.rotate(h.r); c.drawImage(m, -h.z / 2 * k, -h.z / 2 * k, h.z * k, h.z * k); c.restore(); };
  const pinto = () => {
    const p = pp, { c: q, f } = real(V), i = Math.round(jj(f)); cur = jj(f); ventana(i); c.clearRect(0, 0, cv.width, cv.height);
    /* la pared se va detrás del perro */
    const XB = p < K.w0 ? 0 : p > .9995 ? W + 80 : Math.min(W + 80, mez(-20, off + lomo(V) * S, sua((p - K.w0) / (K.w1 - K.w0)))), xb = Math.max(0, Math.round(XB * k) / k); w.style.transform = `translate3d(${xb}px,0,0)`; inn.style.transform = `translate3d(${-xb}px,0,0)`; som.style.transform = `translate3d(${xb - 70}px,0,0)`;
    const t = p > .9995; if (t !== tapa) { tapa = t; w.style.visibility = som.style.visibility = t ? 'hidden' : 'visible'; } const n = p > K.in; if (n !== inerte) { inerte = n; tx.inert = n; }
    if (mov) { const o = 1 - sua((p - .09) / .12); resto.style.opacity = o; resto.style.visibility = o < .02 ? 'hidden' : 'visible'; } else if (resto.style.opacity) resto.style.opacity = resto.style.visibility = '';
    const u = (p - K.b) / .1; bola.style.transform = !mov && u > 0 && u < 1 ? `translate3d(0,${(H * .014 * Math.exp(-u * 3.2) * Math.sin(u * 11)).toFixed(2)}px,0)` : 'none';
    const yc = -37 * q + (V > 205 ? 1.088 * (V - 205) : 0), xc = 213 * q + corre(V), b = CU[i];
    if (V > 118) { const a0 = b[5] || b[1] + .14 * b[3], a1 = b[6] || b[1] + .86 * b[3], an = (a1 - a0) * 1.25, y = H - (1080 - b[2] - b[4] - yc) * S; c.globalAlpha = sua((V - 118) / 20); c.drawImage(pie, (off + (a0 + xc - (a1 - a0) * .125) * S) * k, (y - 34 * S) * k, an * S * k, 58 * S * k); c.globalAlpha = 1; }
    const atras = p > K.c - .006; if (atras) galleta(p); let ok;
    if (q && f < 187) { const z = (f - 183) / 4; ok = pone(f + VUELTA, xc - 213, -37 * (q - 1) + 1.088 * (V - 205), z < .5 ? 1 : 2 - 2 * z); ok = pone(f, xc, yc, Math.min(1, 2 * z)) || ok; } else ok = pone(f, xc, yc);
    if (!atras) galleta(p); if (ok && gal[0].ya && !puesto) { puesto = true; e.classList.add('va'); }
  };
  const leer = () => typeof window.FILMA_P === 'number' ? window.FILMA_P : lim(-sec.getBoundingClientRect().top / REC);
  mide(); for (let q = 0; q < 8; q++) baja(); { const p = leer(); pp = p; V = meta = tramo(TR, p); yy = p; pinto(); }
  X.cuadro((t, dt) => { if (!dentro) return; dt = Math.min(dt || .016, .05); const p = leer(); if (p !== yy) { yy = p; meta = tramo(TR, p); sucio = 1; } const an = V, d = meta - V, ap = pp, q = 1 - Math.exp(-dt * 14); V = Math.abs(d) < .03 ? meta : V + d * q; pp += (p - pp) * q; if (Math.abs(p - pp) < .0003) pp = p; if (V !== an || pp !== ap || sucio) { sucio = 0; pinto(); } });
  X.aLaVista(sec, d => { dentro = d; if (d) sucio = 1; }, '120px');
  let aw = innerWidth, ah = innerHeight; const re = () => { if (innerWidth === aw && Math.abs(innerHeight - ah) < 90) return; aw = innerWidth; ah = innerHeight; mide(); PORTADA.ya(leer()); }; addEventListener('resize', re); document.fonts?.ready.then(() => { if (viva) { mide(); PORTADA.ya(leer()); } });
  sec.addEventListener('click', ev => { const b = ev.target.closest('[data-ir]'); if (!b) return; const d = document.getElementById('racion'), y = b.dataset.ir === 'racion' && d ? d.getBoundingClientRect().top + scrollY - 40 : REC + 2; X.lenis ? X.lenis.scrollTo(y, { duration: b.dataset.ir === 'racion' ? 2.6 : 3.2, easing: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2 }) : scrollTo({ top: y, behavior: 'smooth' }); });
  A.addEventListener('focusin', () => { if (leer() < .9) X.lenis ? X.lenis.scrollTo(REC + 2, { immediate: true, force: true }) : scrollTo(0, REC + 2); });
  PORTADA.ya = p => { yy = p; meta = V = tramo(TR, p); pp = p; pinto(); };
  X.alSalir(() => { viva = false; removeEventListener('resize', re); for (const b of bmp.values()) b.close(); bmp.clear(); });
  window.OLFATO = { get p() { return pp; }, get V() { return V; }, get cur() { return cur; }, get ult() { return ult; }, get listos() { return blob.filter(Boolean).length; }, N, get REC() { return REC; }, hueso: p => hueso(p), get g() { return { ...g, S, off, W, H }; } };
};
return { html, vive, ya: null };
})();
