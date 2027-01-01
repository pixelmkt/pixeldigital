// Lista: lo que va debajo de la portada. Nueve looks reales que giran y se marcan, la bolsa que se traga la ropa, a dónde sales y tu talla en centímetros
(() => {
const T = window.TIENDA, P = T.productos, L = window.LISTA_L, D = Object.fromEntries(P.map(p => [p.id, p]));
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t, sua = t => (t = lim(t), t * t * (3 - 2 * t));
/* cada look es una sola foto; las prendas son las de esa foto */
const LOOKS = [
  ['0016', 'Amenaza garúa', ['trench', 'chompa', 'jean-siempre', 'botin', 'bolso']],
  ['0002', 'Reunión y después', ['blazer', 'jean-siempre', 'sandalia-transparente']],
  ['1061', 'Café con alguien', ['cardigan-rojo', 'jean-oficina', 'sandalia-transparente']],
  ['0558', 'Las dos listas', ['sobrecamisa-rosa', 'sobrecamisa-lila', 'jean-tobillo', 'sandalia-blanca']],
  ['2468', 'Almuerzo largo', ['sobrecamisa-lila', 'polo-lavanda', 'palazzo', 'derby']],
  ['1080', 'Cena a las nueve', ['vestido-negro', 'botin']],
  ['0998', 'Viernes, por fin', ['panuelo', 'pantalon-blanco', 'botin']],
  ['2469', 'Oficina con frío', ['camisero', 'polo-cuello', 'derby']],
  ['1068', 'Domingo sin planes', ['cardigan-gris', 'pantalon-gris', 'botin']]
], N = LOOKS.length;
const ref = g => g.startsWith('sobrecamisa-') ? ['sobrecamisa', g.slice(12)] : [g, 'u'];
const colDe = (p, k) => p.colores.find(c => c.k === k) || p.colores[0];
/* prendas que ya tienen su recorte para caer a la bolsa; las demás caen con su foto */
const SOLA = new Set('blazer botin camisero cardigan-gris cardigan-rojo chompa derby jean-siempre jean-tobillo palazzo pantalon-blanco panuelo polo-lavanda sobrecamisa-lila sobrecamisa-rosa trench vestido-azul vestido-negro'.split(' '));
const sola = (id, k) => { const g = id === 'sobrecamisa' ? id + '-' + k : id; return SOLA.has(g) ? `img/co-${g}.webp` : ''; };
const VID = new Set('chompa trench blazer vestido-azul vestido-negro camisero panuelo sobrecamisa-rosa sobrecamisa-lila palazzo cardigan-rojo cardigan-gris'.split(' '));
const video = (p, c) => { const g = p.id === 'sobrecamisa' ? p.id + '-' + c.k : p.id; return VID.has(g) ? `img/v-${g}.mp4` : ''; };

/* ---------- la talla se elige una vez y vale para toda la tienda ---------- */
const LL = 'tienda-lista-tallas', tipo = p => p.num || (p.tallas.length > 1 ? 'ropa' : '');
let MIAS = {}; try { MIAS = JSON.parse(localStorage.getItem(LL)) || {}; } catch (e) { }
const hay = (p, k, t) => !!t && p.tallas.includes(t) && !(colDe(p, k).sin || []).includes(t);
const pone = () => P.forEach(p => { if (p.tallas.length < 2) return; const t = MIAS[p.id] || MIAS[tipo(p)]; p.sel = p.colores.every(c => hay(p, c.k, t)) ? t : ''; });
const guarda = o => { Object.assign(MIAS, o); pone(); try { localStorage.setItem(LL, JSON.stringify(MIAS)); } catch (e) { } };
const talla = (p, k) => p.tallas.length < 2 ? p.tallas[0] : [MIAS[p.id + '/' + k], MIAS[p.id], MIAS[tipo(p)]].find(t => hay(p, k, t)) || '';
/* medidas en cm → talla de cada prenda, mirando solo las medidas que esa prenda usa */
const pasa = (tab, orden, i, v) => orden.find(t => v <= tab[t][i * 2 + 1] + .5) || orden[orden.length - 1];
const porCuerpo = (p, m) => { if (p.num === 'jean') return T.TJ[Math.max(T.TJ.indexOf(pasa(T.JEAN, T.TJ, 0, m[1])), T.TJ.indexOf(pasa(T.JEAN, T.TJ, 1, m[2])))]; return T.TA[Math.max(...p.mira.map(i => T.TA.indexOf(pasa(T.MED, T.TA, i, m[i]))))]; };
/* si una medida pasa de la talla más grande, no se guarda una talla que va a apretar */
const usa = p => p.num === 'jean' ? [1, 2] : p.mira || [], pasada = (p, m) => p.num === 'jean' ? m[1] > T.JEAN[34][1] + .5 || m[2] > T.JEAN[34][3] + .5 : usa(p).some(i => m[i] > T.MED.XL[i * 2 + 1] + .5);
const mide = m => { const o = {}, si = l => l.every(i => m[i]); if (si([0, 1, 2])) o.cm = [...m]; const pon = (k, p) => { if (!si(usa(p))) return; if (pasada(p, m)) delete MIAS[k]; else o[k] = porCuerpo(p, m); }; pon('ropa', { mira: [0] }); pon('jean', { num: 'jean' }); P.forEach(p => p.tallas.length > 1 && p.num !== 'zapato' && pon(p.id, p)); Object.keys(MIAS).filter(k => k.includes('/')).forEach(k => delete MIAS[k]); guarda(o); };
pone(); T.mias = { M: MIAS, guarda, hay, tipo, talla, mide, pasada, porCuerpo, usa }; T.looks = LOOKS;

/* ---------- la bolsa de papel: sube, se traga la ropa y se va ---------- */
let ocupada = false;
const carga = (src, ms = 1600) => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; setTimeout(() => ok(i.naturalWidth ? i : null), ms); });
const pausa = ms => new Promise(r => setTimeout(r, ms));
async function bolsa(cosas, { x, traga } = {}) {
  if (ocupada || !cosas.length) { cosas.forEach((c, i) => traga?.(i)); return; }
  ocupada = true;
  const W = innerWidth, H = innerHeight, w = Math.min(W < 900 ? 236 : 310, W * .62, H * .46), h = w * 1136 / 744, bx = lim(x ?? W / 2, w / 2 + 10, W - w / 2 - 10), y1 = H - h * .74, boca = y1 + h * .176, baja = H - y1 + 24;
  const IM = await Promise.all([carga('img/bolsa-a.webp'), carga('img/bolsa-f.webp'), ...cosas.map(c => carga(c.src))]);
  const e = document.createElement('div'); e.className = 'bo'; e.setAttribute('aria-hidden', 'true');
  e.innerHTML = `<img class="bo-a" src="img/bolsa-a.webp" alt=""><div class="bo-p"></div><div class="bo-f"><img src="img/bolsa-f.webp" alt=""><b>lista.</b></div>`; document.body.append(e);
  const caras = [e.querySelector('.bo-a'), e.querySelector('.bo-f')], ps = e.querySelector('.bo-p');
  caras.forEach(c => { c.style.cssText = `left:${bx - w / 2}px;top:${y1}px;width:${w}px;height:${h}px;font-size:${w * .25}px`; c.animate([{ transform: `translateY(${baja}px)` }, { transform: 'translateY(-12px)', offset: .78 }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }); });
  const cae = cosas.map((c, i) => new Promise(ok => {
    const im = IM[i + 2], el = document.createElement('div'), foto = !c.sola || !im, ah = foto ? c.h : c.h, aw = foto ? c.h * .75 : c.h * im.naturalWidth / im.naturalHeight, k = Math.min(1, w * .74 / aw, h * .5 / ah), g = [-7, 6, -4, 8, -6][i % 5];
    el.className = foto ? 'bo-t' : 'bo-r'; el.style.cssText = `width:${aw}px;height:${ah}px;left:${-aw / 2}px;top:${-ah / 2}px`; if (im) el.append(im); ps.append(el);
    const a = el.animate([
      { transform: `translate(${c.x}px,${c.y}px)`, opacity: 0 },
      { transform: `translate(${c.x}px,${c.y - 3}px)`, opacity: 1, offset: .05, easing: 'cubic-bezier(.3,0,.3,1)' },
      { transform: `translate(${mez(c.x, bx, .3)}px,${c.y - 38}px) scale(${mez(1, k, .3)}) rotate(${g * .6}deg)`, opacity: 1, offset: .32, easing: 'cubic-bezier(.45,0,.4,1)' },
      { transform: `translate(${bx}px,${boca - ah * k * .6}px) scale(${k}) rotate(${g}deg)`, opacity: 1, offset: .66, easing: 'cubic-bezier(.5,0,.95,.7)' },
      { transform: `translate(${bx}px,${boca + ah * k * .56 + 8}px) scale(${k})`, opacity: 1 }], { duration: 960, delay: 340 + i * 250, fill: 'forwards' });
    c.sale && setTimeout(c.sale, 340 + i * 250 + 40);
    let ya = 0; const fin = () => { if (ya) return; ya = 1; el.remove(); traga?.(i); caras.forEach(q => q.animate([{ transform: 'none' }, { transform: 'translateY(6px) scale(1.02,.98)' }, { transform: 'none' }], { duration: 210, easing: 'ease-out' })); ok(); };
    a.onfinish = a.oncancel = fin; setTimeout(fin, 340 + i * 250 + 1500);
  }));
  await Promise.all(cae); await pausa(240);
  caras.forEach(c => c.animate([{ transform: 'none' }, { transform: `translateY(${baja}px)` }], { duration: 420, easing: 'cubic-bezier(.6,0,.9,.5)', fill: 'forwards' }));
  setTimeout(() => { e.remove(); ocupada = false; }, 460); await pausa(120);
}
/* una sola prenda, desde donde esté su foto */
T.vuela = (desde, { id, c }, X) => {
  X.$('.cab')?.classList.remove('fuera'); const r = desde.getBoundingClientRect(), s = sola(id, c), alto = Math.min(r.height * (s ? .86 : .8), innerHeight * .5, 460);
  return bolsa([{ src: s || `img/${colDe(D[id], c).fotos[0]}-m.webp`, sola: !!s, x: r.left + r.width / 2, y: lim(r.top + r.height / 2, 90, innerHeight - 120), h: alto }], { x: r.left + r.width / 2 });
};

/* ---------- looks armados ---------- */
const QUITA = LOOKS.map(() => new Set());
const fl = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${d}"/></svg>`;
const ojo = '<i class="ck"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4.4 10.6 8.4 14.6 15.8 5.8" fill="none" stroke="#000" stroke-width="2.4"/></svg></i>';
const loH = () => `<section class="lo" aria-label="Looks armados"><div class="lo-s">
<div class="lo-r">${LOOKS.map(([n, t], i) => { const [w, h] = L[n].t; return `<button class="lo-f" data-i="${i}" aria-label="Ver el look ${t}"><img src="img/look-${n}-m.webp" srcset="img/look-${n}-m.webp ${w >> 1}w, img/look-${n}.webp ${w}w" sizes="(min-width:900px) ${(w / 1500 * 76).toFixed(1)}vh, ${(w / 1500 * 42).toFixed(1)}vh" width="${w}" height="${h}" alt="" draggable="false" ${i > 2 && i < N - 1 ? 'loading="lazy"' : ''} decoding="async"></button>`; }).join('')}</div>
<div class="lo-p"><h2 class="gt">Looks armados.</h2><p class="lo-d">Quita lo que ya tienes y llévate el resto.</p>
<div class="lo-h"><h3 aria-live="polite"></h3><div><button class="lo-a" data-m="-1" aria-label="Look anterior">${fl('M14.5 5 7.5 12l7 7')}</button><span class="lo-c"></span><button class="lo-a" data-m="1" aria-label="Look siguiente">${fl('m9.5 5 7 7-7 7')}</button></div></div>
<ul class="lo-l"></ul><button class="b lo-b"><span></span><b></b></button><p class="lo-e" role="status"></p></div></div></section>`;

function looks(v, X) {
  const s = X.$('.lo', v), pis = X.$('.lo-r', s), F = X.$$('.lo-f', s), li = X.$('.lo-l', s), bo = X.$('.lo-b', s), er = X.$('.lo-e', s), mq = matchMedia('(min-width:900px) and (min-height:540px)');
  let fijo, W, H, k, cx, R, py, paso, act = -1, cel = 0, a = -1.1, arr = 0, cerca = false, visto = '';
  const mide = () => {
    fijo = mq.matches; s.classList.toggle('fijo', fijo); W = pis.clientWidth; H = fijo ? innerHeight : pis.clientHeight; const alto = fijo ? Math.min(H * .765, W * .52) : H * .9;
    k = alto / 1500; cx = fijo ? W * .5 : W / 2; R = fijo ? W * .415 : W * .56; py = fijo ? H * .955 : H * .965; paso = innerHeight * .34; s.style.height = fijo ? innerHeight + (N - 1) * paso + 'px' : '';
    F.forEach((f, i) => { const [w, h, x0, x1, y] = L[LOOKS[i][0]].t, mx = (x0 + x1) / 2; f.style.width = w * k + 'px'; f.style.height = h * k + 'px'; f.style.transformOrigin = `${mx * k}px ${y * k}px`; f._o = [mx * k, y * k]; }); visto = '';
  };
  const meta = () => fijo ? Math.max(-1.1, -s.getBoundingClientRect().top / paso) : cel + arr;
  const capas = i => { if (F[i]._c) return; F[i]._c = {}; LOOKS[i][2].forEach(g => { const m = document.createElement('i'); m.style.cssText = `-webkit-mask-image:url(img/pr-${LOOKS[i][0]}-${g}.webp);mask-image:url(img/pr-${LOOKS[i][0]}-${g}.webp)`; m.className = 'lo-m' + (QUITA[i].has(g) ? ' on' : ''); F[i].append(m); F[i]._c[g] = m; const [id, c] = ref(g), src = sola(id, c); if (src) new Image().src = src; }); };
  const lleva = i => LOOKS[i][2].filter(g => !QUITA[i].has(g));
  const suma = i => {
    const q = lleva(i), t = q.reduce((n, g) => { const [id, c] = ref(g); return n + X.pre(D[id], colDe(D[id], c)); }, 0); bo.disabled = !q.length;
    bo.firstElementChild.textContent = q.length ? `Agregar ${q.length} ${q.length > 1 ? 'prendas' : 'prenda'}` : 'Ya lo tienes todo'; bo.lastElementChild.textContent = q.length ? X.sol(t) : '';
  };
  const fila = (g, i) => {
    const [id, k] = ref(g), p = D[id], c = colDe(p, k), t = talla(p, k), no = QUITA[i].has(g), u = `#/p/${id}/${k}`;
    return `<li data-g="${g}" class="${no ? 'no' : ''}"><label class="lo-k"><input type="checkbox" ${no ? '' : 'checked'} aria-label="Llevar ${X.esc(p.n)}">${ojo}</label><a class="lo-i" href="${u}" tabindex="-1" aria-hidden="true">${X.foto(c.fotos[0], '80px', '', 'loading="lazy"')}</a><div><a href="${u}">${X.esc(p.n)}</a><p><span>${c.n ? c.n + ', ' : ''}${X.sol(X.pre(p, c))}</span><em>Ya la tengo</em></p></div>${p.tallas.length > 1 ? `<select aria-label="Talla de ${X.esc(p.n)}"><option value="">Talla</option>${p.tallas.map(z => hay(p, k, z) ? `<option ${z === t ? 'selected' : ''}>${z}</option>` : `<option value="" disabled>${z} agotada</option>`).join('')}</select>` : '<small>Única</small>'}</li>`;
  };
  const muestra = i => {
    if (i === act) return; act = i; capas(i); const [, t, gs] = LOOKS[i]; X.$('.lo-h h3', s).textContent = t; X.$('.lo-c', s).textContent = `${i + 1} de ${N}`; li.innerHTML = gs.map(g => fila(g, i)).join(''); er.textContent = '';
    X.$$('.lo-a', s).forEach(b => b.disabled = fijo && (b.dataset.m < 0 ? i === 0 : i === N - 1)); suma(i); F.forEach((f, j) => f.classList.toggle('on', j === i));
  };
  const pinta = () => {
    const c = a.toFixed(4) + W + H; if (c === visto) return; visto = c;
    F.forEach((f, i) => {
      let d = ((i - a) % N + N) % N; if (d > N / 2) d -= N; const an = d * 40 * Math.PI / 180, co = Math.cos(an), g = Math.abs(d * 40), e = 1 / (1 + .72 * (1 - co)), op = g < 40 ? mez(1, .46, sua(g / 40)) : g < 80 ? mez(.46, .16, (g - 40) / 40) : mez(.16, 0, (g - 80) / 16);
      if (op <= .01) { f.style.visibility = 'hidden'; return; }
      f.style.visibility = 'visible'; f.style.opacity = op.toFixed(3); f.style.zIndex = Math.round(co * 50) + 60; f.style.transform = `translate(${(cx + R * Math.sin(an) - f._o[0]).toFixed(1)}px,${(py - f._o[1]).toFixed(1)}px) scale(${e.toFixed(4)})`;
    });
  };
  /* se queda quieto en cada look y gira entre uno y otro */
  const posa = u => { const i = Math.floor(u); return i + sua((u - i - .24) / .52); };
  const va = i => { if (fijo) { const y = s.getBoundingClientRect().top + scrollY + lim(i, 0, N - 1) * paso; X.lenis ? X.lenis.scrollTo(y, { duration: .9 }) : scrollTo({ top: y, behavior: 'smooth' }); } else { cel += i; muestra(((Math.round(cel) % N) + N) % N); } };
  mide(); muestra(0); X.oye(window, 'resize', () => { mide(); }); X.aLaVista(s, d => cerca = d, '500px');
  X.cuadro((t, dt) => {
    if (!cerca || ocupada) return; const u = meta(), o = fijo ? posa(Math.min(u, N - 1)) : u; a += (o - a) * (arr ? 1 : 1 - Math.exp(-dt * (fijo ? 11 : 9))); if (Math.abs(o - a) < .0006) a = o;
    if (fijo) muestra(lim(Math.round(o), 0, N - 1)); pinta();
  });
  F.forEach((f, i) => X.oye(f, 'click', () => { if (f._mov) return; let d = ((i - Math.round(a)) % N + N) % N; if (d > N / 2) d -= N; if (d) va(fijo ? i : d); }));
  X.$$('.lo-a', s).forEach(b => X.oye(b, 'click', () => va(fijo ? act + +b.dataset.m : +b.dataset.m)));
  /* en el celular se pasa con el dedo */
  let x0 = null, y0, t0, id0; X.oye(pis, 'pointerdown', e => { if (fijo || e.pointerType === 'mouse') return; x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); id0 = e.pointerId; });
  X.oye(window, 'pointermove', e => { if (x0 === null || e.pointerId !== id0) return; const dx = e.clientX - x0; if (Math.abs(dx) > 8) { arr = lim(-dx / (W * .5), -1.4, 1.4); F.forEach(f => f._mov = 1); } }, { passive: true });
  const suelta = e => { if (x0 === null) return; const v = (e.clientX - x0) / Math.max(60, performance.now() - t0), d = e.type === 'pointercancel' ? 0 : lim(Math.round(arr - v * .9), -1, 1); a = cel + arr; arr = 0; x0 = null; if (d) va(d); setTimeout(() => F.forEach(f => f._mov = 0), 60); };
  X.oye(window, 'pointerup', suelta); X.oye(window, 'pointercancel', suelta);
  /* la lista: marcar, desmarcar y elegir talla */
  X.oye(li, 'change', e => {
    const f = e.target.closest('li'), g = f.dataset.g, [id, k] = ref(g), p = D[id];
    if (e.target.type === 'checkbox') { const no = !e.target.checked; QUITA[act][no ? 'add' : 'delete'](g); f.classList.toggle('no', no); f.classList.remove('falta'); F[act]._c[g].classList.toggle('on', no); suma(act); }
    else { const z = e.target.value; if (!z) return; const ti = tipo(p), o = {}; if (!MIAS[ti]) o[ti] = z; else if (MIAS[ti] !== z) o[id + '/' + k] = z; guarda(o); LOOKS[act][2].forEach(h => { const [a, b] = ref(h), q = X.$(`li[data-g="${h}"]`, li), se = q && X.$('select', q); if (se && !se.value) { const y = talla(D[a], b); if (y) se.value = y; } if (se?.value) q.classList.remove('falta'); }); f.classList.remove('falta'); }
    if (!X.$('.falta', li)) er.textContent = '';
  });
  X.oye(bo, 'click', async () => {
    if (ocupada) return; const i = act, q = lleva(i), falta = q.filter(g => { const [id, k] = ref(g), n = X.$(`li[data-g="${g}"]`, li), se = X.$('select', n); return se && !se.value; });
    if (falta.length) { falta.forEach(g => X.$(`li[data-g="${g}"]`, li).classList.add('falta')); er.textContent = falta.length > 1 ? 'Elige tu talla en las que faltan.' : 'Falta elegir una talla.'; X.$(`li[data-g="${falta[0]}"] select`, li).focus({ preventScroll: true }); return; }
    const z = q.map(g => X.$(`li[data-g="${g}"] select`, li)?.value || 'Única'), f = F[i], r = f.getBoundingClientRect(), e = r.width / L[LOOKS[i][0]].t[0], o = f._o; bo.disabled = true;
    await bolsa(q.map(g => { const [x0, y0, x1, y1] = L[LOOKS[i][0]].p[g], [id, k] = ref(g), c = sola(id, k), al = (y1 - y0) * e; return { src: c || `img/${colDe(D[id], k).fotos[0]}-m.webp`, sola: !!c, x: r.left + (x0 + x1) / 2 * e, y: r.top + (y0 + y1) / 2 * e, h: c ? Math.max(70, al) : 150, sale: () => f._c[g].classList.add('on', 'va') }; }), { x: r.left + o[0] * (r.width / f.offsetWidth), traga: j => { const [id, k] = ref(q[j]); X.agrega(id, k, z[j], 1, null, 1); } });
    bo.disabled = false; X.abre('bolsa'); setTimeout(() => LOOKS[i][2].forEach(g => { f._c[g].classList.remove('va'); f._c[g].classList.toggle('on', QUITA[i].has(g)); }), 500);
  });
  window.LOOKS = { va: i => { if (fijo) { const y = s.getBoundingClientRect().top + scrollY + i * paso; X.lenis ? X.lenis.scrollTo(y, { immediate: true, force: true }) : 0; scrollTo(0, y); } else { cel = i; muestra(i); } }, get a() { return a; }, get act() { return act; } };
}

/* ---------- a dónde sales ---------- */
const DO = [['Al trabajo', 'trabajo', 'camisero-1'], ['A una cita', 'cita', 'vestido-azul-5'], ['De viaje', 'viaje', 'trench-2'], ['A cenar', 'cena', 'vestido-negro-1'], ['A ningún lado', 'finde', 'cardigan-gris-2']];
const doH = X => `<section class="do"><h2 class="do-t">¿A dónde sales?</h2><div class="do-c"><ul>${DO.map(([t, k, f], i) => `<li><a href="#/c/${k}" data-i="${i}" class="${i ? '' : 'on'}">${ojo}<span>${t}</span>${X.foto(f, '120px', '', 'loading="lazy" class="do-m"')}</a></li>`).join('')}</ul><div class="do-f" aria-hidden="true">${DO.map((d, i) => X.foto(d[2], '(min-width:900px) 40vw, 1px', '', `loading="lazy" class="${i ? '' : 'on'}"`)).join('')}</div></div></section>`;
function donde(v, X) { const A = X.$$('.do a', v), F = X.$$('.do-f img', v), pon = i => { A.forEach((a, j) => a.classList.toggle('on', i === j)); F.forEach((f, j) => f.classList.toggle('on', i === j)); }; A.forEach((a, i) => { X.oye(a, 'pointerenter', () => pon(i)); X.oye(a, 'focus', () => pon(i)); }); }

/* ---------- tu talla en centímetros ---------- */
const CM = [['Busto', 82, 106, 90], ['Cintura', 60, 90, 72], ['Cadera', 88, 114, 98]], RAYA = [[77, 316, 430], [100, 300, 565], [33, 309, 690]];
const cmH = X => { const [w, h] = L['0998'].t, m = MIAS.cm || CM.map(c => c[3]); return `<section class="cm"><div class="cm-f"><div style="aspect-ratio:${w}/${h}"><img src="img/look-0998.webp" width="${w}" height="${h}" alt="Una modelo de pie con las tres medidas marcadas: busto, cintura y cadera" loading="lazy">${RAYA.map(([a, b, y], i) => `<i class="cm-r" data-i="${i}" style="left:${(a / w * 100).toFixed(2)}%;width:${((520 - a) / w * 100).toFixed(2)}%;top:${(y / h * 100).toFixed(2)}%;--b:${((b - a) / (520 - a) * 100).toFixed(2)}%"><u></u><b></b></i>`).join('')}</div></div>
<div class="cm-p"><h2 class="gt">Tu talla, en centímetros.</h2><p>Mídete con cualquier cinta y mueve las tres barras. La talla sale para cada tipo de prenda.</p><div class="cm-b">${CM.map(([t, a, b], i) => `<label><span>${t}</span><output></output><input type="range" min="${a}" max="${b}" value="${m[i]}" data-i="${i}"></label>`).join('')}</div>
<dl class="cm-t"><div><dt>Arriba</dt><dd></dd></div><div><dt>Jean</dt><dd></dd></div><div><dt>Vestido</dt><dd></dd></div></dl><div class="cm-g"><button class="b">Guardar mi talla</button><button class="en" data-asesor="sincinta|" data-as-di>No tengo cinta</button></div></div></section>`; };
function mideCm(v, X) {
  const s = X.$('.cm', v), I = X.$$('input', s), O = X.$$('output', s), Z = X.$$('dd', s), R = X.$$('.cm-r', s), m = I.map(i => +i.value);
  const ve = () => { I.forEach((e, i) => { m[i] = +e.value; O[i].textContent = m[i] + ' cm'; R[i].lastElementChild.textContent = m[i]; R[i].firstElementChild.style.transform = `scaleX(${.95 + .1 * (m[i] - e.min) / (e.max - e.min)})`; e.style.setProperty('--v', (m[i] - e.min) / (e.max - e.min) * 100 + '%'); }); const q = [porCuerpo({ mira: [0] }, m), porCuerpo({ num: 'jean' }, m), porCuerpo({ mira: [0, 1, 2] }, m)]; Z.forEach((z, i) => { if (z.textContent !== q[i]) { z.textContent = q[i]; z.classList.remove('cm-z'); void z.offsetWidth; z.classList.add('cm-z'); } }); };
  I.forEach((e, i) => { X.oye(e, 'input', ve); ['pointerdown', 'focus'].forEach(n => X.oye(e, n, () => R.forEach((r, j) => r.classList.toggle('on', i === j)))); }); R[0].classList.add('on'); ve();
  X.oye(X.$('.cm-g .b', s), 'click', e => { mide([...m]); e.target.textContent = 'Guardada'; X.avisa('Listo: ya sale marcada en toda la tienda'); setTimeout(() => e.target.textContent = 'Guardar mi talla', 2600); });
}

/* ---------- lo que más sale y la asesora ---------- */
const TOP = ['chompa/u', 'cardigan-rojo/u', 'vestido-azul/u', 'trench/u', 'camisero/u', 'sobrecamisa/lila', 'blazer/u', 'palazzo/u'];
const topH = X => `<section class="sec"><div class="sec-h"><h2>Lo que más sale</h2><a class="en" href="#/c/todo">Ver las 24 prendas</a></div><div class="rej">${TOP.map(r => { const [i, k] = r.split('/'); return X.tarjeta(X.P[i], X.col(X.P[i], k), { tam: '(min-width:1000px) 24vw, 46vw' }); }).join('')}</div></section>`;
const caH = X => `<section class="ab">${X.foto('cardigan-rojo-1', '(min-width:900px) 46vw, 100vw', 'Una modelo sonríe con el cárdigan rojo', 'loading="lazy"')}<div><h2 class="gt">Pregúntale a Cata.</h2><p>Es la asesora de la tienda. Sabe qué queda en tu talla, qué combina con lo que ya tienes y si llega a tiempo.</p><div class="ab-q">${[['talla|', '¿Qué talla soy?'], ['va|matri', 'Tengo un matrimonio de día'], ['con|jean', '¿Qué me pongo con un jean?'], ['envio|', '¿Llega antes del sábado?']].map(q => `<button data-asesor="${q[0]}" data-as-di>${q[1]}</button>`).join('')}</div></div></section>`;

T.dentroF = (p, c) => { const X = window.X, m = video(p, c), f = c.fotos; return m ? `<video class="f2 tj-v" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-v="${m}"></video>` : f[1] ? X.foto(f[1], '25vw', '', 'loading="lazy" class="f2" aria-hidden="true"') : ''; };
/* los videos de las tarjetas: con el mouse, al pasar; en el celular, los dos que están al centro. Se encienden en cada página */
const da = (e, si) => { if (!e) return; if (si) { if (!e.src) e.src = e.dataset.v; const q = e.play(); q?.then(() => e.classList.add('ya')).catch(() => { }); } else { e.pause(); e.classList.remove('ya'); } };
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const t = e.target.closest?.('.tj'), v = t?.querySelector('.tj-v'); if (v && !t._d) { t._d = 1; da(v, 1); t.addEventListener('pointerleave', () => { t._d = 0; da(v, 0); }, { once: true }); } });
const corren = (v, X) => {
  X.$$('.gal-v video', v).forEach(e => X.aLaVista(e, d => { if (d) { if (!e.src) e.src = e.dataset.v; e.play().then(() => e.classList.add('ya')).catch(() => { }); } else e.pause(); }, '0px'));
  if (!X.tactil) return; let pide = 0; const mira = () => { pide = 0; const H = innerHeight, l = X.$$('.tj-v', v).map(e => { const r = e.getBoundingClientRect(); return [Math.abs(r.top + r.height / 2 - H * .46), e, r.bottom > 0 && r.top < H]; }).sort((a, b) => a[0] - b[0]); l.forEach(([, e, d], i) => { const si = i < 2 && d; if (si !== !!e._si) { e._si = si; da(e, si); } }); };
  X.oye(window, 'scroll', () => { pide ||= setTimeout(mira, 160); }, { passive: true }); X.alSalir(() => clearTimeout(pide)); mira();
};
T.viveC = (k, C, v, X) => corren(v, X); T.viveP = (p, c, v, X) => corren(v, X);
/* la ficha: la segunda foto es el video de la sesión */
T.galeria = (p, c) => { const X = window.X, m = video(p, c), n = X.nombre(p, c), t = '(min-width:900px) 32vw, 100vw', L = c.fotos.map((f, i) => `<figure>${X.foto(f, t, i ? '' : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`); if (m) L.splice(1, 0, `<figure class="gal-v">${X.foto(c.fotos[1] || c.fotos[0], t, '', 'loading="lazy"')}<video muted loop playsinline preload="none" data-v="${m}" aria-label="Video corto de ${X.esc(n)}"></video></figure>`); return `<div class="gal"><div class="gal-p">${L.join('')}</div><div class="gal-n">${L.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`; };
T.trasP = p => p.tallas.length > 1 ? `<button class="pd-al" data-asesor="talla|${p.id}" data-as-di="¿Qué talla me llevo?"><b>¿Qué talla me llevo?</b><span>Pregúntale a Cata</span></button>` : '';

T.inicio = X => ({ t: '', html: PORTADA.html(X) + loH() + topH(X) + doH(X) + cmH(X) + caH(X) + X.beneficios() + X.boletin(), vive(v) { PORTADA.vive(v, X); looks(v, X); donde(v, X); mideCm(v, X); corren(v, X); } });
})();
