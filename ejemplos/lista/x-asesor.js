/* x-asesor.js: Cata, la asesora de Lista. Arma looks según a dónde sales, saca tu talla con tus medidas y la deja marcada en toda la tienda.
   Lo general (envíos, pagos, buscar, precios) está en asesora.js; aquí va solo lo de la ropa */
(() => {
'use strict';
const X = window.X, H = window.HA, T = window.TIENDA, P = X.P, W = T.mias, LK = T.looks, { TA, TJ, TZ, MED, JEAN, PIE } = T;
const LA = ['el busto', 'la cintura', 'la cadera'], NO = ['busto', 'cintura', 'cadera'], S = () => H.S, el = p => H.el(p), El = p => H.El(p), otra = ['Otra cosa', 'que'];
const QUE = [['Ármame un look', 'ocasion'], ['¿Cuál es mi talla?', 'talla|'], ['¿Cuándo llega?', 'envio'], ['¿Y si no me queda?', 'cambio']];
const OCA = [['Al trabajo', 'va|trabajo'], ['A una cita', 'va|cita'], ['A un matrimonio', 'va|matri'], ['De viaje', 'va|viaje']];
/* a dónde sales: el consejo, dos prendas y el look en el que van juntas */
const VA = {
  trabajo: ['Algo serio arriba y cómodo abajo. Con blazer y jean ya pareces de reunión.', [['blazer', 'Raya fina, forrado y con hombrera.'], ['jean-oficina', 'Oscuro y sin desgastes: pasa por pantalón de vestir.']], 1],
  cita: ['Una sola cosa que se note y lo demás tranquilo.', [['cardigan-rojo', 'El rojo hace todo el trabajo. Y abriga.'], ['jean-oficina', 'Azul oscuro, para que el rojo mande.']], 2],
  matri: ['De día, largo y con color. De blanco no, que ya hay una. Y si es en jardín, taco ancho: no se hunde.', [['vestido-azul', 'Satén que cae pesado y manga larga. Llega a media pierna.'], ['sandalia-transparente', 'Taco ancho y transparente. Combina con todo.']], -1],
  cena: ['Negro, largo y ya. Con botines a las seis, con tacos a las nueve.', [['vestido-negro', 'Tiras que se regulan y abertura a un costado.'], ['sandalia-blanca', 'Tiras finas y taco cuadrado.']], 5],
  viaje: ['Tres capas que te puedas quitar y un zapato que aguante.', [['trench', 'Cierra bien encima de una chompa gruesa.'], ['botin', 'Suela gruesa y sin cordones: entra de un jalón.']], 0],
  finde: ['Cómodo, pero que no parezca que te rendiste.', [['chompa', 'Ancha, de cuello alto y puño largo.'], ['jean-siempre', 'Recto y ancho, hasta el piso.']], 0],
  casa: ['Un conjunto que en la casa abriga y en la calle pasa.', [['cardigan-gris', 'Punto fino que estira, con botones.'], ['pantalon-gris', 'Cintura elástica con cordón.']], 8],
  almuerzo: ['Cintura elástica. Me lo agradeces en el postre.', [['palazzo', 'Plisado, con la cintura que estira.'], ['sobrecamisa/lila', 'Pana suave y ancha. Va abierta.']], 4]
};
const EN = { trabajo: 'el trabajo', cita: 'una cita', matri: 'un matrimonio', cena: 'una cena', viaje: 'un viaje', finde: 'el fin de semana', casa: 'la casa', almuerzo: 'un almuerzo' };
const looksDe = p => LK.findIndex(l => l[2].some(g => (g.startsWith('sobrecamisa') ? 'sobrecamisa' : g) === p.id)), kDe = p => (H.viendo() === p && H.colorV()) || p.colores[0].k;
/* ---------- la talla ---------- */
const jean = p => p.num === 'jean', zap = p => p.num === 'zapato', tabla = p => jean(p) ? ['jean', TJ, JEAN, 1] : ['ropa', TA, MED, 0];
function saca(p) {
  if (!p || H.unica(p)) return null; const { M } = W, m = S().med || M.cm;
  if (!zap(p) && m) {
    const [, orden, tab, q] = tabla(p), l = W.usa(p).filter(i => m[i]).map(i => [orden.find(t => m[i] <= tab[t][(i - q) * 2 + 1] + .5) || '+', i]).sort((a, b) => (a[0] === '+' ? 99 : orden.indexOf(a[0])) - (b[0] === '+' ? 99 : orden.indexOf(b[0])));
    if (l.length) return { t: l.at(-1)[0], a: l[0], z: l.at(-1), n: l.length, chico: l.every(([, i]) => m[i] < tab[orden[0]][(i - q) * 2] - 2) };
  }
  const t = M[p.id] || M[W.tipo(p)]; return t ? { t, us: 1 } : null;
}
const porque = (p, r) => r.us ? ' ' + p.info[2][1].replace(/<[^>]+>/g, '') : r.chico ? ' Es la más chica que tengo: te va a quedar suelta.' : r.n === 1 ? ` Aquí manda ${LA[r.z[1]]}.` : r.a[0] === r.z[0] ? '' : ` Manda ${LA[r.z[1]]}: ${LA[r.a[1]]} pide la ${r.a[0]}, pero con esa no cierra bien.`;
/* lo que Cata dice queda marcado en la ficha que estás mirando */
const marca = (p, t) => { const v = H.viendo(); if (v && v === p && t && H.hay(p, kDe(p), t)) X.$(`.pd [data-ta="${t}"]`)?.click(); };
const calzados = k => TZ.map(t => [t, `calzo|${k}|${t}`]);
/* si tu talla se terminó: primero el otro color, después algo parecido */
function pariente(p, k, t) {
  const c = p.colores.find(q => q.k !== k && H.hay(p, q.k, t)); if (c) return `${p.id}/${c.k}/${t}`;
  const g = ['vestidos', 'abrigos', 'pantalones', 'zapatos', 'arriba'].find(x => p.cat.includes(x)), va = q => { const r = saca(q), z = r ? r.t : W.tipo(q) === W.tipo(p) ? t : ''; return z && z !== '+' ? q.colores.find(x => H.hay(q, x.k, z)) && [q.colores.find(x => H.hay(q, x.k, z)).k, z] : null; };
  for (const q of T.productos.filter(q => q !== p && q.cat.includes(g) && W.tipo(q) === W.tipo(p))) { const z = va(q); if (z) return `${q.id}/${z[0]}/${z[1]}`; } return '';
}
const lleva = async i => { H.A.cierra(); if (document.body.dataset.v !== 'inicio' || !X.$('.lo')) { X.ir('#/'); for (let n = 0; n < 60 && !(document.body.dataset.v === 'inicio' && X.$('.lo-f')); n++) await X.espera(60); await X.espera(320); } const s = X.$('.lo'); if (!s) return; if (!s.classList.contains('fijo')) s.scrollIntoView(); window.LOOKS?.va(i); };

const nodos = {
  inicio: () => null,
  ocasion: () => ({ di: '¿A dónde sales?', op: [...OCA, ['A cenar', 'va|cena'], ['Fin de semana', 'va|finde'], ['A ningún lado', 'va|casa']] }),
  va(o) { const [t, l, i] = VA[o] || VA.finde; return { di: t, ficha: H.cosas(l), op: [...(i < 0 ? [] : [['Verlo puesto', 'puesto|' + i]]), ['¿Cuál es mi talla?', 'talla|' + l[0][0].split('/')[0]], ['Salgo a otro lado', 'ocasion']] }; },
  puesto(i) { const l = LK[+i]; setTimeout(() => lleva(+i), 900); return { di: `Es el look «${l[1]}». Te llevo.`, op: [['Salgo a otro lado', 'ocasion'], ['¿Cuál es mi talla?', 'talla|'], otra] }; },
  con(id) {
    if (id === 'jean' || !P[id]) return { di: 'Con un jean, una sola cosa que se note. El resto, tranquilo.', ficha: H.cosas([['cardigan-rojo', 'Con el jean oscuro, el rojo manda.'], ['blazer', 'Con jean ancho y sandalia, de reunión a cena.']]), op: [['Verlo puesto', 'puesto|1'], ['Con jean y sin tacos', 'plano'], ['¿Cuál es mi talla?', 'talla|']] };
    const p = P[id], i = looksDe(p); return { di: `${El(p)} se arma con esto:`, ficha: H.cosas(p.con.slice(0, 2)), op: [...(i < 0 ? [] : [['Verlo puesto', 'puesto|' + i]]), ['¿Cuál es mi talla?', 'talla|' + id], otra] };
  },
  plano: () => ({ di: 'Sin taco tengo dos: uno de cordones y un botín que entra de un jalón.', ficha: H.cosas(['derby', 'botin']), op: [['¿Qué talla calzo?', 'talla|derby'], otra] }),
  talla(id) {
    const p = P[id]; if (p && H.unica(p)) return { di: p.info[2][1].replace(/<[^>]+>/g, ''), ficha: H.cosas([`${id}/${kDe(p)}`]), op: [['¿Con qué va?', 'con|' + id], otra] };
    if (p ? saca(p) : W.M.cm || W.M.ropa || W.M.jean) return nodos.res(id);
    if (p && zap(p)) return { di: `${El(p)}: ¿qué talla calzas?`, op: [...calzados(id), ['No sé', 'pie|' + id]] };
    if (p && jean(p)) return { di: [`Para ${el(p)} necesito dos medidas.`, 'Cintura y cadera, en centímetros. Así: 72 y 98.'], op: [['No tengo cinta', 'sincinta|' + id], ['¿Cómo me mido?', 'mido|' + id]] };
    return { di: [p ? `Para ${el(p)}, dime tus medidas.` : 'Dime tus medidas y te la digo.', 'Busto, cintura y cadera, en centímetros. Así: 90, 72, 98.'], op: [['No tengo cinta', 'sincinta|' + (id || '')], ['¿Cómo me mido?', 'mido|' + (id || '')], ...(p ? [] : [['Es para zapatos', 'talla|botin']])] };
  },
  mido: id => ({ di: ['Busto: por la parte más llena. Cintura: donde se dobla el cuerpo. Cadera: por lo más ancho, con los pies juntos.', 'La cinta va pegada a la piel, sin apretar.'], op: [['Ya las tengo', 'talla|' + (id || '')], ['No tengo cinta', 'sincinta|' + (id || '')], ['Ver la guía', '#/i/guia']] }),
  sincinta(id) { const p = P[id]; if (p && zap(p)) return nodos.pie(id); return p && jean(p) ? { di: '¿Qué talla dice el jean que mejor te queda?', op: TJ.map(t => [t, `usual|${id}|${t}`]) } : { di: '¿Qué talla dice la blusa que mejor te queda?', op: TA.map(t => [t, `usual|${id || ''}|${t}`]) }; },
  usual(id, t) { const k = TJ.includes(t) ? 'jean' : 'ropa'; S().med = S().parte = null; const o = { [k]: t }; T.productos.forEach(p => { if (W.tipo(p) === k) delete W.M[p.id]; }); delete W.M.cm; W.guarda(o); const p = P[id]; return p && W.tipo(p) === k ? nodos.res(id) : { di: [`Anotado: ${k === 'jean' ? 'jean ' : ''}${t}. Ya sale marcada en toda la tienda.`, '¿A dónde sales?'], op: OCA }; },
  calzo(id, t) { W.guarda({ zapato: t }); const p = P[id]; return p && zap(p) ? nodos.res(id) : { di: [`Anotado: calzas ${t}. Ya sale marcada en los zapatos.`, '¿Cuál te muestro?'], ficha: H.cosas(['botin', 'derby']), op: [['Ver los zapatos', '#/c/zapatos'], otra] }; },
  pie(id, cm) { if (!cm) { S().espera = 'pie|' + (id || 'botin'); return { di: ['Párate descalza sobre una hoja, marca el talón y el dedo más largo, y mide.', '¿Cuántos centímetros salen?'], op: [['22,4', `pie|${id}|22.4`], ['23', `pie|${id}|23`], ['23,7', `pie|${id}|23.7`], ['24,4', `pie|${id}|24.4`], ['25', `pie|${id}|25`]] }; } S().espera = ''; const t = TZ.find(z => +cm <= PIE[z] + .15); return t && +cm > 21 ? nodos.calzo(id, t) : { di: `Hay de la 35 a la 40: de ${String(PIE[35]).replace('.', ',')} a ${String(PIE[40]).replace('.', ',')} centímetros de pie. Fuera de eso no te puedo ayudar, y prefiero decírtelo.`, op: [['Otra medida', 'pie|' + (id || 'botin')], otra] }; },
  med(id, b, c, h) {
    const antes = S().parte || [0, 0, 0], m = [+b || antes[0], +c || antes[1], +h || antes[2]], falta = [0, 1, 2].filter(i => !m[i]); S().med = m; S().parte = falta.length ? m : null; W.mide(m); const p = P[id], v = p && !zap(p) && !H.unica(p) ? p : null;
    if (v && !W.usa(v).some(i => m[i])) return { di: `Para ${el(v)} me falta ${W.usa(v).map(i => LA[i]).join(' y ')}.`, op: [['¿Cómo me mido?', 'mido|' + id], ['No tengo cinta', 'sincinta|' + id]] };
    if (!v && falta.length) { const r = m[0] && saca({ mira: [0], tallas: TA }), j = !falta.includes(1) && !falta.includes(2) && saca({ num: 'jean', tallas: TJ }); if (r?.t === '+' || j?.t === '+') return nodos.grande(); return { di: [r ? `Con ${m[0]} de busto, arriba eres ${r.t}.` : j ? `En jean eres ${j.t}.` : `Anotado: ${m[1] || m[2]} de ${NO[m[1] ? 1 : 2]}.`, `Me falta ${falta.map(i => LA[i]).join(' y ')} para ${r ? 'los jeans y los vestidos' : j ? 'lo de arriba' : 'darte tu talla'}.`], op: [['¿Cómo me mido?', 'mido|'], ['No tengo cinta', 'sincinta|'], otra] }; }
    return nodos.res(v ? id : '');
  },
  res(id) {
    const p = P[id];
    if (!p) { const r = saca({ mira: [0], tallas: TA }) || {}, j = saca({ num: 'jean', tallas: TJ }) || {}, z = W.M.zapato, l = [r.t && r.t !== '+' && `${r.t} arriba`, j.t && j.t !== '+' && `${j.t} en jean`, z && `${z} en zapatos`].filter(Boolean); if (r.t === '+' || j.t === '+') return nodos.grande(); return l.length ? { di: [`Eres ${l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0]}. Ya sale marcada en toda la tienda.`, '¿A dónde sales?'], op: [...OCA, ['Cambiar mis medidas', 'borra']] } : nodos.talla(''); }
    const r = saca(p); if (!r) return nodos.talla(id); if (r.t === '+') return nodos.grande(p); const k = kDe(p);
    if (!H.hay(p, k, r.t)) { const o = pariente(p, k, r.t); return { di: `En ${el(p)} eres ${r.t}, y esa se terminó.${o ? (o.startsWith(p.id + '/') ? ' En este otro color sí la hay:' : ' Esto se le parece y en tu talla sí hay:') : ''}`, ...(o ? { ficha: H.cosas([o]) } : {}), op: [['¿Me avisan cuando vuelva?', 'avisa'], ['Ármame un look', 'ocasion'], otra] }; }
    marca(p, r.t); return { di: `En ${el(p)} eres ${r.t}.${porque(p, r)}`, ficha: H.cosas([[`${id}/${k}/${r.t}`, p.b]]), op: [['¿Con qué va?', 'con|' + id], ['¿Y si no me queda?', 'cambio'], ['¿Cuándo llega?', 'envio']] };
  },
  grande: q => ({ di: [jean(P[q] || q || {}) ? `En jean llegamos hasta la 34: ${JEAN[34][1]} de cintura y ${JEAN[34][3]} de cadera.` : `Llegamos hasta la XL: ${MED.XL[1]} de busto, ${MED.XL[3]} de cintura y ${MED.XL[5]} de cadera.`, 'Con tus medidas te quedaría apretado, y prefiero decírtelo antes.'], op: [['Hablar con una persona', 'persona'], ['Cambiar mis medidas', 'borra'], otra] }),
  chica: () => ({ di: `La más chica es la S: ${MED.S[0]} de busto. En jean, la 24: ${JEAN[24][0]} de cintura.`, op: [['Decirte mis medidas', 'talla|'], otra] }),
  borra() { S().med = S().parte = null; delete W.M.cm; ['ropa', 'jean', 'zapato', ...T.productos.map(p => p.id)].forEach(k => delete W.M[k]); W.guarda({}); return { di: ['Borradas. Dime las nuevas.', 'Busto, cintura y cadera, en centímetros. Así: 90, 72, 98.'], op: [['No tengo cinta', 'sincinta|'], ['¿Cómo me mido?', 'mido|']] }; },
  alto(cm) { cm = +cm; const m = `${Math.floor(cm / 100)}.${String(cm % 100).padStart(2, '0')}`; return { di: [`Midiendo ${m}, ${cm < 160 ? 'estos dos terminan antes y no hay que subirles la basta:' : cm > 171 ? 'el más largo es este, llega hasta el piso:' : 'casi todo te cae donde dice su ficha.'}`, ...(cm >= 160 && cm <= 171 ? ['Para tu talla me falta el busto, la cintura y la cadera.'] : [])], ...(cm < 160 ? { ficha: H.cosas([['jean-tobillo', 'Termina en el tobillo.'], ['palazzo', 'Termina arriba del tobillo.']]) } : cm > 171 ? { ficha: H.cosas([['jean-siempre', 'Recto y ancho, largo hasta el piso.']]) } : {}), op: [['¿Cuál es mi talla?', 'talla|'], ['Ármame un look', 'ocasion'], otra] }; },
  modelo: () => ({ di: ['No lo sé, y no te voy a inventar una talla.', 'Con tus medidas te digo la tuya, que es la que importa.'], op: [['Decirte mis medidas', 'talla|'], ['No tengo cinta', 'sincinta|']] }),
  largo(id) { const p = P[id] || H.viendo(); const d = p && [...p.info[0][1].matchAll(/<li>(.*?)<\/li>/g)].map(m => m[1]).find(x => /llega|termina|largo|basta al|tapa/i.test(x)); return p ? { di: d ? `${El(p)}: ${d[0].toLowerCase() + d.slice(1)}.` : `Eso no lo tengo anotado para ${el(p)}, y no quiero inventarte. Te lo confirma una persona.`, op: [['¿Cuál es mi talla?', 'talla|' + p.id], ['¿Con qué va?', 'con|' + p.id], ['Hablar con una persona', 'persona']] } : { di: '¿De cuál prenda? Escríbeme el nombre.', op: QUE.slice(0, 2) }; },
  cuida(id) { const p = P[id] || H.viendo(); return { di: p ? `${El(p)}. ${p.info[1][1].replace(/<[^>]+>/g, '')}` : 'Casi todo va con agua fría y del revés. Lo tejido se seca echado: colgado se estira.', op: [...(p && !H.unica(p) ? [['¿Cuál es mi talla?', 'talla|' + p.id]] : []), ['¿Qué no se plancha?', 'plancha'], otra] }; },
  plancha: () => ({ di: 'Estos dos no ven la plancha. El primero la tiene prohibida: pierde el plisado.', ficha: H.cosas([['palazzo', 'A mano, en frío, y listo.'], ['sobrecamisa/lila', 'Sale de la lavadora, la sacudes y ya.']]), op: [['¿Cuál es mi talla?', 'talla|palazzo'], otra] }),
  llueve: () => ({ di: 'Para la garúa, sí. Para un aguacero, paraguas.', ficha: H.cosas([['trench', 'Aguanta la garúa. Cierra encima de una chompa.'], ['botin', 'Cuero y suela gruesa de goma.']]), op: [['Verlo puesto', 'puesto|0'], ['¿Cuál es mi talla?', 'talla|trench'], otra] }),
  frio: () => ({ di: 'La que más abriga es la chompa: lleva lana y el cuello sube hasta la nariz. Encima, el trench.', ficha: H.cosas(['chompa', 'trench']), op: [['Verlo puesto', 'puesto|0'], ['¿Cuál es mi talla?', 'talla|chompa'], otra] }),
  calor: () => ({ di: 'Para el calor, poca tela y que respire.', ficha: H.cosas([['panuelo', 'Viscosa, sin tiras.'], ['polo-lavanda', '100 % algodón, corto.']]), op: [['Verlo puesto', 'puesto|6'], ['¿Cuál es mi talla?', 'talla|panuelo'], otra] }),
  ve(id) { const p = P[id] || H.viendo(); return p && /transparenta/.test(p.info[0][1]) ? { di: `${El(p)} no se transparenta: la tela es gruesa.`, op: [['¿Cuál es mi talla?', 'talla|' + p.id], otra] } : p ? { di: `Eso no lo tengo anotado para ${el(p)}, y no quiero inventarte. Te lo confirma una persona.`, op: [['Hablar con una persona', 'persona'], otra] } : { di: 'El pantalón blanco no se transparenta: es de tela gruesa.', ficha: H.cosas(['pantalon-blanco']), op: [['Hablar con una persona', 'persona'], otra] }; },
  falda: () => ({ di: 'Falda no tengo. Lo más parecido es este pantalón: plisado y tan ancho que parece una.', ficha: H.cosas(['palazzo']), op: [['¿Cuál es mi talla?', 'talla|palazzo'], ['Ver vestidos', '#/c/vestidos'], otra] }),
  zapatilla: () => ({ di: 'Zapatillas no tengo. Sin taco y con suela gruesa hay estos dos:', ficha: H.cosas(['derby', 'botin']), op: [['¿Qué talla calzo?', 'talla|derby'], ['Ver los zapatos', '#/c/zapatos'], otra] }),
  regalo: () => ({ di: '¿Sabes su talla?', op: [...TA.map(t => [t, 'para|' + t]), ['No sé', 'para|']] }),
  para(t) { const l = t ? ['sobrecamisa/lila', 'chompa', 'cardigan-rojo'].filter(r => { const [p, k] = H.de(r); return H.hay(p, k.k, t); }).slice(0, 2).map(r => { const [p, k] = H.de(r); return [`${p.id}/${k.k}/${t}`, `Es ancha: perdona si le erras. ${p.b}.`]; }) : [['medias/verde', 'De la 35 a la 40. Con sandalia, mejor.'], ['bolso', 'Sin talla y se ve todo.']]; return { di: t ? 'Lo ancho es lo más seguro. Y si no le queda, tiene 15 días para cambiarlo.' : 'Entonces, algo sin talla:', ficha: H.cosas(l), op: [['¿Cuándo llega?', 'envio'], ['Otro presupuesto', 'precio'], otra] }; }
};

const TIPO = p => p && !H.unica(p) ? p.id : '';
/* lo que se escribe a mano: medidas, tallas y ocasiones van antes que la búsqueda */
function lee(t, { r, n, v, aqui, S: s, plata, esta, estatura }) {
  const q = n || v || P[aqui], id = q?.id || '', cm = plata ? 0 : estatura(r), dejean = /jean|pantalon/.test(t); let m; if (n) t = t.replace(H.nor(n.n), ' ').replace(/\s+/g, ' ').trim();
  if (s.espera && s.espera.startsWith('pie|')) { m = /(\d{2})(?:\s?[.,]\s?(\d))?/.exec(r); if (m && +m[1] > 19 && +m[1] < 30) return `pie|${s.espera.slice(4)}|${m[1]}.${m[2] || 0}`; s.espera = ''; }
  const l = cm ? r.replace(/(^|[^\d.,])1\s?[.,]\s?[4-9]\d?(?!\d)|\b1[4-9]\d\b/, ' ') : r, an = /^\D*\d{2,3}\s?(cm|centimetros)?\s?(de )?(busto|pecho|cintura|cadera)/.test(l) && !/(busto|pecho|cintura|cadera)\D*\d/.test(l.slice(0, l.search(/\d/) + 1)), una = w => { m = (an ? new RegExp(`(\\d{2,3})\\s?(?:cm|centimetros)?\\s?(?:de )?(?:${w})`) : new RegExp(`(?:${w})\\D{0,14}(\\d{2,3})`)).exec(l); return m ? +m[1] : 0; }, tres = [una('busto|pecho'), una('cintura'), una('caderas?')], nu = (l.match(/\d{2,3}/g) || []).map(Number).filter(x => x > 54 && x < 160);
  const vacio = s.parte ? [0, 1, 2].filter(i => !s.parte[i]) : []; if (!tres.some(Boolean) && !plata && nu.length && nu.length === vacio.length) { const z = [0, 0, 0]; vacio.forEach((i, j) => z[i] = nu[j]); return `med|${TIPO(q)}|${z.join('|')}`; }
  if (tres.some(Boolean)) return `med|${TIPO(q)}|${tres.join('|')}`; if (nu.length >= 3 && !plata) return `med|${TIPO(q)}|${nu[0]}|${nu[1]}|${nu[2]}`; if (nu.length === 2 && !plata && (dejean || (q && jean(q)))) return `med|${q && jean(q) ? id : 'jean-siempre'}|0|${nu[0]}|${nu[1]}`;
  m = /\b(?:calzo|calza|zapatos?|talla|soy|uso|pie)\D{0,8}(3[4-9]|4[0-4])\b/.exec(t) || /^(3[5-9]|40)$/.exec(t); if (m && !plata && !dejean && !(m[1] === '34' && !/calz|zapat/.test(t))) return TZ.includes(m[1]) ? `calzo|${q && zap(q) ? id : ''}|${m[1]}` : 'pie|botin|99';
  m = /\b(?:jean|pantalon|talla|soy|uso)\D{0,12}(2[2-9]|3[0-9])\b/.exec(t) || /^(2[4-9]|3[0-4])$/.exec(t); if (m && !plata) { const x = +m[1], z = String(x % 2 ? x + 1 : x); return TJ.includes(z) ? `usual|${q && jean(q) ? id : ''}|${z}` : x < 24 ? 'chica' : 'grande|jean-siempre'; }
  m = /\b(?:talla|soy|uso|en|una?) (?:talla |una? )?(xxxl|xxl|xl|xs|s|m|l|chica|mediana|grande)\b/.exec(t) || /^(xxxl|xxl|xl|xs|s|m|l)$/.exec(t); if (m && !/modelo/.test(t)) return /xx/.test(m[1]) ? 'grande' : m[1] === 'xs' ? 'chica' : `usual|${q && W.tipo(q) === 'ropa' ? id : ''}|${{ chica: 'S', mediana: 'M', grande: 'L' }[m[1]] || m[1].toUpperCase()}`;
  if (/calzo\b|que numero|numero de (pie|zapato)|talla de (pie|zapato)/.test(t)) return 'pie|' + (q && zap(q) ? id : 'botin');
  if (/tallas? (grandes?|plus)|\bplus\b|curvy|gordit/.test(t)) return 'grande'; if (/modelo/.test(t)) return 'modelo';
  if (/(no tengo|sin|no hay) (la |una |mi )?(cinta|metro|con que)/.test(t)) return 'sincinta|' + TIPO(q); if (/como (me |se )?mid|donde (me |se )?mid|cinta metrica/.test(t)) return 'mido|' + TIPO(q);
  if (cm) return 'alto|' + cm; if (/\bbajit|petite|\bchat(a|ita)\b/.test(t)) return 'alto|152'; if (/soy (muy )?alta/.test(t)) return 'alto|175';
  if (/no me (qued|gust|convenc|sirv|entr)|qued(a|o|an|aron) (muy |un poco |medio )?(grande|chic|mal|ajust|apret)/.test(t)) return 'cambio';
  if (/matrimonio|\bboda|bautizo|graduac|promocion|quincea/.test(t)) return /noche/.test(t) ? 'va|cena' : 'va|matri';
  if (/con que (lo |la |me |va|combin|se )|que (me pongo|combina|va|queda) con|para combinar|como (lo|la) combino/.test(t)) return /jean/.test(t) && !n ? 'con|jean' : 'con|' + (id || 'jean');
  if (/garua|lluvi|llueve|mojar|impermeab/.test(t)) return 'llueve'; if (/transparen(?!te\b)|se ve todo|se trasluce/.test(t)) return 've|' + id; if (/planch|arrug/.test(t)) return 'plancha'; if (/\blav|cuidad|secad|encog|tintorer|destin/.test(t)) return 'cuida|' + (n?.id || v?.id || '');
  if (/hasta donde|donde (me )?(llega|cae|termina)|que tan (largo|corto|larga|corta)|que largo/.test(t)) return 'largo|' + id;
  if (/sin tacos?|zapato plano|\bplan[ao]s?\b|comod[ao]s? para caminar/.test(t)) return 'plano'; if (/\bfaldas?\b/.test(t)) return 'falda'; if (/zapatilla|tenis\b|sneaker/.test(t)) return 'zapatilla';
  if (/hombre|varon|\bnin[ao]s?\b|bebe|ropa de bano|bikini|ropa interior|\bbrasier|lentes|aretes|collar|correa|cinturon|gorr|sombrer|perfume|maquillaj/.test(t)) return 'sin'; if (/talla|medidas?\b|me queda|me entra/.test(t)) return 'talla|' + (n ? n.id : v ? v.id : '');
  const o = /oficina|trabajo|reunion|entrevista|chamba|universidad|practicas/.test(t) ? 'trabajo' : /\bcita\b|enamorad|primera salida|tinder/.test(t) && !/para mi/.test(t) ? 'cita' : /cena|fiesta|\bnoche|bail|coctel|ano nuevo|cumple/.test(t) && !/(mi|su) (mama|amig|herman|espos)/.test(t) ? 'cena' : /viaj|avion|cusco (en|por)|vacacion/.test(t) ? 'viaje' : /almuerzo|parrilla|buffet/.test(t) ? 'almuerzo' : /fin de semana|sabado(?! llega)|casual|diario|pasear|cine/.test(t) && !/llega|envi|entreg/.test(t) ? 'finde' : /\bcasa\b|dormir|comod[ao]|ningun lado|teletrabajo/.test(t) ? 'casa' : '';
  if (o && !n) return 'va|' + o; if (/\bfrio|invierno|abrig(?!o)|calient/.test(t)) return 'frio'; if (/calor|verano|fresc|ligero/.test(t)) return 'calor'; if (/\blooks?\b|outfit|conjunto|que me pongo|no se que poner|armad/.test(t)) return 'ocasion'; return '';
}
window.CATA = Asesora({
  titulo: 'Cata', sub: 'Asesora de Lista. Respuestas de ejemplo.', pista: 'Ej.: 90, 72, 98', completo: 1, nodos, lee, que: QUE, duda: 'ocasion', topes: [90, 180, 260],
  hola: ['Hola, soy Cata.', '¿A dónde sales?'], op0: [...OCA, ['Solo quiero mi talla', 'talla|']],
  viendo: v => ({ di: [`Estás viendo ${el(v)}.`, H.unica(v) ? '¿Te digo con qué va?' : saca(v) ? '¿Te confirmo tu talla?' : '¿Te saco tu talla?'], op: [...(H.unica(v) ? [] : [['Sí, mi talla', 'talla|' + v.id]]), ['¿Con qué va?', 'con|' + v.id], ['¿Cómo se lava?', 'cuida|' + v.id], otra] }),
  opP: p => [...(H.unica(p) ? [] : [['¿Cuál es mi talla?', 'talla|' + p.id]]), ['¿Con qué va?', 'con|' + p.id], ['¿Cómo se lava?', 'cuida|' + p.id]],
  talla: (p, k) => W.talla(p, k), pago: 'Con Yape, Plin, tarjeta o al recibir.',
  cambio: 'Tienes 15 días. Te llevamos otra talla y recogemos la primera al entregarla. Tiene que estar sin uso y con su etiqueta.',
  quien: 'Soy Cata, la asesora de Lista. Soy un programa: conozco las veinticuatro prendas, sus telas y sus medidas. Si hace falta, te paso con una persona.',
  gracias: 'A ti. Ya sal, que se te hace tarde.', sin: 'Eso no tengo. Aquí hay ropa de mujer: veinticuatro prendas que se combinan entre ellas.',
  nose: 'De eso no sé, y prefiero no inventar. Te ayudo con looks, tallas, telas, envíos y cambios.'
});
})();
