/* x-home.js: inicio de Detona, tarjetas con su nube de polvo, ficha y vuelo a la bolsa */
(() => {
const T = window.TIENDA, D = document;
const nb = (c, ex = '') => `<img class="nb" src="img/nb-${c.nb}.webp" alt="" aria-hidden="true" ${ex}>`;
const hora = h => { const m = h % 1 ? ':30' : '', x = Math.floor(h) % 24, y = x % 12 || 12; return `${y}${m} ${x < 12 ? 'a' : 'p'}.&nbsp;m.`; };
const cuanto = n => n <= 0 ? 'nada' : n === .5 ? 'media hora' : `${Math.floor(n)} hora${n >= 2 ? 's' : ''}${n % 1 ? ' y media' : ''}`;
T.hora = hora; T.cuanto = cuanto; // los usa Nico

/* tarjetas: detrás del envase, el polvo de su sabor */
T.dentroF = (p, c) => nb(c, 'loading="lazy"');
T.alColor = (t, p, c) => { t.classList.add('nueva'); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('on'))); setTimeout(() => t.classList.remove('on', 'nueva'), 1500); };

/* a la bolsa: vuela el envase y al llegar suelta un soplo de su polvo */
T.vuela = async (desde, { id, c }, X) => {
  const a = desde.getBoundingClientRect(), b = X.$('[data-bolsa]').getBoundingClientRect(), k = X.col(X.P[id], c); if (!a.width) return; X.$('.cab').classList.remove('fuera');
  const v = D.createElement('img'), lata = /lata\//.test(desde.src || ''); v.src = lata ? desde.src : `img/${c}-m.webp`; v.alt = ''; v.className = 'vuelo'; const al = Math.min(a.height, innerHeight * .8), an = lata ? al * .42 : al * .8, x0 = a.left + (a.width - an) / 2, y0 = a.top + (a.height - al) / 2;
  v.style.cssText = `left:${x0}px;top:${y0}px;width:${an}px;height:${al}px;object-fit:contain`; D.body.append(v); await v.decode?.().catch(() => {});
  const bx = b.left + b.width / 2, by = b.top + b.height / 2, dx = bx - x0 - an / 2, dy = by - y0 - al / 2;
  await v.animate([{ transform: 'none' }, { transform: `translate(${dx * .3}px,${dy * .15}px) scale(.55) rotate(-8deg)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(${30 / al}) rotate(6deg)` }], { duration: 700, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.catch(() => {}); v.remove();
  const s = D.createElement('img'); s.src = `img/nb-${k.nb}.webp`; s.alt = ''; s.className = 'soplo'; s.style.cssText = `left:${bx - 80}px;top:${by - 96}px;width:160px;height:200px`; D.body.append(s);
  s.animate([{ transform: 'scale(.1)', opacity: 1 }, { transform: 'scale(.55)', opacity: .95, offset: .45 }, { transform: 'scale(.75)', opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.15,.7,.3,1)' }).finished.catch(() => {}).then(() => s.remove());
};

/* ---------- ficha ---------- */
const FOTO = { blowup: ['chocan', 'Manos chocan latas de Blow Up! sobre una mesa'], whey: ['agita', 'Una mano sostiene un tomatodo con un batido'], c4polvo: ['mide', 'Polvo cayendo de una cuchara a un tomatodo'], onpre: ['mide', 'Polvo cayendo de una cuchara a un tomatodo'], creon: ['mide', 'Polvo cayendo de una cuchara a un tomatodo'] };
T.galeria = (p, c) => { const X = window.X, nm = X.nombre(p, c), t = '(min-width:900px) 32vw, 100vw', L = [X.foto(c.k, '(min-width:900px) 60vw, 100vw', nm, 'fetchpriority="high" class="gal-0"'), X.foto(c.k + '-n!', t, '', 'loading="lazy"')].map(x => `<figure>${x}</figure>`);
  L.push(`<figure class="gal-d"><dl>${c.dat.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>Como dice su etiqueta.</p></figure>`); if (FOTO[p.id]) L.push(`<figure>${X.foto(FOTO[p.id][0], t, FOTO[p.id][1], 'loading="lazy"')}</figure>`);
  return `<div class="gal"><div class="gal-p">${L.join('')}</div><div class="gal-n">${L.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`; };
T.extraP = (p, c) => !c.caf ? '' : `<div class="cf"><div class="cf-b" style="--k:${Math.min(1, c.caf / 200)}"><i></i></div><p>${c.caf > 200 ? `${c.caf} mg de cafeína: pasa el tope de 200 mg por toma. Empieza con media medida.` : c.caf === 200 ? '200 mg de cafeína: justo el tope por toma para un adulto sano.' : `${c.caf} mg de cafeína. El tope por toma para un adulto sano es 200 mg.`}</p></div>`;
T.trasP = p => { const q = p.colores[0].caf ? ['¿Puedo tomarlo de noche?', 'noche|' + p.id] : { whey: ['¿Cuánta proteína necesito?', 'cuanta'], creon: ['¿Cuál creatina me conviene?', 'creatinas'], cremas: ['¿Cuál creatina me conviene?', 'creatinas'], cremt: ['¿Cuál creatina me conviene?', 'creatinas'], intra: ['¿Aminos o proteína?', 'aminos'], alpha: ['¿Aminos o proteína?', 'aminos'], barebells: ['¿Tiene gluten o frutos secos?', 'alergia|barebells'], quest: ['¿Tiene gluten o frutos secos?', 'alergia|quest'] }[p.id]; return q ? `<button type="button" class="pd-al" data-asesor="${q[1]}" data-as-di="${q[0]}"><b>${q[0]}</b><span>Pregúntale a Nico</span></button>` : ''; };
T.viveP = (p, c, v) => v.style.setProperty('--sabor', c.hex);
/* en celular no hay mouse: la nube sale cuando la tarjeta cruza el medio de la pantalla */
T.siempre = X => { if (!X.tactil) return; let pide = 0; const mira = () => { pide = 0; for (const t of X.$$('.tj')) { if (t.classList.contains('nueva')) continue; const r = t.getBoundingClientRect(), y = r.top + r.height * .4; t.classList.toggle('on', y > innerHeight * .3 && y < innerHeight * .62); } }; const pedir = () => pide ||= requestAnimationFrame(mira); X.oye(window, 'scroll', pedir, { passive: true }); setTimeout(pedir, 500); };

/* ---------- inicio ---------- */
const TOP = [['blowup', 'bufresa'], ['whey', 'wheyore'], ['c4', 'hielo'], ['creon', 'creon'], ['pop', 'uva'], ['c4polvo', 'c4polvo'], ['barebells', 'bavella'], ['ghost', 'rosa']];
/* a qué hora entrenas: con 6 horas o menos antes de dormir, sin cafeína (Drake y otros, 2013) */
const HO = [['c4', 'hielo', 'C4 Energy Frozen Bombsicle lleva 160 mg por lata y cero azúcar.'], ['blowup', 'bumojito', 'Blow Up! es la que menos cafeína lleva de la tienda: 105.6 mg por lata.'], ['creon', 'creon', 'La creatina no lleva cafeína y sirve a cualquier hora del día.'], ['whey', 'wheyvai', 'Una proteína de vainilla con leche fría, después de entrenar.']];
const cual = (h, q) => q > 6 ? h < 10 ? 0 : 1 : q > 2.5 ? 2 : 3;
const HORAS = [5, 8, 11, 14, 17, 20].map(h => `<li style="--x:${(h - 5) / 17}">${hora(h)}</li>`).join('');
const hoH = X => `<section class="ho" aria-labelledby="ho-t"><div class="ho-h"><h2 class="gt" id="ho-t">¿A qué hora entrenas?</h2><div class="ho-d" role="group" aria-label="A qué hora te duermes"><span>Me duermo a las</span>${[22, 23, 24].map(h => `<button type="button" data-d="${h}" aria-pressed="${h === 23}">${hora(h)}</button>`).join('')}</div></div>
<div class="ho-r"><span class="ho-m" aria-hidden="true">Todavía puedes tomar cafeína</span><ul class="ho-k" aria-hidden="true">${HORAS}</ul><div class="ho-n" aria-hidden="true"><span class="ho-m">Mejor sin cafeína</span><ul class="ho-k">${HORAS}</ul></div><div class="ho-l" aria-hidden="true">${HO.map(([p, c], i) => nb(X.col(X.P[p], c), `loading="lazy" data-n="${i}"`) + `<img class="en" data-e="${i}" src="img/${c}-g.webp" alt="" loading="lazy">`).join('')}<b class="ho-v"></b></div><input type="range" min="5" max="22" step=".5" value="19" aria-label="Hora en que entrenas"></div>
<div class="ho-p"><div aria-live="polite"><h3></h3><p></p></div><div class="po-b"><button type="button" class="b" data-ho></button><a class="b b2">Ver la ficha</a></div></div></section>`;
function hoV(v, X) {
  const s = X.$('.ho', v), r = X.$('input', s), z = X.$('.ho-r', s), t = X.$('h3', s), q = X.$('.ho-p p', s), ag = X.$('[data-ho]', s), ve = X.$('.ho-p a.b', s), hv = X.$('.ho-v', s), li = X.$('.ho-l', s); let d = 23, ya = -1;
  const pon = () => { const h = +r.value, f = d - h, i = cual(h, f), [id, c, di] = HO[i], p = X.P[id], k = X.col(p, c), ta = p.tallas[0];
    z.style.setProperty('--v', (h - 5) / 17); z.style.setProperty('--c', (d - 6 - 5) / 17); r.setAttribute('aria-valuetext', hora(h).replace('&nbsp;', ' '));
    hv.innerHTML = hora(h); li.classList.toggle('iz', h > 15);
    t.innerHTML = f < 1 ? 'A esa hora ya te estás durmiendo: nada de cafeína.' : `Te queda${f === 1 ? '' : 'n'} ${cuanto(f)} antes de dormir: ${f > 6 ? 'puedes tomar cafeína' : 'mejor sin cafeína'}.`;
    q.innerHTML = `${di} <a href="#/i/cafeina">Por qué 6 horas</a>`;
    if (i === ya) return; ag.innerHTML = `<span>Agregar${ta === 'Única' ? '' : ' ' + ta}</span><b>${X.sol(X.pre(p, k, ta))}</b>`; ag.onclick = () => X.agrega(id, c, ta, 1, X.$(`[data-e="${i}"]`, s)); ve.href = `#/p/${id}/${c}`;
    X.$$('.en', s).forEach(e => e.classList.toggle('si', +e.dataset.e === i)); if (ya >= 0 && !X.quieto) X.$(`[data-n="${i}"]`, s).animate([{ opacity: 0, transform: 'scale(.25)' }, { opacity: 1, transform: 'scale(.8)', offset: .35 }, { opacity: 0, transform: 'scale(1.05)' }], { duration: 900, easing: 'cubic-bezier(.15,.7,.3,1)' }); ya = i; };
  X.oye(r, 'input', pon); X.$$('[data-d]', s).forEach(b => X.oye(b, 'click', () => { d = +b.dataset.d; X.$$('[data-d]', s).forEach(x => x.setAttribute('aria-pressed', x === b)); pon(); })); pon();
}
const POSTRE = [['wheych2', 'Chocolate con leche', '24 g de proteína por porción. El pote grande: 2.27 kg.', 'Gold Standard 100% Whey de chocolate con leche, con trozos de chocolate al lado'], ['wheyore', 'Galletas con crema', '24 g de proteína por porción. Con leche fría, sabe a helado.', 'Gold Standard 100% Whey de galletas con crema, con bolas de helado y galletas al lado']];
const psH = X => `<section class="ps"><h2 class="gt">Proteína con sabor a postre</h2><div class="ps-l">${POSTRE.map(([c, t, d, a]) => `<article><a class="ps-f" href="#/p/whey/${c}" aria-label="${a}">${nb(X.col(X.P.whey, c), 'loading="lazy"')}<img class="en" src="img/${c}-g.webp" alt="" loading="lazy" width="1000" height="1250"></a><div class="ps-t"><h3>${t}</h3><p>${d}</p><button type="button" class="b" data-ps="${c}"><span>Agregar</span><b>${X.sol(X.pre(X.P.whey, X.col(X.P.whey, c), 'Única'))}</b></button></div></article>`).join('')}</div></section>`;
const PASO = [['mide', 'Mide', 'Una medida rasa. La cuchara viene adentro, a veces enterrada en el polvo.', 'Polvo de proteína cae de una cuchara a un tomatodo'], ['agita', 'Agita', 'Primero el agua o la leche, bien fría; después el polvo. Tapa y agita 30 segundos.', 'Una mano sostiene un tomatodo de tapa roja con el batido hecho'], ['toma', 'Toma', 'Apenas lo haces es cuando está más frío y sin grumos.', 'Un hombre toma su batido en un parque']];
const pzH = X => `<section class="pz"><h2 class="gt">Cómo se prepara</h2><ol>${PASO.map(([f, t, d, a]) => `<li><div class="pz-f">${X.foto(f, '(min-width:900px) 38vw, 100vw', a, 'loading="lazy"')}</div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>`;
const PRE = [['Entreno de noche', 'noche'], ['¿Energizante o preentreno?', 'lataopre'], ['¿Cuándo se toma la creatina?', 'creatina'], ['¿Cuánta cafeína es mucha?', 'cafeina']];
const niH = X => `<section class="ni"><figure><img src="img/mesa-g.webp" srcset="img/mesa-m.webp 1000w, img/mesa-g.webp 1920w" sizes="(min-width:900px) 58vw, 100vw" alt="Dos personas conversan en la barra de un gimnasio, con un tomatodo y un café" loading="lazy" width="1920" height="1283"></figure><div><h2 class="gt">Pregúntale a Nico</h2><p>Es el asesor de la tienda. Te pregunta la hora y te dice qué te conviene, y también qué no.</p><form novalidate><label class="sr" for="ni-q">Tu pregunta para Nico</label><input id="ni-q" name="q" autocomplete="off" maxlength="120" placeholder="Entreno a las 8 de la noche, ¿qué tomo?"><button aria-label="Preguntar">${X.ico('der')}</button></form><ul>${PRE.map(([t, k]) => `<li><button type="button" data-asesor="${k}" data-as-di="${t}">${t}</button></li>`).join('')}</ul></div></section>`;
T.inicio = X => ({ t: '', html: PORTADA.html(X) + `<section class="sec"><div class="sec-h"><h2 class="gt">Los que más salen</h2><a class="en" href="#/c/todo">Ver todo</a></div><div class="rej">${TOP.map(([i, c]) => X.tarjeta(X.P[i], X.col(X.P[i], c), { tam: '(min-width:1100px) 24vw, 46vw' })).join('')}</div></section>` + hoH(X) + psH(X) + pzH(X) + niH(X) + X.beneficios() + X.boletin(),
  vive(v) { PORTADA.vive(v, X); hoV(v, X); X.alVer(X.$$('.ps-f', v), e => e.classList.add('ya'), { threshold: .45 }); X.$$('[data-ps]', v).forEach(b => X.oye(b, 'click', () => X.agrega('whey', b.dataset.ps, 'Única', 1, b.closest('article').querySelector('.en')))); const f = X.$('.ni form', v); X.oye(f, 'submit', e => { e.preventDefault(); const t = f.q.value.trim(); if (!t) return f.q.focus(); f.q.value = ''; window.NICO.A.pregunta(t); }); } });
})();
