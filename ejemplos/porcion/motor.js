/* motor.js: tienda completa en una pagina (inicio, coleccion, producto, bolsa, busqueda, favoritos y pago de ejemplo) */
(() => {
'use strict';
const T = window.TIENDA, D = document, R = D.documentElement;
const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
const quieto = /[?&]quieto=1/.test(location.search), tactil = matchMedia('(hover: none)').matches;
const sol = n => 'S/ ' + n.toLocaleString('en-US', Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t;
const sinT = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const espera = ms => new Promise(r => setTimeout(r, ms));

/* ---------- memoria del navegador (si no deja, vive solo en la pagina) ---------- */
const K = 'tienda-' + T.id + '-', mem = {};
const lee = k => { try { return JSON.parse(localStorage.getItem(K + k)); } catch { return mem[k] ?? null; } };
const guarda = (k, v) => { mem[k] = v; try { localStorage.setItem(K + k, JSON.stringify(v)); } catch {} };

/* ---------- catalogo ---------- */
const P = new Proxy(Object.fromEntries(T.productos.map(p => [p.id, p])), { get: (o, k) => o[k] || (typeof k === 'string' ? T.crea?.(k) : undefined) });   // T.crea: productos que se arman al vuelo
const col = (p, k) => p.colores.find(c => c.k === k) || p.crea?.(k) || p.colores[0];
const pre = (p, c, t) => (t && (c.tp || p.tp)?.[t]) || c.precio || p.precio, ant = (p, c) => c.antes ?? p.antes;   // p.tp: precio por tamaño
const agotada = (c, t) => (c.sin || []).includes(t);
const variantes = () => T.productos.flatMap(p => p.colores.map(c => [p, c]));
const nombre = (p, c) => p.n + (c.n && p.colores.length > 1 && !T.sinColor ? ' ' + (T.mayus ? c.n : c.n.replace(/^[A-ZÁÉÍÓÚÑ](?=[a-záéíóúñ])/, m => m.toLowerCase())) : '');
const url = (p, c) => `#/p/${p.id}/${c.k}`;
const foto = (n, tam, alt, ex = '') => T.fotoDe?.(n, tam, alt, ex) || (n.endsWith('!') ? `<img src="img/${n.slice(0, -1)}.webp" alt="${esc(alt)}" draggable="false" ${ex}>` : `<img src="img/${n}-m.webp" srcset="img/${n}-m.webp 640w, img/${n}-g.webp 1000w" sizes="${tam}" alt="${esc(alt)}" draggable="false" ${ex}>`);   // T.fotoDe: fotos que se componen al vuelo

const ICO = {
  buscar: '<path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.3 15.3 20 20"/>', bolsa: '<path d="M5 8h14l1 12.5H4L5 8Z"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>', fav: '<path d="M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20Z"/>',
  menu: '<path d="M3.5 8h17M3.5 16h17"/>', x: '<path d="m5.5 5.5 13 13m0-13-13 13"/>', mas: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>', ok: '<path d="m4.5 12.5 5 5 10-11"/>', izq: '<path d="m14.5 5-7 7 7 7"/>', der: '<path d="m9.5 5 7 7-7 7"/>', abajo: '<path d="m5 9.5 7 7 7-7"/>',
  camion: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3.500 3.500v3h-7.500z"/><circle cx="7" cy="17.500" r="1.900"/><circle cx="17" cy="17.500" r="1.900"/>', cambio: '<path d="M4 9.500h14l-3.500-3.500M20 14.500H6l3.500 3.500"/>', escudo: '<path d="M12 3.500 19.500 6v6c0 4.500-3.200 7.300-7.500 8.700C7.700 19.300 4.500 16.500 4.500 12V6L12 3.500Z"/><path d="m8.800 12 2.300 2.300 4.200-4.500"/>', chat: '<path d="M4 5h16v11.500h-8.500L7 20v-3.500H4V5Z"/>', filtro: '<path d="M4 7h16M7 12h10M10 17h4"/>', regla: '<path d="M3 15.500 15.500 3 21 8.500 8.500 21 3 15.500ZM7 11.500l2 2M10 8.500l2 2M13 5.500l2 2"/>', gota: '<path d="M12 3.500c3 3.900 5.500 6.800 5.500 10.200a5.500 5.500 0 0 1-11 0C6.500 10.300 9 7.400 12 3.500Z"/><path d="M9.300 14.200a2.800 2.800 0 0 0 2.300 2.600"/>', libro: '<path d="M12 7c-2.4-1.7-5.4-2-8-1.2v12.6c2.6-.8 5.6-.5 8 1.2 2.4-1.7 5.4-2 8-1.2V5.8C17.4 5 14.4 5.3 12 7Zm0 0v12.6"/>', estrella: '<path d="m12 3.500 2.600 5.500 6 .800-4.400 4.200 1.100 6-5.300-2.900L6.700 20l1.100-6L3.400 9.800l6-.800L12 3.500Z"/>'
};
const ico = (k, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const estrellas = n => `<span class="estr" role="img" aria-label="${n} de 5 estrellas"><i style="width:${n * 20}%"></i></span>`;

/* ---------- estado ---------- */
const E = { bolsa: (lee('bolsa') || []).filter(i => P[i.id]), fav: new Set(lee('fav') || []), distrito: lee('distrito') || T.distritos[0][0] };
const cuenta = () => E.bolsa.reduce((s, i) => s + i.n, 0), preL = i => { const v = pre(P[i.id], col(P[i.id], i.c), i.t); return i.s && T.sus ? T.sus.precio(v) : v; }, subtotal = () => E.bolsa.reduce((s, i) => s + preL(i) * i.n, 0);   // i.s: suscripcion cada i.s meses
const FER = ['01-01', '05-01', '06-07', '06-29', '07-23', '07-28', '07-29', '08-06', '08-30', '10-08', '11-01', '12-08', '12-09', '12-25'], cerrado = d => !d.getDay() || FER.includes(String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'));
function llega(dias) { const d = T.sale ? T.sale() : new Date(); while (dias > 0) { d.setDate(d.getDate() + 1); if (!cerrado(d)) dias--; } return d.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''); }
const dias = () => (T.distritos.find(d => d[0] === E.distrito) || T.distritos[0])[1];

/* ---------- vida de cada vista: lo que se prende se apaga al salir ---------- */
let apaga = [];
const alSalir = f => apaga.push(f);
function cuadro(f) { let id, t0 = performance.now(); const g = t => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; f(t, dt); id = requestAnimationFrame(g); }; id = requestAnimationFrame(g); alSalir(() => cancelAnimationFrame(id)); }
function oye(el, ev, f, o) { el.addEventListener(ev, f, o); alSalir(() => el.removeEventListener(ev, f, o)); }
function alVer(els, f, o = { threshold: .18, rootMargin: '0px 0px -6% 0px' }) { const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); f(e.target); } }), o); [].concat(els).forEach(e => e && io.observe(e)); alSalir(() => io.disconnect()); }
function aLaVista(el, f, m) { const io = new IntersectionObserver(l => f(l[l.length - 1].isIntersecting), m ? { rootMargin: m } : { threshold: .25 }); io.observe(el); alSalir(() => io.disconnect()); }
const avance = el => { const r = el.getBoundingClientRect(), t = r.height - innerHeight; return t > 0 ? lim(-r.top / t) : 0; };

/* ---------- piezas ---------- */
const precioH = (p, c, t) => { const a = ant(p, c), v = p.tp && !t ? Math.min(...Object.values(c.tp || p.tp)) : pre(p, c, t); return `<span class="pr">${p.tp && !t ? '<small>Desde</small> ' : ''}${a ? `<b class="of">${sol(v)}</b> <s>${sol(a)}</s>` : sol(v)}</span>`; };
const mu = (p, c, act) => T.sinColor || p.colores.length < 2 ? '' : `<div class="mu" role="group" aria-label="${T.muT || 'Colores'}">${p.colores.map(x => `<a class="mu-p${x === c ? ' on' : ''}" style="--c:${x.hex}" href="${url(p, x)}" data-mu="${x.k}" aria-label="${esc(x.n)}"${x === c ? ' aria-current="true"' : ''}>${T.muestra ? T.muestra(p, x) : ''}</a>`).join('')}</div>`;
function tarjeta(p, c, o = {}) {
  const f = c.fotos, a = ant(p, c), et = c.et || p.et || (a ? '-' + Math.round((1 - pre(p, c) / a) * 100) + ' %' : '');
  return `<article class="tj${T.recorte ? ' rec' : ''}" data-id="${p.id}" data-c="${c.k}">
    <a class="tj-f${T.dentroF ? ' pop' : ''}" href="${url(p, c)}" aria-label="${esc(nombre(p, c))}" style="--tono:${c.tono || c.hex || '#ddd'}">${foto(f[0], o.tam || '(min-width:1100px) 25vw, (min-width:700px) 33vw, 50vw', nombre(p, c), `loading="${o.ya ? 'eager' : 'lazy'}" class="f1"`)}${T.dentroF ? T.dentroF(p, c) : f[1] && !tactil ? foto(f[1], '25vw', '', 'loading="lazy" class="f2" aria-hidden="true"') : ''}</a>
    ${et ? `<span class="et">${esc(et)}</span>` : ''}
    <button class="tj-fav" data-fav="${p.id}/${c.k}" aria-pressed="${E.fav.has(p.id + '/' + c.k)}" aria-label="Guardar en favoritos">${ico('fav')}</button>
    <button class="tj-mas" data-rapida="${p.id}/${c.k}" aria-label="Agregar ${esc(nombre(p, c))}">${ico('mas')}</button>
    <div class="tj-t">${T.sobre ? T.sobre(p, c) : ''}<h3><a href="${url(p, c)}">${esc(T.nombreCorto ? T.nombreCorto(p, c) : p.n)}</a></h3>${T.bajo ? T.bajo(p, c) : ''}${precioH(p, c)}${o.sinMu ? '' : mu(p, c)}</div></article>`;
}
const rejilla = (l, o) => `<div class="rej">${l.map(([p, c]) => tarjeta(p, c, o)).join('')}</div>`;
const carrusel = (l, o) => `<div class="carr"><div class="carr-p" tabindex="0">${l.map(([p, c]) => tarjeta(p, c, { ...o, tam: '(min-width:1100px) 24vw, (min-width:700px) 34vw, 68vw' })).join('')}</div><div class="carr-b"><button data-carr="-1" aria-label="Anterior">${ico('izq')}</button><button data-carr="1" aria-label="Siguiente">${ico('der')}</button></div></div>`;
const beneficios = () => `<section class="bene"><ul>${T.beneficios.map(b => `<li>${ico(b[0])}<div><b>${b[1]}</b><span>${b[2]}</span></div></li>`).join('')}</ul></section>`;
const boletin = () => `<section class="bol"><div><h2>${T.boletin[0]}</h2><p>${T.boletin[1]}</p></div><form data-bol novalidate><label class="sr" for="bol">Tu correo</label><input id="bol" type="email" autocomplete="off" placeholder="tucorreo@ejemplo.pe"><button class="b">${T.boletin[2] || 'Avísenme'}</button><p class="bol-ok" role="status"></p></form></section>`;

/* ---------- armazon: cabecera, menu, bolsa, busqueda, pie ---------- */
function armazon() {
  D.body.insertAdjacentHTML('afterbegin', `
  <a class="salta" href="#app">Ir al contenido</a>
  <div class="aviso"><div class="aviso-p">${T.avisos.map((a, i) => `<p class="${i ? '' : 'on'}">${a}</p>`).join('')}</div></div>
  <header class="cab${T.cabSobre && /^#?\/?$/.test(location.hash) ? ' sobre' : ''}"><button class="cab-m" data-menu aria-label="Abrir el menú">${ico('menu')}</button>
    <a class="logo" href="#/" aria-label="${T.nombre}, inicio">${T.logo || T.nombre}</a>
    <nav class="cab-n" aria-label="Principal">${T.menu.map(m => `<a href="${m[1]}">${m[0]}</a>`).join('')}</nav>
    <div class="cab-i">${T.asesorB || ''}<button data-busca aria-label="Buscar">${ico('buscar')}<span>Buscar</span></button><a class="cab-f" href="#/favoritos" aria-label="Favoritos">${ico('fav')}<em data-nfav></em></a><button data-bolsa aria-label="Abrir ${T.bolN?.[0] || 'la bolsa'}" class="cab-b">${ico('bolsa')}<em data-nb>0</em></button></div></header>`);
  D.body.insertAdjacentHTML('beforeend', `
  <footer class="pie">${T.pieArriba || ''}<div class="pie-c">
      <div class="pie-l"><a class="logo" href="#/">${T.logo || T.nombre}</a><p>${T.lema}</p></div>
      <nav aria-label="Comprar"><h2>Comprar</h2>${T.menu.map(m => `<a href="${m[1]}">${m[0]}</a>`).join('')}</nav>
      <nav aria-label="Ayuda"><h2>Ayuda</h2><a href="#/i/envios">Envíos</a><a href="#/i/cambios">Cambios y devoluciones</a>${T.sus ? '<a href="#/i/suscripcion">' + (T.susT || 'Suscripción') + '</a>' : ''}${T.guia ? `<a href="#/i/guia">${T.guia.t}</a>` : ''}<a href="#/i/contacto">Contacto</a></nav>
      <nav aria-label="${T.nombre}"><h2>${T.nombre}</h2><a href="#/i/nosotros">Nosotros</a><a href="#/i/terminos">Términos y privacidad</a><a class="lib" href="#/i/reclamos">${ico('libro')} Libro de Reclamaciones</a></nav>
    </div><div class="pie-b"><p>Paga con Yape, Plin, tarjeta o contra entrega</p><p>${T.pieNota || T.nombre + ' es una tienda de ejemplo hecha por Pixel. Productos, precios y opiniones son inventados: aquí no se vende ni se cobra nada.'}</p></div></footer>
  <div class="velo" data-cierra></div>
  <aside class="caj men" id="menu" aria-label="Menú" inert><header><span class="logo">${T.logo || T.nombre}</span><button data-cierra aria-label="Cerrar">${ico('x')}</button></header><nav>${T.menu.map((m, i) => `<a href="${m[1]}" style="--i:${i}">${m[0]}${m[2] ? foto(m[2], '80px', '', 'loading="lazy"') : ''}</a>`).join('')}</nav><div class="men-p"><a href="#/favoritos">${ico('fav')} Favoritos</a><a href="#/i/envios">${ico('camion')} Envíos</a>${T.asesorM || `<a href="#/i/contacto">${ico('chat')} Contacto</a>`}</div></aside>
  <aside class="caj bol-c" id="bolsa" aria-label="Tu ${T.bolN?.[1] || 'bolsa'}" inert></aside>
  <aside class="hoja" id="hoja" aria-label="Opciones" inert></aside>
  <div class="bus" id="busca" role="dialog" aria-label="Buscar" inert><div class="bus-i"><form data-fb><label class="sr" for="q">Buscar</label>${ico('buscar')}<input id="q" type="search" placeholder="${T.buscaTexto}" autocomplete="off" enterkeyhint="search"><button type="button" data-cierra aria-label="Cerrar">${ico('x')}</button></form><div class="bus-r"></div></div></div>
  <div class="tos" role="status"></div>`);
  let k = 0; const A = $$('.aviso p'); if (A.length > 1) setInterval(() => { A[k].classList.remove('on'); A[k].classList.add('ya'); const v = A[k]; setTimeout(() => v.classList.remove('ya'), 700); k = (k + 1) % A.length; A[k].classList.add('on'); }, 4200);
}
let abierto = null, devuelve = null;
function abre(id) { if (abierto) cierra(); D.dispatchEvent(new Event('caja')); const c = $('#' + id); abierto = c; devuelve = D.activeElement; c.inert = false; c.classList.add('on'); R.classList.add('fijo'); $('.velo').classList.add('on'); X.lenis?.stop(); if (id === 'busca') { $('#q').value = ''; hallar(''); setTimeout(() => $('#q').focus({ preventScroll: true }), 60); } else setTimeout(() => c.querySelector('button, a')?.focus({ preventScroll: true }), 60); }
function cierra() { if (!abierto) return; abierto.classList.remove('on'); abierto.inert = true; abierto = null; R.classList.remove('fijo'); $('.velo').classList.remove('on'); X.lenis?.start(); devuelve?.focus?.({ preventScroll: true }); }

/* ---------- bolsa ---------- */
function bolsaH() {
  const s = subtotal(), f = T.envioGratis - s, h = $('#bolsa'), fis = E.bolsa.some(i => !P[i.id].sinEnvio);
  const dent = E.bolsa.map(i => P[i.id]), sug = T.sugiereB && dent.length ? T.sugiereB(E.bolsa).map(id => [P[id], P[id].colores[0]]) : variantes().filter(([p]) => !dent.includes(p) && (T.sugiere ? T.sugiere.includes(p.id) : 1)).filter(([p], j, a) => a.findIndex(q => q[0] === p) === j).sort((a, b) => T.sugiere ? T.sugiere.indexOf(a[0].id) - T.sugiere.indexOf(b[0].id) : 0).slice(0, 2);
  h.innerHTML = `<header><h2>Tu ${T.bolN?.[1] || 'bolsa'} <span>${cuenta()}</span></h2><button data-cierra aria-label="Cerrar">${ico('x')}</button></header>
  ${E.bolsa.length ? `<div class="gra"${fis ? '' : ' hidden'}><p>${f > 0 ? `Te faltan <b>${sol(f)}</b> para el envío gratis${T.gratisEn ?? ' en Lima'}` : '<b>Tienes envío gratis</b>' + (T.gratisEn ?? ' en Lima')}</p><div class="gra-b"><i style="transform:scaleX(${lim(s / T.envioGratis)})"></i></div></div>
  <div class="bl-s">${T.bolsaH ? T.bolsaH(E.bolsa, X) : ''}<ul class="bl">${E.bolsa.map((i, j) => { const p = P[i.id], c = col(p, i.c); return `<li><a href="${url(p, c)}">${foto(T.fotoL?.(i) || c.fotos[0], '110px', nombre(p, c))}</a><div><h3><a href="${url(p, c)}">${esc(p.n)}</a></h3><p>${[!T.sinColor && p.colores.length > 1 && c.n, T.tallaL ? T.tallaL(i) : i.t && (T.tallaCorta || 'Talla') + ' ' + (T.tallaB?.(i) ?? i.t)].filter(Boolean).map((q, k) => k && T.tallaL ? q[0].toLowerCase() + q.slice(1) : q).join(', ')}</p>${T.sus ? T.sus.enBolsa(i, j) : ''}<div class="can"${p.uno ? ' hidden' : ''}><button data-n="${j},-1" aria-label="Quitar uno">${ico('menos')}</button><span>${i.n}</span><button data-n="${j},1" aria-label="Agregar uno">${ico('mas')}</button></div></div><div class="bl-p"><b>${sol(preL(i) * i.n)}</b><button data-q="${j}">Quitar</button></div></li>`; }).join('')}</ul>
  ${sug.length ? `<div class="sug"><h3>${T.sugiereB && dent.length ? 'Para acompañar' : T.sugiereT || 'También te puede servir'}</h3>${sug.map(([p, c]) => `<div><a href="${url(p, c)}">${foto(c.fotos[0], '70px', nombre(p, c))}</a><p>${esc(p.n)}<br><b>${sol(pre(p, c))}</b></p><button class="b b2" data-rapida="${p.id}/${c.k}">Agregar</button></div>`).join('')}</div>` : ''}</div>
  <footer><p><span>Subtotal</span><b data-sub>${sol(s)}</b></p><small>${fis ? T.gratisEn === '' && s >= T.envioGratis ? 'El envío va gratis.' : 'El envío se calcula al pagar.' : T.sinEnvioT + '.'}${T.sus ? T.sus.luego(E.bolsa, 1) : ''}</small><a class="b" href="#/pagar">Ir a pagar</a></footer>`
  : `<div class="vac">${ico('bolsa')}<p>Tu ${T.bolN?.[1] || 'bolsa'} está ${T.bolN?.[2] || 'vacía'}.</p><a class="b" href="#/c/${T.primera}">${T.vaciaBoton || 'Ver productos'}</a></div>`}`;
}
function cuentas() { T.taza?.(window.X); $$('[data-nb]').forEach(e => { const n = cuenta(); if (e.textContent != n) { e.textContent = n; e.classList.toggle('hay', n > 0); e.animate?.([{ transform: 'scale(.4)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' }); } }); $$('[data-nfav]').forEach(e => { e.textContent = E.fav.size || ''; e.classList.toggle('hay', E.fav.size > 0); }); }
function cambia() { guarda('bolsa', E.bolsa); guarda('fav', [...E.fav]); cuentas(); bolsaH(); }
async function agrega(id, c, t, n = 1, desde, calla, s = 0) {
  t = T.tallaDe?.(P[id], t) ?? t; s = s || T.sus?.de?.(id, t) || 0; if (P[id].uno) { E.bolsa = E.bolsa.filter(i => i.id !== id); n = 1; } T.alAgregar?.(id, c, t, E, X);                                                                        // la molienda viaja con el tamaño
  const y = E.bolsa.find(i => i.id === id && i.c === c && i.t === t && (i.s || 0) === s); y ? y.n += n : E.bolsa.unshift({ id, c, t, n, ...(s && { s }) });
  if (calla) return cambia(); if (desde && !quieto) await (T.vuela ? T.vuela(desde, { id, c, t, n }, X) : vuela(desde)); cambia(); if (abierto?.id !== 'bolsa') abre('bolsa');
}
async function vuela(im) {
  const a = im.getBoundingClientRect(), b = $('[data-bolsa]').getBoundingClientRect(); if (!a.width) return;
  $('.cab').classList.remove('fuera'); const v = im.cloneNode(); v.removeAttribute('sizes'); v.className = 'vuelo'; v.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; D.body.append(v);
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2, s = 26 / a.width;
  await v.animate([{ transform: 'none', borderRadius: '0', opacity: 1 }, { transform: `translate(${dx * .35}px,${dy * .1 - 30}px) scale(.42) rotate(-5deg)`, borderRadius: '14px', opacity: 1, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(${s}) rotate(4deg)`, borderRadius: '50%', opacity: .5 }], { duration: 720, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.catch(() => {}); v.remove();
}
let tt; const avisa = m => { const t = $('.tos'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };

/* ---------- hoja rapida: elegir talla sin salir de donde estas ---------- */
function rapida(ref) {
  const [id, k] = ref.split('/'), p = P[id], c = col(p, k); if (!p.tallas || p.tallas.length === 1) return agrega(id, c.k, p.tallas ? p.tallas[0] : '', 1, $(`.tj[data-id="${id}"][data-c="${c.k}"] .f1`));
  $('#hoja').innerHTML = `<header><h2>${(typeof T.eligeTalla === 'function' ? T.eligeTalla(p) : T.eligeTalla) || 'Elige tu talla'}</h2><button data-cierra aria-label="Cerrar">${ico('x')}</button></header><div class="ra">${foto(c.fotos[0], '120px', nombre(p, c), 'class="ra-f"')}<div><h3>${esc(nombre(p, c))}</h3>${precioH(p, c)}<div class="ta">${p.tallas.map(t => `<button data-ra="${id}/${c.k}/${t}" ${agotada(c, t) ? 'disabled aria-label="' + t + ', agotada"' : ''}>${t}${p.tp ? `<small>${sol((c.tp || p.tp)[t] ?? p.tp[t])}</small>` : ''}</button>`).join('')}</div><a href="${url(p, c)}">Ver el producto</a></div></div>`; abre('hoja');
}

/* ---------- busqueda ---------- */
/* busca por palabras: todas, desde el inicio de cada una. Si nada las tiene todas, sale lo más parecido y se dice */
function hallar(q) {
  const r = $('.bus-r'), chi = `<div class="chi">${T.buscados.map(b => `<button data-qq="${esc(b)}">${b}</button>`).join('')}</div>`, NO = /^(de|del|con|para|por|el|la|los|las|un|una|unos|unas|y|en|mi|algo|que)$/;
  const une = t => { const x = sinT(t).replace(/\bbodies\b/g, 'body').replace(/(^|[^a-z0-9])sin ([a-z]{3,})/g, '$1sin$2').replace(/(^|[^a-z0-9])(2|dos|3|tres) (cuerpos|plazas)/g, (_, a, n) => a + (/2|dos/.test(n) ? 'dos' : 'tres') + 'cuerpos'); return T.une ? T.une(x) : x; };                                  // «sin carne» es una palabra: «carne» no la trae
  const raiz = w => w.length < 3 ? w : w.replace(/(.{3}[lnrdzj])es$/, '$1').replace(/s$/, '').replace(/^(negr|roj|blanc|amarill|morad|dorad|platead)[ao]$/, '$1').replace(/^rosad[ao]$/, 'rosa');
  let s = une(q.trim().replace(/[¿?¡!«»"]/g, ' ').replace(/(^|\s)ñ(?=\s|$)/gi, '$1enie')).split(/\s+/).filter(w => w && !NO.test(w)).map(raiz);
  if (!s.length) { r.innerHTML = `<h2>Lo más buscado</h2>${chi}`; return; }
  const rx = {}, R = (w, m) => rx[w + m] ||= new RegExp((m === 1 && w.length > 3 ? '' : '(^|[^a-z0-9])') + w.replace(/[^a-z0-9]/g, '\\$&') + (/^([a-z]|\d+)$/.test(w) ? '([^a-z0-9]|$)' : m === 2 ? '(s|es|[ao]s?)?([^a-z0-9]|$)' : ''));
  const L = variantes().map(([p, c]) => {
    const dos = /, | y /, F = T.facetas.filter(f => !/^(precio|kc|pared)$/.test(f.k)).map(f => [f.k === 'talla' ? 'Talla' : '', ...(f.de(p, c) || [])].join(' ')), K = (p.cat || []).map(k => T.categorias[k]?.t || '');
    const suyo = [c.n, c.fam, ...(T.palabras ? [T.palabras(p, c)] : F.filter(t => !dos.test(t))), T.tambien?.(p, c)].filter(Boolean).join(' , '), base = [p.n, p.alias, T.apodo?.[p.id], p.tipo, suyo, p.busca, ...(T.palabras ? [] : K.filter(t => !dos.test(t)))].filter(Boolean).join(' , ');
    return [p, c, une(base), une(suyo), une([base, ...K, ...F].join(' , '))];                                // «Platos y juguetes»: un plato no es un juguete; esa categoría solo cuenta si nada más tiene la palabra
  });
  const son = (m, k) => L.filter(x => s.every(w => R(w, m).test(x[k]))), halla = () => [[0, 2], [0, 4], [1, 2]].reduce((a, [m, k]) => a.length ? a : son(m, k), []);
  let h = halla(), casi = 0;
  if (!h.length && s.length > 1 && (s[s.length - 1].length < 3 || /^(par|uno)$/.test(s[s.length - 1]))) { const u = s[s.length - 1]; casi = L.some(x => R(u, 0).test(x[2])) ? 0 : 1; s = s.slice(0, -1); h = halla(); }                // la última palabra se está escribiendo
  if (!h.length && s.length > 1) { const k = x => s.reduce((a, w, i) => a + (R(w, 0).test(x[2]) ? i ? 1 : 1.5 : 0), 0), m = Math.max(...L.map(k)); if (m) { h = L.filter(x => k(x) === m); casi = 1; } }
  const dice = s.map(w => new Set(L.filter(x => R(w, 0).test(x[3])).map(x => x[0]))), solo = h.filter(([p, , , t]) => s.every((w, i) => !dice[i].has(p) || R(w, 0).test(t) || R(w, 0).test(sinT(p.n))));
  if (solo.length) h = solo;                                                                                                   // «proteína de chocolate»: si un sabor o un color lo dice, sus hermanos no salen
  const rz = t => une(t).split(/\s+/).filter(w => w && !NO.test(w)).map(raiz).join(' '), Q = rz(q.trim().replace(/^(par|juego|set|kit) (de )?/i, '')), va = ([p, c]) => { const n = une(p.n).replace(/^(par|juego|set|kit) (de )?/, ''), nu = n.split(/ (?:de|del|con|para|sin|en) /)[0], a = sinT((p.alias || '') + ' ' + (T.apodo?.[p.id] || '')), t = sinT(p.tipo || ''), f = sinT(T.tema?.(p, c) || ''), o = sinT(c.n || ''), v = (x, w, e, i) => x ? R(w, 2).test(x) ? e : R(w, 0).test(x) ? i : 0 : 0; return s.reduce((m, w) => m + Math.max(v(nu, w, 8, 5), v(n, w, 5, 3)) + v(a, w, 6, 3) + v(t, w, 6, 3) + v(f, w, 2, 1) + v(o, w, 2, 1), (R(s[0], 2).test(n.split(' ')[0]) ? 3 : 0) + (rz(n) === Q ? 20 : Q.startsWith(rz(n)) ? 14 : 0)); };
  h = h.map(x => [x, va(x)]).sort((a, b) => b[1] - a[1]).map(x => [x[0][0], x[0][1]]);
  if (T.una) h = h.filter(([p], i) => h.findIndex(x => x[0] === p) === i);
  const d = esc(q.trim()); let i = 0;
  r.innerHTML = h.length ? `<h2>${casi ? `No hay «${d}» tal cual. Lo más parecido:` : `${h.length} ${h.length === 1 ? 'resultado' : 'resultados'} para «${d}»`}</h2>${rejilla(h, { ya: 1, sinMu: 1 }).replace(/loading="eager"/g, x => i++ < 8 ? x : 'loading="lazy"')}` : `<h2>No encontramos «${d}»</h2><p>Prueba con otra palabra o mira esto:</p>${chi}`;
}


/* ---------- coleccion ---------- */
const FIL = {};
function coleccion(k) {
  const C = T.categorias[k] || T.categorias[T.primera], base = variantes().filter(([p, c]) => C.todo || (p.cat || []).includes(k) || (c.cat || []).includes(k)); if (T.mezcla) base.sort((a, b) => a[0].colores.indexOf(a[1]) - b[0].colores.indexOf(b[1])); T.ordena?.(base, k);
  const F = FIL[k] ||= { orden: 'dest', sel: {}, max: 0 }, ps = base.map(([p, c]) => pre(p, c)), mn = Math.min(...ps), mx = Math.max(...ps); if (!F.max) F.max = mx;
  const fac = T.facetas.map(f => ({ ...f, op: [...new Set(base.flatMap(([p, c]) => f.de(p, c) || []))] })).filter(f => f.op.length > 1).map(f => (f.ordena && f.op.sort((a, b) => f.ordena.indexOf(a) - f.ordena.indexOf(b)), f));
  const ve = () => { let l = base.filter(([p, c]) => pre(p, c) <= F.max && fac.every(f => { const s = F.sel[f.k]; return !s?.length || (f.de(p, c) || []).some(v => s.includes(v)); })); if (T.una) l = l.filter(([p], i) => l.findIndex(q => q[0] === p) === i); const o = F.orden; if (o === 'men') l.sort((a, b) => pre(...a) - pre(...b)); if (o === 'may') l.sort((a, b) => pre(...b) - pre(...a)); if (o === 'val') l.sort((a, b) => (b[0].nota || 0) - (a[0].nota || 0)); return l; };
  const html = `<section class="co${T.sobreC ? ' co-' + k : ''}"><header class="co-h"><nav class="migas"><a href="#/">Inicio</a>${C.oculta ? `<a href="#/c/${T.primera}">${T.categorias[T.primera].t}</a>` : ''}<span>${C.t}</span></nav><h1>${C.t}</h1><p>${C.d}</p>${T.sobreC ? T.sobreC(k, C) : ''}</header>
  <div class="co-b"><p data-cta></p><button class="b b2" data-filtros>${ico('filtro')} Filtrar</button><label>Ordenar por <select data-orden><option value="dest">Destacados</option><option value="men">Precio: menor a mayor</option><option value="may">Precio: mayor a menor</option>${T.productos.some(p => p.nota) ? '<option value="val">Mejor valorados</option>' : ''}</select></label></div>
  <div class="co-c"><aside class="fil" aria-label="Filtros"><div class="fil-h"><h2>Filtros</h2><button data-fc aria-label="Cerrar">${ico('x')}</button></div>
    <div class="fil-k">${Object.entries(T.categorias).filter(([q, x]) => !x.oculta || q === k).map(([q, x]) => `<a href="#/c/${q}"${q === k ? ' aria-current="page"' : ''}>${x.t}</a>`).join('')}</div>
    ${fac.map(f => `<fieldset><legend>${f.t}</legend><div class="fo ${f.hex ? 'fo-c' : ''}">${f.op.map(v => `<button data-fo="${f.k}|${esc(v)}" aria-pressed="false">${f.hex ? `<i style="--c:${f.hex[v]}"></i>` : ''}${esc(v)}</button>`).join('')}</div></fieldset>`).join('')}
    <fieldset><legend>Precio, hasta <output>${sol(F.max)}</output></legend><input type="range" min="${mn}" max="${mx}" value="${F.max}" step="1" aria-label="Precio máximo"></fieldset>
    <div class="fil-p"><button class="b b2" data-limpia>Limpiar</button><button class="b" data-fc>Ver <span data-nn></span></button></div></aside>
  <div class="co-g"></div></div></section>`;
  return { html, t: C.t, vive(v) {
    const g = $('.co-g', v), or = $('[data-orden]', v), ra = $('input[type=range]', v); or.value = F.orden;
    const dib = anim => { const l = ve(), h = () => { g.innerHTML = l.length ? rejilla(l) : `<div class="vac"><p>No hay productos con esos filtros.</p><button class="b" data-limpia>Limpiar filtros</button></div>`; T.llena?.(g, l.length, X); if (anim) $$('.tj', g).slice(0, 16).forEach(t => t.style.viewTransitionName = 'v' + t.dataset.id + '-' + t.dataset.c); $('[data-cta]', v).textContent = `${l.length} ${l.length === 1 ? 'producto' : 'productos'}`; $('[data-nn]', v).textContent = l.length; $$('[data-fo]', v).forEach(b => { const [q, w] = b.dataset.fo.split('|'); b.setAttribute('aria-pressed', !!F.sel[q]?.includes(w)); }); $('output', v).textContent = sol(F.max); };
      if (anim && D.startViewTransition && !quieto) { $$('.tj', g).slice(0, 16).forEach(t => t.style.viewTransitionName = 'v' + t.dataset.id + '-' + t.dataset.c); R.classList.add('filtra'); const t = D.startViewTransition(h); t.finished.finally(() => { R.classList.remove('filtra'); $$('.tj', g).forEach(t => t.style.viewTransitionName = ''); }); } else h(); };
    dib(0); entra($$('.tj', g).slice(0, 12)); T.viveC?.(k, C, v, X); { const fi = $('.fil', v), al = () => fi.style.setProperty('--ft', Math.min(76, innerHeight - fi.offsetHeight - 26) + 'px'), ro = new ResizeObserver(al); al(); ro.observe(fi); oye(window, 'resize', () => { al(); $$('.rell', g).forEach(e => e.remove()); T.llena?.(g, $$('.tj', g).length, X); }); alSalir(() => ro.disconnect()); }
    v.addEventListener('click', e => { const b = e.target.closest('[data-fo],[data-limpia],[data-filtros],[data-fc]'); if (!b) return; if (b.dataset.fo) { const [q, w] = b.dataset.fo.split('|'), s = F.sel[q] ||= []; s.includes(w) ? s.splice(s.indexOf(w), 1) : s.push(w); dib(1); } else if ('limpia' in b.dataset) { F.sel = {}; F.max = mx; ra.value = mx; dib(1); } else { const o = 'filtros' in b.dataset; $('.fil', v).classList.toggle('on', o); R.classList.toggle('fijo', o); $('.velo').classList.toggle('on', o); } });
    or.onchange = () => { F.orden = or.value; dib(1); }; ra.oninput = () => { F.max = +ra.value; dib(0); }; alSalir(() => { R.classList.remove('fijo'); $('.velo').classList.remove('on'); });
  } };
}
function entra(l) { if (quieto) return; l.forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 45 * i, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })); }

/* ---------- producto ---------- */
const talSel = {};
function producto(id, k) {
  const p = P[id]; if (!p) return { html: noHay(), t: 'No encontrado' }; const c = col(p, k), cat = p.cat[0] || T.primera, n = nombre(p, c), rel = (p.con || []).map(r => { const [a, b] = r.split('/'); return [P[a], col(P[a], b || c.k)]; });
  const op = p.op || [], sel = c.solo || (p.tallas?.length === 1 ? p.tallas[0] : talSel[id] || T.talla0?.(p) || p.sel);
  const html = `<section class="pd"><nav class="migas"><a href="#/">Inicio</a><a href="#/c/${cat}">${T.categorias[cat].t}</a><span>${esc(p.n)}</span></nav>
  <div class="pd-c">${T.galeria ? T.galeria(p, c) : `<div class="gal"><div class="gal-p">${c.fotos.map((f, i) => `<figure>${foto(f, '(min-width:900px) 46vw, 100vw', i ? '' : n, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`).join('')}</div><div class="gal-n">${c.fotos.map((f, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`}
  <div class="pd-i"><div class="pd-s">${T.sobreP ? T.sobreP(p, c) : ''}<h1>${esc(p.n)}</h1><div class="pd-pr">${precioH(p, c, sel)}${p.nota ? `<a href="#opiniones" data-baja>${estrellas(p.nota)} ${p.nota}</a>` : ''}</div><p class="pd-d">${p.d}</p>
    ${!T.sinColor && p.colores.length > 1 ? `<div class="op"><p>${(typeof T.colorT === "function" ? T.colorT(p) : T.colorT) || "Color"}: <b>${c.n}</b></p><div class="cof">${p.colores.map(x => `<a href="${url(p, x)}" data-otro class="${x === c ? 'on' : ''}" aria-label="${esc(x.n)}"${x === c ? ' aria-current="true"' : ''}>${foto(T.fotoC?.(p, x) || x.fotos[0], '64px', '')}</a>`).join('')}</div></div>` : ''}
    ${p.tallas && p.tallas.length > 1 ? `<div class="op op-t"><p>${(typeof T.tallaT === 'function' ? T.tallaT(p) : T.tallaT) || 'Talla'}: <b data-tn>${sel || (typeof T.tallaVacia === 'function' ? T.tallaVacia(p) : T.tallaVacia) || 'elige una'}</b>${(g => g ? `<a href="${g[0]}">${ico(g[2] || 'regla')} ${g[1]}</a>` : '')(T.guiaP ? T.guiaP(p) : T.guia && ['#/i/guia', T.guia.t, T.guia.ico])}</p><div class="ta">${p.tallas.map(t => `<button data-ta="${t}" aria-pressed="${t === sel}" ${agotada(c, t) ? 'disabled title="Agotada"' : ''}>${t}${p.tp ? `<small>${sol((c.tp || p.tp)[t] ?? p.tp[t])}</small>` : ''}</button>`).join('')}</div></div>` : ''}
    ${T.extraP ? T.extraP(p, c) : ''}
    <div class="pd-b"><button class="b b-ag" data-ag><span>Agregar ${T.bolN?.[3] || 'a la bolsa'}</span><b data-pv>${sol(pre(p, c, sel))}</b></button><button class="tj-fav" data-fav="${id}/${c.k}" aria-pressed="${E.fav.has(id + '/' + c.k)}" aria-label="Guardar en favoritos">${ico('fav')}</button></div>${T.trasP ? T.trasP(p, c) : ''}
    ${p.sinEnvio ? `<div class="ent">${ico('ok')}<div><p>${T.sinEnvioT}</p></div></div>` : ''}<div class="ent"${p.sinEnvio ? ' hidden' : ''}>${ico('camion')}<div><label>Envío a <select data-dis>${T.distritos.map(d => `<option${d[0] === E.distrito ? ' selected' : ''}>${d[0]}</option>`).join('')}</select></label><p>Llega el <b data-lle>${llega(dias())}</b></p></div></div>
    ${(c.info || p.info).map((x, i) => `<details${i ? '' : ' open'}><summary>${x[0]}${ico('mas')}</summary><div>${x[1]}</div></details>`).join('')}
    ${p.sinEnvio ? '' : `<details><summary>Envíos y cambios${ico('mas')}</summary><div>${T.envioCorto}</div></details>`}</div></div></div></section>
  ${T.masP ? T.masP(p, c) : ''}
  ${rel.length ? `<section class="sec"><header class="sec-h"><h2>${T.relT || 'Combínalo con'}</h2></header>${carrusel(rel)}</section>` : ''}
  ${op.length ? `<section class="sec opi" id="opiniones"><header class="sec-h"><h2>Opiniones</h2></header><div class="opi-c"><div class="opi-r"><b>${p.nota}</b>${estrellas(p.nota)}<p>${op.length} opiniones de ejemplo</p></div><ul>${op.map(o => `<li>${estrellas(o[2])}<p>${o[3]}</p><small>${o[0]}, ${o[1]}</small></li>`).join('')}</ul></div></section>` : ''}
  <div class="bm"><button class="b b-ag" data-ag><span>Agregar ${T.bolN?.[3] || 'a la bolsa'}</span><b data-pv>${sol(pre(p, c, sel))}</b></button></div>`;
  return { html, t: n, vive(v) {
    let t = sel; const gp = $('.gal-p', v), pts = $$('.gal-n i', v);
    gp?.addEventListener('scroll', () => { const i = Math.round(gp.scrollLeft / gp.clientWidth); pts.forEach((x, j) => x.classList.toggle('on', i === j)); }, { passive: true });
    v.addEventListener('click', e => {
      const a = e.target.closest('[data-ta]'); if (a) { t = talSel[id] = a.dataset.ta; $$('[data-ta]', v).forEach(b => b.setAttribute('aria-pressed', b === a)); $('[data-tn]', v).textContent = t; $('.op-t', v).classList.remove('falta'); if (p.tp) { $$('[data-pv]', v).forEach(b => b.textContent = sol(pre(p, c, t))); $('.pd-pr .pr', v).outerHTML = precioH(p, c, t); $('.pd-pr .pr', v).animate?.([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 260); } T.alTalla?.(p, c, t, v); return; }
      if (e.target.closest('[data-ag]')) { if (p.tallas && p.tallas.length > 1 && !t) { const o = $('.op-t', v); o.classList.remove('falta'); void o.offsetWidth; o.classList.add('falta'); $('[data-tn]', v).textContent = 'elige una para seguir'; o.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        const im = $$('.gal-p img', v).find(i => { const r = i.getBoundingClientRect(); return r.bottom > 80 && r.left >= -5 && r.left < innerWidth - 40; }); agrega(id, c.k, t || (p.tallas ? p.tallas[0] : ''), 1, im || $('.gal', v), 0, T.sus?.cada || 0); return; }
      if (e.target.closest('[data-baja]')) { e.preventDefault(); $('#opiniones').scrollIntoView({ behavior: 'smooth' }); } });
    $('[data-dis]', v).onchange = e => { E.distrito = e.target.value; guarda('distrito', E.distrito); const l = $('[data-lle]', v); l.textContent = llega(dias()); l.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300 }); };
    const bm = $('.bm', v), io = new IntersectionObserver(l => bm.classList.toggle('on', !l[0].isIntersecting)); io.observe($('.pd-b', v)); alSalir(() => io.disconnect());
    T.viveP?.(p, c, v, X);
  } };
}
const noHay = () => `<section class="vac vac-p"><h1>Esta página no existe</h1><p>El enlace cambió o se escribió mal.</p><a class="b" href="#/">Volver al inicio</a></section>`;

/* ---------- favoritos, paginas de ayuda, pago de ejemplo ---------- */
const favoritos = () => { const l = [...E.fav].map(r => r.split('/')).filter(r => P[r[0]]).map(r => [P[r[0]], col(P[r[0]], r[1])]); return { t: 'Favoritos', html: `<section class="co"><header class="co-h"><nav class="migas"><a href="#/">Inicio</a><span>Favoritos</span></nav><h1>Favoritos</h1></header>${l.length ? rejilla(l) : `<div class="vac">${ico('fav')}<p>Toca el corazón de un producto y lo guardas aquí.</p><a class="b" href="#/c/${T.primera}">${T.vaciaBoton || 'Ver productos'}</a></div>`}</section>` }; };
const pagina = k => { const x = k === 'guia' ? T.guia : T.paginas[k]; if (!x) return { html: noHay(), t: 'No encontrado' }; return { t: x.t, html: `<article class="tex"><nav class="migas"><a href="#/">Inicio</a><span>${x.t}</span></nav><h1>${x.t}</h1>${x.h}</article>`, vive(v) { $('form', v)?.addEventListener('submit', e => { e.preventDefault(); e.target.innerHTML = '<p class="hecho">Listo. Como es una tienda de ejemplo, tu mensaje no se envió a nadie.</p>'; }); } }; };
function pagar() {
  if (!E.bolsa.length) return { t: 'Pagar', html: `<section class="vac vac-p">${ico('bolsa')}<h1>Tu ${T.bolN?.[1] || 'bolsa'} está ${T.bolN?.[2] || 'vacía'}</h1><a class="b" href="#/c/${T.primera}">${T.vaciaBoton || 'Ver productos'}</a></section>` };
  const s = subtotal(), fis = E.bolsa.some(i => !P[i.id].sinEnvio), env = () => !fis ? 0 : T.flete ? T.flete(E.bolsa, dias(), s) : (dias() > 2 ? (T.fletes?.[1] ?? 18) : s >= T.envioGratis ? 0 : (T.fletes?.[0] ?? 10)), res = () => `<ul>${E.bolsa.map(i => { const p = P[i.id], c = col(p, i.c); return `<li>${foto(T.fotoL?.(i) || c.fotos[0], '64px', '')}<div><b>${esc(nombre(p, c))}</b><span>${[T.tallaL ? T.tallaL(i) : i.t && (T.tallaCorta || 'Talla') + ' ' + (T.tallaB?.(i) ?? i.t), i.n > 1 && i.n + ' unidades', i.s && (i.s > 1 ? 'cada ' + i.s + ' meses' : 'cada mes')].filter(Boolean).join(', ')}</span></div><span>${sol(preL(i) * i.n)}</span></li>`; }).join('')}</ul><p><span>Subtotal</span><span>${sol(s)}</span></p>${fis ? `<p><span>Envío a ${E.distrito}</span><span>${env() ? sol(env()) : 'Gratis'}</span></p>` : ''}<p class="tot"><span>Total</span><b>${sol(s + env())}</b></p>${T.sus ? T.sus.luego(E.bolsa) : ''}`, so = E.bolsa.some(i => i.s);
  const v0 = T.ejemplo;
  return { t: 'Pagar', html: `<section class="pag"><div class="pag-f"><nav class="migas"><a href="#/">Inicio</a><span>Pagar</span></nav><h1>Pagar</h1><p class="ej">Pedido de ejemplo: los datos ya están llenos y no se cobra nada.</p><form novalidate>
    <fieldset><legend>1. Contacto</legend><label>Nombre<input value="${v0[0]}" autocomplete="off"></label><label>Correo<input type="email" value="${v0[1]}" autocomplete="off"></label></fieldset>
    <fieldset><legend>2. Entrega</legend><label${fis ? '' : ' hidden'}>Distrito<select data-dis>${T.distritos.map(d => `<option${d[0] === E.distrito ? ' selected' : ''}>${d[0]}</option>`).join('')}</select></label><label${fis ? '' : ' hidden'}>Dirección<input value="${v0[2]}" autocomplete="off"></label><p class="lle"${fis ? '' : ' hidden'}>${ico('camion')} Llega el <b data-lle>${llega(dias())}</b></p>${E.bolsa.some(i => P[i.id].sinEnvio) ? `<p class="lle">${ico('ok')} ${T.sinEnvioT}</p>` : ''}</fieldset>
    <fieldset class="med"><legend>3. Cómo pagas</legend>${(so ? [T.sus.pago] : [['Yape o Plin', 'Escaneas el código y listo'], ['Tarjeta de crédito o débito', 'Se abre la pasarela segura'], ['Contra entrega', 'Pagas cuando te llega']].slice(0, fis ? 3 : 2)).map((m, i) => `<label><input type="radio" name="m" ${i ? '' : 'checked'}><span><b>${m[0]}</b><small>${m[1]}</small></span></label>`).join('')}</fieldset>
    <button class="b b-pg"><span>Confirmar pedido</span></button></form></div><aside class="res"><h2>Tu pedido</h2><div data-res>${res()}</div></aside>${T.pagarH ? T.pagarH({ l: E.bolsa }, X) : ''}</section>`, vive(v) { T.viveG?.({ l: E.bolsa }, v, X);
      $('[data-dis]', v).onchange = e => { E.distrito = e.target.value; guarda('distrito', E.distrito); $('[data-lle]', v).textContent = llega(dias()); $('[data-res]', v).innerHTML = res(); };
      $('form', v).onsubmit = async e => { e.preventDefault(); const b = $('.b-pg', v); b.classList.add('va'); b.disabled = true; await espera(1100); E.ultimo = { l: E.bolsa.map(i => ({ ...i })), tot: s + env(), f: fis ? llega(dias()) : '', d: E.distrito }; E.bolsa = []; cambia(); ir('#/gracias'); };
    } };
}
const gracias = () => { const u = E.ultimo; if (!u) return { html: noHay(), t: 'Pedido' }; return { t: 'Gracias', html: `<section class="gra-p">${T.graciasH ? T.graciasH(u, X) : '<svg class="visto" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="m24 41 11 11 22-24"/></svg>'}<h1>${T.graciasT || '¡Gracias por tu compra!'}</h1><p>Pedido de ejemplo ${T.pedido}. ${u.f ? `Llega a ${u.d} el <b>${u.f}</b>.` : T.sinEnvioT + '.'}</p>${u.f ? '<ol class="pasos"><li class="on">Recibido</li><li>Preparando</li><li>En camino</li><li>Entregado</li></ol>' : ''}<div class="gra-l">${u.l.map(i => foto(T.fotoL ? T.fotoL(i) : col(P[i.id], i.c).fotos[0], '110px', nombre(P[i.id], col(P[i.id], i.c)))).join('')}</div><p class="tot"><span>Total</span> <b>${sol(u.tot)}</b></p><a class="b" href="#/">Seguir mirando</a></section>`, vive(v) { T.viveG?.(u, v, X); } }; };

/* ---------- rutas ---------- */
let aqui = '', propio = 0; const pos = {};
const partes = h => h.replace(/\?.*$/, '').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
function pinta() {
  apaga.forEach(f => { try { f(); } catch {} }); apaga = []; const r = partes(aqui), app = $('#app'), k = r[0];
  const v = !k ? T.inicio(X) : k === 'c' ? coleccion(r[1]) : k === 'p' ? producto(r[1], r[2]) : k === 'favoritos' ? favoritos() : k === 'pagar' ? pagar() : k === 'gracias' ? gracias() : k === 'i' ? pagina(r[1]) : { html: noHay(), t: 'No encontrado' };
  const n = D.createElement('main'); n.id = 'app'; n.tabIndex = -1; n.className = 'v-' + (k || 'inicio'); n.innerHTML = v.html; app.replaceWith(n); D.title = (v.t ? v.t + ' | ' : '') + T.nombre; D.body.dataset.v = k || 'inicio';
  $$('.cab-n a').forEach(a => a.toggleAttribute('data-on', a.getAttribute('href') === aqui)); v.vive?.(n); T.siempre?.(X, n); cabeza();
  $$('[data-rev]', n).forEach(e => alVer(e, x => x.classList.add('ya')));
}
async function ir(h, o = {}) {
  cierra(); if (h === aqui) { X.lenis ? X.lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }); return; }
  let nuevo = null; pos[aqui] = scrollY; const y = o.vuelve ? pos[h] || 0 : o.queda ? scrollY : 0;
  const de = o.vuelve && aqui.startsWith('#/p/') && !h.startsWith('#/p/') && T.regresa ? aqui : null;
  if (de && !quieto && y < innerHeight * .3 && scrollY < innerHeight * .4 && h.length < 3) { const sigue = await T.deja?.(de.split('/')[2]); const z = location.hash || '#/'; if (sigue && z !== h) { aqui = ''; return ir(z, { vuelve: 1, corte: 1 }); } if (sigue) { o.corte = 1; await (aqui = h, pinta(), scrollTo(0, y), X.lenis?.resize(), X.lenis?.scrollTo(y, { immediate: true, force: true })); sigue(); return; } }
  if (!T.sinFoto && de && !o.foto && scrollY < innerHeight * .5) { const g = $('.gal-0'); if (g) o.foto = g; }
  const hace = async () => { aqui = h; if (!o.vuelve) { propio++; try { if (location.hash === h) propio--; else location.hash = h; } catch { propio--; } } pinta(); X.lenis?.resize(); X.lenis ? X.lenis.scrollTo(y, { immediate: true, force: true }) : 0; scrollTo(0, y); if (o.foto) { const g = de ? T.regresa(de.split('/')[2]) : $('.gal-0'); if (g) { nuevo = g; g.style.viewTransitionName = 'foto'; await Promise.race([(g.matches('img') ? g : $('img', g))?.decode?.().catch(() => {}), espera(260)]); T.midePaso?.(g, de || h, 1); } } };
  if (D.startViewTransition && !quieto && !o.corte) { if (o.foto) { o.foto.style.viewTransitionName = 'foto'; if (de) R.dataset.re = 1; T.midePaso?.(o.foto, de || h); } R.dataset.ir = o.foto ? 'foto' : 'pag'; const t = D.startViewTransition(hace); await t.finished.catch(() => {}); for (const g of [nuevo, $('.gal-0')]) if (g) g.style.viewTransitionName = ''; delete R.dataset.ir; delete R.dataset.dir; delete R.dataset.re; delete R.dataset.arco; } else await hace();
}
addEventListener('hashchange', () => { if (propio > 0) { propio--; return; } const h = location.hash || '#/'; if (h === aqui || !h.startsWith('#/')) return; ir(h, { vuelve: 1 }); });

/* ---------- cabecera que se esconde al bajar ---------- */
let yA = 0; function cabeza() { const y = scrollY, c = $('.cab'), w = D.body.dataset.v, f = w !== 'p' || !T.cabFicha ? 0 : typeof T.cabFicha === 'function' ? T.cabFicha() : innerHeight * .8; c.classList.toggle('sobre', (w === 'inicio' && T.cabSobre && y < (T.cabHasta || innerHeight * .7)) || y < f); c.classList.toggle('baja', y > 10); if (Math.abs(y - yA) > 6) { c.classList.toggle('fuera', y > yA && y > (f ? Math.min(f, 260) : (w === 'inicio' && T.cabFuera) || 260) && !abierto); yA = y; } }
addEventListener('scroll', cabeza, { passive: true });

/* ---------- toques ---------- */
D.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (q('[data-cierra]')) { $('.fil.on')?.classList.remove('on'); R.classList.remove('fijo'); $('.velo').classList.remove('on'); return cierra(); }
  if (q('[data-menu]')) return abre('menu'); if (q('[data-bolsa]')) return bolsaH(), abre('bolsa'); if (q('[data-busca]')) return abre('busca');
  if (b = q('[data-fav]')) { e.preventDefault(); const r = b.dataset.fav, h = E.fav.has(r); h ? E.fav.delete(r) : E.fav.add(r); $$(`[data-fav="${r}"]`).forEach(x => { x.setAttribute('aria-pressed', !h); if (!h && !quieto) x.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 380); }); guarda('fav', [...E.fav]); cuentas(); avisa(h ? 'Lo quitamos de favoritos' : 'Guardado en favoritos'); return; }
  if (b = q('[data-rapida]')) { e.preventDefault(); return rapida(b.dataset.rapida); }
  if (b = q('[data-ra]')) { const [i, c, t] = b.dataset.ra.split('/'), im = $('.ra-f'); return void agrega(i, c, t, 1, im); }
  if (b = q('[data-n]')) { const [j, n] = b.dataset.n.split(',').map(Number); E.bolsa[j].n += n; if (E.bolsa[j].n < 1) E.bolsa.splice(j, 1); return cambia(); }
  if (b = q('[data-q]')) { const li = b.closest('li'); (quieto ? Promise.resolve() : li.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(40px)' }], { duration: 220, fill: 'forwards' }).finished).then(() => { E.bolsa.splice(+b.dataset.q, 1); cambia(); }); return; }
  if (b = q('[data-qq]')) { $('#q').value = b.dataset.qq; return hallar(b.dataset.qq); }
  if (b = q('[data-carr]')) { const p = b.closest('.carr').querySelector('.carr-p'); return p.scrollBy({ left: +b.dataset.carr * p.clientWidth * .8, behavior: 'smooth' }); }
  if (b = q('.mu [data-mu]')) { const t = b.closest('.tj'); if (t) { e.preventDefault(); const p = P[t.dataset.id], c = col(p, b.dataset.mu), n = D.createElement('div'); n.innerHTML = tarjeta(p, c, { ya: 1 }); const nv = n.firstElementChild, f = $('.f1', nv); t.replaceWith(nv); T.alColor?.(nv, p, c); if (!quieto) f.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 520, easing: 'cubic-bezier(.6,0,.2,1)' }); return; } }
  const a = q('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return; const h = a.getAttribute('href'); if (h === '#app') return; e.preventDefault(); if (!h.startsWith('#/')) return;
  const t = a.closest('.tj'), otro = 'otro' in a.dataset, f = T.sinFoto ? null : h.startsWith('#/p/') ? T.desdeDonde?.(a, h) || (t && $('.f1', t)) : null; ir(h, f?.corte ? f : { foto: f || null, queda: otro });
});
D.addEventListener('submit', e => { if (e.target.matches('[data-fb]')) { e.preventDefault(); $('#q').blur(); } if (e.target.matches('[data-bol]')) { e.preventDefault(); const i = $('input', e.target), o = $('.bol-ok', e.target); if (!/.+@.+\..+/.test(i.value)) { o.textContent = 'Escribe un correo completo, por ejemplo ana@correo.pe.'; return; } o.textContent = 'Listo. Es una tienda de ejemplo: tu correo no se guardó.'; i.value = ''; } });
D.addEventListener('input', e => { if (e.target.id === 'q') hallar(e.target.value); });
D.addEventListener('keydown', e => { if (e.key === 'Escape') { $('.fil.on')?.classList.remove('on'); cierra(); } if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(D.activeElement.tagName)) { e.preventDefault(); abre('busca'); } });

/* ---------- lo que usa cada tienda ---------- */
const X = window.X = { repinta: () => { const y = scrollY; pinta(); scrollTo(0, y); }, $, $$, D, R, T, P, E, col, pre, sol, esc, lim, mez, quieto, tactil, foto, ico, estrellas, tarjeta, rejilla, carrusel, beneficios, boletin, variantes, nombre, url, alSalir, cuadro, oye, alVer, aLaVista, avance, cerrado, agrega, avisa, ir, espera, entra, abre, cierra, llega, cambia, sinT, lenis: null };
if (window.Lenis && !tactil && !quieto) { X.lenis = new Lenis({ lerp: .11, wheelMultiplier: 1, prevent: n => n.closest?.('.caj,.hoja,.bus,.fil,.as-l') }); const f = t => { X.lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
try { history.scrollRestoration = 'manual'; } catch {}
armazon(); T.prende?.(X); aqui = location.hash.startsWith('#/') ? location.hash : '#/'; pinta(); cambia();
})();
