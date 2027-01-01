/* asesor.js: asesor de ejemplo. Conversa con botones y con texto libre, recomienda del catálogo de la tienda, contesta con sus datos
   y mete productos al pedido. No llama a ningún servicio: todo se resuelve en la página.
   o = { titulo, sub, pista, nodo(clave, texto) -> { di, ficha, op, al }, entiende(texto) -> clave, ficha(id) -> html, mete(id) -> clave, va(ruta), modal } */
window.Asesor = { monta(o) {
  'use strict';
  const D = document, R = D.documentElement, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), espera = ms => new Promise(r => setTimeout(r, ms));
  const limpia = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿?¡!.,;:]/g, ' ').replace(/\s+/g, ' ').trim(), chica = matchMedia(o.modal || '(max-width: 760px), (max-height: 480px)');
  const p = D.createElement('section'); p.className = 'as'; p.id = 'asesor'; p.inert = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', o.titulo);
  p.innerHTML = `<div class="as-p" aria-hidden="true"></div><header><div><b>${o.titulo}</b><span>${o.sub}</span></div><button type="button" class="as-x" aria-label="Cerrar el asesor"></button></header><div class="as-l" role="log" aria-live="polite" tabindex="0" data-lenis-prevent></div><div class="as-o" role="group" aria-label="Respuestas"></div><form novalidate><label><span>Escribe tu pregunta</span><input name="t" autocomplete="off" maxlength="120" placeholder="${o.pista}"></label><button aria-label="Enviar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>`;
  D.body.append(p);
  const l = p.querySelector('.as-l'), ops = p.querySelector('.as-o'), f = p.querySelector('form'); let turno = 0, si = false, vuelve = null, empezo = false;
  /* baja hasta el final, pero sin pasarse del comienzo de la respuesta: se lee desde su primera línea */
  let desde = null; const baja = () => l.scrollTo({ top: Math.min(l.scrollHeight, desde ? desde.offsetTop - l.offsetTop - 14 : 1e9), behavior: 'smooth' });
  const pon = (c, h) => { const b = D.createElement('div'); b.className = 'as-m ' + c; b.innerHTML = h; l.append(b); baja(); return b; };
  const ponOp = a => { ops.innerHTML = a.map(x => `<button type="button" data-k="${esc(x[1])}">${x[0]}</button>`).join(''); requestAnimationFrame(baja); };
  async function dice(n) {
    if (!n) return; const t = ++turno; desde = null; ponOp([]);
    for (const m of [].concat(n.di || [])) { const b = pon('as-a as-w', '<i></i><i></i><i></i>'); desde ||= b; await espera(Math.min(950, 300 + m.length * 5)); if (t !== turno) return b.replaceWith(); b.className = 'as-m as-a'; b.innerHTML = m.replace(/(\d) (?=(?:cm|mm|m|kg|g|ml|L)\b)/g, '$1\u00a0').replace(/S\/ (?=\d)/g, 'S/\u00a0'); baja(); }
    n.al?.(p); for (const x of n.ficha || []) { await espera(130); if (t !== turno) return; pon('as-f', o.ficha(x)); }
    ponOp(n.op || []);
  }
  const sigue = (k, t) => { if (k.startsWith('#/')) { if (chica.matches || k === '#/pagar') cierra(); return o.va(k); } dice(o.nodo(k, t)); };
  function abre(k) { if (!si) { si = true; vuelve = D.activeElement; p.inert = false; p.classList.add('on'); R.classList.add('con-as'); } if (k) { empezo = true; sigue(k); } else if (!empezo) { empezo = true; sigue('inicio'); } setTimeout(() => si && p.querySelector(chica.matches ? '.as-x' : 'input').focus({ preventScroll: true }), 80); }
  function cierra() { if (!si) return; si = false; p.classList.remove('on'); p.inert = true; R.classList.remove('con-as'); if (p.contains(D.activeElement) || D.activeElement === D.body) vuelve?.focus?.({ preventScroll: true }); }
  D.addEventListener('click', e => { const b = e.target.closest?.('[data-asesor]'); if (!b) return; e.preventDefault(); const k = b.dataset.asesor, q = b.dataset.asDi; if (k && q !== undefined) { empezo = true; pon('as-t', esc(q || b.textContent.trim())); } si && !k ? cierra() : abre(k); });
  p.addEventListener('click', e => { const q = s => e.target.closest(s); let b; if (q('.as-x')) return cierra(); if (b = q('[data-k]')) { pon('as-t', b.innerHTML); return sigue(b.dataset.k); } if (b = q('[data-as-mete]')) { b.disabled = true; setTimeout(() => { b.disabled = false; }, 900); return sigue(o.mete(b.dataset.asMete, b)); } if (q('a[href^="#"]') && chica.matches) cierra(); });
  f.addEventListener('submit', e => { e.preventDefault(); const t = f.t.value.trim(); if (!t) return; f.t.value = ''; pon('as-t', esc(t)); sigue(o.entiende(limpia(t), t), t); });
  D.addEventListener('keydown', e => { if (e.key === 'Escape' && si) cierra(); }); D.addEventListener('caja', cierra); addEventListener('hashchange', cierra); // al abrir la bolsa, el asesor se va
  /* una pregunta escrita fuera del panel */
  const pregunta = t => { empezo = true; abre(); pon('as-t', esc(t)); sigue(o.entiende(limpia(t), t), t); };
  return { abre, cierra, limpia, pregunta, get si() { return si; }, p };
} };
