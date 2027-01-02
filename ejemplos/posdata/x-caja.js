// Arma tu caja: la bandeja de nueve, la rueda de 17 sabores, la tapa con su cinta, la carta y el día de entrega. Aquí también: la foto de una caja armada, la carta en la ficha de las cajas listas y la reja de sabores.
(() => {
const T = window.TIENDA, D = document, S = T.SAB, LET = T.LET, N = LET.length, lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mez = (a, b, t) => a + (b - a) * t;
const spr = l => `at/s-${S[l].i[0]}.webp`, espera = ms => new Promise(r => setTimeout(r, ms));

/* ---------- los nueve espacios, medidos en la foto de la bandeja (1120 × 1120); w: ancho de la foto del bombón, que trae su sombra ---------- */
const F = 1000 / 2036, CE = [[484, 484, 975, 973], [1022, 484, 1531, 969], [1576, 480, 2078, 972], [484, 1038, 975, 1529], [1046, 1040, 1507, 1527], [1572, 1024, 2056, 1521], [484, 1584, 975, 2075], [1040, 1584, 1512, 2073], [1564, 1576, 2052, 2071]].map(([a, b, c, d]) => ({ x: 60 + ((a + c) / 2 - 240) * F, y: 60 + ((b + d) / 2 - 250) * F, w: Math.min(c - a, d - b) * .86 * F / .72 }));

/* ---------- foto de una caja armada: se compone una vez por combinación y se reparte a todas las <img> que la esperan ---------- */
const HECHA = {}, trae = u => new Promise((r, f) => { const i = new Image(); i.onload = () => r(i); i.onerror = f; i.src = u; }), GUAR = {};
const de = u => GUAR[u] ||= trae(u);
const compone = k => HECHA[k] ||= (async () => {
  const c = D.createElement('canvas'), g = c.getContext('2d'), L = 1000, e = .84 * L / 1000, x = .075 * L - 60 * e, y = .07 * L - 60 * e; c.width = c.height = L; g.imageSmoothingQuality = 'high';
  const im = await Promise.all([de('at/caja.webp'), ...[...k].map(l => de(spr(l)))]); g.drawImage(im[0], x, y, 1120 * e, 1120 * e);
  CE.forEach((q, i) => g.drawImage(im[i + 1], x + (q.x - q.w / 2) * e, y + (q.y - q.w / 2) * e, q.w * e, q.w * e));
  return URL.createObjectURL(await new Promise((r, f) => c.toBlob(b => b ? r(b) : f(), 'image/webp', .9)));
})().catch(() => 'img/mia-m.webp');
const NADA = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%221000%22 height=%221000%22/%3E';
T.fotoDe = (n, tam, alt, ex) => { if (n[0] !== '=') return ''; const k = n.slice(1); compone(k).then(u => { HECHA['u' + k] = u; D.querySelectorAll(`img[data-cj="${k}"]`).forEach(i => { if (i.src !== u) i.src = u; }); }); return `<img src="${HECHA['u' + k] || NADA}" data-cj="${k}" alt="${alt}" draggable="false" ${ex}>`; };

/* ---------- la caja que se está armando: se recuerda al salir ---------- */
const LB = 'tienda-posdata-caja', VAC = '---------'; let B = VAC; try { const v = localStorage.getItem(LB); if (/^[a-q-]{9}$/.test(v)) B = v; } catch {}
const pon = b => { B = b; try { localStorage.setItem(LB, b); } catch {} }, faltan = () => [...B].filter(l => l === '-').length;
let pide = null;                                                                                            // lo que trae de otra página: un sabor o una caja entera
T.empieza = (X, l) => { pide = l; X.ir('#/i/caja'); };

/* ---------- día de entrega: los mismos botones en la caja y en la ficha ---------- */
const dias = () => { const f = T.fecha(), q = (k, t, n) => `<button type="button" data-fe="${k}" aria-pressed="${f === k}"><span>${t}</span>${n}</button>`; return `<div class="fe" role="group" aria-label="Día de entrega">${q('ya', 'Lo antes', 'posible')}${T.fechas().map(x => { const [a, ...b] = x.c.split(' '); return q(x.k, a, b.join('\u00a0')); }).join('')}</div>`; };
const dist = X => (T.distritos.find(d => d[0] === X.E.distrito) || T.distritos[0])[1];

/* ---------- la página ---------- */
const html = X => `<section class="ca" data-f="arma" aria-label="Arma tu caja">
  <div class="ca-g" aria-hidden="true"></div>
  <header class="ca-h"><h1>Arma tu caja</h1><div class="ca-o"><button type="button" data-vac hidden>Vaciar</button><button type="button" data-sor>Sorpréndeme</button></div></header>
  <div class="ca-b"><div class="ca-t"><img class="ca-i" src="at/caja.webp" width="1120" height="1120" alt="Caja dorada con nueve espacios">${CE.map((q, i) => `<button type="button" class="ca-c" data-h="${i}" style="left:${(q.x / 11.2).toFixed(3)}%;top:${(q.y / 11.2).toFixed(3)}%;width:${(q.w / 11.2).toFixed(3)}%"><img alt="" width="360" height="360" hidden></button>`).join('')}</div><div class="ca-z" aria-hidden="true"><img class="z1" src="at/tapa.webp" width="1266" height="1236" alt=""><img class="z2" src="at/tira.webp" width="1266" height="1236" alt=""><img class="z3" src="at/lazo.webp" width="1266" height="1236" alt=""></div></div>
  <div class="ca-r" role="group" aria-label="Sabores" data-lenis-prevent>${LET.map((l, j) => `<button type="button" class="ca-s" data-s="${j}" tabindex="-1" aria-label="${S[l].n}"><img src="${spr(l)}" width="360" height="360" alt="" draggable="false"></button>`).join('')}</div>
  <div class="ca-p"><div class="ca-d"><h2 data-nom></h2><p data-des></p></div><button type="button" class="ca-mas" data-mas>${X.ico('mas')}<span>Poner<span class="sr"> este bombón</span></span></button><button type="button" class="b ca-ir" data-cie><i aria-hidden="true"></i><span data-ct></span><b>${X.sol(X.P.mia.precio)}</b></button></div>
  <div class="ca-l" inert><div class="ho"><label for="carta">Tu carta</label><textarea id="carta" maxlength="160" rows="4" placeholder="Escribe aquí. Nosotros la pasamos a tinta." spellcheck="false"></textarea></div><div class="ca-e"><p>¿Cuándo llega?</p>${dias()}</div><div class="ca-w"><button type="button" class="b" data-agc><span>Agregar a la bolsa</span><b>${X.sol(X.P.mia.precio)}</b></button><button type="button" class="ca-x" data-abr>Abrir la caja</button></div></div>
  <p class="sr" role="status" data-voz></p></section>`;

function vive(s, X) {
  const q = a => X.$(a, s), qq = a => X.$$(a, s), caja = q('.ca-b'), ban = q('.ca-t'), ru = q('.ca-r'), ite = qq('.ca-s'), cel = qq('.ca-c'), dis = q('.ca-g'), ta = q('#carta'), quieto = X.quieto;
  let W, H, an, G, R, x0, y0, paso, lv, t, A = {}, Z = {};
  /* los bombones de la rueda van sobre un arco: el del centro entero y los demás cada vez más chicos, con el mismo aire entre uno y otro */
  const arco = a => (a < 1 ? a - .135 * a * a : .865 + .73 * (a - 1) - .0575 * (a - 1) ** 2) * G * 1.17, caben = z => (arco(4) + G * .3 < z / 2 ? 4 : arco(3) + G * .3 < z / 2 + 6 ? 3 : 2) + .6;
  /* ---- medidas: vertical (teléfono) u horizontal ---- */
  const mide = () => {
    W = s.clientWidth; H = s.clientHeight; an = W > H * 1.12; s.classList.toggle('an', an); const pan = q('.ca-p'), car = q('.ca-l'), cab = q('.ca-h');
    if (!an) {
      const m = Math.max(14, W * .04), a = cab.offsetTop + cab.offsetHeight + 4, b = H - pan.offsetHeight - 10, z = b - a; G = lim(Math.min(W * .262, z * .25), 64, 168); t = Math.min((W - m - G - 34) / .893, z * 1.04, 640); R = z * .9; lv = caben(z); y0 = a + z / 2; x0 = W - G * .5 - 13; paso = G * .97;
      A = { x: m - t * 60 / 1120 + Math.max(0, (W - m - G - 34 - t * .893) * .5), y: y0 - t * .4985, k: 1 };
      const za = cab.offsetTop, zb = car.offsetTop - 6, L = Math.min(W * .84, (zb - za) * 1.02), t2 = L / 1.4145; Z = { k: t2 / t, x: W / 2 - L * .5 + .0634 * t2, y: (za + zb) / 2 - L * .488 - .0114 * t2 };
    } else {
      const M = Math.max(20, W * .035), pw = pan.offsetWidth, ww = lim(W * .17, 96, 250), g = lim(W * .03, 14, 56), ca0 = X.$('.cab')?.offsetHeight || 0, z = H - ca0 - 24; t = Math.min((W - 2 * M - pw - ww - 2 * g) / .893, z / .905, 760); const to = t * .893 + ww + pw + 2 * g, i = Math.max(M, (W - to) / 2); G = lim(z * .2, 58, 148); R = z * .85; lv = Math.min(3.6, caben(z)); y0 = ca0 + (H - ca0) / 2; x0 = i + t * .893 + g + G * .5; paso = G * .97;
      A = { x: i - t * 60 / 1120, y: y0 - t * .4985, k: 1 }; s.style.setProperty('--px', i + to - pw + 'px');
      const L = Math.min(t * 1.4145 * .92, W - i - car.offsetWidth - M - g, (H - ca0 - 14) / .976), t2 = L / 1.4145; Z = { k: t2 / t, x: i + (W - 2 * i - car.offsetWidth - g - L) / 2 + .0634 * t2, y: y0 - L * .488 - .0114 * t2 };
    }
    caja.style.width = caja.style.height = t + 'px'; const gr = G * .72, fo = R * (1 - Math.cos(arco(lv) / R)) + G * .5; ru.style.cssText = `left:${x0 - gr}px;width:${an ? gr + fo : W - x0 + gr}px;top:${an ? 0 : y0 - arco(lv) - G * .3}px;height:${an ? H : 2 * arco(lv) + G * .6}px`;
    const rl = ru.offsetLeft, rt = ru.offsetTop; ox = x0 - rl; oy = y0 - rt; ite.forEach(e => { e.style.width = e.style.height = G / .72 + 'px'; });
    const dr = R + G * .74; dis.style.cssText = `width:${2 * dr}px;height:${2 * dr}px;transform:translate(${x0 + R - dr}px,${y0 - dr}px)`; lugar(1); dib(); T.cabe(ta);
  };
  let ox = 0, oy = 0; const lugar = ya => { const p = s.dataset.f === 'arma' ? A : Z; if (ya) caja.style.transition = 'none'; caja.style.transform = `translate3d(${p.x}px,${p.y}px,0) scale(${p.k})`; if (ya) { void caja.offsetWidth; caja.style.transition = ''; } };
  /* ---- la rueda ---- */
  let pos = 2, meta = null, vel = 0, ult = NaN, sel = -1, arr = null, toque = 0; const mod = n => ((n % N) + N) % N;
  const dib = () => { ult = pos; ite.forEach((e, j) => { let d = mod(j - pos + N / 2) - N / 2; const a = Math.abs(d); if (a >= lv) { if (e.style.visibility !== 'hidden') e.style.visibility = 'hidden'; return; }
      const an1 = Math.sign(d) * arco(a) / R, k = 1 - .27 * Math.min(1, a) - .115 * Math.max(0, a - 1), x = ox + R * (1 - Math.cos(an1)), y = oy + R * Math.sin(an1); e.style.visibility = 'visible'; e.style.opacity = lim((lv - a) / .5).toFixed(3); e.style.zIndex = 10 - Math.round(a * 2); e.style.transform = `translate3d(${(x).toFixed(2)}px,${(y).toFixed(2)}px,0) translate(-50%,-50%) rotate(${(d * 5).toFixed(2)}deg) scale(${k.toFixed(4)})`; });
    const n = mod(Math.round(pos)); if (n !== sel) { const baja = sel < 0 ? 0 : mod(n - sel + N / 2) - N / 2; ite[sel]?.setAttribute('tabindex', '-1'); sel = n; ite[n].setAttribute('tabindex', '0'); dice(baja); } };
  const nom = q('[data-nom]'), des = q('[data-des]'); const dice = b => { const l = S[LET[sel]]; nom.textContent = l.n; des.textContent = l.d; if (b && !quieto) [nom, des].forEach((e, i) => e.animate([{ opacity: 0, transform: `translateY(${Math.sign(b) * 9}px)` }, { opacity: 1, transform: 'none' }], { duration: 240, delay: i * 40, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })); };
  const gira = (p, ya) => { vel = 0; let d = mod(p - pos + N / 2) - N / 2; meta = pos + d; if (ya || quieto) { pos = meta; meta = null; dib(); } };
  X.cuadro((_, dt) => { if (arr) { if (pos !== ult) dib(); return; } if (meta !== null) { pos += (meta - pos) * (1 - Math.exp(-dt * 12)); if (Math.abs(meta - pos) < .0015) { pos = meta; meta = null; } } else if (vel) { pos += vel * dt; vel *= Math.exp(-dt * 3.4); if (Math.abs(vel) < 2.2) { meta = Math.round(pos + vel * .16); vel = 0; } } if (pos !== ult) dib(); });
  const cerca = e => { const r = ru.getBoundingClientRect(); let m = null, v = 1e9; ite.forEach((b, j) => { if (b.style.visibility === 'hidden') return; const c = b.getBoundingClientRect(), d = Math.hypot(e.clientX - c.left - c.width / 2, e.clientY - c.top - c.height / 2); if (d < c.width * .44 && d < v) { v = d; m = j; } }); return m; };
  X.oye(ru, 'pointerdown', e => { if (e.button) return; arr = { y: e.clientY, x: e.clientX, p: pos, u: e.clientY, ut: e.timeStamp, v: 0, m: 0 }; meta = null; vel = 0; try { ru.setPointerCapture(e.pointerId); } catch {} ru.classList.add('ag'); });
  X.oye(ru, 'pointermove', e => { if (!arr) return; const d = e.clientY - arr.y; arr.m = Math.max(arr.m, Math.abs(d), Math.abs(e.clientX - arr.x)); if (arr.m > 5) pos = arr.p - d / paso; const dt = (e.timeStamp - arr.ut) / 1000; if (dt > .006) { arr.v = mez(arr.v, -(e.clientY - arr.u) / paso / dt, .5); arr.u = e.clientY; arr.ut = e.timeStamp; } });
  const suelta = e => { if (!arr) return; const a = arr; arr = null; ru.classList.remove('ag'); if (a.m <= 7 && e.type === 'pointerup') { toque = performance.now(); pos = a.p; const j = cerca(e); if (j !== null) { gira(j); mete(j); } else meta = Math.round(pos); return; } vel = e.timeStamp - a.ut > 90 ? 0 : lim(a.v, -26, 26); if (Math.abs(vel) < 2.2) { meta = Math.round(pos + vel * .1); vel = 0; } };
  X.oye(ru, 'pointerup', suelta); X.oye(ru, 'pointercancel', suelta);
  let acu = 0, tw; X.oye(ru, 'wheel', e => { e.preventDefault(); acu += lim(e.deltaMode ? e.deltaY * 30 : e.deltaY, -120, 120) / 100; if (Math.abs(acu) >= .5) { const n = Math.round(acu); gira(Math.round(meta ?? pos) + n); acu = 0; } clearTimeout(tw); tw = setTimeout(() => { acu = 0; }, 180); }, { passive: false });
  X.oye(s, 'keydown', e => { if (!e.target.closest('.ca-s')) return; const n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); gira(Math.round(meta ?? pos) + n, 1); ite[sel].focus({ preventScroll: true }); });

  /* ---- llenar y sacar ---- */
  const voz = m => { q('[data-voz]').textContent = m; };
  const cuentas = () => { const f = faltan(); s.dataset.hay = 9 - f; q('[data-ct]').textContent = f ? f === 9 ? 'Elige nueve bombones' : f === 1 ? 'Te falta uno' : `Te faltan ${f}` : 'Cerrar la caja'; q('.ca-ir i').style.transform = `scaleX(${(9 - f) / 9})`; q('.ca-ir').classList.toggle('on', !f); q('[data-vac]').hidden = f === 9; q('[data-sor]').hidden = !f; cel.forEach((c, i) => c.setAttribute('aria-label', B[i] === '-' ? `Espacio ${i + 1}, vacío` : `Espacio ${i + 1}, ${S[B[i]].n}. Sacar`)); };
  const pinta = () => { cel.forEach((c, i) => { const im = c.firstElementChild, l = B[i]; if (l === '-') im.hidden = true; else { im.src = spr(l); im.hidden = false; } }); cuentas(); };
  const sacude = () => { if (!quieto) caja.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 240); };
  async function mete(j, i = B.indexOf('-'), lento = 1) {
    if (s.dataset.f !== 'arma') return; if (i < 0) { sacude(); voz('La caja ya está llena.'); return; } const l = LET[j], c = cel[i], im = c.firstElementChild; pon(B.slice(0, i) + l + B.slice(i + 1)); cuentas(); im.src = spr(l); voz(`${S[l].n}. ${faltan() ? 'Te faltan ' + faltan() : 'La caja está llena'}.`);
    const or = ite[j].style.visibility === 'hidden' ? ite[sel] : ite[j], a = or.getBoundingClientRect(), b = c.getBoundingClientRect(), o = s.getBoundingClientRect(); if (quieto || !a.width) { im.hidden = false; return; }
    im.hidden = true; const v = new Image(); v.src = spr(l); v.className = 'ca-v'; v.alt = ''; v.style.cssText = `left:${b.left - o.left}px;top:${b.top - o.top}px;width:${b.width}px;height:${b.height}px`; s.append(v);
    const dx = a.left + a.width / 2 - b.left - b.width / 2, dy = a.top + a.height / 2 - b.top - b.height / 2, k = a.width / b.width, al = Math.min(70, 26 + Math.hypot(dx, dy) * .16);
    or.firstElementChild.animate([{ transform: 'scale(.72)', opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,1.3,.4,1)' });
    await v.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k})`, easing: 'cubic-bezier(.3,.1,.5,1)' }, { transform: `translate(${dx * .5}px,${dy * .5 - al}px) scale(${mez(k, 1.5, .5)}) rotate(-7deg)`, offset: .52, easing: 'cubic-bezier(.5,0,.85,.55)' }, { transform: 'none' }], { duration: 480 * lento }).finished.catch(() => {});
    v.remove(); if (B[i] !== l) return; im.hidden = false; im.animate([{ transform: 'scale(1.1)' }, { transform: 'scale(.95)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' }); ban.animate([{ transform: 'none' }, { transform: 'translateY(2.5px)' }, { transform: 'none' }], { duration: 190, easing: 'ease-out' });
    if (!faltan() && !q('.ca-v')) q('.ca-ir').animate([{ transform: 'none' }, { transform: 'scale(1.035)' }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' });
  }
  const saca = i => { if (s.dataset.f !== 'arma' || B[i] === '-') return; const im = cel[i].firstElementChild, l = B[i]; pon(B.slice(0, i) + '-' + B.slice(i + 1)); cuentas(); voz(`${S[l].n} fuera. Te faltan ${faltan()}.`); const f = () => { if (B[i] === '-') im.hidden = true; }; if (quieto) return f(); im.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-26px) scale(1.16)', opacity: 0 }], { duration: 230, easing: 'ease-in' }).finished.then(f, f); };
  const sorprende = async () => { const ya = new Set(B), l = LET.filter(x => !ya.has(x)); for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } const v = [...B].map((x, i) => x === '-' ? i : -1).filter(i => i >= 0); for (const [n, i] of v.entries()) { mete(LET.indexOf(l[n % l.length]), i); if (!quieto) await espera(85); if (!s.isConnected) return; } };
  const vacia = async () => { const l = [...B].map((x, i) => x === '-' ? -1 : i).filter(i => i >= 0).reverse(); for (const i of l) { saca(i); if (!quieto) await espera(35); } };

  /* ---- cerrar: baja la tapa, corre la cinta, salta el lazo; después, la carta ---- */
  const [z1, z2, z3] = qq('.ca-z img'), car = q('.ca-l'), z = q('.ca-z'); let pasa = 0;
  const A1 = { duration: 620, easing: 'cubic-bezier(.3,.05,.2,1)', fill: 'both' }, fase = f => { s.dataset.f = f; const c = f !== 'arma'; car.inert = !c; ['.ca-r', '.ca-p', '.ca-o'].forEach(k => { q(k).inert = c; }); cel.forEach(x => { x.disabled = c; }); };
  async function cierra() {
    if (pasa || faltan()) return; pasa = 1; z.classList.add('ya');
    if (!quieto) { const L = z.offsetHeight; z1.animate([{ transform: `translate(${L * .05}px,${-L * .78}px) rotate(5deg)`, opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'none', opacity: 1 }], A1); z2.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 420, delay: 600, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' }); const k = z3.animate([{ transform: 'scale(.1) rotate(-24deg)', opacity: 0 }, { transform: 'scale(1.09) rotate(3deg)', opacity: 1, offset: .62 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: 930, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' });
      await espera(590); ban.animate([{ transform: 'none' }, { transform: 'translateY(4px)' }, { transform: 'none' }], 220); await espera(780); }
    if (!s.isConnected) return; fase('carta'); lugar(); pasa = 0; voz('Caja cerrada. Escribe tu carta y elige el día.'); if (!X.tactil) setTimeout(() => ta.focus({ preventScroll: true }), quieto ? 0 : 620);
  }
  async function abre() { if (pasa || s.dataset.f === 'arma') return; pasa = 1; fase('arma'); lugar(); if (!quieto) { await espera(430); const o = { duration: 380, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'both' }; z3.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.3) rotate(-20deg)', opacity: 0 }], { ...o, duration: 220 }); z2.animate([{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 100% 0)' }], { ...o, delay: 120, duration: 240 }); await z1.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${z.offsetHeight * .05}px,${-z.offsetHeight * .7}px) rotate(5deg)`, opacity: 0 }], { ...o, delay: 260 }).finished.catch(() => {}); } z.classList.remove('ya'); pasa = 0; }
  const limpia = () => { pon(VAC); T.ponCarta(''); ta.value = ''; alto(); fase('arma'); z.classList.remove('ya'); pinta(); lugar(1); };

  /* ---- la carta ---- */
  const alto = () => T.cabe(ta); ta.value = T.carta(); alto(); X.oye(ta, 'input', () => { T.ponCarta(ta.value); alto(); });
  X.oye(s, 'click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.s && performance.now() - toque > 500) return void (gira(+d.s), mete(+d.s)); if (d.h) return saca(+d.h); if ('mas' in d) return void mete(sel); if ('sor' in d) return void sorprende(); if ('vac' in d) return void vacia();
    if ('cie' in d) return void (faltan() ? (sacude(), cel.filter((_, i) => B[i] === '-').forEach(c => c.animate([{ boxShadow: 'inset 0 0 0 2px var(--ac)' }, { boxShadow: 'inset 0 0 0 2px transparent' }], 900))) : cierra()); if ('abr' in d) return void abre();
    if ('agc' in d) { X.agrega('mia', B, 'c:' + ta.value.trim(), 1, null); setTimeout(limpia, 500); } });

  /* ---- arranque ---- */
  X.oye(window, 'resize', mide); D.fonts?.ready.then(() => s.isConnected && mide()); mide(); pinta(); mide();
  if (pide) { const p = pide; pide = null; if (p.length === 9) { pon(p); pinta(); } else { const j = LET.indexOf(p); if (!faltan()) { pon(VAC); pinta(); } gira(j, 1); setTimeout(() => s.isConnected && mete(j), quieto ? 0 : 420); } }
  window.CAJA = { gira, mete, saca, cierra, abre, limpia, mide, pon: k => { pon(k); pinta(); }, get pos() { return pos; }, set pos(v) { pos = v; meta = null; vel = 0; dib(); }, get b() { return B; }, escribe: x => { ta.value = x; T.ponCarta(x); alto(); } };
  X.alSalir(() => { window.CAJA = null; });
}

/* ---------- los 17 sabores: tocar uno empieza la caja con él ---------- */
T.reja = () => `<ul class="sa">${LET.map(l => `<li><button type="button" data-sabor="${l}"><img src="img/s-${S[l].i[0]}.webp" width="520" height="520" loading="lazy" decoding="async" alt=""><span class="sa-n">${S[l].n}</span><span class="sa-d">${S[l].d}</span></button></li>`).join('')}</ul>`;

/* ---------- la carta entra completa en el papel: si es larga, la letra se achica ---------- */
T.cabe = e => { e.style.fontSize = ''; let n = parseFloat(getComputedStyle(e).fontSize); while (e.scrollHeight > e.clientHeight + 1 && n > 15) e.style.fontSize = (n -= 1) + 'px'; };

/* ---------- la ficha de cada caja: qué trae, la carta y el día ---------- */
let cp = { id: '', t: '' }; T.cartaAqui = p => p.id === cp.id ? cp.t.trim() : '';
T.extraP = (p, c) => p.id === 'mia' && !T.CLAVE.test(c.k) ? `<button type="button" class="b ca-a" data-empieza><span>Empezar a armarla</span></button>` : `<div class="op ca-k"><label for="ck"><span>Tu carta</span><small>Incluida. La escribimos con tinta.</small></label><textarea id="ck" maxlength="160" rows="3" placeholder="Escribe aquí lo que quieres decirle" spellcheck="false"></textarea><p>¿Cuándo llega?</p>${dias()}</div>`;
T.masP = (p, c) => { const k = p.id === 'mia' ? c.k : p.k; if (!T.CLAVE.test(k) && p.id !== 'dos') return ''; const n = [...k].reduce((a, l) => (a[l] = (a[l] || 0) + 1, a), {}); return `<section class="sec tr"><header class="sec-h"><h2>Qué trae</h2>${p.id === 'dos' ? '' : `<button type="button" data-cambia="${k}">Cambiar alguno</button>`}</header><ul class="sa">${Object.keys(n).map(l => `<li><div><img src="img/s-${S[l].i[0]}.webp" width="520" height="520" loading="lazy" decoding="async" alt=""><span class="sa-n">${S[l].n}${n[l] > 1 ? `, ${n[l]}` : ''}</span><span class="sa-d">${S[l].d}</span></div></li>`).join('')}</ul></section>`; };
T.viveP = (p, c, v, X) => { cp = { id: p.id, t: '' }; const k = X.$('#ck', v); k?.addEventListener('input', () => { cp.t = k.value; T.cabe(k); }); X.$('.pd', v).classList.toggle('pd-mia', p.id === 'mia' && !T.CLAVE.test(c.k)); X.alSalir(() => { cp = { id: '', t: '' }; }); };

/* ---------- lo que vale en toda la tienda ---------- */
T.prende = X => {
  D.addEventListener('click', e => { const q = a => e.target.closest?.(a); let b; if (q('a[href="#/p/mia/u"],[data-rapida="mia/u"],[data-empieza]')) { e.preventDefault(); e.stopImmediatePropagation(); X.ir('#/i/caja'); return; }
    if (b = q('[data-sabor]')) return T.empieza(X, b.dataset.sabor); if (b = q('[data-cambia]')) return T.empieza(X, b.dataset.cambia);
    if (b = q('[data-fe]')) { T.ponFecha(b.dataset.fe); X.$$('[data-fe]').forEach(x => x.setAttribute('aria-pressed', x.dataset.fe === b.dataset.fe)); X.$$('[data-lle]').forEach(x => { x.textContent = X.llega(dist(X)); }); } }, true);
};
T.siempre = (X, m) => {
  const a = X.$('[data-arma]', m), r = X.$('[data-sabores]', m); D.body.classList.toggle('arma', !!a);
  if (a) { m.innerHTML = html(X); vive(m.firstElementChild, X); }
  if (r) r.outerHTML = `<p class="ld">Toca uno y empieza tu caja con él.</p>${T.reja()}<p class="ld2"><a class="b" href="#/i/caja">Armar mi caja</a><a class="b b2" href="#/i/guia">Alergias y conservación</a></p>`;
};
T.graciasH = (u, X) => { const i = u.l.find(T.deLinea) || u.l[0], c = T.deLinea(i); return `<div class="gr"><img src="img/regalo-g.webp" width="1000" height="1000" alt="Tu caja, cerrada con su cinta">${c ? `<p>${X.esc(c)}</p>` : ''}</div>`; };
})();
