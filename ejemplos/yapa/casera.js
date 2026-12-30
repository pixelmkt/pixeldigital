/* casera.js: lo que sabe la casera, el asesor de YAPA. Todo sale de datos.js y de la hielera */
(() => {
'use strict';
const T = window.DATOS, X = window.X, S = T.sabores, SA = Object.fromEntries(S.map(s => [s.k, s])), FO = Object.fromEntries(T.formatos.map(f => [f.k, f])), sol = X.sol, MIX = ['maracuya', 'fresa', 'limon', 'arandano', 'naranja', 'maracuya'];
const OTRA = [['¿Cuándo llega?', 'llega'], ['Algo más', 'mas']], ANTOJO = [['Algo ácido', 'acido'], ['Algo dulce', 'dulce'], ['Para la comida', 'comida'], ['Somos varios', 'varios'], ['¿Cuánta cafeína trae?', 'cafeina']];
/* la pared de fruta sube como jugo dentro del chat */
let en = ''; const pared = k => p => { if (en === k) return; en = k; const c = p.querySelector('.as-p'), i = document.createElement('i'); i.style.backgroundImage = `url(img/p-${k}-m.webp)`; c.append(i); i.addEventListener('animationend', () => { while (c.firstChild !== i && c.contains(i)) c.firstChild.replaceWith(); }); };
const NODO = {
  inicio: () => ({ di: 'Casera a la orden. ¿Qué se te antoja hoy?', op: ANTOJO, al: pared('maracuya') }),
  mas: () => ({ di: 'Dime nomás. ¿Qué más te doy?', op: ANTOJO }),
  hola: () => ({ di: 'Hola. Cuéntame qué se te antoja y te digo cuál llevar.', op: ANTOJO }),
  acido: () => ({ di: 'Maracuyá: ácida al primer sorbo y dulce al último. Si la prefieres más seca, llévate el limón.', ficha: ['lata,maracuya', 'lata,limon'], op: [['Mejor un six', 'six'], ...OTRA], al: pared('maracuya') }),
  dulce: () => ({ di: 'Fresa. Sabe a fruta madura, no a caramelo. La naranja también empieza dulce, pero termina amarga.', ficha: ['lata,fresa', 'lata,naranja'], op: [['Mejor un six', 'six'], ...OTRA], al: pared('fresa') }),
  suave: () => ({ di: 'Arándano: suave, oscura y con un punto ácido. Es para quien no quiere tanto cítrico.', ficha: ['lata,arandano', 'six,arandano'], op: OTRA, al: pared('arandano') }),
  comida: () => ({ di: 'Limón. Es la más seca y acompaña sin tapar el plato.', ficha: ['lata,limon', 'six,limon'], op: OTRA, al: pared('limon') }),
  varios: () => ({ di: '¿Cuántos son?', op: [['Somos 3', 'p3'], ['Somos 6', 'p6'], ['12 o más', 'p12']] }),
  p3: () => ({ di: 'Con un six tienen para hoy y para mañana. Pagas cinco latas y la sexta es la yapa.', ficha: ['six,mix'], op: OTRA }),
  p6: () => ({ di: 'Un six surtido: una lata para cada uno y prueban los cinco sabores.', ficha: ['six,mix'], op: OTRA }),
  son: n => n < 4 ? NODO.p3() : n > 11 ? NODO.p12() : { di: n < 7 ? NODO.p6().di : `Para ${n}, dos six surtidos: una lata para cada uno${n < 11 ? ` y te sobran ${12 - n}` : ' y te sobra una'}.`, ficha: n < 7 ? ['six,mix'] : [], op: n < 7 ? OTRA : [['Échame los dos', 'pide:six,mix,2'], ['Uno nomás', 'pide:six,mix,1'], ['Algo más', 'mas']] },
  p12: () => ({ di: 'La caja de 24: pagas 20 y te llevas 24. Va de un solo sabor; la que más se repite es maracuyá.', ficha: ['caja,maracuya', 'caja,limon'], op: OTRA, al: pared('maracuya') }),
  six: () => ({ di: 'Surtido o de un solo sabor, cuesta igual: pagas cinco y la sexta es la yapa.', ficha: ['six,mix'], op: [['Elegir lata por lata', '#/six'], ...OTRA] }),
  cafeina: () => ({ di: ['106 mg por lata, más o menos lo de una taza de café filtrado. Una al día es suficiente.', 'No es para menores de edad, gestantes ni personas sensibles a la cafeína.'], op: [['¿Y tiene azúcar?', 'azucar'], ['¿Cuál me llevo?', 'mas']] }),
  cuidado: () => ({ di: 'No es para menores de edad, gestantes ni personas sensibles a la cafeína. Si tomas medicinas, pregúntale antes a tu médico.', op: [['¿Cuánta cafeína trae?', 'cafeina'], ['Algo más', 'mas']] }),
  azucar: () => ({ di: 'No le añadimos. Los 1.7 g de cada lata vienen de la fruta y el resto del dulzor lo pone la sucralosa.', op: [['¿Cuál me llevo?', 'mas'], ['¿Cuándo llega?', 'llega']] }),
  precio: () => ({ di: `La lata cuesta ${sol(FO.lata.p)}, el six ${sol(FO.six.p)} y la caja de 24, ${sol(FO.caja.p)}. En el six pagas cinco y en la caja, veinte.`, ficha: ['six,mix'], op: OTRA }),
  llega: () => ({ di: '¿En qué distrito estás? Escríbelo o toca uno.', op: ['Surquillo', 'Miraflores', 'Los Olivos'].map(d => [d, 'd:' + d]) }),
  persona: () => ({ di: 'Claro. Déjanos tu mensaje y te responde una persona del equipo.', op: [['Escribir un mensaje', '#/i/contacto'], ['Seguir aquí', 'mas']] }),
  gracias: () => ({ di: 'A ti, vuelve pronto.', op: ANTOJO }),
  nose: () => ({ di: 'Eso no lo tengo anotado. Te ayudo con sabores, precios, cafeína, azúcar o reparto.', op: [...ANTOJO.slice(0, 3), ['Hablar con una persona', 'persona']] }),
  listo: () => { const h = X.E.h, t = X.total(h), n = X.latas(h), fa = T.envio.gratis - t; return { di: `Listo, ya está en tu hielera. Van ${n} ${n === 1 ? 'lata' : 'latas'}: ${sol(t)}.${fa > 0 ? ` Con ${sol(fa)} más no pagas envío.` : ' El envío no lo pagas.'}`, op: [['Ir a pagar', '#/pagar'], ...OTRA] }; }
};
const NUM = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };
const abre = id => { const [f, k] = id.split(','); return k === 'mix' ? { f, mix: MIX } : { f, k }; };
const A = window.Asesor.monta({
  titulo: 'La casera', sub: 'Asesor de Yapa. Respuestas de ejemplo.', pista: 'Ej.: un six de fresa',
  nodo(k, t) {
    if (k.startsWith('d:')) return { di: `${X.llega(k.slice(2))}`, op: [['Ver mi hielera', 'ver'], ['Algo más', 'mas']] };
    if (k.startsWith('s:')) { const s = SA[k.slice(2)]; return { di: `${s.n}. ${s.lema}`, ficha: ['lata,' + s.k, 'six,' + s.k], op: OTRA, al: pared(s.k) }; }
    if (k.startsWith('pide:')) { const [f, x, n] = k.slice(5).split(','); X.mete({ ...abre(f + ',' + x), n: +n }); const r = NODO.listo(); if (SA[x]) r.al = pared(x); return r; }
    if (k.startsWith('son:')) return NODO.son(+k.slice(4));
    if (k === 'ver') { X.abre('hielera'); return { di: 'Ahí la tienes.', op: ANTOJO }; }
    return (NODO[k] || NODO.nose)(t);
  },
  entiende(t) {
    const s = S.find(x => t.includes(A.limpia(x.n)))?.k, f = /\bcaja/.test(t) ? 'caja' : /\b(six|sixpack|seis latas)\b/.test(t) ? 'six' : /\blatas?\b/.test(t) ? 'lata' : '', pide = /\b(echa|echame|dame|quiero|agrega|agregame|pon|ponme|mandame|llevo|me das|vendeme)\b/.test(t), n = Math.min(12, +(t.match(/\b\d{1,2}\b/) || [])[0] || NUM[(t.match(/\b(un|una|uno|dos|tres|cuatro|cinco)\b/) || [])[0]] || 1);
    const d = T.zonas.flatMap(z => z.d).find(x => t.includes(A.limpia(x))); if (d) return 'd:' + d;
    const g = +(t.match(/\b(\d{1,2})\s*(personas|amigos|amigas|invitados)\b/) || t.match(/\bsomos\s+(\d{1,2})\b/) || [])[1]; if (g) return 'son:' + g;
    if (s && (f || pide)) return `pide:${f || 'lata'},${s},${n}`; if (f === 'six' && pide) return `pide:six,mix,${n}`; if (s) return 's:' + s;
    for (const [r, k] of [[/embaraz|gestan|menor|nino|hijo|presion|corazon|medic|pastilla|lactan/, 'cuidado'], [/cafein|fuerte|energ/, 'cafeina'], [/azucar|dieta|caloria|kcal|endulz|sucralosa/, 'azucar'], [/llega|reparto|envio|delivery|demora|distrito|cuando/, 'llega'], [/precio|cuesta|cuanto|vale|barat|promo|oferta|yapa/, 'precio'], [/acid|citric/, 'acido'], [/dulce|postre/, 'dulce'], [/suave|no tan/, 'suave'], [/comida|almuerzo|ceviche|parrilla|cena|pollo/, 'comida'], [/varios|amigos|reunion|fiesta|somos|grupo|oficina/, 'varios'], [/\bsix\b|surtid|mezcl/, 'six'], [/persona|humano|whatsapp|llamar|telefono|reclamo/, 'persona'], [/^(hola|buenas|buenos|buen dia|casera|que tal)/, 'hola'], [/gracias|chau|adios/, 'gracias']]) if (r.test(t)) return k;
    return 'nose';
  },
  ficha(id) { const [f, k] = id.split(','), i = abre(id), l = i.mix || (f === 'lata' ? [k] : Array(6).fill(k)), s = SA[l[0]]; return `<div class="cf" style="${X.vars(s)}"><div class="cf-f${f === 'lata' ? '' : ' cf-6'}">${l.map(x => `<img src="img/l-${x}.webp" alt="" width="254" height="600">`).join('')}</div><div><b>${i.mix ? 'Six surtido' : (f === 'lata' ? s.n : `${FO[f].t} de ${s.m}`)}</b><span>${f === 'lata' ? 'Lata de 330 ml' : FO[f].d}</span></div><button type="button" class="b b-t" data-as-mete="${id}" aria-label="Agregar ${i.mix ? 'six surtido' : (f === 'lata' ? 'lata' : FO[f].t.toLowerCase()) + ' de ' + s.m}">${sol(FO[f].p)}</button></div>`; },
  mete(id, b) { const l = abre(id), i = b.closest('.cf').querySelector('img').getBoundingClientRect(); X.vuela([l.k || l.mix[0]], [{ x: i.left + i.width / 2, y: i.top + i.height / 2, h: i.height * 1.6 }]); X.mete({ ...l, n: 1 }); return 'listo'; },
  va: h => X.ir(h)
});
X.casera = A;
/* la pared del chat se pone con calma, para que ya esté cuando lo abran */
(window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => pared('maracuya')(A.p), { timeout: 3000 });
})();
