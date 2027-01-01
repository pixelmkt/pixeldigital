/* x-home.js: lo que va debajo de la portada, la galería de la ficha y el vuelo a la bolsa */
(() => {
const T = window.TIENDA, D = document;
const vars = (X, l) => l.map(i => { const [id, k] = i.split('/'), p = X.P[id]; return [p, k ? X.col(p, k) : p.colores[0]]; });
const foto = (n, tam, alt, ex = 'loading="lazy"') => `<img src="img/${n}-g.webp" srcset="img/${n}-m.webp 640w, img/${n}-g.webp 1000w" sizes="${tam}" alt="${alt}" width="1000" height="1100" ${ex}>`;
const PIDE = [['¿Cuál va bien con leche?', 'leche'], ['Me sale amargo', 'amargo'], ['Somos tres y tomamos dos al día', 'cuanto|6'], ['Quiero regalar café', 'regalo']];
/* método, molienda, receta, café que le va y lo que se usa */
const ME = [
  ['Prensa', 'Prensa francesa', 'prensa-4', 'Sirven café de una prensa francesa en una taza blanca', 'jaen', 'prensa', 'la prensa'],
  ['Filtro', 'Filtro', 'jarra', 'Agua que cae sobre el café en un filtro de acero', 'oxapampa', 'jarra', 'la jarra con filtro'],
  ['Moka', 'Moka', 'moka', 'Una cafetera moka de aluminio en la mano', 'quillabamba', 'moka', 'la moka'],
  ['Espresso', 'Espresso', 'espresso-4', 'Una máquina de espresso sirve una taza', 'chanchamayo', 'espresso', 'la máquina'],
  ['En grano', 'Lo muelo yo', 'molino', 'Dos brazos giran la manivela de un molino de acero', 'moyobamba', 'molino', 'el molino']
];
const metodos = X => `<section class="me" aria-labelledby="me-t"><div class="me-c"><h2 id="me-t">¿En qué lo preparas?</h2><div class="me-l" role="tablist" aria-label="Método">${ME.map(([k, t], i) => `<button type="button" role="tab" id="me-${i}" aria-controls="me-p" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-me="${i}" aria-label="${t}"><span data-t="${t}">${t}</span></button>`).join('')}</div>
<div class="me-r" id="me-p" role="tabpanel" aria-live="polite" aria-labelledby="me-0"></div></div>
<div class="me-f">${ME.map(([, , f, a], i) => `<figure class="${i ? '' : 'on'}">${foto(f, '(min-width:900px) 46vw, 100vw', a)}</figure>`).join('')}</div></section>`;
const viveMetodos = (v, X) => {
  const s = X.$('.me', v); if (!s) return; const B = X.$$('[data-me]', s), F = X.$$('figure', s), r = X.$('.me-r', s); let z = 1;
  const pon = (i, nace) => {
    const [k, , , , c, e, et] = ME[i], m = T.MOLI[k], p = X.P[c]; B.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; }); r.setAttribute('aria-labelledby', 'me-' + i);
    F.forEach((g, j) => { if (j === i) { g.style.zIndex = ++z; g.classList.remove('on'); void g.offsetWidth; if (nace) g.style.transition = 'none'; g.classList.add('on'); if (nace) { void g.offsetWidth; g.style.transition = ''; } } else setTimeout(() => { if (B[j].getAttribute('aria-selected') !== 'true') g.classList.remove('on'); }, 800); });
    r.innerHTML = m ? `<p class="me-m">Molienda ${m[0].toLowerCase()}, ${m[1]}</p><p class="me-x">Receta para empezar: ${m[2]}.</p><div class="me-b"><a class="b" href="#/p/${c}?m=${k}">${p.n} molido para ${k === 'Prensa' ? 'prensa' : k.toLowerCase()}</a><a class="tx" href="#/p/${e}">Ver ${et}</a></div>` : `<p class="me-m">Te llega en grano</p><p class="me-x">Muele justo antes de prepararlo: 15 g, unas dos cucharadas, por taza de 250 ml.</p><div class="me-b"><a class="b" href="#/p/${c}?m=En%20grano">${p.n} en grano</a><a class="tx" href="#/p/${e}">Ver ${et}</a></div>`;
    if (!nace) r.animate?.([{ opacity: 0 }, { opacity: 1 }], 260);
    if (!nace) window.MESDE?.(m ? k : 'En grano', c);
  };
  B.forEach((b, i) => { b.onclick = () => b.getAttribute('aria-selected') !== 'true' && pon(i); b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const j = (i + d + B.length) % B.length; B[j].focus(); pon(j); }; });
  pon(0, 1); window.METODO = pon;
};
/* ---------- cuántas tazas: 15 g cada una ---------- */
const GR = 15, SUS = ['jaen', 'oxapampa', 'quillabamba', 'moyobamba', 'chanchamayo', 'casa', 'descafeinado'];
/* la mezcla de bolsas que alcanza para el mes y sale menos */
const cuenta = (X, n, id) => {
  const p = X.P[id], g = n * GR * 30, S = window.SUSCRIBE.precio, a = X.pre(p, X.col(p, '250')), k = X.pre(p, X.col(p, '1k')); let m = null;
  for (let b = 0; b <= Math.ceil(g / 1000); b++) { const c = Math.max(0, Math.ceil((g - b * 1000) / 250)), tot = b * S(k) + c * S(a); if (!m || tot < m.tot) m = { b, c, tot, ant: b * k + c * a, w: b * 1000 + c * 250 }; }
  return { ...m, g, n: m.b + m.c, l: [['1k', '1 kg', m.b], ['250', '250 g', m.c]].filter(x => x[2]), taza: m.tot / (m.w / GR) };
};
const PAL = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis'], bolsas = q => q.l.map(([, t, n], i) => `${PAL[n]}${i ? '' : n > 1 ? ' bolsas' : ' bolsa'} de ${t.replace(' ', '&nbsp;')}`).join(' y ').replace(/^./, x => x.toUpperCase());
T.bolsasMes = bolsas; T.cuentaCafe = cuenta;
const gr = g => g >= 1000 ? `${String(g / 1000).replace(/(\d)\.(\d+)/, '$1.$2')} kg` : `${g} g`;
const mes = X => `<section class="ms" id="mes" aria-labelledby="ms-t"><div class="ms-c"><h2 id="ms-t">¿Cuántas tazas toman al día en tu casa?</h2>
<div class="ms-v" role="radiogroup" aria-labelledby="ms-t">${[1, 2, 3, 4].map(n => `<button type="button" role="radio" aria-checked="false" data-tz="${n}" aria-label="${n === 1 ? 'Una taza' : n + ' tazas'} al día"><img src="at/taza-0.webp" alt="" width="440" height="507" loading="lazy"><img class="lle-t" src="at/taza-1.webp" alt="" width="440" height="507" loading="lazy"></button>`).join('')}</div>
<p class="ms-d"></p>
<div class="ms-o"><label>Café<select data-mc>${SUS.map(i => `<option value="${i}">${X.P[i].n}</option>`).join('')}</select></label><label>Molienda<select data-mm>${X.P.jaen.tallas.map(t => `<option value="${t}">${t === 'En grano' ? t : 'Para ' + t.toLowerCase()}</option>`).join('')}</select></label></div>
<div class="ms-r"><p class="ms-p" aria-live="polite"></p><button type="button" class="b" data-mb>Recibirlo cada mes</button></div><p class="ms-n">Se cobra con tarjeta en cada envío. Para pausar o cancelar, escríbenos.</p></div>
<div class="ms-f" aria-hidden="true"></div></section>`;
const viveMes = (v, X) => {
  const s = X.$('.ms', v); if (!s) return; const B = X.$$('[data-tz]', s), c = X.$('[data-mc]', s), m = X.$('[data-mm]', s), f = X.$('.ms-f', s); let n = 2, ult = '';
  const pinta = nace => {
    const q = cuenta(X, n, c.value), p = X.P[c.value]; B.forEach((b, i) => { b.setAttribute('aria-checked', i + 1 === n); b.tabIndex = i + 1 === n ? 0 : -1; b.classList.toggle('on', i < n); b.style.setProperty('--r', `${i * 90}ms`); });
    X.$('.ms-d', s).innerHTML = `<b>${n === 1 ? 'Una taza' : PAL[n][0].toUpperCase() + PAL[n].slice(1) + ' tazas'} al día</b> son ${gr(q.g)} de café al mes.`;
    X.$('.ms-p', s).innerHTML = `<b>${bolsas(q)}</b><span><strong>${X.sol(q.tot)}</strong><s>${X.sol(q.ant)}</s></span><small>Cada taza te sale a S/&nbsp;${q.taza.toFixed(2)}</small>`;
    const F = q.l.flatMap(([k, , m]) => Array(m).fill(X.col(p, k).fotos[0])), k = F.join(); if (k !== ult) { ult = k; f.dataset.n = F.length; f.innerHTML = F.map(x => foto(x, '(min-width:900px) 32vw, 78vw', '')).join(''); if (!nace) X.$$('img', f).forEach((i, j) => i.animate?.([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: j * 50, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); }
  };
  B.forEach((b, i) => { b.onclick = () => { n = i + 1; pinta(); }; b.onkeydown = e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); n = (n - 1 + d + 4) % 4 + 1; pinta(); B[n - 1].focus(); }; });
  let mano = 0; c.onchange = m.onchange = () => { mano = 1; pinta(); }; pinta(1);
  /* lo que eligió arriba («Moka») pasa al pedido del mes, salvo que ya lo haya cambiado a mano */
  window.MESDE = (k, id) => { if (mano) return; if ([...m.options].some(o => o.value === k)) m.value = k; if ([...c.options].some(o => o.value === id)) c.value = id; pinta(1); };
  X.$('[data-mb]', s).onclick = async () => { const q = cuenta(X, n, c.value), id = c.value, t = m.value, im = X.$('img', f); for (const [i, [k, , u]] of q.l.entries()) await X.agrega(id, k, t, u, i ? null : im, i < q.l.length - 1, 1); };
  window.TAZAS = k => { n = k; pinta(); };
};
/* ---------- la semana: cuándo se tuesta y cuándo sale lo que pides hoy ---------- */
const semana = X => {
  const h = new Date(), s = T.sale(h), t = new Date(s); t.setDate(s.getDate() - 1); const l = new Date(s); do l.setDate(l.getDate() + 1); while (X.cerrado(l)); const dia = d => d.toLocaleDateString('es-PE', { weekday: 'long' }), M = x => x[0].toUpperCase() + x.slice(1);
  const L = [[h, 'Lo pides', .16], [t, 'Lo tostamos', .5], [s, 'Sale a tu casa', .8], [l, 'Llega en Lima', 1]];
  return `<section class="se" aria-labelledby="se-t"><div class="se-f"><img src="img/granos-g.webp" srcset="img/granos-m.webp 760w, img/granos-g.webp 1400w" sizes="(min-width:900px) 42vw, 100vw" alt="Granos de café recién tostados entre dos manos" width="1400" height="1750" loading="lazy"></div><div class="se-c"><h2 id="se-t">Hoy es ${dia(h)}. Tu café sale el ${dia(s)}.</h2><p>Tostamos una vez por semana y solo lo que ya está pedido. Por eso llega con días de tostado y no con meses.</p><ol class="se-l">${L.map(([d, x, n], i) => `<li style="--n:${n}"><span class="se-d">${i ? M(dia(d)) : 'Hoy'}</span><b>${d.getDate()}</b><i></i><span class="se-x">${x}</span></li>`).join('')}</ol></div></section>`; };
T.inicio = X => ({ t: '', html: PORTADA.html(X) + `<section class="ga" id="cafes" aria-labelledby="ga-t"><canvas class="ga-o" aria-hidden="true"></canvas><div class="ga-c"><header class="sec-h"><h2 id="ga-t">Siete cafés y un paquete para probar</h2><a href="#/c/cafe">Ver todo el café</a></header><p class="ga-p">Las letras se llenan según el tueste: mientras más arriba llega el café, más oscuro.</p>${X.rejilla(vars(X, ['jaen', 'oxapampa', 'quillabamba', 'moyobamba', 'chanchamayo', 'casa', 'descafeinado', 'pack']), { tam: '(min-width:1000px) 24vw, 50vw', sinMu: 1 })}</div></section>
<div class="ca">${metodos(X)}${mes(X)}${semana(X)}
<section class="sec eq"><header class="sec-h"><h2>Lo que usamos para prepararlo</h2><a href="#/c/equipo">Ver todo el equipo</a></header>${X.rejilla(vars(X, ['prensa', 'jarra', 'moka', 'molino', 'cisne', 'espresso', 'cafetera', 'tazas']), { tam: '(min-width:1000px) 24vw, 50vw', sinMu: 1 })}</section>
<section class="el"><div class="el-f"><img src="img/banca-g.webp" srcset="img/banca-m.webp 900w, img/banca-g.webp 1800w" sizes="(min-width:900px) 60vw, 100vw" alt="Una bolsa de Sobremesa y una taza de café sobre una banca de madera al sol" width="1800" height="1200" loading="lazy"></div><div class="el-c"><h2>¿No sabes cuál pedir? Pregúntale a Lucía.</h2><p>Es nuestra asesora digital. Conoce cada café, te dice cuánto pedir, qué molienda te toca y cuándo llega. Si quieres, te arma el pedido.</p><ul class="el-l">${PIDE.map(([t, k]) => `<li><button data-asesor="${k}" data-as-di="${t}">${t}</button></li>`).join('')}</ul></div></section>
${X.beneficios()}${X.boletin()}</div>`, vive(v) { PORTADA.vive(v, X); viveMetodos(v, X); viveMes(v, X); } });
/* la ficha: las fotos en fila en el teléfono y de a dos en la computadora */
T.galeria = (p, c) => { const X = window.X, l = c.fotos, n = `${p.n}${c.n ? ', ' + c.n.toLowerCase() : ''}`; return `<div class="gal${l.length === 1 ? ' sola' : ''}"><div class="gal-p">${l.map((f, i) => `<figure>${X.foto(f, '(min-width:900px) 58vw, 100vw', i ? `${n}, foto ${i + 1}` : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`).join('')}</div>${l.length > 1 ? `<div class="gal-n" aria-hidden="true">${l.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>` : ''}</div>`; };
const vp = T.viveP; T.viveP = (p, c, v, X) => {
  vp?.(p, c, v, X);
  const t = location.hash.match(/[?&]m=([^&]+)/); if (t) { const q = decodeURIComponent(t[1]); [...v.querySelectorAll('.ta [data-ta]')].find(b => b.dataset.ta === q)?.click(); }
};
T.alTalla = () => window.SUSCRIBE.pinta?.();
T.vuela = async (desde, _, X) => {
  const b = X.$('[data-bolsa]').getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2; X.$('.cab').classList.remove('fuera'); if (!desde) return; const r = desde.getBoundingClientRect(), src = desde.currentSrc || desde.src; if (!r.width || !src || r.bottom < 0 || r.top > innerHeight) return;
  const w = Math.min(r.width, 420), a = w * 1.1, x = r.left + (r.width - w) / 2, y = Math.max(-40, Math.min(r.top + (r.height - a) / 2, innerHeight - a * .6)), m = new Image(); m.src = src; m.alt = ''; m.className = 'vuelo vf'; m.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${a}px`; D.body.append(m); const dx = bx - x - w / 2, dy = by - y - a / 2;
  await (m.animate?.([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .22}px,${dy * .12 - 26}px) scale(.82)`, opacity: 1, offset: .32 }, { transform: `translate(${dx}px,${dy}px) scale(${26 / w})`, opacity: .4 }], { duration: 760, easing: 'cubic-bezier(.5,0,.3,1)' }).finished.catch(() => {}) ?? 0); m.remove();
};
T.graciasH = u => { const X = window.X, l = [...new Map(u.l.map(i => [i.id + i.c, i])).values()].slice(0, 4); return `<div class="gr-f gr-${l.length}">${l.map(i => { const p = X.P[i.id], c = X.col(p, i.c); return `<figure>${foto(c.fotos[0], '(min-width:900px) 24vw, 46vw', p.n, '')}</figure>`; }).join('')}</div>`; };
})();
