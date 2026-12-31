/* x-home.js: las bandejas, el armador, Julia, lo suelto, y lo propio de cada ficha */
(() => {
const T = window.TIENDA, D = document, I = T.ING, min = t => t[0].toLowerCase() + t.slice(1), ORD = [['b', 'BA', 'Base', 0], ['v', 'VE', 'Verdura', 1], ['p', 'PR', 'Principal', 2]], MIA = { r: ['quinua', 'bruselas', 'salmon'], t: 'Regular' };
const NUT = [['Calorías', ''], ['Proteínas', ' g'], ['Carbohidratos', ' g'], ['Grasas', ' g']];
const deQue = r => T.igual(r)?.n || `${I[r[2]][0]} con ${min(I[r[0]][0])} y ${min(I[r[1]][0])}`;
const pila = (r, alt) => `<div class="ch"><img class="ch-s" src="at/som.webp" alt=""><img src="at/vacia.webp" alt="${alt}"><img data-ca="p" src="cap/p-${r[2]}.webp" alt=""><img data-ca="v" src="cap/v-${r[1]}.webp" alt=""><img data-ca="b" src="cap/b-${r[0]}.webp" alt=""></div>`;
const nutri = (r, t) => { const m = T.suma(r, t); return `<dl class="nu">${NUT.map((n, i) => `<div><dt>${n[0]}</dt><dd data-nu="${i}">${m[i]}${n[1]}</dd></div>`).join('')}</dl>`; };
const ponNutri = (v, r, t) => { const m = T.suma(r, t); v.querySelectorAll('[data-nu]').forEach(d => { const s = m[d.dataset.nu] + NUT[d.dataset.nu][1]; if (d.textContent !== s) { d.textContent = s; d.animate?.([{ opacity: .2 }, { opacity: 1 }], 280); } }); };

/* ---------- arma tu bandeja ---------- */
const armador = X => `<section class="ar" aria-labelledby="ar-t"><div class="ar-m">${pila(MIA.r, 'Tu bandeja vista desde arriba')}</div>
  <div class="ar-i"><h2 id="ar-t">Arma tu bandeja</h2><p class="ar-n" data-ar="n" aria-live="polite"></p>
  ${ORD.map(([k, l, t, j]) => `<fieldset data-ar-g="${j}"><legend>${t}</legend><div>${T[l].map(n => `<label><input type="radio" name="ar-${k}" value="${n}"${MIA.r[j] === n ? ' checked' : ''}><img src="img/i-${k}-${n}.webp" alt="" loading="lazy" width="240" height="240"><span>${I[n][0].replace(/ (a la parrilla|al horno|molido|de camote)$/, '')}</span></label>`).join('')}</div></fieldset>`).join('')}
  ${nutri(MIA.r, MIA.t)}
  <div class="ar-p"><div class="ar-t" role="radiogroup" aria-label="Tamaño">${Object.entries(T.GR).map(([t, g]) => `<label><input type="radio" name="ar-t" value="${t}"${MIA.t === t ? ' checked' : ''}><span>${t}, ${g.reduce((a, b) => a + b)} g</span></label>`).join('')}</div><button type="button" class="b" data-ar-ag><span>Agregar la bandeja</span><b data-ar="v"></b></button></div></div></section>`;
function arma(v, X) {
  const s = X.$('.ar', v), q = n => X.$(`[data-ar="${n}"]`, s), ch = X.$('.ch', s), vez = {};
  const pinta = () => { const r = MIA.r; q('n').textContent = deQue(r) + '.'; q('v').textContent = X.sol(T.PRE[r[2]] + (MIA.t === 'Grande' ? T.MASG : 0)); ponNutri(s, r, MIA.t); };
  /* el ingrediente nuevo cae en su sitio; el anterior se queda debajo hasta que llega */
  const cambia = (k, n) => { const m = vez[k] = (vez[k] || 0) + 1, i = new Image(); i.alt = ''; i.dataset.ca = k; i.src = `cap/${k}-${n}.webp`; i.className = 'cae'; (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => { if (m !== vez[k] || !s.isConnected) return; const an = X.$$(`[data-ca="${k}"]`, ch); ch.append(i); const a = i.animate?.([{ transform: 'translateY(-7%) scale(1.2)', opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.3,.9,.3,1)' }); an.forEach(o => o.animate?.([{ opacity: 1 }, { opacity: 0, offset: .7 }, { opacity: 0 }], { duration: 460, fill: 'forwards' })); (a ? a.finished.catch(() => {}) : Promise.resolve()).then(() => { an.forEach(o => o.remove()); i.className = ''; }); }); };
  X.oye(s, 'change', e => { const i = e.target, k = i.name.slice(3); if (k === 't') MIA.t = i.value; else { MIA.r = MIA.r.slice(); MIA.r[+i.closest('fieldset').dataset.arG] = i.value; cambia(k, i.value); } pinta(); });
  X.oye(X.$('[data-ar-ag]', s), 'click', () => X.agrega(T.idDe(MIA.r), 'u', MIA.t, 1, ch));
  pinta();
}

/* ---------- Julia ---------- */
const PRE = [['¿Cuál tiene menos calorías?', 'menos'], ['No como carne', 'sincarne'], ['¿Cuáles no llevan gluten?', 'alerg|gluten'], ['¿Cuántas pido para un mes?', 'cuantas']];
const julia = () => `<section class="ju"><img src="img/julia-g.webp" srcset="img/julia-m.webp 900w, img/julia-g.webp 1800w" sizes="(min-width:900px) 58vw, 100vw" alt="Una mujer almuerza de un táper en su escritorio" loading="lazy"><div><h2>¿No sabes cuál pedir?</h2><p>Julia es la asesora digital de la tienda. Conoce los gramos, las calorías y los alérgenos de cada bandeja, y te arma la caja.</p><div class="ju-p">${PRE.map(p => `<button type="button" data-asesor="${p[1]}" data-as-di="${p[0]}">${p[0]}</button>`).join('')}</div></div></section>`;

const vars = (X, l) => l.map(i => [X.P[i], X.P[i].colores[0]]);
T.inicio = X => ({ t: '', html: PORTADA.html(X)
  + `<section class="sec ba-s"><header class="sec-h"><h2>Las más pedidas</h2><a href="#/c/bandejas">Ver las catorce</a></header>${X.rejilla(vars(X, ['salmon', 'pavo', 'langostinos', 'tofu', 'res', 'pescadoquinua', 'penne', 'tofupure']), { tam: '(min-width:1000px) 24vw, 50vw' })}</section>`
  + armador(X) + julia()
  + `<section class="sec su-s"><header class="sec-h"><h2>Para acompañar</h2><a href="#/c/todo">Ver todo</a></header>${X.carrusel(vars(X, ['quinua', 'fresas', 'camote', 'arandanos', 'esparragos', 'pina', 'papas', 'uvas']))}</section>` + X.beneficios() + X.boletin(),
  vive(v) { PORTADA.vive(v, X); arma(v, X); if (T.bajaA) { const d = X.$(T.bajaA, v); T.bajaA = 0; X.espera(120).then(() => { if (!d.isConnected) return; const y = d.getBoundingClientRect().top + scrollY - X.$('.cab').offsetHeight; X.lenis ? X.lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }); } } });

/* ---------- fichas ---------- */
const rejaCaja = l => `<div class="cg" data-n="${l.length}">${l.map(i => `<i>${i ? `<img src="at/m-${i}.webp" alt="">` : '<img src="at/vacia.webp" alt="" class="va">'}</i>`).join('')}</div>`;
T.galeria = (p, c) => {
  if (p.id === 'caja') return `<div class="gal gal-c"><div class="gal-p"><figure class="mar mar-c" role="img" aria-label="Las bandejas de tu caja vistas desde arriba">${rejaCaja(T.dentro(c.k, c.solo || p.sel))}</figure></div>${editor()}</div>`;
  if (p.mia) return `<div class="gal gal-c"><div class="gal-p"><figure class="mar">${pila(p.r, deQue(p.r))}</figure></div></div>`;
  return `<div class="gal"><div class="gal-p">${c.fotos.map((f, i) => `<figure>${window.X.foto(f, '(min-width:900px) 58vw, 100vw', i ? '' : p.n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`).join('')}</div><div class="gal-n">${c.fotos.map((f, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`;
};
const gramos = (p, t, j) => `${T.GR[t][j]} g`;
/* el editor de la caja: L es lo que va adentro; un hueco es una bandeja vacía */
let L = [], tam = 12;
const llenas = () => L.filter(Boolean), falta = () => tam - llenas().length;
T.trae = p => p.r ? `<div class="tr"><ul>${[2, 0, 1].map(j => `<li><img src="img/i-${ORD[j][0]}-${p.r[j]}.webp" alt="" width="240" height="240"><div><b>${I[p.r[j]][0]}</b><span>${I[p.r[j]][1]}</span></div><em data-gr="${j}">${gramos(p, p.sel, j)}</em></li>`).join('')}</ul>${nutri(p.r, p.sel)}<button type="button" class="tr-c" data-cambia>Cambiar un ingrediente</button></div>`
  : '';
const editor = () => `<div class="ed"><p class="ed-t"><b>Qué va adentro</b> <span data-ed="c" aria-live="polite"></span></p><ul>${T.PL.map(x => `<li data-ed-i="${x.id}"><img src="img/${x.id}-1-m.webp" alt="" loading="lazy"><a href="#/p/${x.id}/u">${x.n}</a><div class="can"><button type="button" data-ed-m="-1" aria-label="Quitar ${x.n}">${window.X.ico('menos')}</button><span data-ed="n">0</span><button type="button" data-ed-m="1" aria-label="Poner ${x.n}">${window.X.ico('mas')}</button></div></li>`).join('')}</ul></div>`;
T.trajo = (p, c, v, X) => {
  X.oye(v, 'click', e => { if (!e.target.closest('[data-cambia]')) return; MIA.r = p.r.slice(); MIA.t = X.$('[data-ta][aria-pressed=true]', v)?.dataset.ta || 'Regular'; T.bajaA = '.ar'; X.ir('#/'); });
  if (p.id !== 'caja') return; L = T.dentro(c.k, X.$('[data-ta][aria-pressed=true]', v)?.dataset.ta || p.sel); tam = L.length; SUSCRIBE.base = () => T.cajaP(L.map(i => i || 'pavo').concat(Array(Math.max(0, tam - L.length)).fill('pavo'))); X.alSalir(() => { SUSCRIBE.base = null; }); pintaCaja(v, X, 1);
  X.oye(v, 'click', e => { const b = e.target.closest('[data-ed-m]'); if (!b) return; const id = b.closest('li').dataset.edI, m = +b.dataset.edM; if (m > 0) { const h = L.indexOf(null); if (h < 0) return X.avisa('Ya está completa. Quita una para poner otra.'); L[h] = id; } else { const h = L.lastIndexOf(id); if (h < 0) return; L[h] = null; } pintaCaja(v, X); SUSCRIBE.pinta?.(); });
  /* la caja que hiciste a mano va con su propia lista */
  X.oye(v, 'click', e => { if (!e.target.closest('[data-ag]')) return; e.stopPropagation(); e.preventDefault(); const f = falta(); if (f) { X.avisa(f === 1 ? 'Falta una bandeja para completar la caja.' : `Faltan ${f} bandejas para completar la caja.`); X.$('.ed', v).scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } const k = Object.keys(T.SUR).find(k => T.clave(T.dentro(k, T.NT(tam))) === T.clave(L)) || T.clave(L); X.agrega('caja', k, T.NT(tam), 1, X.$('.gal .mar', v), 0, T.sus.cada); }, true);
};
function pintaCaja(v, X, nace) {
  const g = X.$('.cg', v), n = T.cuenta(llenas()), f = falta(); if (!nace || g.children.length !== L.length) { if (g.dataset.n !== L.length + '') g.outerHTML = rejaCaja(L); else L.forEach((i, j) => { const c = g.children[j], m = c.firstChild, q = i ? `at/m-${i}.webp` : 'at/vacia.webp'; if (m.getAttribute('src') === q) return; const w = new Image(); w.alt = ''; w.src = q; if (!i) w.className = 'va'; (w.decode ? w.decode().catch(() => {}) : Promise.resolve()).then(() => { if (!c.isConnected) return; c.replaceChildren(w); if (i) w.animate?.([{ transform: 'translateY(-10%) scale(1.18)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.9,.3,1)' }); }); }); }
  X.$$('[data-ed-i]', v).forEach(l => { const q = n[l.dataset.edI] || 0; X.$('[data-ed="n"]', l).textContent = q; l.classList.toggle('ya', q > 0); X.$('[data-ed-m="-1"]', l).disabled = !q; });
  X.$('[data-ed="c"]', v).textContent = f ? (f === 1 ? 'Falta una' : `Faltan ${f}`) : `${tam} de ${tam}`; X.$('.ed', v).classList.toggle('falta', !!f);
}
T.alTalla = (p, c, t, v) => { const X = window.X; if (p.r) { X.$$('[data-gr]', v).forEach(e => { e.textContent = gramos(p, t, +e.dataset.gr); }); ponNutri(v, p.r, t); }
  if (p.id === 'caja') { const n = parseInt(t); if (n !== tam) { const std = T.SUR[c.k] && T.clave(T.dentro(c.k, T.NT(tam))) === (falta() ? '' : T.clave(L)); L = std ? T.dentro(c.k, t) : n > L.length ? L.concat(Array(n - L.length).fill(null)) : llenas().concat(L.filter(x => !x)).slice(0, n); tam = n; pintaCaja(v, X); } }
  SUSCRIBE.pinta?.(); };
/* en la bolsa y al pagar: qué va en cada cosa */
const corto = { salmon: 'salmón con espárragos', pavo: 'pavo con vainitas', tofu: 'tofu con papas', res: 'res con integral', langostinos: 'langostinos', pescado: 'pescado con papas', penne: 'penne', rescamote: 'res con camote', tofupure: 'tofu con puré', salmonquinua: 'salmón con quinua', pescadoquinua: 'pescado con quinua', pavopure: 'pavo con puré', tofuquinua: 'tofu con quinua', tofuintegral: 'tofu con integral' };
T.tallaL = i => { if (i.id !== 'caja') { const g = T.GR[i.t]; return g ? `${i.t}, ${g.reduce((a, b) => a + b)} g` : i.t; } if (T.SUR[i.c]) return i.t; const n = Object.entries(T.cuenta(T.dentro(i.c, i.t))).sort((a, b) => b[1] - a[1]); return `${i.t}: ${T.junta(n.slice(0, 3).map(([k, q]) => `${q} de ${corto[k]}`).concat(n.length > 3 ? [`${n.slice(3).reduce((a, x) => a + x[1], 0)} más`] : []))}`; };

/* ---------- a la bolsa: la comida sale de su sitio y cae en la bolsa ---------- */
T.vuela = async (desde, { id }, X) => {
  const b = X.$('[data-bolsa]').getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2; X.$('.cab').classList.remove('fuera'); let l = [];
  if (desde.matches?.('.po-z')) l = window.MEDIO?.donde() || []; else if (desde.querySelector?.('.cg')) l = X.$$('.cg i', desde).map(i => { const r = i.getBoundingClientRect(); return [i.firstChild.src, r.left + r.width * .0625, r.top + r.height * .086, r.width * .875]; });
  if (!l.length) { const r = desde.getBoundingClientRect(), p = X.P[id], w = Math.min(r.width * .8, 520); if (!r.width) return; l = p.r && !p.mia ? [[`at/m-${id}.webp`, r.left + (r.width - w) / 2, r.top + (r.height - w / 1.4614) / 2, w]] : p.mia ? [[`img/m-${p.r.join('-')}.webp`, r.left + r.width * .1, r.top + r.height * .1, r.width * .8, '4/3']] : [[desde.currentSrc || desde.src, r.left, r.top, r.width, `${r.width}/${r.height}`]]; }
  l = l.filter(q => q[1] < innerWidth && q[1] + q[3] > 0 && q[2] < innerHeight && q[2] > -q[3]).slice(0, 20); const paso = Math.min(46, 480 / l.length);
  await Promise.all(l.map(([src, x, y, w, ar], i) => { const m = new Image(); m.src = src; m.alt = ''; m.className = 'vuelo' + (ar ? ' vf' : ''); m.style.cssText = `left:${x}px;top:${y}px;width:${w}px;${ar ? `aspect-ratio:${ar}` : ''}`; D.body.append(m); const h = m.offsetHeight || w / 1.46, dx = bx - x - w / 2, dy = by - y - h / 2; return (m.animate?.([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .22}px,${dy * .12 - 26}px) scale(.82)`, opacity: 1, offset: .32 }, { transform: `translate(${dx}px,${dy}px) scale(${26 / w})`, opacity: .4 }], { duration: 760, delay: i * paso, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' }).finished || Promise.resolve()).catch(() => {}).then(() => m.remove()); }));
};
/* gracias: lo que compraste, servido */
T.graciasH = u => { const l = u.l.flatMap(i => i.id === 'caja' ? T.dentro(i.c, i.t) : T.D[i.id] ? Array(i.n).fill(i.id) : []).slice(0, 12); return l.length ? `<div class="gr-f mar">${rejaCaja(l)}</div>` : `<div class="gr-f gr-1">${window.X.foto(window.X.col(window.X.P[u.l[0].id], u.l[0].c).fotos[0], '100vw', '')}</div>`; };
T.graciasT = 'Tu almuerzo está en camino.';
})();
