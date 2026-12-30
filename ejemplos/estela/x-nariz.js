/* x-nariz.js: la Nariz, asesor de Estela. Recomienda por persona, olor, nota, casa, nombre o precio y contesta de muestra, envío, cambios,
   pago y suscripción. Detrás de la conversación aparece el perfume del que habla. Solo usa lo que está en x-datos.js y tienda.js */
(() => {
const X = window.X, { T, E, P, sol, sinT } = X, { NOTAS, productos, nomN } = DATOS, Q = Object.fromEntries(productos.map(p => [p.k, p])), c0 = p => p.colores[0], url = p => `#/p/${p.id}/u`;
const min = t => t[0].toLowerCase() + t.slice(1), tam = (p, t) => t || p.sel || p.tallas[0], S = { quien: 'todos', ult: [] };
/* quién lo usa y a qué huele: dos por respuesta, con la razón sacada de sus notas */
const REC = {
  ellos: { fresco: [['acqua', 'Notas marinas y mandarina verde, con romero detrás.'], ['bleu', 'Cítricos y menta sobre cedro y sándalo.']], flores: [['valentino', 'Lavanda y salvia. Abre con jengibre.'], ['eros', 'Geranio y rosa entre cítricos y maderas.']], dulce: [['lemale', 'Vainilla con menta y lavanda.'], ['eros', 'Empieza en limón y termina en haba tonka y vainilla.']], madera: [['million', 'Un cuero cálido que se queda hasta el final.'], ['valentino', 'Cedro al abrir, vetiver ahumado y guayaco al fondo.']] },
  ellas: { fresco: [['crystal', 'Yuzu, granada y un acorde de hielo.'], ['bloom', 'Pera, jengibre y mandarina antes del jazmín.']], flores: [['gabrielle', 'Cuatro flores blancas y nada más.'], ['n5', 'Rosa de mayo y jazmín, con un toque de vainilla.']], dulce: [['opium', 'Café y vainilla, con jazmín en el centro.'], ['scandal', 'Miel, gardenia y pachulí.']], madera: [['ombre', 'Cuero negro con cardamomo. Es unisex.'], ['wind', 'Sándalo y praliné debajo de las flores.']] },
  todos: { fresco: [['cedrat', 'Cítricos de Sicilia y grosella negra.'], ['acqua', 'Notas marinas y mandarina verde.']], flores: [['wind', 'Jazmín, azahar y rosa centifolia.'], ['twilly', 'Rosa con pimienta rosa y pachulí.']], dulce: [['opium', 'Café y vainilla, con jazmín en el centro.'], ['lemale', 'Vainilla con menta y lavanda.']], madera: [['ombre', 'Cuero negro con cardamomo y ámbar.'], ['cedrat', 'Maderas, cuero y musgo de roble al final.']] }
};
const RAZ = {}, QUIEN = [['Para él', 'olor|ellos'], ['Para ella', 'olor|ellas'], ['Me da igual', 'olor|todos']], OLOR = q => [['Fresco', `rec|${q}|fresco`], ['A flores', `rec|${q}|flores`], ['Dulce', `rec|${q}|dulce`], ['Maderas y cuero', `rec|${q}|madera`]];
const da = l => { S.ult = l.map(x => x[0]); l.forEach(([k, r]) => { RAZ[k] = r; }); return l.map(([k, , t]) => t ? `${k}:${t}` : k); };
const viendo = () => { const m = /^#\/p\/([^/]+)/.exec(location.hash); return m && P[m[1]]; };
const sigue = [['Busco otro', 'quien'], ['¿Y si no me gusta?', 'muestra'], ['¿Cuándo llega?', 'envio']];
const junta = l => l.length < 2 ? l[0] : l.slice(0, -1).join(', ') + (/^h?i(?![ae])/i.test(l[l.length - 1]) ? ' e ' : ' y ') + l[l.length - 1];

function nodo(k) {
  const [a, b, c] = k.split('|'), p = Q[b];
  if (a === 'inicio') { const v = viendo(); if (v) { S.ult = [v.k]; return { al: () => pared(v.k), di: [`Estás viendo ${v.n}. Huele a ${min(v.tres)}.`, '¿Te cuento algo más o buscamos otro?'], op: [['Algo parecido', 'par|' + v.k], ['Suscribirme', 'sus|' + v.k], ['¿Cuánto dura?', 'dura'], ['Busco otro', 'quien']] }; } return { di: ['Hola, soy la Nariz de Estela.', 'Dime para quién es y te muestro dos perfumes.'], op: [...QUIEN, ['Es un regalo', 'regalo']] }; }
  if (a === 'hola') return { di: 'Hola. ¿Para quién buscas?', op: [...QUIEN, ['Es un regalo', 'regalo']] };
  if (a === 'quien') return { di: '¿Para quién es?', op: [...QUIEN, ['Es un regalo', 'regalo']] };
  if (a === 'regalo') return { di: 'Buen regalo. Va en su bolsa y con una muestra de 2 ml, así lo prueba sin abrir el frasco. ¿Para quién es?', op: QUIEN };
  if (a === 'olor') { S.quien = b; return { di: '¿A qué quieres que huela?', op: OLOR(b) }; }
  if (a === 'rec') { S.quien = b; const l = REC[b][c], o = b === 'todos' ? '' : b === 'ellos' ? ' para él' : ' para ella'; return { di: { fresco: `Fresco${o}. Empezaría por estos dos.`, flores: `Flores${o}. Estos dos.`, dulce: `Dulce${o}. Prueba con estos.`, madera: `Maderas y cuero${o}. Van dos.` }[c], ficha: da(l), op: [['Otro olor', 'olor|' + b], ['Suscribirme', 'sus'], ['¿Y si no me gusta?', 'muestra']] }; }
  if (a === 'p') { return { di: p.d, ficha: da([[b, `${p.tipo}. Huele a ${min(p.tres)}.`]]), op: [['Algo parecido', 'par|' + b], ['Suscribirme', 'sus|' + b], ['¿Y si no me gusta?', 'muestra']] }; }
  if (a === 'par') { const l = p.con.slice(0, 2).map(x => P[x.split('/')[0]]); return { di: `Los que más se le acercan a ${p.n}:`, ficha: da(l.map(q => [q.k, `Huele a ${min(q.tres)}.`])), op: sigue }; }
  if (a === 'nota') { const l = productos.filter(q => q.claves.includes(b)).sort((x, y) => (S.quien !== 'todos') * ((y.cat[0] === S.quien) - (x.cat[0] === S.quien)) || x.claves.indexOf(b) - y.claves.indexOf(b)), n = min(nomN(b)); return { di: l.length === 1 ? `Con ${n} tengo uno solo.` : `Con ${n} tengo ${l.length}. Te muestro ${l.length === 2 ? 'los dos' : 'dos'}.`, ficha: da(l.slice(0, 2).map(q => [q.k, `Huele a ${min(q.tres)}.`])), op: [...(l.length > 2 && NOTAS[b] ? [[`Ver los ${l.length}`, '#/c/n-' + b]] : []), ['Otra nota', 'notas'], ['¿Y si no me gusta?', 'muestra']] }; }
  if (a === 'notas') return { di: 'Dime una nota y busco qué perfume la lleva.', op: ['cafe', 'rosa', 'vainilla', 'cuero', 'citricos', 'jazmin'].map(n => [NOTAS[n][0], 'nota|' + n]) };
  if (a === 'casa') { const l = productos.filter(q => q.marca === b); return { di: l.length === 1 ? `De ${b} tengo uno.` : `De ${b} tengo ${l.length}: ${junta(l.map(q => q.n))}.`, ficha: da(l.slice(0, 3).map(q => [q.k, `Huele a ${min(q.tres)}.`])), op: sigue }; }
  if (a === 'tope') { const n = +b, l = productos.map(q => [q, Object.entries(q.tp || { [q.tallas[0]]: q.precio }).filter(x => x[1] <= n).pop()]).filter(x => x[1]).sort((x, y) => y[1][1] - x[1][1]); if (!l.length) { const m = productos.reduce((x, y) => x.precio < y.precio ? x : y); return { di: `Con ${sol(n)} todavía no llegas a un frasco. El más barato es ${m.n}.`, ficha: da([[m.k, `Huele a ${min(m.tres)}.`, m.tallas[0]]]), op: sigue }; } return { di: `Hasta ${sol(n)} tengo ${l.length === 1 ? 'un perfume' : l.length + ' perfumes'}. ${l.length > 2 ? 'Los dos que más se acercan a ese monto:' : 'Mira:'}`, ficha: da(l.slice(0, 2).map(([q, t]) => [q.k, `Huele a ${min(q.tres)}.`, t[0]])), op: sigue }; }
  if (a === 'sus') return p ? { di: [`Claro. ${p.n} te puede llegar cada 2, 3 o 6 meses, con ${SUSCRIBE.MENOS} % menos.`, 'Se cobra solo con tu tarjeta, por Mercado Pago. Para pausar o cancelar, nos escribes.'], op: SUSCRIBE.CADA.map(n => [`Cada ${n} meses`, `${url(p)}?s=${n}`]).concat([['Mejor una vez', 'p|' + b]]) } : { di: [`Se puede. El frasco que elijas te llega cada 2, 3 o 6 meses, con ${SUSCRIBE.MENOS} % menos.`, S.ult.length ? '¿Cuál quieres que no te falte?' : 'Primero elijamos el perfume. ¿Para quién es?'], op: S.ult.length ? [...S.ult.map(q => [Q[q].n, 'sus|' + q]), ['Cómo funciona', '#/i/suscripcion']] : QUIEN };
  if (a === 'metido') { const i = E.bolsa.find(x => P[x.id].k === b); return { di: `${p.n}${i ? ' de ' + i.t : ''} ya está en tu bolsa.`, op: [['Ir a pagar', '#/pagar'], ['Suscribirme', 'sus|' + b], ['Busco otro', 'quien']] }; }
  if (a === 'muestra') return { di: 'Cada frasco viaja sellado y con 2 ml del mismo perfume. Usa primero la muestra. Si no es lo tuyo, tienes 30 días para devolverlo sin abrir.', op: [['¿Cómo lo pruebo?', 'probar'], ['Cómo devolver', '#/i/cambios'], ['Busco otro', 'quien']] };
  if (a === 'probar') return { di: 'Aplícalo en la muñeca, no lo frotes y espera. Decide con lo que queda al final, no con lo primero que hueles.', op: [['Salida, corazón y fondo', '#/i/guia'], ['Busco otro', 'quien']] };
  if (a === 'envio') { const d = T.distritos.find(x => x[0] === (b || E.distrito)) || T.distritos[0], l = d[1] > 2; return { di: `A ${d[0]} llega el ${X.llega(d[1])}. ${l ? 'Cuesta S/ 18.' : `Cuesta S/ 10, y desde ${sol(T.envioGratis)} es gratis.`}`, op: [...['Surco', 'Los Olivos', 'Callao', 'Arequipa'].filter(x => x !== d[0]).slice(0, 3).map(x => [x, 'envio|' + x]), ['Busco otro', 'quien']] }; }
  if (a === 'dura') return { di: 'El eau de parfum lleva más concentrado que el eau de toilette, y por eso suele quedarse más tiempo. También depende de tu piel: para eso va la muestra de 2 ml.', op: [['¿Cómo lo pruebo?', 'probar'], ['Busco otro', 'quien']] };
  if (a === 'pago') return { di: 'Puedes pagar con Yape, Plin, tarjeta o contra entrega. La suscripción va siempre con tarjeta.', op: [...(E.bolsa.length ? [['Ir a pagar', '#/pagar']] : []), ['Busco un perfume', 'quien'], ['¿Cuándo llega?', 'envio']] };
  if (a === 'original') return { di: 'Aquí cada frasco va sellado. Eso sí: esta es una tienda de ejemplo y no vende perfumes de verdad.', op: [['Busco uno', 'quien'], ['¿Y si no me gusta?', 'muestra']] };
  if (a === 'persona') return { di: 'Te atiende una persona de lunes a sábado, de 9 a.&nbsp;m. a 7 p.&nbsp;m.', op: [['Escribir un mensaje', '#/i/contacto'], ['Sigo contigo', 'quien']] };
  if (a === 'descuento') return { di: `Con la suscripción cada frasco te cuesta ${SUSCRIBE.MENOS} % menos. Y desde ${sol(T.envioGratis)} el envío a Lima es gratis.`, op: [['Suscribirme', 'sus' + (S.ult.length === 1 ? '|' + S.ult[0] : '')], ['Busco uno', 'quien']] };
  if (a === 'precios') { const v = productos.flatMap(q => q.tp ? Object.values(q.tp) : [q.precio]); return { di: `Van de ${sol(Math.min(...v))} a ${sol(Math.max(...v))}. ¿Cuánto quieres gastar?`, op: [['Hasta S/ 250', 'tope|250'], ['Hasta S/ 400', 'tope|400'], ['Hasta S/ 600', 'tope|600']] }; }
  if (a === 'caro') { const m = productos.reduce((x, y) => x.precio > y.precio ? x : y); return { di: `El más caro que tengo es ${m.n}, de ${m.marca}.`, ficha: da([[m.k, `Huele a ${min(m.tres)}.`]]), op: sigue }; }
  if (a === 'no') return { di: 'Ese no lo tengo, y no te voy a ofrecer algo que no está. ¿A qué huele el que usas? Busco uno parecido entre los míos.', op: OLOR('todos') };
  if (a === 'gracias') return { di: 'De nada. Aquí estoy si dudas entre dos.', op: [['Busco otro', 'quien'], ...(E.bolsa.length ? [['Ir a pagar', '#/pagar']] : [])] };
  if (a === 'guia') return { di: 'Lo primero que hueles es la salida. Después aparece el corazón y al final queda el fondo, que es lo que dura en la ropa.', op: [['Leer más', '#/i/guia'], ['Busco uno', 'quien']] };
  return { di: 'Eso no lo sé. Sé de notas, tamaños, precios, envíos y cambios. ¿Vamos por una nota?', op: [['Café', 'nota|cafe'], ['Rosa', 'nota|rosa'], ['Cuero', 'nota|cuero'], ['Ver los 17', '#/c/todo']] };
}

/* ---------- entender lo que se escribe ---------- */
const NOM = { valentino: 'born in roma|valentino|uomo', acqua: 'acqua|gio|profondo|armani', crystal: 'bright crystal|crystal', cedrat: 'cedrat|boise|mancera', eros: 'eros|flame', opium: 'opium|black opium|saint laurent|ysl', million: 'million|rabanne', twilly: 'twilly|poivree|hermes', scandal: 'scandal', ombre: 'ombre|tom ford', lemale: 'le male|male', bleu: 'bleu', n5: 'n5|n 5|n°5|numero 5|no 5|chanel 5', gabrielle: 'gabrielle', drakkar: 'drakkar|noir|laroche', wind: 'wind flowers|wind|creed', bloom: 'bloom|gucci' };
const CASA = { chanel: 'Chanel', versace: 'Versace', gaultier: 'Jean Paul Gaultier', jpg: 'Jean Paul Gaultier' }, ES = { naranja: 'citricos', limon: 'citricos', citrico: 'citricos' }, FUERA = 'dior|sauvage|miss dior|carolina herrera|good girl|bad boy|212|lancome|la vida es bella|idole|dolce|gabbana|light blue|calvin|klein|hugo|boss|montblanc|explorer|bvlgari|kenzo|givenchy|burberry|lattafa|asad|yara|khamrah|afnan|armaf|natura|unique|esika|avon|yanbal|lacoste|azzaro|nautica|ariana|moschino|guess|tommy|diesel|polo|ralph|lauren|issey|narciso|invictus|phantom|fame|olympea|libre|mon paris|aventus|delina|baccarat|santal';
const hay = (t, l) => new RegExp(`(^| )(${l})( |$)`).test(t);
function entiende(t) {
  t = sinT(t); const n = Object.keys(NOM).find(k => hay(t, NOM[k])), d = T.distritos.find(x => hay(t, sinT(x[0])));
  if (hay(t, 'gracias|chau|adios|listo|ok')) return 'gracias';
  if (/suscri|cada mes|cada \d mes|automatic|se me acab|siempre|recurrent/.test(t)) { const v = n || viendo()?.k; return v ? 'sus|' + v : 'sus'; }
  if (/descuento|promo|oferta|rebaja|cupon/.test(t)) return 'descuento'; if (/muestra|probar|prueb|decant|no me gusta/.test(t)) return /como/.test(t) && !/gusta/.test(t) ? 'probar' : 'muestra';
  if (d) return 'envio|' + d[0]; if (/^(a )?lima$/.test(t) || /envi|lleg|deliver|demora|reparto|despacho/.test(t)) return 'envio';
  if (/cambi|devol|reembols|garant/.test(t)) return 'muestra'; if (/original|falso|copia|imitac|clon/.test(t)) return 'original';
  if (n) return (/parecid|similar|como el|como /.test(t) ? 'par|' : 'p|') + n;
  if (hay(t, FUERA)) return 'no'; if (/barat|economic|menor precio/.test(t)) return 'tope|250'; if (/lujo|nicho|mas caro/.test(t)) return 'caro'; if (/precio|cuanto cuesta|cuanto esta|cuanto vale|\bcar[oa]s?\b/.test(t)) { const v = viendo()?.k || (S.ult.length === 1 && S.ult[0]); return v && !/precios/.test(t) ? 'p|' + v : 'precios'; } if (/clasic/.test(t)) return 'p|drakkar';
  if (/ dura|^dura|concentra|toilette|diferencia/.test(t)) return 'dura'; if (/salida|corazon|fondo/.test(t)) return 'guia';
  if (/pag(o|ar|as)|yape|plin|tarjeta|cuota|efectivo|contra entrega/.test(t)) return 'pago';
  const c = Object.keys(CASA).find(k => hay(t, k)); if (c) return 'casa|' + CASA[c];
  const m = /(\d[\d ]{1,5})/.exec(t.replace(/(\d)[ ,](\d{3})\b/g, '$1$2')); if (m && !/ ml/.test(t)) return 'tope|' + parseInt(m[1].replace(/ /g, ''), 10);
  const q = /novi[oa]|espos[oa]|mujer|hombre|ella|chic[oa]|mam|pap|herman|amig|para el( que| algo|$)/.test(t) ? (/novia|esposa|mujer|ella|chica|mama|hermana|amiga|para una/.test(t) ? 'ellas' : 'ellos') : '', o = /fresc|limpi|mar |marin|verano|calor|ligero/.test(t) ? 'fresco' : /flor/.test(t) ? 'flores' : /dulce|postre|goloso/.test(t) ? 'dulce' : /madera|ahumad|fuerte|intenso|noche|invierno/.test(t) ? 'madera' : '';
  if (q) S.quien = q; if (o) return `rec|${S.quien}|${o}`;
  const w = t.split(' ').map(x => x.replace(/(?<=..)es$|s$/, '')), no = Object.keys(NOTAS).concat('pachuli', 'pimienta', 'vetiver', 'romero', 'ambar', 'azahar', 'tuberosa').find(k => w.some(x => x.length > 3 && sinT(nomN(k)).replace(/(?<=..)es$|s$/, '') === x)) || ES[w.find(x => ES[x])]; if (no) return 'nota|' + no;
  if (/regal|cumple|navidad|aniversario/.test(t)) return q ? 'olor|' + q : 'regalo'; if (q) return 'olor|' + q; if (/unisex/.test(t)) return 'olor|todos';
 
  if (/persona|humano|asesora|whatsapp|telefono|hablar/.test(t)) return 'persona'; if (/^(hola|buenas|buenos|hey|que tal)/.test(t)) return 'hola'; if (/nota/.test(t)) return 'notas'; if (/recom|perfume|busco|quiero|ayuda/.test(t)) return 'quien';
  return 'nose';
}

/* ---------- la pared: el perfume del que se habla, en su foto y con su luz ---------- */
let puesta = '';
function pared(k) { const w = A.p.querySelector('.as-p'); if (puesta === k || !w) return; puesta = k; A.p.style.setProperty('--luz', Q[k].luz); A.p.style.setProperty('--fo', c0(Q[k]).tono); const i = new Image(); i.alt = ''; i.onload = () => { if (puesta !== k) return; w.append(i); setTimeout(() => { while (w.children.length > 1 && w.lastElementChild === i) w.firstElementChild.remove(); }, 1300); }; i.src = `img/${k}-g.webp`; }
const ficha = r => { const [k, t0] = r.split(':'), p = Q[k], t = tam(p, t0), v = X.pre(p, c0(p), t); return `<div class="nf" style="--l:${p.luz};--f:${c0(p).tono}"><a href="${url(p)}" class="nf-f" aria-label="Ver ${p.n}"><img src="img/fr-${k}.webp" alt="" draggable="false"></a><div><small>${p.marca}</small><b><a href="${url(p)}">${p.n}</a></b><p>${RAZ[k] || ''}</p><footer><span>${t}, ${sol(v)}</span><button type="button" class="b" data-as-mete="${k}:${t}">Agregar</button></footer></div></div>`; };
const A = Asesor.monta({ titulo: 'La Nariz', sub: 'Asesor de Estela. Respuestas de ejemplo.', pista: 'Escribe una nota o un precio', nodo: k => { const n = nodo(k), f = n.ficha?.[0]?.split(':')[0], al = n.al; if (f && !al) n.al = () => pared(f); return n; }, entiende, ficha,
  mete(r, b) { const [k, t] = r.split(':'), p = Q[k], d = b.closest('.nf').querySelector('img'); X.agrega(p.id, 'u', t, 1, null, 1); if (!X.quieto) T.vuela(d, { id: p.id, c: 'u', t, n: 1 }, X); return 'metido|' + k; },
  va(r) { const m = /\?s=(\d)$/.exec(r); if (m) SUSCRIBE.marca(+m[1]); if (r.startsWith('#/p/')) A.cierra(); X.ir(r.replace(/\?.*$/, '')); if (m && innerWidth < 900) setTimeout(() => { const b = document.querySelector('.su'), y = -Math.round(innerHeight * .3); if (b) X.lenis ? X.lenis.scrollTo(b, { offset: y, duration: 1.1 }) : scrollTo({ top: b.getBoundingClientRect().top + scrollY + y, behavior: 'smooth' }); }, 1200); } });
document.addEventListener('click', e => { const b = e.target.closest?.('[data-asesor]'); if (!b) return; X.cierra(); const v = viendo(); b.dataset.asesor = !A.si && v && v.k !== S.visto ? 'inicio' : ''; if (v) S.visto = v.k; }, true);
A.p.addEventListener('click', e => { if (e.target.closest('a[href^="#/p/"]')) A.cierra(); });
/* la primera vez que se abre ya tiene su foto puesta */
(window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => pared(viendo()?.k || 'opium'), { timeout: 4000 });
window.NARIZ = { A, nodo, entiende: t => entiende(A.limpia(t)), pared };
})();
