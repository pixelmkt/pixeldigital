/* asesora.js: lo que toda asesora sabe hacer (buscar, precio, color, regalo, envío, pago, cambios, pasar con una persona).
   Cada tienda le agrega lo suyo con window.Asesora({...}). Todo sale de tienda.js: si no está ahí, dice que no sabe */
window.Asesora = c => {
'use strict';
const X = window.X, { T, E, P, sol, sinT, col, esc } = X, S = { id: '', visto: '', espera: '' }, RAZ = {};
const viendo = () => { const x = /^#\/p\/([^/?]+)(?:\/([^/?]+))?/.exec(location.hash); return x && P[x[1]] || null; }, colorV = () => (/^#\/p\/[^/?]+\/([^/?]+)/.exec(location.hash) || [])[1];
const art = p => p.g || (/^\S+as\b/.test(p.n) ? 'las' : /^\S+os\b/.test(p.n) ? 'los' : /^\S+(a|ión)\b/.test(p.n) ? 'la' : 'el'), el = p => art(p) + ' ' + (T.mayus ? p.n : p.n[0].toLowerCase() + p.n.slice(1)), El = p => { const t = el(p); return t[0].toUpperCase() + t.slice(1); };
const nor = s => sinT(s).toLowerCase().replace(/[¿?¡!,;:.()«»"]/g, ' ').replace(/\s+/g, ' ').trim(), esta = (t, l) => new RegExp(`(^| )(${l})( |$)`).test(t);
const FL = T.fletes || [10, 18];
const hay = (p, k, t) => !(col(p, k).sin || []).includes(t), unica = p => !p.tallas || p.tallas.length < 2, de = r => { const [i, k, t] = r.split('/'), p = P[i]; return [p, col(p, k || p.colores[0].k), t || '']; };
const num = n => ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'][n] || n;
const raz = (p, k) => c.raz ? c.raz(p, k) : p.b || p.d;
const cosas = l => { if (l.length > 1) S.id = ''; return l.map(q => { const [r, t] = Array.isArray(q) ? q : [q], [p, k, z] = de(r), n = `${p.id}/${k.k}${z ? '/' + z : ''}`; RAZ[n] = t || raz(p, k); return n; }); };
const QUE = () => typeof c.que === 'function' ? c.que(S) : c.que, otra = ['Otra cosa', 'que'];
/* buscar: por nombre, por palabra y por color */
const NADA = new Set('que para con una uno unos unas tienes tienen hay busco quiero necesito algo cual como cuanto cuesta precio vale los las del por tienda ver muestrame dame recomiendas recomienda comprar llevar mas muy esta este eso esa esos esas hola buenas tardes noches dias favor porfa gracias ustedes venden vende tendran sirve sea ser son mis sus tus otro otra otros mejor buen bueno buena tipo color talla puedo puede sobre todo toda todos todas nada ahora hoy'.split(' ')), raizP = w => /[lnrdzj]es$/.test(w) ? w.slice(0, -2) : w.replace(/s$/, '');
const COLOR = { Rojo: /\broj[oa]/, Verde: /\bverde|menta/, Celeste: /celeste/, Azul: /\bazul|marino/, Negro: /\bnegr/, Blanco: /\bblanc|hueso/, Gris: /\bgris|plom/, Beige: /beige|crema\b|camel|arena/, 'Marrón': /marron|chocolate|cafe (oscuro|claro)/, Morado: /morad|lila|violeta|lavanda/, Rosado: /\brosa(d[oa])?s?\b|fucsia/, Naranja: /naranja/, Amarillo: /amarill|mostaza/, Dorado: /dorad/, Plateado: /plate?ad/, Transparente: /transparente/ };
const fams = [...new Set(T.productos.flatMap(p => p.colores.map(k => k.fam)).filter(Boolean))], IDX = T.productos.map(p => ({ p, n: nor(p.n).split(' ').filter(w => w.length > 3), b: nor((p.busca || '') + ' ' + (p.alias || []).toString()).split(/[ ,]+/).filter(w => w.length > 2) }));
function halla(t) {
  const w = nor(t).split(' ').filter(q => q.length > 2 && !NADA.has(q)).map(raizP).filter(q => q.length > 2), f = Object.keys(COLOR).find(k => COLOR[k].test(t)); if (!w.length) return { l: [], w, f };
  const l = IDX.map(({ p, n, b }) => { let s = 0, u = 0; w.forEach(q => { if (n.some(x => x.startsWith(q))) s += 3; else if (b.some(x => x.startsWith(q))) s += 2; else u++; }); const k = f && p.colores.find(x => x.fam === f); if (k) s += 1.5; return { p, k: k || p.colores[0], s, u }; }).filter(x => x.s >= 2).sort((a, b) => b.s - a.s || a.u - b.u); return { l, w, f };
}
const elNombre = t => T.productos.find(p => esta(t, nor(p.n))) || (c.completo ? null : T.productos.find(p => { const w = nor(p.n).split(' ').slice(1).join(' '); return w.length > 4 && esta(t, w); }));

function base(k) {
  const [a, b, d, e] = k.split('|'), p = P[b]; if (p) S.id = b;
  if (a === 'inicio') { const v = viendo(); if (v && c.viendo) { S.id = v.id; return c.viendo(v); } return { di: c.hola, op: c.op0 }; }
  if (a === 'hola') return { di: c.hola, op: c.op0 };
  if (a === 'que') return { di: '¿En qué te ayudo?', op: QUE() };
  if (a === 'p') return { di: p.d, ficha: cosas([[`${b}/${d || p.colores[0].k}`]]), op: [...(c.opP ? c.opP(p) : []), otra] };
  if (a === 'busca') { const { l } = halla(b), top = l.filter(x => x.s >= l[0].s - 1).slice(0, 2), cat = Object.entries(T.categorias).find(([q, v]) => !v.oculta && !v.todo && l.length > 1 && l.slice(0, 4).every(x => x.p.cat.includes(q))); if (top.length === 1) S.id = top[0].p.id; return { di: top.length > 1 ? `De eso tengo ${l.length > 2 ? 'varios. Empieza por estos' : 'estos dos'}:` : 'Tengo este:', ficha: cosas(top.map(x => [`${x.p.id}/${x.k.k}`])), op: [...(cat ? [[`Ver ${cat[1].t.toLowerCase()}`, '#/c/' + cat[0]]] : [['Ver todo', '#/c/todo']]), ...QUE().slice(0, 2)] }; }
  if (a === 'color') { const l = T.productos.flatMap(q => q.colores.filter(k => k.fam === b).map(k => [q, k])); return l.length ? { di: `En ${b.toLowerCase()} hay ${num(l.length)}. ${l.length > 2 ? 'Empieza por estos:' : l.length > 1 ? 'Son estos:' : 'Es este:'}`, ficha: cosas(l.slice(0, 2).map(([q, k]) => [`${q.id}/${k.k}`])), op: [['Ver todo', '#/c/todo'], ...QUE().slice(0, 2)] } : { di: `En ${b.toLowerCase()} no tengo nada, y prefiero decírtelo. Sí hay en ${fams.slice(0, 5).join(', ').toLowerCase()}.`, op: QUE() }; }
  if (a === 'tope') { const n = +b, m = [...T.productos].sort((x, y) => x.precio - y.precio)[0], l = T.productos.filter(q => q.precio <= n).sort((x, y) => y.precio - x.precio); return l.length ? { di: `Hasta ${sol(n)} hay ${num(l.length)}. Empieza por ${l.length > 1 ? 'estos' : 'este'}:`, ficha: cosas(l.slice(0, 2).map(q => [`${q.id}/${q.colores[0].k}`])), op: [...QUE().slice(0, 2), ['Ver todo', '#/c/todo']] } : { di: `Lo que menos cuesta ${/s$/.test(art(m)) ? 'son' : 'es'} ${el(m)}, a ${sol(m.precio)}.`, ficha: cosas([[`${m.id}/${m.colores[0].k}`]]), op: QUE().slice(0, 3) }; }
  if (a === 'precio') { const l = T.productos.map(q => q.precio).sort((x, y) => x - y), t = c.topes || [.3, .55, .85].map(f => Math.ceil(l[Math.floor(l.length * f)] / 10) * 10); return { di: `Hay desde ${sol(l[0])} hasta ${sol(l.at(-1))}. ¿Cuánto quieres gastar?`, op: t.map(n => ['Hasta ' + sol(n), 'tope|' + n]) }; }
  if (a === 'cuesta') { const q = p || viendo(); return q ? { di: `${El(q)} ${/s$/.test(art(q)) ? 'cuestan' : 'cuesta'} ${sol(q.precio)}.${q.antes ? ` Antes, ${sol(q.antes)}.` : ''}`, ficha: cosas([[`${q.id}/${(viendo() === q && colorV()) || q.colores[0].k}`]]), op: [...(c.opP ? c.opP(q).slice(0, 2) : []), ['¿Cuánto cuesta el envío?', 'envio'], otra] } : base('precio'); }
  if (a === 'rebaja') { const l = T.productos.filter(q => q.antes); return l.length ? { di: l.length === 1 ? `Hoy solo hay una rebaja: ${el(l[0])}, a ${sol(l[0].precio)}. Antes, ${sol(l[0].antes)}.` : `Hoy hay ${num(l.length)} rebajas. Empieza por estas:`, ficha: cosas(l.slice(0, 2).map(q => [`${q.id}/${q.colores[0].k}`])), op: [['¿Cuánto cuesta el envío?', 'envio'], otra] } : { di: `Hoy no hay rebajas. Lo que sí es gratis es el envío en Lima desde ${sol(T.envioGratis)}.`, op: QUE().slice(0, 3) }; }
  if (a === 'metido') { const [q, k, t] = de(`${b}/${d}/${e || ''}`), o = (q.con || []).map(r => de(r)).find(([m]) => !E.bolsa.some(z => z.id === m.id)); S.id = q.id; return { di: `Listo: ${q.n}${k.n ? (T.mayus ? ' ' + k.n : ', ' + k.n.toLowerCase()) : ''}${!unica(q) && e ? ', ' + (c.tallaD ? c.tallaD(e) : 'talla ' + e) : ''}. Ya está en tu bolsa.`, op: [['Ir a pagar', '#/pagar'], ...(o ? [[`¿Y ${el(o[0])}?`, `p|${o[0].id}|${o[1].k}`]] : []), ['Algo más', 'que']] }; }
  if (a === 'envio') { const x = T.distritos.find(y => y[0] === (b || E.distrito)) || T.distritos[0], lejos = x[1] > 2; return { di: `A ${x[0]} llega el ${X.llega(x[1])}. ${lejos ? `Cuesta ${sol(FL[1])}.` : `Cuesta ${sol(FL[0])}, y desde ${sol(T.envioGratis)} es gratis.`}`, op: [...['Surco', 'Los Olivos', 'Miraflores', 'Cusco'].filter(y => y !== x[0]).slice(0, 3).map(y => [y, 'envio|' + y]), otra] }; }
  if (a === 'lejos') { const lima = LIMA.test(b), n = b.replace(/(^| )(de|del|la|el|los)(?= )|(^|\s)\S/g, (m, i, x) => x ? m : m.toUpperCase()); return { di: lima ? `A ${n} llega en 1 o 2 días hábiles. Cuesta ${sol(FL[0])}, y desde ${sol(T.envioGratis)} es gratis.` : `A ${b === 'provincia' ? 'provincias' : n} llega entre 3 y 5 días hábiles. Cuesta ${sol(FL[1])}.`, op: [['Ver los envíos', '#/i/envios'], ['Otro distrito', 'envio'], otra] }; }
  if (a === 'local') return { di: c.local || 'Tienda física no hay: todo sale de aquí a tu puerta.', op: [['¿Cuándo llega?', 'envio'], otra] };
  if (a === 'stock') return { di: c.stock || 'Lo que puedes agregar a tu bolsa, hay. Lo que se terminó sale tachado.', op: [['Ver todo', '#/c/todo'], otra] };
  if (a === 'pago') return { di: c.pago || 'Con Yape, Plin, tarjeta o contra entrega.', op: [...(E.bolsa.length ? [['Ir a pagar', '#/pagar']] : []), ...QUE().slice(0, 2)] };
  if (a === 'cambio') return { di: c.cambio, op: [['Cómo se hace', '#/i/cambios'], ...QUE().slice(0, 1), otra] };
  if (a === 'persona') return { di: 'Te responde una persona de lunes a sábado, de 9 a.&nbsp;m. a 7 p.&nbsp;m.', op: [['Escribir un mensaje', '#/i/contacto'], ['Seguir aquí', 'que']] };
  if (a === 'avisa') return { di: 'Escríbenos con el nombre y lo que buscas, y una persona te avisa.', op: [['Escribir un mensaje', '#/i/contacto'], otra] };
  if (a === 'quien') return { di: c.quien, op: [...QUE().slice(0, 2), ['Hablar con una persona', 'persona']] };
  if (a === 'gracias') return { di: c.gracias, op: [...(E.bolsa.length ? [['Ir a pagar', '#/pagar']] : []), otra] };
  if (a === 'sin') return { di: c.sin, op: [...QUE().slice(0, 2), ['Ver todo', '#/c/todo']] };
  return { di: c.nose, op: [...QUE().slice(0, 2), ['Hablar con una persona', 'persona']] };
}
const nodo = k => { const [a, ...r] = k.split('|'); if (P[r[0]]) S.id = r[0]; const f = c.nodos[a], n = f ? f(...r) || base(k) : base(k); S.op = n?.op || []; S.nf = n?.ficha?.length || 0; return n; };
/* si escribe lo mismo que dice una de las opciones a la vista, es esa */
const limpio = s => nor(s).replace(/″/g, '').replace(/^(y |mejor )?(el |la |los |las |un |una )?/, ''), opcion = t => { const q = limpio(t), l = (S.op || []).map(([x, k]) => [limpio(x), k]), i = l.filter(([x]) => x === q), z = i.length ? i : q.split(' ').length < 6 ? l.filter(([x]) => x.startsWith(q + ' ')) : []; return q && z.length === 1 ? z[0][1] : ''; };

const LIMA = /carabayllo|puente piedra|independencia|santa anita|el agustino|la victoria|san luis|villa maria del triunfo|lurin\b|pachacamac|chaclacayo|chosica|cieneguilla|ancon|santa rosa|punta hermosa|punta negra|san bartolo|pucusana|cercado|ventanilla|bellavista|la perla|la punta|breña|rimac/, PROV = /tacna|\bica\b|chincha|pisco|nazca|puno|juliaca|iquitos|tumbes|cajamarca|huaraz|ancash|ayacucho|moquegua|\bilo\b|pucallpa|tarapoto|moyobamba|chimbote|huanuco|abancay|puerto maldonado|sullana|talara|cerro de pasco|chachapoyas|jaen|huaral|huacho|barranca|canete|provincia/;
const SIG = { sjl: 'san juan de lurigancho', smp: 'san martin de porres', sjm: 'san juan de miraflores', ves: 'villa el salvador' };
const DEC = { cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90 }, UNI = { uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9 };
/* la estatura, de todas las maneras en que se escribe */
const estatura = r => { let q; if ((q = /(^|[^\d.,])1\s?[.,]\s?([4-9])(\d)?(?!\d)/.exec(r))) return 100 + +(q[2] + (q[3] || 0)); if ((q = /\buno? (cuarenta|cincuenta|sesenta|setenta|ochenta|noventa)( y (uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve))?/.exec(r))) return 100 + DEC[q[1]] + (UNI[q[3]] || 0); if ((q = /\b(1[4-9]\d)\b\s?(cm|centimetros)?/.exec(r)) && (/mid|estatura|\balt[ao]/.test(r) || /^\D*\d{3}\D*$/.test(r))) return +q[1]; return 0; };
function entiende(l, crudo) {
  const r = sinT(crudo || l).toLowerCase().replace(/\b(sjl|smp|sjm|ves)\b/g, m => SIG[m]), t = nor(r), v = viendo(), n = elNombre(t), aqui = n?.id || v?.id || S.id;
  const o = opcion(l); if (o && !/^(ver|otra|mi|hay|que|como|cual|cuanto|cuando)$/.test(t)) return o;
  const plata = /s\/|\bsol(es)?\b|presupuesto|menos de|hasta (s\/ ?)?\d|maximo|lucas/.test(r), suyo = c.lee?.(t, { r, n, v, aqui, S, plata, esta, halla, estatura }); if (suyo) return suyo;
  if (/^(muchas |mil )?gracias|^chau|^adios|^listo$|^ok(ay)?$/.test(t)) return 'gracias'; if (/quien eres|eres un|robot|\bbot\b|persona real|inteligencia artificial|\bia\b/.test(t)) return 'quien'; if (/factura|boleta|\bruc\b|por mayor|mayorista/.test(t)) return 'persona'; if (/descuento|rebaja|oferta|promo\b|promocion|cupon|liquidac/.test(t)) return 'rebaja';
  if (/no me (qued|gust|convenc|sirv)|qued(a|o|an|aron) (muy |un poco |medio )?(grande|chic|mal|ajust|apret|larg|cort)|cambi[aoe]|cambiar|devol|devuel|reembols|garant|fallad/.test(t)) return 'cambio';
  const en = /envi|llega|deliver|demora|reparto|despach|entreg|mandan|manda a|vivo en|estoy en|soy de/.test(t), d = T.distritos.find(x => esta(t, nor(x[0]))); const le = (LIMA.exec(t) || PROV.exec(t) || [])[0]; if (d && (en || !n)) return 'envio|' + d[0]; if (le && !n) return 'lejos|' + le; if (/tienda fisica|donde (esta|queda|estan|quedan) (la |su |el )?(tienda|local)|\blocal(es)?\b|direccion|recojo en|recoger/.test(t)) return 'local'; if (en) return 'envio'; if (/stock|disponib|agotad|se termino/.test(t)) return 'stock';
  if (/\bpag(o|ar|as|an)\b|yape|plin\b|tarjeta|cuota|efectivo|contra entrega/.test(t)) return 'pago';
  const pe = /(\d{2,4})/.exec(t); if (plata && pe) return 'tope|' + pe[1]; if (/regal|para mi (mama|hermana|esposa|amiga|enamorada|hija|tia|suegra|papa|hermano|esposo|amigo|novio|novia)/.test(t)) return c.nodos.regalo ? 'regalo' : 'precio';
  if (/barat|economic|menos cuesta/.test(t)) return 'tope|' + (c.topes?.[0] || Math.ceil([...T.productos].sort((a, b) => a.precio - b.precio)[Math.floor(T.productos.length * .3)].precio / 10) * 10);
  if (n) return /cuanto|precio|cuesta|vale/.test(t) ? 'cuesta|' + n.id : 'p|' + n.id; if (/cuanto|precio|cuesta|vale\b|\bcar[oa]s?\b/.test(t) && v) return 'cuesta|' + v.id;
  const { l: L, w, f } = halla(t); if (L.length && w.length) return 'busca|' + t; if (f) return 'color|' + f; if (/cuanto|precio|cuesta|vale\b|\bcar[oa]s?\b/.test(t)) return 'precio';
  if (/persona|humano|whatsapp|telefono|hablar|reclamo|pedido/.test(t)) return 'persona'; if (/^(hola|buenas|buenos|hey|que tal)/.test(t)) return 'hola'; const u = c.leeAl?.(t, { S, v, aqui }); if (u) return u; if (/recom|busco|quiero|ayuda|necesito|opcion|\bideas?\b|cual (me|elijo|llevo|compro|es (el|la) (mejor|mas))/.test(t)) return c.duda || 'que';
  return 'nose';
}
const ficha = r => { const [p, k, t0] = de(r), u = unica(p) ? (p.tallas?.[0] || '') : t0 || c.talla?.(p, k.k) || '', t = u && (unica(p) || hay(p, k.k, u)) ? u : '', s = unica(p), f = T.fotoL ? T.fotoL({ id: p.id, c: k.k, t }) : k.fotos[0]; return `<a href="${X.url(p, k)}" aria-label="Ver ${esc(p.n)}"><img src="img/${f.replace('!', '')}${f.endsWith('!') ? '' : '-m'}.webp" alt="" draggable="false"></a><h4>${esc(p.n)}${k.n ? ` <small>${k.n}</small>` : ''}</h4><p>${RAZ[r] || p.d}</p><footer><span>${sol(X.pre(p, k, t))}</span><button type="button" class="b" data-as-mete="${p.id}/${k.k}${t ? '/' + t : ''}">${s ? 'Agregar' : t ? (c.agregaT ? c.agregaT(t) : 'Agregar en ' + t) : c.sinT?.(p) || 'Mi talla'}</button></footer>`; };
const A = window.Asesor.monta({ titulo: c.titulo, sub: c.sub || 'Asesora. Respuestas de ejemplo.', pista: c.pista, entiende, ficha, nodo,
  mete(r, b) { const [p, k, t] = de(r); if (!t && !unica(p)) return `talla|${p.id}|${k.k}`; const z = t || p.tallas?.[0] || ''; X.agrega(p.id, k.k, z, 1, b?.closest('.as-f')?.querySelector('img'), 1); return `metido|${p.id}|${k.k}|${z}`; },
  va(r) { if (r.startsWith('#/p/') || r.startsWith('#/c/')) A.cierra(); X.ir(r); } });
document.addEventListener('click', e => { const b = e.target.closest?.('[data-asesor]'); if (!b) return; X.cierra(); b.dataset.fijo ??= b.dataset.asesor; if (b.dataset.fijo) return; const v = viendo(), k = v ? v.id : ''; b.dataset.asesor = !A.si && v && k !== S.visto ? 'inicio' : ''; if (v) S.visto = k; }, true);
A.p.addEventListener('click', e => { if (e.target.closest('a[href^="#/p/"]')) A.cierra(); });
Object.assign(H, { A, S, nodo, viendo, nor, esta, halla, el, El, art, hay, unica, cosas, raz, de, otra, colorV, entiende: t => entiende(A.limpia(t), t) }); return H;
};
/* las herramientas que usa cada tienda en sus propios nodos */
const H = window.HA = {};
