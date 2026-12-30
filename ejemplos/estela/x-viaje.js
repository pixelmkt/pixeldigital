/* x-viaje.js: al bajar, el frasco se queda en el centro, pasan sus tres momentos con sus notas y la escena se cierra en un nicho */
window.VIAJE = (() => {
const M = PORTADA.M, V = 'v/';
/* tramos en pantallas de alto: portada, salida, corazon, fondo, cierre y pausa */
const L = [.45, 1.1, 1.1, 1.1, 1.05, .5], I = L.reduce((a, x) => (a.push(a[a.length - 1] + x), a), [0]), TOT = I[L.length], EC = I[4];
const TX = [['Salida', 'Notas de salida', 'Primeros', 'minutos'], ['Corazón', 'Notas de corazón', 'Las horas', 'siguientes'], ['Fondo', 'Notas de fondo', 'Lo que', 'queda']];
/* [ingrediente (~ = fuera de foco), x, y (de -1 a 1 desde el centro), tamano, giro, capa (0 detras del texto, 1 detras del frasco, 2 delante), entra por el borde] */
const E = {
  valentino: [
    { n: 'Hoja de violeta, jengibre y cedro', h: '#d99a55', f: .30, p: [['jengibre', -.86, -.74, .62, -4, 1, 1], ['cedro2', .66, .30, .34, 12, 1], ['~cedro5', 1.05, -.72, .46, 20, 2], ['cedro5', .40, -.76, .15, -30, 0], ['~cedro', -1.04, .46, .40, 0, 2], ['cedro', -.42, .52, .13, 40, 1]] },
    { n: 'Salvia, lavanda y acorde salado', h: '#9a86d6', f: .22, p: [['lavanda2', -.98, -.34, .86, 44, 0, 1], ['lavanda', -.80, .10, .92, 20, 1, 1], ['lavanda2', -.50, -.60, .40, -14, 0], ['lavanda', .72, -.50, .52, 58, 1], ['lavanda2', .60, .42, .40, 74, 1], ['~lavanda', 1.0, .20, 1.10, 30, 2, 1], ['~lavanda2', -1.02, .56, .70, 8, 2, 1]] },
    { n: 'Vetiver ahumado y guayaco', h: '#c9743f', f: .95, p: [['cedro', -.68, .36, .38, -14, 1], ['cedro5', .58, -.64, .22, 22, 0], ['~cedro2', 1.10, .46, .50, 10, 2], ['~cedro5', -1.0, -.78, .36, 0, 2], ['cedro2', .52, .54, .17, 50, 1]] }],
  acqua: [
    { n: 'Notas marinas y mandarina verde', h: '#9fd4ff', f: .30, p: [['verde', -.62, .30, .34, -14, 1], ['verde2', .64, -.60, .22, 30, 1], ['~verde2', 1.04, .40, .54, 10, 2], ['~verde', -1.02, -.76, .34, 40, 2], ['verde', .44, .58, .13, 80, 0]] },
    { n: 'Lavandín y romero', h: '#a9d3a2', f: .20, p: [['romero', -.86, -.74, .86, 158, 1, 1], ['romero', .90, -.70, .82, 200, 1, 1], ['lavanda', -.62, .30, .42, 52, 1], ['lavanda2', .58, .34, .42, 10, 1], ['~romero', 1.10, .34, 1.0, -10, 2, 1], ['~lavanda2', -1.02, .34, .66, 30, 2]] },
    { n: 'Cedro y pachulí', h: '#8fb8a8', f: .55, p: [['cedro2', .62, .39, .33, 16, 1], ['cedro5', -.56, -.64, .22, -20, 0], ['~cedro', -1.05, -.78, .50, 0, 2], ['~cedro2', 1.04, -.70, .40, 0, 2], ['cedro', -.60, .46, .24, 30, 1]] }],
  crystal: [
    { n: 'Yuzu, acorde de hielo y granada', h: '#e9dcff', f: .55, p: [['granada', -.66, .42, .36, -12, 1], ['hielo', .62, .44, .28, 14, 1], ['hielo3', -.46, -.68, .20, -18, 1], ['granada3', .58, -.62, .30, 10, 1], ['~granada', 1.11, .56, .56, 20, 2], ['~hielo3', -1.02, -.74, .46, -20, 2], ['hielo', .36, .70, .10, 30, 0]] },
    { n: 'Peonía, magnolia y flor de loto', h: '#ff9fbb', f: .20, p: [['peonia', -.68, .44, .40, -10, 1], ['magnolia', .62, -.56, .38, 14, 1], ['~peonia', 1.18, .64, .68, 24, 2], ['magnolia', -.46, -.70, .22, -30, 0], ['peonia', .54, .50, .21, 40, 1], ['~peonia', -1.06, -.74, .44, 0, 2]] },
    { n: 'Caoba, ámbar vegetal y almizcle', h: '#e39a78', f: .45, p: [['ambar', -.66, .44, .33, -8, 1], ['caoba', .64, .44, .30, 10, 1], ['ambar', .54, -.64, .20, 40, 0], ['caoba', -.52, -.66, .19, -20, 0], ['~ambar', 1.04, -.46, .50, 0, 2], ['~caoba', -1.03, -.56, .40, 0, 2]] }],
  cedrat: [
    { n: 'Cítricos de Sicilia, grosella negra y especias frías', h: '#ecd65a', f: .22, p: [['limon', -.60, .28, .28, -12, 1], ['rodaja', .60, -.60, .28, 12, 1], ['grosella', .62, .32, .32, -8, 1], ['rodaja2', -.46, -.68, .20, 20, 1], ['~limon2', 1.04, .46, .52, 10, 2], ['~rodaja', -1.03, -.72, .46, 0, 2], ['grosella', -.36, .58, .13, 0, 0]] },
    { n: 'Jazmín acuático y hojas de pachulí', h: '#d9e6b8', f: .22, p: [['jazmin', -.60, .26, .40, -8, 1], ['jazmin2', .58, -.56, .32, 16, 1], ['~jazmin', 1.04, .50, .68, 10, 2], ['jazmin2', -.42, -.72, .18, -40, 0], ['jazmin', .52, .42, .21, 20, 1], ['~jazmin2', -1.03, -.68, .5, 0, 2]] },
    { n: 'Maderas, cuero, musgo de roble y vainilla', h: '#d39a68', f: .50, p: [['cuero', .84, -.70, .74, 0, 1, 1], ['vainilla', -.84, .60, .76, -10, 1, 1], ['cedro2', .60, .32, .30, 12, 1], ['~cedro', -1.0, -.74, .42, 0, 2], ['cedro5', -.42, -.70, .17, 0, 0]] }],
  eros: [
    { n: 'Limón, mandarina, naranja amarga, pimienta negra y romero', h: '#ffc55c', f: .28, p: [['mandarina', .64, .30, .30, 16, 1], ['limon', -.62, .28, .28, 20, 1], ['limon2', -.50, -.66, .22, -10, 1], ['rodaja', .56, -.64, .22, 10, 1], ['pimienta', .40, -.36, .05, 0, 2], ['pimienta2', .74, -.36, .04, 0, 1], ['pimienta3', -.38, .60, .05, 0, 2], ['pimienta2', -.80, -.30, .04, 0, 1], ['pimienta', .38, .66, .04, 0, 1], ['~mandarina', -1.05, .44, .50, 0, 2], ['~limon2', 1.05, -.72, .44, 0, 2]] },
    { n: 'Pepperwood, geranio y rosa', h: '#ff6b6b', f: .55, p: [['rosa', -.68, .32, .48, -24, 1], ['rosa', .64, -.58, .38, 150, 1], ['~rosa', 1.02, .42, .84, -10, 2], ['rosa', -.44, -.72, .22, 60, 0], ['pimienta', .42, .62, .05, 0, 2], ['pimienta3', .74, .30, .04, 0, 1], ['pimienta2', -.36, -.42, .04, 0, 1]] },
    { n: 'Cedro de Texas, vetiver, sándalo, haba tonka y vainilla', h: '#f0b870', f: .40, p: [['vainilla', -.84, .60, .78, -10, 1, 1], ['sandalo', .62, .43, .31, 14, 1], ['vainas', .64, -.54, .42, 30, 1], ['~cedro', 1.07, -.66, .42, 0, 2], ['cedro5', -.46, -.66, .20, 0, 0], ['~cedro2', -1.03, -.60, .36, 0, 2]] }]
};
const html = X => { const c = PORTADA.capas(X); return `<section class="via con-cab" style="--tot:${TOT}" aria-label="Perfumes destacados"><div class="por">
  <div class="nic" aria-hidden="true"><div class="nic-l"></div><div class="nic-m"></div><div class="nic-f">${M.map((m, i) => `<a class="ni" data-ni="${i}" href="#/p/${m.ref}" tabindex="-1" aria-label="${m.a} ${m.b}"><img src="img/e-${m.k}.webp" alt=""><video muted playsinline loop preload="none" src="${V}vivo-${m.k}.mp4"></video><i></i></a>`).join('')}</div>
    <div class="nic-i"><button class="nic-b" data-nd="-1" aria-label="Perfume anterior">${X.ico('izq')}</button><div class="nic-t"><h2><span></span></h2><p><span></span></p></div><a class="b" data-nv href="#/">Ver el perfume</a><button class="nic-b" data-nd="1" aria-label="Perfume siguiente">${X.ico('der')}</button></div></div>
  <div class="por-z"><div class="por-w">${c.fondo}<div class="vb">${[0, 1, 2].map(() => '<img alt="">').join('')}</div><div class="vg"></div><div class="vp"></div>${c.nombre}${TX.map(t => `<p class="vt" aria-label="${t[2]} ${t[3]}"><span class="va"><b>${t[2]}</b></span><span class="vc"><b>${t[3]}</b></span></p>`).join('')}<div class="vp"></div><div class="por-e por-k"><video muted playsinline preload="none" src="${V}humo.mp4"></video><i></i></div>${c.frascos.replace('</div>', `<img class="por-rb" src="img/rb-valentino.webp" alt="" style="left:${M[0].caja[0] * 100}%;top:${M[0].caja[1] * 100}%;width:${M[0].caja[2] * 100}%"></div>`)}<div class="vp"></div>${c.niebla}${c.humo}<div class="por-o2"></div></div></div>
  ${c.ui}
  <div class="vn"><div class="vn-d"><p class="vn-t"><span></span></p><p class="vn-n"><span></span></p></div><div class="vn-b">${TX.map((t, s) => `<button data-et="${s}">${t[0]}<i></i></button>`).join('')}</div></div>
</div></section>`; };
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), S = (x, a, b) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mez = (a, b, t) => a + (b - a) * t, sal3 = t => 1 - (1 - t) ** 3;
function vive(v, X) {
  const { $, $$, cuadro, oye, sol, quieto } = X, via = $('.via', v), por = $('.por', via), z = $('.por-z', por), w = $('.por-w', por), ui = $('.por-i', por), vn = $('.vn', por), nic = $('.nic', por), A = PORTADA.vive(v, X);
  const cap = $$('.vp', por), mun = $$('.vb img', por), pal = $$('.vt', por).map(e => ({ e, l: $('.va b', e), r: $('.vc b', e), a: $('.va', e), c: $('.vc', e) })), glo = $('.vg', por), soplo = $('.por-k', por), sv = $('video', soplo), ni = $$('.ni', nic), nl = $('.nic-l', nic), marco = $('.nic-m', nic), info = $('.nic-i', nic), rb = $('.por-rb', por), hum = $('.por-h', por);
  let W = 0, H = 0, pw = 0, ph = 0, U = 0, cel = false, P = [], ya = -1, et = -1, cur = 0, en = 0, gira = 0, us = 0, G = {}, vista = true, fuera = -1, manual = 0, quedo = 0, primera = 1, OY = 0, FR = 0, F = { esc: 1, ty: 0, gy: 0 };
  const X0 = f => W / 2 + (f - .5) * pw, Y0 = f => H / 2 + OY + (f - .5) * ph, eje = m => m.caja[0] + m.caja[2] / 2, pie = m => m.caja[1] + m.caja[3];
  /* nicho del centro: ancho, alto y cuanto se achica la escena para que el frasco quede parado dentro */
  function mide() {
    ({ w: W, h: H, pw, ph, cel, oy: OY } = PORTADA.marco(por)); U = Math.min(W * 1.25, H);
    const nh = cel ? Math.min(H * .52, W * .98) : Math.min(H * .66, W * .40), nw = nh * .66, nt = cel ? H * .17 : H * .125; G = { nh, nw, nt, k: nh / ph * 1.05 };
    nic.style.setProperty('--nw', nw + 'px'); nic.style.setProperty('--nh', nh + 'px'); nic.style.setProperty('--nt', nt + 'px');
    ni.forEach((e, j) => { const m = M[j], iw = pw * G.k, ih = ph * G.k, x = nw / 2 - eje(m) * iw, y = .86 * nh - pie(m) * ih; [...e.children].forEach(c => { if (c.tagName !== 'I') c.style.cssText = `left:${x}px;top:${y}px;width:${iw}px;height:${ih}px`; }); });
    P.forEach(talla); palabras(); via.style.setProperty('--alto', H + 'px'); X.T.cabHasta = via.offsetHeight - H * .6; ubica(0); A.mide();
  }
  /* en celular las piezas de arriba bajan a los hombros del frasco y las borrosas se van al filo: asi no tapan las letras */
  const acomoda = p => { p.X = p.x; p.Y = p.y; p.T = p.t; if (!cel) return; const l = p.x < 0 ? -1 : 1, ar = p.y < -.3; if (p.bo) { p.T = p.t * .60; p.X = l * 1.12; if (ar) p.Y = -1.03; } else if (ar && p.b) { p.T = Math.min(p.t * .74, .50); p.X = l * .98; p.Y = -1.03; } else if (ar && p.t > .08) { p.T = p.t * .80; p.X = l * .80; p.Y = -.17; } else if (p.t > .08) { p.X = l * Math.max(.74, Math.abs(p.x)); p.T = p.t * .9; p.Y = Math.min(p.y, .34); } };
  /* en celular lo que flota arriba pasa por detras de la frase: ninguna letra queda tapada */
  const talla = p => { acomoda(p); const d = cap[cel && p.y < -.3 ? 0 : p.c], q = p.T * U; if (p.im.parentNode !== d) d.append(p.im); p.im.style.cssText = `width:${q}px;height:${q}px;margin:${-q / 2}px 0 0 ${-q / 2}px`; p.vis = -1; };
  /* cada mitad de la frase sale de detras del frasco */
  function palabras() {
    const m = M[A.i], xc = X0(eje(m)); FR = 0;
    pal.forEach(q => { q.l.style.fontSize = q.r.style.fontSize = '100px'; const a = q.l.offsetWidth, b = q.r.offsetWidth;
      if (cel) { const s = Math.min((W - 40) / Math.max(a, b) * 100, H * .115), y = H * .095; FR = Math.max(FR, y + s * 1.86); q.a.style.cssText = q.c.style.cssText = 'left:0;right:0;overflow:visible'; q.l.style.cssText = `font-size:${s}px;left:50%;top:${y}px;translate:-50% 0`; q.r.style.cssText = `font-size:${s}px;left:50%;top:${y + s * .86}px;translate:-50% 0`; return; }
      const xl = X0(m.nx[0]), xr = X0(m.nx[1]), g = W * .046, t = .16, s = Math.min((xl - g) / a * 100 / (1 - t * .5), (W - g - xr) / b * 100 / (1 - t * .5), H * .27), y = Y0(m.y) - s * .5;
      q.a.style.cssText = `left:0;width:${xc}px`; q.c.style.cssText = `left:${xc}px;right:0`; q.l.style.cssText = `font-size:${s}px;right:${xc - xl - s * .16}px;top:${y}px`; q.r.style.cssText = `font-size:${s}px;left:${xr - xc - s * .13}px;top:${y}px`; });
    cabe();
  }
  /* en celular, el frasco del viaje entra entero entre la frase y las notas. 1.098 es lo que la escena ya se acerco a esa altura */
  function cabe() {
    const m = M[A.i], c = m.caja, cy = c[1] + c[3] / 2, z1 = 1.098, O = Y0(.56); if (!cel) { F = { esc: 1, ty: 0, gy: Y0(cy) }; return; }
    const q = $('.vn-n', vn), k = q.cloneNode(true); k.style.cssText = 'position:absolute;visibility:hidden;left:0;right:0;top:0'; q.parentNode.append(k); const alto = vn.offsetHeight - q.offsetHeight + Math.max(...E[m.k].map(e => { k.firstChild.textContent = e.n; return k.offsetHeight; })); k.remove();
    const arr = FR + 6, aba = H - alto - 12, bh = Math.min(.67 * c[3] * H, aba - arr), yc = Math.min(H * (.56 + (cy - .52) * z1), aba - bh / 2); F = { esc: bh / (c[3] * ph * z1), ty: O + (yc - O) / z1 - Y0(cy), gy: yc };
  }
  function arma(j) {
    if (ya === j) return; ya = j; P = []; et = -1; cap.forEach(c => c.replaceChildren()); const k = M[j].k; mun.forEach((im, s) => { im.src = `img/w-${k}-${s + 1}.webp`; });
    E[k].forEach((e, s) => e.p.forEach(([n, x, y, t, r, c, b], q) => { const f = n[0] === '~', im = new Image(); im.alt = ''; im.decoding = 'async'; im.className = 'pz'; im.src = `img/${f ? 'b-' + n.slice(1) : 'i-' + n}.webp`; const p = { im, s, x, y, t, r, c, b, bo: f, f: q * 1.9 + s * .7, g: x < 0 ? -1 : 1, vis: -1 }; talla(p); P.push(p); }));
    palabras();
  }
  function escribe(s) { const e = E[M[A.i].k][s]; [['.vn-t', TX[s][1]], ['.vn-n', e.n]].forEach(([q, t], k) => { const x = $(q + ' span', vn); if (quieto || !x.textContent) { x.textContent = t; return; }
    x.getAnimations().forEach(a => a.cancel()); x.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-60%)', opacity: 0 }], { duration: 200, delay: 40 * k, easing: 'ease-in', fill: 'both' }).finished.then(() => { x.textContent = t; x.animate([{ transform: 'translateY(70%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.16,.8,.2,1)', fill: 'both' }); }).catch(() => {}); }); }
  function sopla(h) { if (quieto) return; soplo.style.setProperty('--hu', h); sv.currentTime = .35; sv.playbackRate = 1.15; A.toca(sv); soplo.animate([{ opacity: 0 }, { opacity: .40, offset: .22 }, { opacity: .26, offset: .6 }, { opacity: 0 }], { duration: 1500, easing: 'linear' }); }
  let fog = null; const niebla = (f, h) => { fog = f; hum.style.opacity = f; hum.style.setProperty('--hu', h); };
  /* fila de nichos */
  const dist = j => ((j - cur + 7) % 5) - 2;
  function ubica(ms = 900) {
    const { nw } = G, paso = cel ? nw * .92 : nw * .98; ni.forEach((e, j) => { const d = dist(j), a = Math.abs(d), s = [1, .80, .64][a], x = Math.sign(d) * (paso * a - (a === 2 ? nw * .16 : 0)), va = e.dataset.d; e.style.transition = ms && !(va !== undefined && Math.abs(va - d) > 2) ? '' : 'none'; e.dataset.d = d; e.style.setProperty('--x', x + 'px'); e.style.setProperty('--s', s); e.classList.toggle('on', d === 0); e.classList.toggle('l2', a === 2); });
    nic.style.setProperty('--pac', M[cur].ac); $('[data-nv]', info).href = '#/p/' + M[cur].ref;
    [['h2 span', M[cur].a + ' ' + M[cur].b], ['.nic-t p span', M[cur].marca + ', ' + sol(M[cur].p)]].forEach(([q, t]) => { const x = $(q, info); if (x.textContent === t) return; if (!ms || quieto) { x.textContent = t; return; } x.animate([{ transform: 'none' }, { transform: 'translateY(-105%)' }], { duration: 240, easing: 'ease-in', fill: 'both' }).finished.then(() => { x.textContent = t; x.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.16,.8,.2,1)', fill: 'both' }); }).catch(() => {}); });
    luces();
  }
  function luces() { ni.forEach((e, j) => { const x = $('video', e), si = en && vista && dist(j) === 0; if (si) { if (x.preload !== 'auto') { x.preload = 'auto'; } A.toca(x); } else x.pause(); }); }
  function girar(d) { cur = (cur + d + 5) % 5; gira = performance.now(); ubica(); }
  function entra(si) { if (en === si) return; en = si; nic.classList.toggle('listo', !!si); z.style.visibility = si ? 'hidden' : ''; nic.setAttribute('aria-hidden', si ? 'false' : 'true'); ni.concat($$('button,a.b', info)).forEach(e => { e.tabIndex = si ? 0 : -1; }); gira = performance.now() + 900; if (!si && cur !== A.i) { A.pon(cur); arma(cur); } luces(); }
  A.alQuedar = j => { if (us < .03) { cur = j; arma(j); ubica(0); } else if (ya !== j) { cur = j; arma(j); ubica(0); } };
  mide(); setTimeout(() => arma(A.i), 60); oye(window, 'resize', mide); document.fonts?.ready.then(() => mide());
  X.aLaVista(por, si => { vista = si; luces(); });
  const paso = (t, dt) => {
    const raw = lim(-via.getBoundingClientRect().top / H, 0, TOT); us = quieto || primera ? raw : us + (raw - us) * (1 - Math.exp(-dt * 11)); if (Math.abs(raw - us) < .0004) us = raw; primera = 0;
    const u = us, a = lim(u / L[0]), q4 = u - EC, cie = S(q4, .36, 1.0), m = M[A.i]; A.quieta = u > .02 || raw > .02; if (u > .10 && A.ocupa) A.termina();
    if (u === fuera && !quieto && u < .001) return; fuera = u;
    /* portada: la ficha baja y el nombre se abre */
    const vui = lim(1 - a * 1.9); ui.style.opacity = vui; ui.style.transform = `translateY(${(a * 46).toFixed(1)}px)`; ui.inert = vui < .4; ui.style.visibility = vui ? '' : 'hidden'; por.style.setProperty('--a', a.toFixed(4)); por.style.setProperty('--ba', (S(u, 0, .8) * .7 * (1 - S(q4, .02, .30))).toFixed(4));
    /* mundos */
    const sale = 1 - S(q4, .28, .56), o = [S(u, .20, .46) * sale, S(u, I[2] - .16, I[2] + .10) * sale, S(u, I[3] - .16, I[3] + .10) * sale];
    mun.forEach((im, s) => { const q = (u - I[s + 1]) / L[s + 1], op = s < 2 && o[s + 1] >= .999 ? 0 : o[s]; im.style.opacity = op.toFixed(3); im.style.transform = `translate(${(A.x * -16).toFixed(1)}px,${(A.y * -10).toFixed(1)}px) scale(${(1.20 - lim(q, -.3, 1.3) * .11).toFixed(4)})`; im.style.visibility = op ? '' : 'hidden'; });
    { const tapa = o[0] >= .999 && sale >= .999 ? 1 : 0; if (tapa !== quedo) { quedo = tapa; A.anda(!tapa); } }
    /* frasco: se separa de su foto solo cuando el mundo ya lo tapa */
    const g = S(u, .46, .86) * (1 - S(q4, -.02, .26)), r = A.re[A.i], gi = -3.2 * S(u, .5, 1.1) + 6.4 * S(u, I[2] - .2, I[2] + .5) - 5.6 * S(u, I[3] - .2, I[3] + .5), fl = Math.sin(t / 1150) * H * .006;
    r.style.transform = g ? `translate(${(A.x * 10 * g).toFixed(1)}px,${(g * (fl + F.ty)).toFixed(1)}px) rotate(${(g * gi + g * Math.sin(t / 1700) * .5).toFixed(3)}deg) scale(${mez(1, F.esc, g).toFixed(4)})` : ''; { const b = A.i === 0 ? o[0] : 0; rb.style.opacity = b.toFixed(3); rb.style.transform = r.style.transform; }
    glo.style.opacity = (g * .55).toFixed(3); por.style.setProperty('--gx', X0(eje(m)).toFixed(1) + 'px'); por.style.setProperty('--gy', F.gy.toFixed(1) + 'px');
    /* ingredientes */
    const hw = W / 2, hh = H / 2;
    for (const p of P) { const q = (u - I[p.s + 1]) / L[p.s + 1], an = p.s ? .14 : .25, vis = q > -an - .02 && q < 1.12; if (!vis) { if (p.vis !== 0) { p.im.style.visibility = 'hidden'; p.vis = 0; } continue; } if (p.vis !== 1) { p.im.style.visibility = 'visible'; p.vis = 1; }
      const e1 = lim((q + an) / (p.s ? .46 : .54)), eo = sal3(e1), e2 = lim((q - .70) / .40), ei = e2 * e2, d = [.05, .10, .22][p.c] * (q - .35), sn = Math.sin(t / 1400 + p.f), R = p.b ? 1 + (1 - eo) * .95 + ei * 1.1 + d * .5 : mez(.06, 1, eo) + d + ei * 1.5, sc = p.b ? 1 + ei * .15 : mez(.22, 1, eo) + ei * .55 + d * .6, op = p.b ? 1 : lim(e1 * 3.2) * (1 - S(e2, .72, 1)), cx = cel ? .92 : 1;
      p.im.style.opacity = op.toFixed(3); p.im.style.transform = `translate(${(hw + p.X * cx * R * hw + A.x * [-14, -28, -64][p.c]).toFixed(1)}px,${(hh + p.Y * R * hh + sn * U * .007 * (p.c + 1) + A.y * [-8, -16, -36][p.c]).toFixed(1)}px) rotate(${(p.r + (p.b ? 0 : (1 - eo) * -95 * p.g + ei * 60 * p.g) + sn * (p.b ? .8 : 2.4)).toFixed(2)}deg) scale(${sc.toFixed(4)})`; }
    /* frases */
    pal.forEach((p, s) => { const q = (u - I[s + 1]) / L[s + 1], an = s ? .08 : .18, vis = q > -an - .02 && q < 1.02; p.e.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const ti = sal3(lim((q + an) / (s ? .40 : .44))), to = lim((q - .74) / .28), oo = (1 - to ** 1.4) * (cel ? lim(ti * 1.4) : 1);
      const f = (1 - ti) * 7 + to * 14; p.e.style.opacity = oo.toFixed(3); p.e.style.filter = f > .15 ? `blur(${f.toFixed(1)}px)` : 'none';
      if (cel) { p.l.style.transform = `translateY(${((1 - ti) * 90 - to * 40).toFixed(1)}%)`; p.r.style.transform = `translateY(${((1 - ti) * 120 - to * 40).toFixed(1)}%)`; } else { p.l.style.transform = `translateX(${((1 - ti) * 104 - to * 26 - (q - .4) * 3).toFixed(2)}%)`; p.r.style.transform = `translateX(${((1 - ti) * -104 + to * 26 + (q - .4) * 3).toFixed(2)}%)`; } });
    /* notas abajo */
    const n = u < I[2] - .02 ? 0 : u < I[3] - .02 ? 1 : 2, on = S(u, .52, .80) * (1 - S(q4, -.16, .06)); if (u > .30 && u < EC + .1 && n !== et) { const an = et; et = n; escribe(n); if (an >= 0) sopla(E[m.k][n].h); niebla(E[m.k][n].f, E[m.k][n].h); $$('[data-et]', vn).forEach((b, k) => b.classList.toggle('on', k === n)); if (an < 0 && u > EC) et = -1; } if (u < .30 && et >= 0) { et = -1; niebla(PORTADA.bruma(por, m), m.hu); } if (u > EC + .1 && fog !== m.n) niebla(m.n, m.hu);
    vn.style.opacity = on.toFixed(3); vn.style.visibility = on ? '' : 'hidden'; vn.inert = on < .4; $$('[data-et] i', vn).forEach((b, s) => { b.style.transform = `scaleX(${lim((u - I[s + 1]) / L[s + 1]).toFixed(3)})`; });
    /* cierre en arco */
    const lle = cel ? S(q4, -.02, .27) : 0, zi = 1 + (Math.max(H / ph, 1) - 1) * lle;
    if (cie > 0) { const { nw, nh, nt, k } = G, kk = mez(zi, k, cie), xb = X0(eje(m)), yb = Y0(pie(m)), tx = mez(W / 2 + (xb - W / 2) * zi, W / 2, cie) - xb * kk, ty = mez(yb * zi - Y0(0) * zi * lle, nt + .86 * nh, cie) - yb * kk, l = mez(0, (W - nw) / 2, cie), tt = mez(0, nt, cie), bb = mez(0, H - nt - nh, cie), rr = (W - 2 * l) / 2 * Math.min(1, cie * 1.9); w.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${kk.toFixed(5)})`; const f1 = n => n.toFixed(1), x0 = f1(l), x1 = f1(W - l), y1 = f1(H - bb), R = f1(rr); z.style.clipPath = `path("M${x0} ${y1}L${x0} ${f1(tt + rr)}A${R} ${R} 0 0 1 ${f1(l + rr)} ${f1(tt)}L${f1(W - l - rr)} ${f1(tt)}A${R} ${R} 0 0 1 ${x1} ${f1(tt + rr)}L${x1} ${y1}Z")`; }
    else { w.style.transform = lle ? `translate(${(W / 2 * (1 - zi)).toFixed(2)}px,${(-Y0(0) * zi * lle).toFixed(2)}px) scale(${zi.toFixed(5)})` : ''; z.style.clipPath = ''; }
    por.style.setProperty('--ci', cie.toFixed(4)); if (cel) por.style.setProperty('--fo', (1 - S(q4, -.02, .27)).toFixed(3)); nic.style.visibility = cie > .02 ? 'visible' : 'hidden'; entra(cie >= .9995 ? 1 : 0);
    if (en && vista && !manual && t - gira > 3400) girar(1);
  };
  cuadro(paso);
  oye(por, 'click', e => { const b = e.target.closest('[data-et]'); if (b) { const y = via.offsetTop + (I[+b.dataset.et + 1] + L[1] * .45) * H; X.lenis ? X.lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: 'smooth' }); return; }
    const d = e.target.closest('[data-nd]'); if (d) { manual = 1; return girar(+d.dataset.nd); } const c = e.target.closest('[data-ni]'); if (c && !c.classList.contains('on')) { e.preventDefault(); e.stopPropagation(); manual = 1; girar(dist(+c.dataset.ni)); } }, true);
  let x0 = null; oye(nic, 'pointerdown', e => { x0 = e.clientX; }); oye(nic, 'pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 44) { manual = 1; girar(d < 0 ? 1 : -1); } });
  window.__viaje = { I, TOT, va(u) { const y = via.offsetTop + u * H; X.lenis ? X.lenis.scrollTo(y, { immediate: true, force: true }) : 0; scrollTo(0, y); }, get us() { return us; }, get cur() { return cur; }, girar, A,
    /* al volver de una pagina: ese perfume queda en el nicho del centro, sin pasar otra vez por todo el viaje */
    nicho(id) { const j = M.findIndex(m => m.ref.split('/')[0] === id), raw = lim(-via.getBoundingClientRect().top / H, 0, TOT); if (j < 0 || raw < EC + .995) return null; us = raw; primera = 1; cur = j; ubica(0); paso(performance.now(), 0); gira = performance.now() + 1500; return ni[j]; } };
}
return { html, vive, E, TX };
})();
