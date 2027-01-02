/* Inicio: membresías, sedes, el local por dentro, las clases, equipo, Renzo y el pase. Todo lo que dice una hora se calcula con la hora de Lima. */
(() => {
  const T = window.TIENDA, D = document, C = T.CLASES, { dias: DI, horas: HR } = T.HORARIO, S = window.SOCIO, SE = T.SEDES, KS = Object.keys(SE), DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const ALT = { surco: 'Un socio estira los hombros en la sala de pesas de Surco', miguel: 'Trotadoras y bicicletas frente a los ventanales de San Miguel', huaraz: 'Trotadoras, bicicletas y remos frente a los nevados en Huaraz' };
  const ancha = (n, tam, alt, ex = '') => `<img src="img/${n}-g.webp" srcset="img/${n}-m.webp 640w, img/${n}-g.webp 1100w, img/${n}-x.webp 1920w" sizes="${tam}" alt="${alt}" ${ex}>`;
  const video = (k, alt = '') => `<img src="v/${k}.webp" alt="${alt}" loading="lazy"><video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-v="v/${k}.mp4"></video>`;

  /* ---------- la hora de Lima, si la sede está abierta y cuándo toca cada clase ---------- */
  const lima = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Lima', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, +x.value])); return new Date(p.year, p.month - 1, p.day, p.hour, p.minute); };
  const mas = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), tipo = d => window.X.cerrado(d) ? 2 : d.getDay() === 6 ? 1 : 0, reloj = d => d.getHours() + d.getMinutes() / 60;
  const estado = k => {
    const n = lima(), h = SE[k].h[tipo(n)], hh = reloj(n);
    if (h && hh >= h[0] && hh < h[1]) return [1, `Abierto, cierra a las ${T.hr(h[1])}`];
    if (h && hh < h[0]) return [0, `Cerrado, abre hoy a las ${T.hr(h[0])}`];
    for (let i = 1; i < 12; i++) { const d = mas(n, i), q = SE[k].h[tipo(d)]; if (q) return [0, `Cerrado, abre ${i === 1 ? 'mañana' : 'el ' + DIA[d.getDay()]} a las ${T.hr(q[0])}`]; }
    return [0, 'Cerrado'];
  };
  const proxima = k => { const n = lima(), hh = reloj(n); for (let i = 0; i < 12; i++) { const d = mas(n, i), w = (d.getDay() + 6) % 7; if (w > 5 || tipo(d) === 2) continue; const h = HR.find(x => x.c[w] === k && (i || x.n > hh)); if (h) return `${i ? i === 1 ? 'Mañana' : DI[w] : 'Hoy'}, ${h.t}`; } return ''; };

  /* ---------- buscador: el distrito lleva a la sede más cercana ---------- */
  const distritos = (primero, sel) => `<option value="">${primero}</option>` + KS.map(k => `<optgroup label="Cerca de ${SE[k].n}">${Object.keys(T.DE).filter(d => T.DE[d] === k).map(d => `<option${d === sel ? ' selected' : ''}>${d}</option>`).join('')}</optgroup>`).join('');
  const Q = window.SEDES = { act: 'surco', dis: '', lima, estado, proxima, pon: null, buscaH: id => `<form class="bu" data-bu novalidate><label for="bu-${id}"><span>Tu distrito</span><select id="bu-${id}" name="d">${distritos('Elige tu distrito', Q.dis)}</select></label><button class="b">Buscar sede</button></form>` };
  const cerca = () => Q.dis ? `te queda más cerca ${SE[T.DE[Q.dis]].n}.` : '';
  const baja = (e, y = 0) => { const X = window.X, t = e.getBoundingClientRect().top + scrollY - y; X.lenis ? X.lenis.scrollTo(t, { duration: 1.3 }) : scrollTo({ top: t, behavior: 'smooth' }); };
  D.addEventListener('submit', e => {
    const f = e.target.closest?.('[data-bu]'); if (!f) return; e.preventDefault(); const s = f.elements.d, X = window.X; if (!s.value) { s.focus(); return X.avisa('Elige tu distrito'); }
    Q.dis = s.value; Q.pon?.(T.DE[Q.dis]); const d = D.querySelector('.se') || D.getElementById('sede-' + T.DE[Q.dis]); if (d) baja(d, d.matches('.se') ? 0 : 76);
  });

  /* ---------- membresías: una sola tabla; el periodo cambia los tres precios a la vez ---------- */
  const PER = Object.keys(S.MES), INC = [['Pesas, máquinas y cardio', 1, 1, 1], ['Las seis clases', 1, 1, 1], ['Rutina el primer día', 1, 1, 1], ['Las tres sedes', 0, 1, 1], ['Un invitado al mes', 0, 1, 1], ['Dos personas', 0, 0, 1]];
  const precio = (p, t, X) => [`<b>${X.sol(S.alMes(p, t))}</b> al mes`, S.MES[t] > 1 ? `Pagas ${X.sol(p.tp[t])} ${t.toLowerCase()}` : 'Se cobra cada mes'];
  const meH = X => { const t = S.L[0].sel; return `<section class="me" id="membresias" aria-labelledby="me-t"><header class="me-h"><div><h2 class="gt" id="me-t">Elige tu membresía</h2><fieldset class="me-p"><legend>Mientras más largo el pago, menos cuesta el mes.</legend><div>${PER.map(x => `<label><input type="radio" name="me-p" value="${x}"${x === t ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div></fieldset></div><ul aria-hidden="true">${INC.map(r => `<li>${r[0]}</li>`).join('')}</ul></header>
${S.L.map((p, i) => { const [a, b] = precio(p, t, X), u = X.url(p, p.colores[0]); return `<article class="me-c" data-me="${p.id}"><a class="me-f" href="${u}" tabindex="-1" aria-hidden="true">${X.foto('m-' + p.id, '(min-width:900px) 25vw, 100vw', '', 'loading="lazy"')}</a><h3><a href="${u}">${S.corto(p)}</a></h3><p class="me-v">${a}</p><p class="me-n">${b}</p><button class="b" type="button" data-une="${p.id}" aria-label="Unirme con ${S.corto(p)}">Unirme</button><ul>${INC.map(r => `<li${r[i + 1] ? '' : ' class="no"'}>${X.ico(r[i + 1] ? 'ok' : 'x')}<span>${r[0]}</span>${r[i + 1] ? '' : '<i class="sr">, no incluido</i>'}</li>`).join('')}</ul></article>`; }).join('')}
<footer class="me-z"><p>Se renueva sola con tu tarjeta. Para cancelarla, escríbenos antes de la fecha de cobro. Sin matrícula. <a href="#/i/suscripcion">Cómo se renueva</a></p><button class="b b2" type="button" data-asesor="cual" data-as-di="¿Cuál me conviene?">¿Cuál me conviene?</button></footer></section>`; };
  const membresias = (v, X) => {
    const s = X.$('.me', v);
    X.$$('[name=me-p]', s).forEach(r => X.oye(r, 'change', () => { S.pon(r.value); S.L.forEach((p, i) => { const c = X.$(`[data-me="${p.id}"]`, s), [a, b] = precio(p, r.value, X), e = X.$('.me-v', c); X.$('.me-n', c).textContent = b; e.innerHTML = a; e.firstElementChild.animate([{ transform: 'translateY(.34em)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: i * 45, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' }); }); }));
    X.$$('[data-une]', s).forEach(b => X.oye(b, 'click', () => X.agrega(b.dataset.une, 'u', X.P[b.dataset.une].sel, 1, X.$('img', b.closest('.me-c')))));
  };

  /* ---------- sedes: escoges el nombre y la foto cambia como una persiana ---------- */
  const seH = X => `<section class="se" id="sedes" aria-labelledby="se-t"><div class="se-i"><h2 class="gt" id="se-t">¿Qué sede te queda cerca?</h2><p class="se-m"><label>Desde <select data-se-d aria-label="Tu distrito">${distritos('tu distrito', Q.dis)}</select></label> <span role="status" data-se-r>${cerca()}</span></p>
<div class="se-l" role="tablist" aria-label="Sedes" aria-orientation="vertical">${KS.map(k => `<button type="button" role="tab" id="se-${k}" aria-controls="se-d" data-se="${k}"><b>${SE[k].n}</b><span data-est="${k}"></span></button>`).join('')}</div><div class="se-d" id="se-d" role="tabpanel"></div></div>
<div class="se-f">${KS.map(k => `<figure data-sf="${k}">${ancha('s-' + k, '(min-width:900px) 62vw, 100vw', ALT[k], 'loading="lazy"')}</figure>`).join('')}</div></section>`;
  const sedes = (v, X) => {
    const s = X.$('.se', v), B = X.$$('[data-se]', s), F = X.$$('[data-sf]', s), d = X.$('.se-d', s), r = X.$('[data-se-r]', s), sel = X.$('[data-se-d]', s); let k0 = '', z = 1, pide;
    const pon = (k, calla) => { if (k === k0) return; const sube = k0 && KS.indexOf(k) < KS.indexOf(k0), f = F.find(x => x.dataset.sf === k); B.forEach(b => { const e = b.dataset.se === k; b.setAttribute('aria-selected', e); b.tabIndex = e ? 0 : -1; }); d.setAttribute('aria-labelledby', 'se-' + k);
      d.innerHTML = `<p><b>${SE[k].dir}</b>${SE[k].d}</p><div><a class="b b2" href="#/i/sedes">Horario completo</a><button class="b b2" type="button" data-asesor="sede|${k}" data-as-di="¿Qué hay en la sede de ${SE[k].n}?">Qué hay en ${SE[k].n}</button></div>`; F.forEach(x => x.toggleAttribute('data-on', x === f)); f.style.zIndex = ++z;
      if (k0 && !calla) { f.animate([{ clipPath: sube ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 640, easing: 'cubic-bezier(.65,0,.15,1)' }); f.firstElementChild.animate([{ transform: `translateY(${sube ? -9 : 9}%) scale(1.12)` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.3,.6,.2,1)' }); } k0 = Q.act = k; };
    B.forEach((b, i) => { X.oye(b, 'click', () => pon(b.dataset.se)); X.oye(b, 'keydown', e => { const p = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!p) return; e.preventDefault(); const n = B[(i + p + B.length) % B.length]; n.focus(); pon(n.dataset.se); }); if (!X.tactil) { X.oye(b, 'pointerenter', () => { pide = setTimeout(() => pon(b.dataset.se), 110); }); X.oye(b, 'pointerleave', () => clearTimeout(pide)); } });
    const pinta = () => { sel.value = Q.dis; r.textContent = cerca(); }; X.oye(sel, 'change', () => { Q.dis = sel.value; pinta(); if (Q.dis) pon(T.DE[Q.dis]); });
    pon(Q.act, 1); Q.pon = k => { pinta(); pon(k); }; X.alSalir(() => { Q.pon = null; clearTimeout(pide); });
  };

  /* ---------- el local por dentro ---------- */
  const loH = X => `<section class="lo" aria-labelledby="lo-t"><h2 class="gt" id="lo-t">Así es por dentro</h2><div class="lo-g">
<figure class="lo-a">${video('peso', 'Mancuernas en pares sobre su estante')}<figcaption><b>Peso libre</b>Mancuernas en pares, de menor a mayor.</figcaption></figure>
<figure class="lo-b">${video('maquinas', 'Un socio rema en la máquina de cable')}<figcaption><b>Máquinas</b>El primer día te enseñamos a regularlas.</figcaption></figure>
<figure class="lo-c">${X.foto('a-casillero', '(min-width:900px) 26vw, 50vw', 'Casilleros con llave y una banca de madera', 'loading="lazy"')}<figcaption><b>Casilleros y duchas</b>Trae tu candado y tu toalla.</figcaption></figure>
<figure class="lo-d">${ancha('a-descanso', '(min-width:900px) 42vw, 100vw', 'Zona de descanso con camillas y un muro de plantas', 'loading="lazy"')}<figcaption><b>Zona de descanso</b>En la sede de San Miguel.</figcaption></figure>
<figure class="lo-e">${X.foto('entrena-1', '(min-width:900px) 32vw, 50vw', 'Un entrenador conversa con una socia antes de empezar', 'loading="lazy"')}<figcaption><b>Entrenador personal</b><a href="#/p/entrena/u">Desde ${X.sol(X.P.entrena.precio)} la sesión</a></figcaption></figure></div></section>`;

  /* ---------- clases ---------- */
  const clH = X => `<section class="cl" aria-labelledby="cl-t"><header><h2 class="gt" id="cl-t">Seis clases de 45 minutos</h2><a class="en" href="#/i/horario">Ver el horario</a></header><div class="carr"><div class="carr-p" tabindex="0" aria-label="Clases">${Object.keys(C).map(k => `<article class="cl-c"><div>${video(k)}</div><h3>${C[k][0]}</h3><p class="cl-h" data-prox="${k}"></p><p>${C[k][1]}</p></article>`).join('')}</div><div class="carr-b"><button type="button" data-carr="-1" aria-label="Clases anteriores">${X.ico('izq')}</button><button type="button" data-carr="1" aria-label="Más clases">${X.ico('der')}</button></div></div></section>`;

  /* ---------- equipo, Renzo y el pase ---------- */
  const TOP = ['kb', 'hex', 'mat', 'banca', 'banda', 'soga', 'guante', 'rod'], eqH = X => `<section class="sec eq-s"><header class="sec-h"><h2>Para los días que no llegas</h2><a class="en" href="#/c/casa">Ver todo el equipo</a></header><div class="rej">${TOP.map(i => X.tarjeta(X.P[i], X.P[i].colores[0], { tam: '(min-width:1000px) 24vw, 46vw' })).join('')}</div></section>`;
  const PRE = [['Nunca he ido a un gimnasio', 'nunca'], ['¿Cuántos días tengo que ir?', 'cual'], ['¿Qué llevo el primer día?', 'llevo'], ['¿Con qué peso empiezo en casa?', 'peso']];
  const teH = X => `<section class="te" aria-labelledby="te-t"><figure>${X.foto('r-renzo', '(min-width:900px) 40vw, 100vw', 'Una socia escribe en su celular junto a la ventana', 'loading="lazy"')}</figure><div><h2 class="gt" id="te-t">Pregúntale a Renzo</h2><p>Es el asesor de la web. Conoce las sedes, el horario, los precios y cada equipo que vendemos.</p><ul>${PRE.map(([t, k]) => `<li><button type="button" data-asesor="${k}" data-as-di="${t}"><span>${t}</span>${X.ico('der')}</button></li>`).join('')}</ul></div></section>`;
  const paH = X => `<section class="pa" aria-labelledby="pa-t">${ancha('b-pase', '100vw', 'Un socio trabaja con las cuerdas en la sala', 'loading="lazy"')}<div><h2 class="gt" id="pa-t">Ven un día antes de decidir</h2><p>La sala completa y una clase, en la sede que quieras.</p><a class="b" href="#/p/pase/u">Pase de un día, ${X.sol(X.P.pase.precio)}</a></div></section>`;
  T.inicio = X => ({ t: '', html: PORTADA.html(X) + meH(X) + seH(X) + loH(X) + clH(X) + eqH(X) + teH(X) + paH(X) + X.beneficios() + X.boletin(), vive(v) { PORTADA.vive(v, X); membresias(v, X); sedes(v, X); } });

  /* ---------- en todas las páginas: videos que solo corren a la vista, y las horas ---------- */
  T.siempre = (X, v) => {
    v = v || D.getElementById('app'); X.$$('video[data-v]', v).forEach(e => X.aLaVista(e, d => { if (d) { if (!e.src) e.src = e.dataset.v; e.play().then(() => e.classList.add('ya')).catch(() => {}); } else e.pause(); }, '80px'));
    const pon = () => { X.$$('[data-est]', v).forEach(e => { const [a, t] = estado(e.dataset.est); e.textContent = t; e.classList.toggle('ab', !!a); }); X.$$('[data-prox]', v).forEach(e => { e.textContent = proxima(e.dataset.prox); }); }; pon(); const i = setInterval(pon, 60000); X.alSalir(() => clearInterval(i));
  };

  /* ---------- páginas ---------- */
  Object.defineProperty(T.paginas.sedes, 'h', { get: () => `<div class="sp">${Q.buscaH('sp')}${KS.map(k => { const s = SE[k]; return `<section id="sede-${k}">${ancha('s-' + k, '(min-width:900px) 60vw, 100vw', ALT[k], 'loading="lazy"')}<div><h2>${s.n}</h2><p class="sp-e" data-est="${k}"></p><p>${s.dir}. ${s.d}</p><table>${[['Lunes a viernes', 0], ['Sábado', 1], ['Domingos y feriados', 2]].map(([t, i]) => `<tr><td>${t}</td><td>${s.h[i] ? `${T.hr(s.h[i][0])} a ${T.hr(s.h[i][1])}` : 'Cerrado'}</td></tr>`).join('')}</table><ul>${s.tiene.map(x => `<li>${x}</li>`).join('')}</ul><button class="b b2" type="button" data-asesor="sede|${k}" data-as-di="¿Qué hay en la sede de ${s.n}?">Preguntar por ${s.n}</button></div></section>`; }).join('')}</div>` });

  /* ---------- ficha: galería con video, y la foto cambia con el peso ---------- */
  const n = t => parseInt(t), FOTO = (id, t) => ['kb', 'hex', 'rod'].includes(id) ? id + n(t) : T.productos.find(p => p.id === id).colores[0].fotos[0], GV = { una: 'maquinas', todas: 'peso', dos: 'fuerza', pase: 'trote', entrena: 'funcional', kb: '', barra: 'barra' };
  const OP = { una: '6%', todas: '62%', dos: '16%', pase: '50%', entrena: '42%' };
  T.galeria = (p, c) => {
    const X = window.X, nm = X.nombre(p, c), t = '(min-width:900px) 32vw, 100vw', G = '(min-width:900px) 56vw, 100vw', fo = p.sel && ['kb', 'hex', 'rod'].includes(p.id) ? [FOTO(p.id, p.sel), ...c.fotos.slice(1)] : c.fotos, L = fo.map((f, i) => `<figure>${X.foto(f, i ? t : G, i ? '' : nm, i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`);
    if (GV[p.id]) L.push(`<figure class="gal-v">${video(GV[p.id])}</figure>`); return `<div class="gal${p.sinEnvio ? '' : ' gal-e'}" style="--op:${OP[p.id] || '50%'}"><div class="gal-p">${L.join('')}</div><div class="gal-n">${L.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`;
  };
  const PIDE = { una: ['¿Cuál me conviene?', 'cual'], todas: ['¿Cuál me conviene?', 'cual'], dos: ['¿Cuál me conviene?', 'cual'], kb: ['¿Es mi peso?', 'peso'], hex: ['¿Es mi peso?', 'peso'], pase: ['¿Qué llevo el primer día?', 'llevo'], entrena: ['¿Lo necesito?', 'entrenador'], guante: ['¿Cuántas onzas?', 'onzas'] };
  T.trasP = p => PIDE[p.id] ? `<button type="button" class="pd-al" data-asesor="${PIDE[p.id][1]}" data-as-di="${PIDE[p.id][0]}"><b>${PIDE[p.id][0]}</b><span>Pregúntale a Renzo</span></button>` : '';
  T.alTalla = (p, c, t, v) => {
    const X = window.X, e = X.$('[data-eq]', v); if (p.sus) { S.pon(t); e.textContent = S.cuenta(p, t); } if (p.id === 'hex') e.textContent = `${t} son ${T.KG[t]} kilos.`;
    if (['kb', 'hex', 'rod'].includes(p.id)) { const g = X.$('.gal-0', v), f = FOTO(p.id, t), i = new Image(); i.src = `img/${f}-g.webp`; i.decode().catch(() => {}).then(() => { if (!g.isConnected) return; g.removeAttribute('srcset'); g.src = i.src; g.animate([{ transform: 'translateY(-5%)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.3,.7,.3,1)' }); }); }
  };

  /* ---------- a la bolsa: la foto baja en arco y la bolsa acusa el peso ---------- */
  T.vuela = async (desde, { id, t }, X) => {
    const a = desde.getBoundingClientRect(), bo = X.$('[data-bolsa]'); if (!a.width) return; X.$('.cab').classList.remove('fuera'); await new Promise(requestAnimationFrame); const b = bo.getBoundingClientRect(), v = desde.cloneNode(); v.removeAttribute('sizes'); v.className = 'vuelo'; v.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; D.body.append(v);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = Math.min(b.top, 20) + b.height / 2 - a.top - a.height / 2, e = 30 / a.width, P = Array.from({ length: 13 }, (_, i) => { const q = i / 12, y = dy * q - Math.sin(q * Math.PI) * Math.min(130, Math.abs(dy) * .28 + 40); return { transform: `translate(${(dx * q).toFixed(1)}px,${y.toFixed(1)}px) scale(${(1 + (e - 1) * Math.min(1, q * 1.25)).toFixed(4)})`, offset: q }; });
    await v.animate(P, { duration: 640, easing: 'cubic-bezier(.5,.05,.55,1)' }).finished.catch(() => {}); v.remove(); bo.animate([{ transform: 'none' }, { transform: 'translateY(5px)', offset: .3 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' });
  };
})();
