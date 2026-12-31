/* pixel.js: la lengüeta de Pixel dentro de cada web de ejemplo. Con ?grabar=1 no aparece, para filmar la web limpia.
   Se esconde sola cuando la web abre su menu, su bolsa o su pago (html.fijo, body[data-v=pagar]) y, en celular, su asesor (html.con-as), para no tapar botones.
   En celular sale solo en la portada y en la página de gracias: en las demás taparía precios y filtros. */
(() => {
  if (/[?&]grabar=1/.test(location.search)) return;
  const d = document, quiere = (d.currentScript && d.currentScript.dataset.quiere) || 'tienda', s = d.createElement('style');
  s.textContent = `.px-l{position:fixed;right:0;top:50%;z-index:900;transform:translate(0,-50%);display:flex;flex-direction:column;font:600 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;box-shadow:0 6px 24px #0005;border-radius:10px 0 0 10px;overflow:hidden;transition:transform .45s cubic-bezier(.22,.61,.36,1)}
.px-l a{writing-mode:vertical-rl;transform:rotate(180deg);display:flex;align-items:center;justify-content:center;width:34px;text-decoration:none;white-space:nowrap}
.px-l .px-a{background:#C6341E;color:#fff;padding:14px 0}.px-l .px-b{background:#fff;color:#111113;padding:12px 0}.px-l a:focus-visible{outline:3px solid #111113;outline-offset:-4px}
html.fijo .px-l,body[data-v="pagar"] .px-l,.px-l.px-f{transform:translate(110%,-50%)}
.px-l.px-f,html.fijo .px-l,html.con-as .px-l{box-shadow:none}
@media(hover:hover){.px-l .px-a:hover{background:#a82a17}.px-l .px-b:hover{background:#eee}}
@media(max-width:760px),(max-height:480px){html.con-as .px-l{transform:translate(110%,-50%)}}
@media(max-width:700px),(max-height:480px){.px-l .px-b{display:none}.px-l a{width:26px;font-size:12px}.px-l .px-a{padding:12px 0}body[data-v]:not([data-v="inicio"]):not([data-v="gracias"]) .px-l{transform:translate(110%,-50%)}}
@media print{.px-l{display:none}}`;
  d.head.append(s);
  const l = d.createElement('div'); l.className = 'px-l'; l.innerHTML = `<a class="px-b" href="/ejemplos/">Otros ejemplos</a><a class="px-a" href="/#cotiza-${quiere}">Quiero una así</a>`;
  d.body.append(l);
  // se aparta cuando debajo tiene un botón (en celular, también una tarjeta de producto): nunca tapa el «+»
  const m = matchMedia('(max-width:700px),(max-height:480px)'); let t = 0;
  const mira = () => { t = 0; const c = m.matches, q = 'button,input,select,textarea,.b' + (c ? ',.tj' : ''), W = d.documentElement.clientWidth, h = l.offsetHeight, y = innerHeight / 2; let tapa = false; for (let k = -4; k < 5 && !tapa; k++) for (const x of [6, c ? 25 : 32]) if (d.elementsFromPoint(W - x, y + h * k / 8).some(e => { const b = !l.contains(e) && e.closest(q); return b && (c || b.offsetWidth < 420); })) { tapa = true; break; } l.classList.toggle('px-f', tapa); };
  const pide = () => { t = t || setTimeout(mira, 90); };
  addEventListener('scroll', pide, { passive: true }); addEventListener('resize', pide); addEventListener('hashchange', () => setTimeout(mira, 500)); setTimeout(mira, 1200);
})();
