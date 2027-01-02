// Inicio de Porción: portada, los tres programas, cómo se separa la hora, la primera consulta, los otros casos, la cocina y las preguntas
(() => {
const T = window.TIENDA, D = document, DUR = T.DUR, KD = T.KD, TAM = '(min-width:1100px) 23vw, (min-width:700px) 31vw, 46vw';
const s = n => 'S/\u00a0' + n.toLocaleString('en-US'), plati = n => Array.from({ length: n }, () => '<span><img src="at/platito.webp" width="168" height="168" alt=""></span>').join('');
const cuenta = k => T.NBU(`${DUR[k].c} consultas en ${k}, una cada dos semanas. Sueltas cuestan ${s(DUR[k].suelto)}.`);

/* ---------- los programas: un plato por consulta ---------- */
const programas = X => `<section class="pg" aria-labelledby="pg-t"><figure class="pg-f">${KD.map(k => X.foto(DUR[k].f, '(min-width:900px) 42vw, 64px', '', `data-k="${k}"${k === T.mes ? ' class="on"' : ''}`)).join('')}</figure>
<div class="pg-d"><h2 id="pg-t">Escoge tu programa</h2><p class="pg-s">Un solo pago, y no se renueva.</p>
<fieldset class="pg-o"><legend class="sr">Cuánto dura</legend>${KD.map(k => { const d = DUR[k]; return `<label><input type="radio" name="dura" value="${k}"${k === T.mes ? ' checked' : ''}>${X.foto(d.f, '68px', '')}<span class="pg-n"><b>${T.NBU(k)}</b><small>${d.c} consultas</small></span><span class="pg-v"><b>${s(d.p)}</b><small>${s(d.mes)} al mes</small></span></label>`; }).join('')}</fieldset>
<div class="pg-p" aria-hidden="true">${plati(DUR[T.mes].c)}</div><p class="pg-r" role="status">${cuenta(T.mes)}</p>
<button class="b pg-b" type="button"><span>Agregar a la bolsa</span><b>${s(DUR[T.mes].p)}</b></button>
<ul class="pg-i">${['Primera consulta de 60 minutos y controles de 30', 'Grasa y músculo medidos en cada control', 'Tu guía de porciones y el menú de la semana', 'Tus dudas por mensaje, de lunes a viernes'].map(t => `<li>${X.ico('ok')}<span>${T.NBU(t)}</span></li>`).join('')}</ul><a class="en" href="#/p/programa/u">Ver el programa completo</a></div></section>`;
const viveProgramas = (v, X) => {
  const { $, $$ } = X, sec = $('.pg', v), caja = $('.pg-p', sec), bt = $('.pg-b', sec), pr = $('b', bt), re = $('.pg-r', sec);
  sec.addEventListener('change', e => {
    const k = e.target.value; if (!DUR[k]) return; T.mes = k; $$('.pg-f img', sec).forEach(i => i.classList.toggle('on', i.dataset.k === k)); re.textContent = cuenta(k);
    pr.textContent = s(DUR[k].p); if (!X.quieto) pr.animate([{ transform: 'translateY(7px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' });
    /* los platos que ya estaban se corren; los nuevos salen de debajo del último */
    const hay = [...caja.children], antes = hay.map(x => x.getBoundingClientRect().left), n = DUR[k].c; while (caja.children.length > n) caja.lastElementChild.remove(); if (caja.children.length < n) caja.insertAdjacentHTML('beforeend', plati(n - caja.children.length)); if (X.quieto) return;
    const ult = antes[Math.min(hay.length, n) - 1]; [...caja.children].forEach((x, i) => { const r = x.getBoundingClientRect().left, d = (i < antes.length ? antes[i] : ult) - r, nu = i >= antes.length; if (Math.abs(d) < .5 && !nu) return; x.firstChild.animate([{ transform: `translateX(${d}px) rotate(${nu ? -70 : -d * .8}deg)` }, { transform: 'none' }], { duration: nu ? 420 : 320, delay: nu ? (i - antes.length) * 26 : 0, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' }); });
  });
  bt.addEventListener('click', () => X.agrega('programa', 'u', T.mes, 1, caja));
};

/* ---------- pagas hoy y separas tu hora por mensaje ---------- */
const MENSAJES = [[0, 'Hola, Ana. Ya tenemos tu programa de 3 meses. ¿Qué te queda mejor esta semana, mañana o tarde?'], [1, 'Tarde. El jueves salgo a las 5.'], [0, 'Jueves a las 6 p. m. en Jesús María, entonces. Trae fotos de lo que comiste estos tres días, sin arreglarlas.']];
const mensajes = () => `<section class="sec cv" aria-labelledby="cv-t"><div class="cv-d"><h2 id="cv-t">Pagas hoy y separas tu hora por mensaje</h2><p>Te escribimos de lunes a sábado con las horas libres de esa semana. Si después no puedes, avisas un día antes y la cambiamos.</p></div><figure class="cv-c"><ol>${MENSAJES.map(([yo, t]) => `<li${yo ? ' class="yo"' : ''}><span class="sr">${yo ? 'Ana' : 'Porción'}: </span>${T.NBU(t)}</li>`).join('')}</ol><figcaption>Conversación de ejemplo</figcaption></figure></section>`;

/* ---------- la primera hora: cada raya mide lo que dura ---------- */
const HORA = [[20, 'Nos cuentas tu semana', 'Qué desayunas, a qué hora almuerzas y qué pasa los domingos.'], [10, 'Te medimos', 'Grasa y músculo, en una balanza y sin zapatos.'], [30, 'Servimos tu plato', 'Con lo que cocinas siempre, armamos tu medida y el menú de la primera semana.']];
const hora = X => `<section class="sec ph" aria-labelledby="ph-t"><header class="sec-h"><h2 id="ph-t">La primera hora</h2></header><img src="img/hora-m.webp" srcset="img/hora-m.webp 900w, img/hora-g.webp 1700w" sizes="(min-width:900px) 92vw, 100vw" width="1700" height="1133" loading="lazy" decoding="async" alt="Dos mujeres conversan en la mesa de una cocina, con un cuaderno abierto y una palta"><ol>${HORA.map(([m, t, d]) => `<li style="--m:${m}"><p class="ph-m">${m}\u00a0minutos</p><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol><button class="b" type="button" data-rapida="consulta/u">Agregar la primera consulta, ${s(X.P.consulta.precio)}</button></section>`;

const otros = X => `<section class="sec ot" aria-labelledby="ot-t"><header class="sec-h"><h2 id="ot-t">Si tu caso es otro</h2></header><div class="rej">${['deporte', 'pareja', 'familia', 'lonchera'].map(id => X.tarjeta(X.P[id], X.P[id].colores[0], { tam: TAM, sinMu: 1 })).join('')}</div></section>`;
const cocina = X => `<section class="co-me" aria-labelledby="me-t"><header class="sec-h"><h2 id="me-t">Para tu cocina</h2><a href="#/c/cocina">Ver todo</a></header><div class="rej">${['balanza', 'tapers', 'recetario', 'cuaderno'].map(id => X.tarjeta(X.P[id], X.P[id].colores[0], { tam: TAM, sinMu: 1 })).join('')}</div></section>`;

const PREG = [['¿Me van a quitar el arroz?', 'No. En la primera consulta vemos cuánto te sirves hoy y cuánto te conviene. Casi siempre cambia la cantidad y lo que va al lado.'], ['¿Cuánto voy a bajar?', 'No te vamos a dar un número. Depende de tu cuerpo, de tu rutina y de lo que buscas, que a veces no es bajar. En cada control ves tu medición de grasa y músculo.'], ['¿Y si un día no puedo ir?', 'Avisas un día antes y la cambiamos sin costo. Si avisas el mismo día, esa consulta se cuenta como usada.'], ['¿Por videollamada es igual?', 'Dura y cuesta lo mismo. Lo único que no se puede hacer por video es la medición, y puedes venir un día solo para eso.'], ['Tengo diabetes o presión alta, ¿puedo ir?', 'Escríbenos antes de pagar y trae tus últimos análisis. La consulta acompaña lo que te indicó tu médico y no lo reemplaza.'], ['¿Se cobra todos los meses?', 'No. Pagas una vez por todo el programa. Cuando termina, tú decides si tomas otro.']];
const preguntas = X => `<section class="sec pq" aria-labelledby="pq-t"><h2 id="pq-t">Lo que siempre preguntan</h2><div>${PREG.map(([a, b]) => `<details><summary>${a}${X.ico('mas')}</summary><p>${b}</p></details>`).join('')}</div></section>`;

T.inicio = X => ({ t: '', html: window.PORTADA.html(X) + programas(X) + mensajes() + hora(X) + otros(X) + cocina(X) + preguntas(X) + X.beneficios() + X.boletin(), vive: v => { window.PO = window.PORTADA.vive(v, X); viveProgramas(v, X); X.alSalir(() => { window.PO = null; }); } });

/* ---------- ficha del programa: la duración cambia la foto, la cuenta y lo que queda escogido en el inicio ---------- */
const cuentaF = k => DUR[k].m > 1 ? cuenta(k).replace('Sueltas', `Te sale a ${s(DUR[k].mes)} al mes. Sueltas`) : cuenta(k);
const orden = p => p.id === 'programa' ? [DUR[T.mes].f, ...p.colores[0].fotos.filter(f => f !== DUR[T.mes].f)] : p.colores[0].fotos;
/* el tercer cuadro de cada ficha es un plato con su medida: lo que dura, cuántos son o cuánto entra */
T.galeria = (p, c) => { const X = window.X, l = orden(p); return `<div class="gal"><div class="gal-p">${l.map((f, i) => `<figure data-f="${f}">${X.foto(f, i ? '(min-width:900px) 28vw, 100vw' : '(min-width:900px) 54vw, 100vw', i ? '' : X.nombre(p, c), i ? 'loading="lazy"' : 'fetchpriority="high" class="gal-0"')}</figure>`).join('')}${p.med ? `<figure class="gal-m"><p><b>${p.med[0]}</b>${p.med[1]}</p></figure>` : ''}</div><div class="gal-n">${[...l, ...(p.med ? [0] : [])].map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`; };
T.extraP = p => p.id === 'programa' ? `<p class="eq" data-eq>${cuentaF(T.mes)}</p>` : '';
T.alTalla = (p, c, t, v) => {
  if (p.id !== 'programa') return; const X = window.X, g = X.$('.gal-p', v), f = X.$(`[data-f="${DUR[t].f}"]`, g); T.mes = t; X.$('[data-eq]', v).textContent = cuentaF(t); if (!f || f === g.firstElementChild) { g.scrollTo({ left: 0, behavior: X.quieto ? 'auto' : 'smooth' }); return; }
  X.$$('.gal-0', g).forEach(i => i.classList.remove('gal-0')); const im = X.$('img', f); im.classList.add('gal-0'); im.sizes = '(min-width:900px) 54vw, 100vw'; im.alt = X.nombre(p, c); g.prepend(f); g.scrollLeft = 0; if (!X.quieto) im.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
};
T.viveP = (p, c, v, X) => { if (p.id !== 'programa') return; const b = X.$(`[data-ta="${T.mes}"]`, v); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); };

/* ---------- pagar: si nada viaja, el paso 2 habla de la hora y no de la dirección ---------- */
T.viveG = (u, v, X) => { const e = X.$$('.pag legend', v)[1]; if (e && !u.l.some(i => !X.P[i.id].sinEnvio)) e.textContent = '2. Tu hora'; };

/* ---------- gracias: el plato servido y el primer mensaje ---------- */
T.graciasH = (u, X) => { const se = u.l.find(i => X.P[i.id].sinEnvio), q = se && (se.id === 'programa' ? `tu programa de ${se.t}` : { consulta: 'tu primera consulta', control: 'tu control', medicion: 'tu medición', deporte: 'tu programa deportivo', pareja: 'su programa en pareja', familia: 'su programa familiar', lonchera: 'tu consulta de loncheras' }[se.id]);
  return `<div class="gr"><img src="at/p1-m.webp" srcset="at/p1-m.webp 720w, at/p1-g.webp 1280w" sizes="300px" width="1280" height="1280" alt="Un plato servido: la mitad de ensalada, un cuarto de pollo y un cuarto de arroz">${se ? `<p>${T.NBU(`Hola, Ana. Ya tenemos ${q}. ¿Qué te queda mejor esta semana, mañana o tarde?`)}<small>Así te escribimos. Es un mensaje de ejemplo.</small></p>` : ''}</div>`; };

/* ---------- a la bolsa: los platos se apilan y se van juntos; una foto sola vuela como siempre ---------- */
T.vuela = async (desde, _, X) => {
  const bo = X.$('[data-bolsa]'); X.$('.cab').classList.remove('fuera'); const L = desde.matches('.pg-p') ? X.$$('img', desde) : [desde.matches('img') ? desde : X.$('img', desde)].filter(Boolean); if (!L.length || !L[0].getBoundingClientRect().width) return;
  const b = bo.getBoundingClientRect(), bx = b.left + b.width / 2, by = Math.max(b.top, 8) + b.height / 2, n = L.length;
  await Promise.all(L.map((im, i) => {
    const a = im.getBoundingClientRect(), v = im.cloneNode(); v.removeAttribute('sizes'); v.className = 'vuelo'; v.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;border-radius:${n > 1 ? '50%' : '14px'};z-index:${90 + i}`; D.body.append(v);
    const dx = bx - a.left - a.width / 2, dy = by - a.top - a.height / 2, e = 26 / a.width, P = Array.from({ length: 11 }, (_, j) => { const q = j / 10; return { transform: `translate(${(dx * q).toFixed(1)}px,${(dy * q - Math.sin(q * Math.PI) * Math.min(90, Math.abs(dy) * .16 + 20)).toFixed(1)}px) scale(${(1 + (e - 1) * q).toFixed(3)})`, offset: q }; });
    if (n > 1) im.style.visibility = 'hidden'; return v.animate(P, { duration: 560, delay: (n - 1 - i) * Math.min(28, 190 / n), easing: 'cubic-bezier(.5,.05,.4,1)', fill: 'both' }).finished.catch(() => {}).then(() => { v.remove(); });
  }));
  setTimeout(() => L.forEach(im => { im.style.visibility = ''; }), 500); bo.animate([{ transform: 'none' }, { transform: 'translateY(4px)', offset: .35 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
};
})();
