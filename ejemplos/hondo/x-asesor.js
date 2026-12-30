/* x-asesor.js: Aire, asesor de Hondo. Pregunta donde practicas y cuanto mides, y dice que mat y que largo te toca. Contesta de clases, suscripcion,
   grosor, cuidado, envio, cambios y pago. Todo sale de tienda.js y x-pase.js */
(() => {
'use strict';
const X = window.X, { T, E, P, sol, sinT } = X, c0 = p => p.colores[0], url = p => `#/p/${p.id}/${c0(p).k}`, S = { donde: '', alto: 0, ult: [] }, RAZ = {};
/* donde practicas: dos mats, con su razon */
const LUGAR = {
  jardin: { t: 'el jardín', l: [['jardin', 'El más grueso: ocho milímetros entre tu espalda y las piedritas.'], ['muelle', 'Acanalado, por si el pasto está mojado.']] },
  parque: { t: 'el parque', l: [['jardin', 'El más grueso, y no absorbe agua.'], ['invernadero', 'De dos caras: la café para afuera, la verde para la casa.']] },
  piscina: { t: 'la piscina o la playa', l: [['muelle', 'Acanalado: el pie no resbala aunque llegue mojado.'], ['jardin', 'De espuma cerrada, no absorbe agua.']] },
  sala: { t: 'piso de losetas', l: [['sala', 'Liso por los dos lados. No raya ni se corre.'], ['cuarto', 'Más delgado y más barato. Entra debajo de la cama.']] },
  madera: { t: 'piso de madera', l: [['cocina', 'Delgado y liviano. No deja marca.'], ['altillo', 'Con líneas que te ayudan a alinear manos y pies.']] },
  azotea: { t: 'la azotea', l: [['azotea', 'Yute trenzado, hecho para el cemento.'], ['jardin', 'Más blando, si vas a estar mucho en el piso.']] },
  viaje: { t: 'llevarlo contigo', l: [['cuarto', 'El más liviano: 1.8 kg.'], ['cocina', '1.9 kg y solo cuatro milímetros.']] }
};
const DONDE = [['En la sala', 'en|sala'], ['En el jardín', 'en|jardin'], ['En la azotea', 'en|azotea'], ['Junto a la piscina', 'en|piscina'], ['Lo llevo conmigo', 'en|viaje']];
const largo = h => h <= 163 ? '1.73 m' : h <= 175 ? '1.83 m' : '2.00 m', ta = () => S.alto ? largo(S.alto) : '1.83 m', m = h => (h / 100).toFixed(2) + ' m';
const ALTO = [['Hasta 1.63 m', 'mido|163'], ['Hasta 1.75 m', 'mido|175'], ['Más de 1.75 m', 'mido|185']];
const da = l => { S.ult = l.map(x => x[0]); l.forEach(([k, r]) => { RAZ[k] = r; }); return l.map(([k]) => P[k].mat ? `${k}:${ta()}` : k); };
const viendo = () => { const x = /^#\/p\/([^/?]+)/.exec(location.hash); return x && P[x[1]]; };
const SIG = [['¿Cuándo llega?', 'envio'], ['¿Y si no me gusta?', 'cambio'], ['Clases', 'clases']];
function nodo(k) {
  const [a, b] = k.split('|'), p = P[b];
  if (a === 'inicio') { const v = viendo(); if (v?.id === 'pase') return { di: 'Son ocho clases al mes, martes y jueves, con mat incluido.', op: [['Solo un mes', 'pase|0'], ['Suscribirme', 'pase|1'], ['¿A qué hora?', 'hora']] }; if (v?.mat) { S.ult = [v.id]; return { al: () => pared(v.id), di: `Estás viendo ${v.n}, de ${v.grosor}. ¿Cuánto mides? Te digo el largo.`, op: ALTO }; } return { di: ['Hola, soy Aire, de Hondo.', '¿Dónde vas a practicar?'], op: DONDE }; }
  if (a === 'hola' || a === 'donde') return { di: '¿Dónde vas a practicar?', op: DONDE };
  if (a === 'en') { S.donde = b; const l = LUGAR[b]; return { di: S.alto ? `Para ${l.t}, y con tu largo de ${ta()}:` : `Para ${l.t}, empezaría por estos dos.`, ficha: da(l.l), op: S.alto ? SIG : [['¿Qué largo pido?', 'alto'], ...SIG.slice(0, 2)] }; }
  if (a === 'alto') return { di: '¿Cuánto mides? Al acostarte, la cabeza y los talones tienen que quedar adentro.', op: ALTO };
  if (a === 'mido') { S.alto = +b; const q = P[S.ult[0]]; return { di: `${b === '185' ? 'Más de 1.75 m' : 'Hasta ' + m(+b)}: pide el de ${ta()}.${q?.mat ? '' : ' ¿Dónde vas a practicar?'}`, ficha: q?.mat ? da(S.ult.filter(x => P[x].mat).map(x => [x, RAZ[x] || P[x].bajo + '.'])) : [], op: q?.mat ? SIG : DONDE }; }
  if (a === 'exacto') { S.alto = +b; const q = P[S.ult[0]]; return { di: `${+b > 192 ? `Con ${m(+b)}, el de 2.00 m te queda justo: es el más largo que hay.` : `Con ${m(+b)}, tu largo es ${ta()}.`}${q?.mat ? '' : ' ¿Dónde vas a practicar?'}`, ficha: q?.mat ? da(S.ult.filter(x => P[x].mat).map(x => [x, RAZ[x] || P[x].bajo + '.'])) : [], op: q?.mat ? SIG : DONDE }; }
  if (a === 'p') return { di: p.d, ficha: da([[b, p.bajo + '.']]), op: p.mat ? [['¿Qué largo pido?', 'alto'], ...SIG.slice(0, 2)] : [['Ver los mats', '#/c/mats'], ...SIG.slice(0, 2)] };
  if (a === 'clases') return { di: ['Ocho clases al mes en la terraza, martes y jueves. El mat lo ponemos nosotros.', `Un mes cuesta ${sol(P.pase.precio)}. Con suscripción, ${sol(T.sus.precio(P.pase.precio))} cada mes.`], op: [['Suscribirme', 'pase|1'], ['Solo un mes', 'pase|0'], ['¿A qué hora?', 'hora']], al: () => pared('pase') };
  if (a === 'pase') return b === '1' ? { di: `Listo: ${sol(T.sus.precio(P.pase.precio))} cada mes, ${T.sus.menos} % menos. Se cobra solo con tu tarjeta. Para pausar o cancelar, nos escribes.`, op: [['Ver mis fechas', url(P.pase) + '?s=1'], ['Cómo funciona', '#/i/suscripcion'], ['Mejor un mes', 'pase|0']], al: () => pared('pase') } : { di: `Un mes son ocho clases por ${sol(P.pase.precio)}. Al terminar, no se renueva.`, op: [['Ver mis fechas', url(P.pase) + '?s=0'], ['Mejor suscripción', 'pase|1']], al: () => pared('pase') };
  if (a === 'hora') return { di: 'Martes y jueves, a las 7 a.&nbsp;m. o a las 7 p.&nbsp;m. Nos avisas el día anterior a qué turno vienes.', op: [['Suscribirme', 'pase|1'], ['Solo un mes', 'pase|0'], ['Busco un mat', 'donde']] };
  if (a === 'sus') return { di: ['Los mats se compran una vez: duran años.', 'Lo que sí tiene suscripción es el pase de clases. Se renueva solo cada mes y cuesta menos.'], op: [['Suscribirme al pase', 'pase|1'], ['Cómo funciona', '#/i/suscripcion'], ['Busco un mat', 'donde']] };
  if (a === 'grosor') return { di: 'Con 4 mm sientes el piso y te equilibras mejor. Con 8 mm las rodillas descansan más. En el medio, 5 y 6 mm sirven para casi todo.', op: [['El más grueso', 'p|jardin'], ['El más delgado', 'p|cocina'], ['¿Cuál me toca?', 'donde']] };
  if (a === 'empiezo') return { di: 'Para empezar, el negro de siempre y una correa. No necesitas más.', ficha: da([['cuarto', 'Tejido, 5 mm. El más vendido para empezar.'], ['correa', 'Para llegar a donde la mano todavía no llega.']]), op: [['¿Qué largo pido?', 'alto'], ['Clases', 'clases'], ['¿Cuándo llega?', 'envio']] };
  if (a === 'extra') return { di: 'Dos cosas ayudan siempre: algo que alargue el brazo y algo que acerque el piso.', ficha: da([['correa', 'Dos metros y medio de algodón.'], ['bloque', 'Corcho macizo, no se voltea.']]), op: [['Busco un mat', 'donde'], ...SIG.slice(0, 1)] };
  if (a === 'cuidado') return { di: 'Paño húmedo después de usarlo, sécalo estirado y a la sombra. El de yute no se moja: se sacude.', op: [['Busco un mat', 'donde'], ['¿Y la garantía?', 'garantia']] };
  if (a === 'garantia') return { di: 'Dos años. Si se pela o se parte, te damos otro.', op: SIG };
  if (a === 'cambio') return { di: 'Lo usas 30 días en tu casa. Si no va contigo, nos escribes, lo enrollas y lo recogemos en tu puerta.', op: [['Cómo se hace', '#/i/cambios'], ['Busco otro', 'donde']] };
  if (a === 'envio') { const d = T.distritos.find(x => x[0] === (b || E.distrito)) || T.distritos[0], lejos = d[1] > 2; return { di: `A ${d[0]} llega el ${X.llega(d[1])}. ${lejos ? 'Cuesta S/ 18.' : `Cuesta S/ 10, y desde ${sol(T.envioGratis)} es gratis.`}`, op: [...['Surco', 'Los Olivos', 'Barranco', 'Cusco'].filter(x => x !== d[0]).slice(0, 3).map(x => [x, 'envio|' + x]), ['Busco un mat', 'donde']] }; }
  if (a === 'pago') return { di: 'Con Yape, Plin, tarjeta o contra entrega. La suscripción va siempre con tarjeta.', op: [...(E.bolsa.length ? [['Ir a pagar', '#/pagar']] : []), ['Busco un mat', 'donde'], ['Clases', 'clases']] };
  if (a === 'tope') { const n = +b, l = T.productos.filter(q => q.mat).map(q => [q, Object.entries(q.tp).filter(x => x[1] <= n).pop()]).filter(x => x[1]).sort((x, y) => y[1][1] - x[1][1]); if (!l.length) { RAZ.azotea = P.azotea.bajo + '.'; return { di: `El mat más barato cuesta ${sol(P.azotea.tp['1.73 m'])}. Con ${sol(n)} te alcanza para un accesorio.`, ficha: da([['correa', P.correa.bajo + '.']]), op: [['Ver accesorios', '#/c/accesorios'], ['Busco un mat', 'donde']] }; } S.ult = l.slice(0, 2).map(x => x[0].id); l.slice(0, 2).forEach(x => { RAZ[x[0].id] = x[0].bajo + '.'; }); return { di: `Hasta ${sol(n)} tengo ${l.length === 1 ? 'uno' : l.length + ' mats'}. ${l.length > 2 ? 'Los dos que más se acercan:' : ''}`, ficha: l.slice(0, 2).map(([q, t]) => `${q.id}:${t[0]}`), op: SIG }; }
  if (a === 'precios') { const v = T.productos.filter(q => q.mat).flatMap(q => Object.values(q.tp)); return { di: `Los mats van de ${sol(Math.min(...v))} a ${sol(Math.max(...v))}. Cambia el largo y cambia el precio. ¿Cuánto quieres gastar?`, op: [['Hasta S/ 170', 'tope|170'], ['Hasta S/ 200', 'tope|200'], ['Hasta S/ 260', 'tope|260']] }; }
  if (a === 'metido') { const i = E.bolsa.find(x => x.id === b); return { di: `${p.n}${i ? ' de ' + i.t : ''} ya está en tu bolsa.`.replace(' de undefined', '').replace(' de null', ''), op: [['Ir a pagar', '#/pagar'], ...(p.mat ? [['¿Algo más?', 'extra']] : []), ['Clases', 'clases']] }; }
  if (a === 'baja') return { di: 'Nos escribes y lo pausamos o lo cancelamos. El mes que ya pagaste lo usas completo.', op: [['Escribir un mensaje', '#/i/contacto'], ['Cómo funciona', '#/i/suscripcion'], ['Clases', 'clases']] };
  if (a === 'barato') return { di: `El que menos cuesta es ${P.azotea.n}, de yute: ${sol(P.azotea.tp['1.73 m'])}. Después viene el negro: ${sol(P.cuarto.tp['1.73 m'])}.`, ficha: (RAZ.azotea = P.azotea.bajo + '.', RAZ.cuarto = P.cuarto.bajo + '.', S.ult = ['azotea', 'cuarto'], ['azotea:1.73 m', 'cuarto:1.73 m']), op: [['¿Qué largo pido?', 'alto'], ...SIG.slice(0, 2)] };
  if (a === 'rebaja') return { di: `El descuento está en las clases: con suscripción, ${T.sus.menos} % menos. En los mats, el envío en Lima es gratis desde ${sol(T.envioGratis)}.`, op: [['Clases', 'clases'], ['El mat más barato', 'barato'], ['Busco un mat', 'donde']] };
  if (a === 'quien') return { di: 'Soy Aire, el asesor de Hondo. Soy un programa: conozco los mats, los largos y las clases. Si hace falta, te paso con una persona.', op: [['Busco un mat', 'donde'], ['Clases', 'clases'], ['Hablar con una persona', 'persona']] };
  if (a === 'dolor') return { di: 'Sobre un dolor, pregúntale primero a tu médico. De lo mío: el mat más acolchado es el de 8 mm.', ficha: da([['jardin', 'Ocho milímetros de espuma cerrada.']]), op: SIG };
  if (a === 'persona') return { di: 'Te responde una persona de lunes a sábado, de 9 a.&nbsp;m. a 7 p.&nbsp;m.', op: [['Escribir un mensaje', '#/i/contacto'], ['Seguir aquí', 'donde']] };
  if (a === 'gracias') return { di: 'A ti. Respira hondo.', op: [...(E.bolsa.length ? [['Ir a pagar', '#/pagar']] : []), ['Busco otro', 'donde']] };
  return { di: 'Eso no lo sé. Te ayudo con mats, largos, clases, envíos y cambios.', op: [...DONDE.slice(0, 2), ['Clases', 'clases'], ['Hablar con una persona', 'persona']] };
}
const NOM = { muelle: 'muelle|azul', jardin: 'durazno|naranja', sala: 'gris|plomo', cuarto: 'negro', cocina: 'petroleo|turquesa', invernadero: 'invernadero|verde|reversible|dos caras', altillo: 'altillo|morado|lila|lineas', azotea: 'yute|natural', correa: 'correa|cinta|cinturon', bloque: 'bloque|corcho|ladrillo|taco' };
const hay = (t, l) => new RegExp(`(^| )(${l})( |$)`).test(t);
function entiende(t) {
  t = sinT(t).replace(/(\d) ?m\b/g, '$1 m'); const d = T.distritos.find(x => hay(t, sinT(x[0])));
  if (hay(t, 'gracias|chau|adios|listo')) return 'gracias';
  if (/\b(2|dos)( ?00)? ?(m|metros)\b/.test(t) && /mido|estatura|alto/.test(t)) return 'exacto|200';
  const h = /\b1 ?(\d{2})\b/.exec(t) || /\b(?:1)(\d{2}) ?cm/.exec(t); if (h && +h[1] >= 40 && !/s ?\/|sol|precio|hasta 1\d\d$/.test(t)) return 'exacto|' + (100 + +h[1]);
  if (/cancel|pausar|darme de baja|de baja/.test(t)) return 'baja'; if (/quien eres|eres un|robot|bot\b|persona real/.test(t)) return 'quien'; if (/descuento|rebaja|oferta|promo|cupon/.test(t)) return 'rebaja'; if (/factura|boleta|ruc\b/.test(t)) return 'persona';
  if (/duele|dolor|lesion|hernia|embaraz|rodilla|espalda/.test(t)) return 'dolor';
  if (/suscri|cada mes|mensual|automatic|renuev/.test(t)) return /clase|pase/.test(t) || viendo()?.id === 'pase' ? 'pase|1' : 'sus'; if (/horario|a que hora|turno/.test(t)) return 'hora'; if (/clase|pase|profe|terraza/.test(t)) return 'clases';
  if (d) return 'envio|' + d[0]; if (/envi|lleg|deliver|demora|reparto|despacho/.test(t)) return 'envio'; if (/garant|rompe|pela/.test(t)) return 'garantia'; if (/cambi|devol|reembols|no me gusta|probar/.test(t)) return 'cambio';
  if (/limpi|lav[aoe]|cuid|huele|olor/.test(t)) return 'cuidado'; if (/largo|talla|medida|mido|estatura|alt[oa]\b/.test(t)) return 'alto'; if (/gros|milimetro| mm|delgad|grues|acolch/.test(t)) return /mas grues|acolch/.test(t) ? 'p|jardin' : /mas delgad/.test(t) ? 'p|cocina' : 'grosor';
  if (/pag(o|ar|as)|yape|plin|tarjeta|cuota|efectivo|contra entrega/.test(t)) return 'pago';
  if (/jardin|pasto|grass|cesped/.test(t)) return 'en|jardin'; if (/parque|malecon|afuera|aire libre/.test(t)) return 'en|parque'; if (/piscina|playa|arena|mar\b|sudo|resbal|mojad/.test(t)) return 'en|piscina'; if (/azotea|cemento|techo|patio/.test(t)) return 'en|azotea'; if (/madera|parquet|laminad/.test(t)) return 'en|madera'; if (/sala|loseta|porcelanato|departamento|depa|casa|cuarto|dormitorio|ceramic/.test(t)) return 'en|sala'; if (/viaj|mochila|llevar|livian|gimnasio|trabajo/.test(t)) return 'en|viaje';
  const n = Object.keys(NOM).find(k => hay(t, NOM[k])); if (n) return 'p|' + n; if (/empez|princip|primera vez|nunca/.test(t)) return 'empiezo'; if (/accesorio|estirar|flexib/.test(t)) return 'extra';
  if (/barat|economic|menos cuesta/.test(t)) return 'barato'; const g = /(\d{2,4})/.exec(t); if (g) return 'tope|' + g[1]; if (/precio|cuanto|cuesta|vale|\bcar[oa]/.test(t)) return 'precios';
  if (/persona|humano|asesora|whatsapp|telefono|hablar/.test(t)) return 'persona'; if (/^(hola|buenas|buenos|hey|que tal)/.test(t)) return 'hola'; if (/mat|yoga|recom|busco|quiero|ayuda|cual/.test(t)) return 'donde';
  return 'nose';
}
/* detras de la conversacion, el mat del que se habla se desenrolla */
let puesta = ''; function pared(k) { const w = A.p.querySelector('.as-p'); if (puesta === k || !w) return; puesta = k; const i = new Image(); i.alt = ''; i.onload = () => { if (puesta !== k) return; w.append(i); setTimeout(() => { while (w.children.length > 1 && w.lastElementChild === i) w.firstElementChild.remove(); }, 1200); }; i.src = `img/${P[k].colores[0].fotos[0]}-g.webp`; }
const ficha = r => { const [k, t] = r.split(':'), p = P[k], v = X.pre(p, c0(p), t); return `<div class="fi"><a href="${url(p)}" aria-label="Ver ${p.n}"><img src="img/${c0(p).fotos[0]}-m.webp" alt="" draggable="false"></a><div><h4>${p.n}</h4><p>${RAZ[k] || p.bajo + '.'}</p><footer><span>${t ? t + ', ' : ''}${sol(v)}</span><button type="button" class="b" data-as-mete="${r}">Agregar</button></footer></div></div>`; };
const A = Asesor.monta({ titulo: 'Aire', sub: 'Asesor de Hondo. Respuestas de ejemplo.', pista: 'Ej.: mido 1.70 y practico en la sala', nodo: k => { const n = nodo(k), f = n.ficha?.[0]?.split(':')[0]; if (f && !n.al) n.al = () => pared(f); return n; }, entiende, ficha,
  mete(r, b) { const [k, t] = r.split(':'), p = P[k]; X.agrega(p.id, c0(p).k, t || null, 1, null, 1); return 'metido|' + k; },
  va(r) { const s = /\?s=(\d)$/.exec(r); if (s) PASE.marca(+s[1]); if (r.startsWith('#/p/')) A.cierra(); X.ir(r.replace(/\?.*$/, '')); } });
document.addEventListener('click', e => { const b = e.target.closest?.('[data-asesor]'); if (!b) return; X.cierra(); const v = viendo(); b.dataset.asesor = !A.si && v && v.id !== S.visto ? 'inicio' : ''; if (v) S.visto = v.id; }, true);
A.p.addEventListener('click', e => { if (e.target.closest('a[href^="#/p/"]')) A.cierra(); });
(window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => pared('sala'), { timeout: 4000 });
window.AIRE = { A, nodo, entiende: t => entiende(A.limpia(t)), pared };
})();
