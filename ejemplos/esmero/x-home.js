/* Esmero: el inicio y lo propio de cada página (sesiones, mensaje para separar la hora, textos) */
(() => {
const T = TIENDA, Q = T.Q, D = document, de = g => T.productos.filter(p => p.cat[0] === g), nb = T.NB, ALERTA = 'Si estás embarazada, tomas isotretinoína o tienes la piel bronceada, <a href="#/i/contacto">escríbenos</a> antes de pagar.';
/* una fila por paquete: cuánto sale cada sesión y cuánto ahorras, calculado de los precios */
const fila = (p, t) => { const n = T.num(t), a = T.ahorro(p, t); return `<i class="se-b"></i><span class="se-t"><b>${nb(t)}</b><small>${n > 1 ? nb(T.S(T.cada(p, t))) + ' cada una' : 'Para probar'}</small></span><span class="se-p"><b>${nb(T.S(p.tp[t]))}</b>${a > 0 ? `<small>Ahorras ${nb(T.S(a))}</small>` : ''}</span>`; };
const datos = p => `<dl class="se-d"><div><dt>Cada sesión dura</dt><dd>${nb(p.dura)}</dd></div><div><dt>Vienes</dt><dd>${nb(p.cada.toLowerCase())}</dd></div><div><dt>Tienes para usarlas</dt><dd>${nb(T.VALE)}</dd></div></dl>`;
const retrato = (X, p, ex) => X.foto(p.fotos[0], '(min-width:900px) 32vw, (min-width:700px) 46vw, 92vw', `${p.n}, foto del servicio`, `style="--py:${p.pos}%" ${ex}`);

const escogeH = X => { const p = Q.axilas; return `<section class="es" data-servicios aria-labelledby="es-t"><header class="es-h"><h2 id="es-t">Escoge tus sesiones</h2><p>Depilación láser. Pagas por zona.</p></header>
<div class="es-z" role="group" aria-label="Zona">${de('laser').map(z => `<button type="button" data-zona="${z.id}" aria-pressed="${z === p}">${z.c || z.n}</button>`).join('')}</div><div class="es-f">${retrato(X, p, 'loading="lazy"')}</div>
<div class="es-c"><h3 data-nz>${p.n}</h3><fieldset class="es-r"><legend class="sr">¿Cuántas sesiones?</legend>${p.tallas.map((t, i) => `<label class="se-r"><input type="radio" name="ses" value="${t}"${i ? '' : ' checked'}><span class="se-i">${fila(p, t)}</span></label>`).join('')}</fieldset>
<div data-da>${datos(p)}</div><button class="b b-ag" type="button" data-pon><span>Agregar a la bolsa</span><b>${nb(T.S(p.precio))}</b></button><p class="se-n">${ALERTA}</p></div></section>`; };

const facialH = X => `<section class="sec fa" aria-labelledby="fa-t"><header><h2 id="fa-t">Faciales</h2><p>Ven con la cara como esté. La limpiamos aquí y sales con bloqueador.</p><a class="en" href="#/c/faciales">Ver los faciales</a></header>${X.rejilla(de('faciales').map(p => [p, p.colores[0]]))}</section>`;
const masajeH = X => { const l = de('masajes'); return `<section class="sec ma" aria-labelledby="ma-t"><div class="ma-d"><h2 id="ma-t">Masajes</h2><p>Tú pides la presión. Nosotros ponemos el aceite tibio y la luz baja.</p><ul>${l.map((p, i) => `<li><a href="#/p/${p.id}/u" data-ma="${i}"${i ? '' : ' class="on"'}>${X.foto(p.fotos[0], '110px', '', 'loading="lazy"')}<b>${p.c || 'Relajante'}</b><small>${nb(p.b)}</small><em>${nb(T.S(p.precio))}</em></a></li>`).join('')}</ul></div><div class="ma-f" aria-hidden="true">${l.map((p, i) => X.foto(p.fotos[0], '(min-width:900px) 46vw, 1px', '', `loading="lazy"${i ? '' : ' class="on"'}`)).join('')}</div></section>`; };
const comoH = () => `<section class="sec cm" aria-labelledby="cm-t"><div class="cm-d"><h2 id="cm-t">${T.SEP}</h2><ol><li><b>Pagas aquí</b><span>A la hora que quieras, con Yape, Plin o tarjeta.</span></li><li><b>Nos escribes</b><span>Al terminar te dejamos el mensaje listo, con tu pedido y lo que compraste.</span></li><li><b>Vienes</b><span>${nb('Te damos dos o tres horas libres y escoges una. La mueves sin costo hasta 24 horas antes.')}</span></li></ol></div>
<figure class="cm-c"><p class="cm-a">${nb(T.mensaje([{ id: 'axilas', t: '6 sesiones' }], 'Ana', T.pedido))}</p><p class="cm-b">${nb('Hola, Ana. Tenemos el jueves a las 4 p. m. o el sábado a las 10 a. m.')}</p><p class="cm-a">El sábado, por favor.</p><p class="cm-b">${nb('Listo, sábado 10 a. m. Aféitate la zona el viernes.')}</p><figcaption>Conversación de ejemplo</figcaption></figure></section>`;
const antesH = () => `<section class="sec cu" aria-labelledby="cu-t"><header><h2 id="cu-t">Antes de venir</h2><a class="en" href="#/i/guia">Ver también qué hacer después</a></header><div>${[['Láser', 'laser'], ['Faciales', 'faciales'], ['Masajes', 'masajes']].map(([t, k]) => `<section><h3>${t}</h3><ul>${T.ANTES[k].map(x => `<li>${nb(x)}</li>`).join('')}</ul></section>`).join('')}</div></section>`;
const regaloH = X => `<section class="rg" aria-labelledby="rg-t"><div class="rg-f">${X.foto('regalo-1', '(min-width:900px) 50vw, 100vw', 'Caja de regalo blanca con cinta negra', 'loading="lazy"')}</div><div class="rg-d"><h2 id="rg-t">Regala una hora sin celular</h2><p>${nb('Una tarjeta de S/ 100, S/ 200 o S/ 300. La otra persona escoge si va por un facial o por un masaje.')}</p><a class="b" href="#/p/regalo/u">Ver la tarjeta</a></div></section>`;

T.inicio = X => ({ t: '', html: PORTADA.html(X) + escogeH(X) + facialH(X) + masajeH(X) + comoH() + antesH() + regaloH(X) + X.beneficios() + X.boletin(), vive(v) {
  window.PO = PORTADA.vive(v, X);
  /* ---- escoger zona y sesiones ---- */
  const s = X.$('.es', v), f = X.$('.es-f', s), bt = X.$('[data-pon]', s), rs = X.$$('.es-r input', s); let p = Q.axilas;
  const t = () => rs.find(r => r.checked).value, pone = () => { const b = X.$('b', bt), q = nb(T.S(p.tp[t()])); if (b.textContent === q) return; b.textContent = q; if (!X.quieto) b.animate([{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
  rs.forEach(r => X.oye(r, 'change', pone));
  const trae = q => { const d = D.createElement('div'); d.innerHTML = retrato(X, q, ''); return d.firstElementChild; };
  X.$$('[data-zona]', s).forEach((b, i, l) => { X.oye(b, 'click', async () => {
    if (p.id === b.dataset.zona) return; p = Q[b.dataset.zona]; l.forEach(x => x.setAttribute('aria-pressed', x === b)); const z = b.parentElement; if (z.scrollWidth > z.clientWidth) z.scrollTo({ left: b.offsetLeft - (z.clientWidth - b.offsetWidth) / 2, behavior: X.quieto ? 'auto' : 'smooth' });
    X.$('[data-nz]', s).textContent = p.n; X.$$('.se-i', s).forEach((e, j) => e.innerHTML = fila(p, p.tallas[j])); X.$('[data-da]', s).innerHTML = datos(p); pone();
    const q = p, im = trae(q); await im.decode?.().catch(() => {}); if (p !== q) return; f.append(im); if (!X.quieto) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' }).finished.catch(() => {}); while (f.firstElementChild && f.firstElementChild !== im && p === q) f.firstElementChild.remove();
  }); X.oye(b, 'pointerenter', () => trae(Q[b.dataset.zona]), { once: true }); });
  X.oye(bt, 'click', () => X.agrega(p.id, 'u', t(), 1, f.lastElementChild));
  /* ---- masajes: la foto sigue a la fila ---- */
  const ms = X.$$('[data-ma]', v), mf = X.$$('.ma-f img', v), ve = i => { ms.forEach((a, j) => a.classList.toggle('on', i === j)); mf.forEach((a, j) => a.classList.toggle('on', i === j)); }; ms.forEach((a, i) => { X.oye(a, 'pointerenter', () => ve(i)); X.oye(a, 'focus', () => ve(i)); });
} });

/* ---------- la ficha ---------- */
T.trasP = p => p.id === 'regalo' ? '' : (p.cat[0] === 'laser' ? `<p class="se-n">${ALERTA}</p>` : '') + datos(p);
T.viveP = (p, c, v) => {
  X.$('.pd', v).dataset.p = p.id; const o = X.$('.op-t', v), q = X.$(':scope>p', o), n = X.$('[data-tn]', q); n.classList.add('sr'); q.innerHTML = p.id === 'regalo' ? '¿De cuánto la quieres?' : '¿Cuántas sesiones?'; q.append(n);
  if (p.id !== 'regalo') X.$$('[data-ta]', o).forEach(b => { b.classList.add('se-r'); b.innerHTML = `<span class="se-i">${fila(p, b.dataset.ta)}</span>`; });
  X.$$('.ent:not([hidden]) p', v).forEach(e => e.textContent = p.id === 'regalo' ? 'La tarjeta llega a tu correo apenas pagas.' : T.SEP + '.');
};
/* ---------- colección ---------- */
T.viveC = (k, C, v) => { const c = X.$('[data-cta]', v), f = () => { const t = c.textContent.replace('producto', 'servicio'); if (t !== c.textContent) c.textContent = t; }, o = new MutationObserver(f); f(); o.observe(c, { childList: true, characterData: true, subtree: true }); X.alSalir(() => o.disconnect()); };
T.llena = (g, n) => { if (!n) X.$('.vac p', g).textContent = 'No hay servicios con esos filtros.'; };
/* ---------- pagar y gracias ---------- */
T.viveG = (u, v, X) => {
  if (v.classList.contains('v-pagar')) { const i = X.$('.pag input', v); T.quien = () => i.value.trim().split(/\s+/)[0] || 'Ana'; if (!T.soloR(u.l)) X.$$('.pag legend', v)[1].textContent = '2. Tu hora'; return; }
  if (!v.classList.contains('v-gracias') || !u.l || T.soloR(u.l)) return; const m = T.mensaje(u.l, T.quien?.() || 'Ana', T.pedido), h = D.createElement('div'); h.className = 'gm';
  h.innerHTML = `<p class="cm-a">${X.esc(nb(m))}</p><button class="b" type="button"><span>Copiar mensaje</span></button>`; X.$('.gra-p>p', v).after(h); const b = X.$('button', h);
  X.oye(b, 'click', async () => { let ok = 1; try { await navigator.clipboard.writeText(m); } catch { const a = D.createElement('textarea'); a.value = m; a.className = 'sr'; h.append(a); a.select(); try { ok = D.execCommand('copy'); } catch { ok = 0; } a.remove(); b.focus({ preventScroll: true }); } X.$('span', b).textContent = ok ? 'Mensaje copiado' : 'Mantén presionado el texto para copiarlo'; });
};
/* ---------- lo que cambia porque aquí no se envía nada ---------- */
T.prende = X => {
  /* si alguien cambia de página antes de que acabe la transición, el navegador la corta y avisa: no es un error */
  addEventListener('unhandledrejection', e => { if (/transition was skipped/i.test(e.reason?.message || '')) e.preventDefault(); });
  X.$$('.pie a[href="#/i/envios"]').forEach(a => a.textContent = T.paginas.envios.t); const m = X.$('.men-p a[href="#/i/envios"]'); m.innerHTML = X.ico('chat') + ' ' + T.paginas.envios.t; const c = X.$('.men-p a[href="#/i/contacto"]'); c.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.5-5.7 6.5-11a6.5 6.5 0 0 0-13 0c0 5.3 6.5 11 6.5 11Z"/><path d="M12 12.5a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z"/></svg> Contacto'; X.$('.pie-b p').textContent = 'Paga con Yape, Plin o tarjeta'; X.$('.pie nav a[href="#/i/guia"]').remove();
  const h = X.$('#hoja'); new MutationObserver(() => { const b = X.$('[data-ra]', h), a = X.$('.ra>div>a', h); if (!b || !a) return; const g = b.dataset.ra.startsWith('regalo'); h.dataset.p = g ? 'regalo' : ''; const t = g ? 'Ver la tarjeta' : 'Ver el servicio'; if (a.textContent === t) return; a.textContent = t; if (!g) X.$$('[data-ra]', h).forEach(x => { const [id, , s] = x.dataset.ra.split('/'); x.classList.add('se-r'); x.innerHTML = `<span class="se-i">${fila(Q[id], s)}</span>`; }); }).observe(h, { childList: true });
};
T.siempre = (X, v) => { if (v.classList.contains('v-favoritos')) { const p = X.$('.vac p', v); if (p) p.textContent = 'Toca el corazón de un servicio y lo guardas aquí.'; } };
})();
