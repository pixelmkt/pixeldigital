/* Posdata, cajas de bombones con carta. Tienda de ejemplo */
window.TIENDA = (() => {
const lista = l => '<ul>' + l.map(x => `<li>${x}</li>`).join('') + '</ul>', tabla = (c, l) => `<table><thead><tr>${c.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${l.map(f => `<tr>${f.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- los 17 sabores: la letra es como viajan dentro de una caja; i: su foto (fresa y frambuesa se pintan a mano y tienen dos) ---------- */
const S = {
  a: { i: ['fresa', 'fresa2'], n: 'Fresa', g: 'Fruta', d: 'Ganache de fresa. Se pinta y se salpica a mano.' },
  b: { i: ['frambuesa', 'frambuesa2'], n: 'Frambuesa', g: 'Fruta', d: 'Frambuesa y chocolate oscuro, en un corazón tallado.' },
  c: { i: ['camu'], n: 'Camu camu', g: 'Fruta', d: 'Pulpa de camu camu, ácida y fresca.' },
  d: { i: ['chicha'], n: 'Chicha morada', g: 'Fruta', d: 'Maíz morado, piña, canela y clavo.' },
  e: { i: ['aguaymanto'], n: 'Aguaymanto', g: 'Fruta', d: 'Aguaymanto de Cajamarca, entre dulce y ácido.' },
  f: { i: ['maracuya'], n: 'Maracuyá', g: 'Fruta', d: 'Maracuyá natural. Es el más ácido de todos.' },
  g: { i: ['limon'], n: 'Limón y jengibre', g: 'Cacao y café', d: 'Chocolate oscuro, ralladura de limón y jengibre.' },
  h: { i: ['almendra'], n: 'Turrón de Doña Pepa', g: 'Postre', d: 'Miel de chancaca, anís y grageas de colores.', gl: 1 },
  i: { i: ['cacao'], n: 'Cacao y sal de Maras', g: 'Cacao y café', d: 'Cacao 70 % de Piura, sal de Maras y hoja de oro.' },
  j: { i: ['lucuma'], n: 'Arroz con leche', g: 'Postre', d: 'Chocolate blanco, canela y hoja de oro.' },
  k: { i: ['castana'], n: 'Castaña', g: 'Frutos secos', d: 'Castaña tostada de Madre de Dios y chocolate con leche.', fs: 1 },
  l: { i: ['caramelo'], n: 'Manjar blanco', g: 'Postre', d: 'Manjar blanco dentro de chocolate con leche.' },
  m: { i: ['yogur'], n: 'Yogur y frutos rojos', g: 'Fruta', d: 'Yogur con trocitos de fresa y frambuesa.' },
  n: { i: ['cafe'], n: 'Café', g: 'Cacao y café', d: 'Café de Villa Rica y chocolate oscuro.' },
  o: { i: ['manjar'], n: 'Chocoteja de pecana', g: 'Frutos secos', d: 'Manjar blanco y pecana, como en Ica.', fs: 1 },
  p: { i: ['coco'], n: 'Coco', g: 'Postre', d: 'Coco rallado y chocolate blanco.' },
  q: { i: ['pisco'], n: 'Trufa de pisco', g: 'Cacao y café', d: 'Pisco quebranta y cacao en polvo. Lleva alcohol.', al: 1 }
};
const LET = Object.keys(S), CLAVE = new RegExp(`^[a-q]{9}$`), baja = s => s[0].toLowerCase() + s.slice(1);
const cuenta = k => [...k].reduce((a, l) => (a[l] = (a[l] || 0) + 1, a), {});
/* «3 de fresa, 2 de café y 4 de coco»; si no se repite ninguno, solo los nombres */
const junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
const resumen = k => { const c = cuenta(k), v = Object.keys(c), una = v.every(l => c[l] === 1); return una ? junta(v.map(l => baja(S[l].n))) : junta(v.map(l => `${c[l]} de ${baja(S[l].n)}`)); };
const may = s => s[0].toUpperCase() + s.slice(1);

/* ---------- fechas: San Valentín si aún da tiempo; si no, los tres días de reparto que siguen ---------- */
const LF = 'tienda-posdata-fecha', DIA = 864e5, iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const di = (d, o) => d.toLocaleDateString('es-PE', o).replace(/[.,]/g, '');
const base = () => { const h = new Date(); h.setHours(12, 0, 0, 0); return h; };
const fechas = () => { const h = base(), min = new Date(+h + 2 * DIA), y = h.getFullYear(), l = [12, 13, 14].map(n => new Date(y, 1, n, 12)).filter(d => d >= min); if (!l.length) for (let d = new Date(+min); l.length < 3; d = new Date(+d + DIA)) if (d.getDay()) l.push(d); return l.map(d => ({ k: iso(d), d, c: di(d, { weekday: 'short', day: 'numeric', month: 'short' }), t: di(d, { weekday: 'long', day: 'numeric', month: 'long' }), dom: !d.getDay() })); };
const enSV = () => base() <= new Date(base().getFullYear(), 1, 12, 23);
let fe = null; try { fe = localStorage.getItem(LF); } catch {}
const fecha = () => fe === 'ya' ? 'ya' : (fechas().find(f => f.k === fe) || fechas().slice(-1)[0]).k;
const ponFecha = k => { fe = k; try { localStorage.setItem(LF, k); } catch {} };
/* el motor pregunta desde qué día cuenta; con una fecha elegida, le devuelve esa. El domingo solo se reparte en Lima: a provincia llega el sábado */
const sale = () => { const k = fecha(); if (k === 'ya') return new Date(); const X = window.X, l = fechas(); let f = l.find(x => x.k === k) || l[l.length - 1]; const lejos = X && ((T.distritos.find(d => d[0] === X.E.distrito) || [0, 1])[1] > 2); if (f.dom && lejos) f = l.filter(x => !x.dom).slice(-1)[0] || { t: di(new Date(+f.d - DIA), { weekday: 'long', day: 'numeric', month: 'long' }) }; return { setDate() {}, getDate: () => 2, getDay: () => 1, getMonth: () => 0, toLocaleDateString: () => f.t }; };

/* ---------- las cajas ---------- */
const CUIDA = '<p>Entre 16 y 18 °C y lejos del sol. Si hace calor, a la refri en un táper, y los sacas media hora antes de comerlos. Duran tres semanas.</p>';
const ale = k => { const l = [...new Set(k)], fs = l.filter(x => S[x].fs), al = l.some(x => S[x].al), gl = l.some(x => S[x].gl); return `<p>Todos llevan leche y soya.${fs.length ? ` ${may(junta(fs.map(x => baja(S[x].n))))} ${fs.length > 1 ? 'llevan' : 'lleva'} frutos secos.` : ' No lleva frutos secos, pero los hacemos en el mismo taller y puede tener trazas.'}${gl ? ' El de turrón lleva trigo.' : ''}${al ? ' La trufa de pisco lleva alcohol.' : ''}</p>`; };
const info = k => [['Qué trae', lista([`${k.length} bombones de 13 g: ${resumen(k)}`, 'Caja dorada de 17 × 17 cm, con tapa de lino y cinta de satén', 'Tu carta, escrita a mano por nosotros'])], ['Alergias', ale(k)], ['Cómo se guardan', CUIDA]];
const caja = (id, n, k, sus, d, x = {}) => ({ id, n, tipo: 'Caja de bombones', k, g: 'x', cat: ['cajas'], tallas: ['Única'], precio: 59, sus, d, colores: [{ k: 'u', n: '', fotos: [id, id + '-2'].concat(id === 'dos' ? [] : 'regalo'), hex: '#EFCFCB' }], info: info(k), ...x });
const P = [
  { ...caja('mia', 'Tu caja', 'aaaaaaaaa', 'Nueve espacios, 17 sabores', 'Tiene nueve espacios y hay 17 sabores. Tú decides qué va en cada uno.', { con: ['surtida', 'corazon', 'peru', 'rojos'], alias: 'arma armar tu caja propia personalizada elegir escoger sabores' }), crea: k => CLAVE.test(k) ? { k, n: '', fotos: ['=' + k], hex: '#EFCFCB', info: info(k) } : null },
  caja('surtida', 'Surtida', 'aifmblcpg', 'Nueve sabores distintos', 'Nueve sabores, del corazón de fresa al limón con jengibre. Es la que llevas cuando no sabes cuál le gusta.', { con: ['corazon', 'peru', 'acida', 'dulce'], alias: 'variada mixta clasica' }),
  caja('corazon', 'Puro corazón', 'ababababa', 'Fresa y frambuesa', 'Cinco de fresa y cuatro de frambuesa. Se entiende sin leer la carta.', { con: ['rojos', 'surtida', 'dulce', 'amarga'], alias: 'corazones amor enamorados aniversario' }),
  caja('peru', 'Del Perú', 'cdheijkqo', 'De la costa, la sierra y la selva', 'Camu camu, chicha morada, turrón, aguaymanto, cacao, castaña, pisco y chocoteja. La que viaja en la maleta.', { con: ['surtida', 'acida', 'dulce', 'amarga'], alias: 'peruana peruano recuerdo viaje extranjero' }),
  caja('rojos', 'Frutos rojos', 'ambcambca', 'Fresa, frambuesa, camu camu y yogur', 'Fresa, frambuesa, camu camu y yogur. Empieza dulce y termina ácida.', { con: ['corazon', 'acida', 'surtida', 'dulce'], alias: 'berries' }),
  caja('acida', 'Ácida', 'fcegmfegc', 'Maracuyá, camu camu, aguaymanto y limón', 'Maracuyá, camu camu, aguaymanto y limón con jengibre. En el centro, uno de yogur para descansar.', { con: ['rojos', 'peru', 'surtida', 'amarga'], alias: 'citrica frutas fresca' }),
  caja('amarga', 'Todo cacao', 'ingqingqi', 'Cacao, café, limón y pisco', 'Cacao con sal de Maras, café, limón con jengibre y trufa de pisco. Para quien toma el café sin azúcar.', { con: ['peru', 'dulce', 'surtida', 'acida'], alias: 'amarga oscuro oscura negro bitter papa hombre' }),
  caja('dulce', 'Postres de casa', 'ljppljjpl', 'Manjar blanco, arroz con leche y coco', 'Manjar blanco, arroz con leche y coco. Sabe a la cocina de tu abuela.', { con: ['amarga', 'surtida', 'corazon', 'peru'], alias: 'dulces abuela mama ninos' }),
  caja('dos', 'Para los dos', 'ababababaaifmblcpg', 'Una Puro corazón y una Surtida', 'Una Puro corazón y una Surtida, con sus dos cintas. Una para regalar y la otra para que no te pidan.', { precio: 109, con: ['corazon', 'surtida', 'rojos', 'dulce'], alias: 'dos cajas pareja 18 bombones duo' })
];
P.forEach(p => { if (p.id === 'mia') { p.info = [['Cómo funciona', lista(['Escoges nueve bombones, iguales o distintos', 'Cierras la caja y escribes tu carta', 'Eliges el día y la llevamos'])], ['Alergias', '<p>Todos llevan leche y soya. Castaña y chocoteja de pecana llevan frutos secos; el turrón, trigo, y la trufa de pisco, alcohol. Los hacemos en el mismo taller: cualquiera puede tener trazas.</p>'], ['Cómo se guardan', CUIDA]]; p.colores[0].fotos = ['mia']; } });
const lleva = p => p.id === 'mia' ? LET : [...new Set(p.k)], sinQue = p => p.id === 'mia' ? [] : [lleva(p).some(l => S[l].fs) ? '' : 'Sin frutos secos', lleva(p).some(l => S[l].al) ? '' : 'Sin alcohol'].filter(Boolean);

/* ---------- la carta que va con cada caja: viaja junto a la línea de la bolsa como «c:texto» ---------- */
const LC = 'tienda-posdata-carta'; let ca = ''; try { ca = localStorage.getItem(LC) || ''; } catch {}
const carta = () => ca, ponCarta = t => { ca = t.slice(0, 160); try { localStorage.setItem(LC, ca); } catch {} };
const deLinea = i => i.t?.startsWith('c:') ? i.t.slice(2) : '';

const corta = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '').replace(/[\s.,;:!?¡¿]+$/, '') + '…' : s;
const T = {
  id: 'posdata', nombre: 'Posdata', lema: 'Bombones pintados a mano y una carta tuya, en la misma caja.',
  logo: '<span class="lg">Posdata</span>',
  avisos: ['Tienda y datos de ejemplo'],
  menu: [['Arma tu caja', '#/i/caja', 'mia'], ['Cajas listas', '#/c/cajas', 'surtida'], ['Sabores', '#/i/sabores', 's-maracuya!'], ['Entregas', '#/i/envios', 'regalo']],
  envioGratis: 100, fletes: [10, 18], primera: 'cajas', vaciaBoton: 'Ver cajas', pedido: 'P-1402',
  productos: P, SAB: S, LET, CLAVE, resumen, may, junta, baja, fechas, fecha, ponFecha, enSV, carta, ponCarta, deLinea, sale, ale,
  relT: 'Otras cajas', una: 1, recorte: 1, cabSobre: true, get cabHasta() { const s = document.querySelector('.po'); return s ? s.offsetHeight - innerHeight * .5 : innerHeight; }, cabFuera: 120,
  nombreCorto: p => p.id === 'mia' ? 'Arma tu caja' : p.n, bajo: p => `<p class="ba">${p.sus}</p>`,
  categorias: { cajas: { t: 'Cajas listas', d: 'Nueve bombones, una cinta y tu carta. Si prefieres escoger tú, arma la tuya.', todo: 1 } },
  facetas: [{ k: 'lleva', t: 'Que lleve', de: p => p.id === 'mia' ? null : [...new Set(lleva(p).map(l => S[l].g))], ordena: ['Fruta', 'Postre', 'Cacao y café', 'Frutos secos'] }, { k: 'sin', t: 'Para cuidar', de: sinQue, ordena: ['Sin frutos secos', 'Sin alcohol'] }],
  buscaTexto: 'Maracuyá, corazones, sin alcohol…', buscados: ['Corazones', 'Maracuyá', 'Manjar blanco', 'Pisco', 'Sin frutos secos'],
  palabras: p => lleva(p).map(l => S[l].n).concat(sinQue(p)).join(' , '), tema: p => p.sus,
  sugiere: ['corazon', 'surtida', 'dulce', 'rojos'], sugiereT: 'Una más, para alguien más',
  tallaDe: (p, t) => !p || t?.startsWith?.('c:') ? t : T.cartaAqui?.(p) ? 'c:' + T.cartaAqui(p) : '',
  tallaL: i => { const c = deLinea(i), q = [i.id === 'mia' && CLAVE.test(i.c) && may(resumen(i.c)), c && `<span class="ca-de">Carta: «${esc(corta(c, 46))}»</span>`].filter(Boolean).join(' '); return q || (i.id === 'dos' ? '18 bombones' : '9 bombones'); },
  beneficios: [['camion', enSV() ? 'Llega el 14 de febrero' : 'Llega el día que elijas', enSV() ? 'Ese domingo repartimos en Lima. A provincia, el 12 o el 13.' : 'De lunes a sábado, en Lima y provincias.'], ['chat', 'Tu carta, a mano', 'La escribimos con tinta y va dentro de la caja.'], ['gota', 'Recién hechos', 'Los pintamos dos días antes de la entrega.'], ['escudo', 'Paga al recibir', 'O con Yape, Plin o tarjeta.']],
  boletin: ['Te recordamos la fecha', 'Cumpleaños, aniversarios y el Día de la Madre. Un correo, una semana antes.', 'Avísenme'],
  envioCorto: 'Eliges el día antes de pagar. En Lima cuesta S/ 10 y es gratis desde S/ 100. A provincia, S/ 18, en caja térmica. Si llega rota o derretida, te mandamos otra.',
  distritos: [...['Miraflores', 'Barranco', 'Breña', 'Cercado de Lima', 'Jesús María', 'La Molina', 'La Victoria', 'Lince', 'Magdalena', 'Pueblo Libre', 'San Borja', 'San Isidro', 'San Luis', 'San Miguel', 'Surco', 'Surquillo'].map(d => [d, 1]), ...['Ate', 'Bellavista', 'Callao', 'Carabayllo', 'Chorrillos', 'Comas', 'El Agustino', 'Independencia', 'Los Olivos', 'Rímac', 'San Juan de Lurigancho', 'San Juan de Miraflores', 'San Martín de Porres', 'Santa Anita', 'Villa El Salvador', 'Villa María del Triunfo'].map(d => [d, 2]), ['Arequipa', 4], ['Chiclayo', 4], ['Cusco', 4], ['Ica', 3], ['Piura', 4], ['Trujillo', 4]],
  ejemplo: ['Camila Rojas', 'camila.rojas@ejemplo.pe', 'Calle Porta 215, dpto. 301'],
  guia: { t: 'Alergias y conservación', ico: 'libro', get h() { return `<p>Todos los bombones llevan leche y soya. Los hacemos en el mismo taller, así que cualquiera puede tener trazas de frutos secos y de trigo.</p><div class="tb">${tabla(['Sabor', 'Frutos secos', 'Alcohol', 'Trigo'], LET.map(l => [S[l].n, ...['fs', 'al', 'gl'].map(x => S[l][x] ? '<b>Sí</b>' : 'No')]))}</div><h2>Cómo se guardan</h2>${CUIDA}`; } },
  paginas: {
    caja: { t: 'Arma tu caja', h: '<div data-arma></div>' },
    sabores: { t: 'Los 17 sabores', h: '<div data-sabores></div>' },
    envios: { t: 'Entregas', get h() { return `<p>Tú eliges el día antes de pagar. Los bombones salen del taller en caja térmica y te escribimos cuando van en camino.</p><div class="tb">${tabla(['Destino', 'Días de reparto', 'Costo'], [['Lima y Callao', enSV() ? 'De lunes a sábado. También el domingo 14 de febrero' : 'De lunes a sábado', 'S/ 10, gratis desde S/ 100'], ['Ica', 'De lunes a sábado', 'S/ 18'], ['Arequipa, Chiclayo, Cusco, Piura y Trujillo', 'De lunes a sábado', 'S/ 18']])}</div>${enSV() ? '<h2>San Valentín</h2><p>Recibimos pedidos hasta el miércoles 10 de febrero, 8 p. m. El domingo 14 repartimos en Lima de 9 a. m. a 6 p. m. A provincia llega el viernes 12 o el sábado 13.</p>' : ''}<h2>Si no está en casa</h2><p>Esperamos diez minutos y llamamos a los dos teléfonos del pedido. Si nadie responde, volvemos ese mismo día sin costo.</p>`; } },
    cambios: { t: 'Cambios y devoluciones', h: '<h2>Llegó rota o derretida</h2><p>Mándanos una foto el mismo día. Hacemos otra y la llevamos al día siguiente, sin costo.</p><h2>Te equivocaste de sabor o de fecha</h2><p>Lo cambiamos gratis hasta dos días antes de la entrega.</p><h2>Ya la recibiste y no gustó</h2><p>Como es comida, no la recogemos. Cuéntanos qué pasó y lo arreglamos en tu siguiente caja.</p>' },
    contacto: { t: 'Contacto', h: '<p>Te respondemos de lunes a sábado, de 9 a. m. a 7 p. m. Si es por un pedido, dinos el número.</p><form novalidate><label>Tu nombre<input autocomplete="off"></label><label>Tu correo<input type="email" autocomplete="off"></label><label>Mensaje<textarea></textarea></label><button class="b">Enviar mensaje</button></form>' },
    nosotros: { t: 'Nosotros', h: '<p>Una posdata es lo que escribes cuando ya habías terminado la carta y te faltaba lo importante. De ahí el nombre.</p><p>Hacemos 17 bombones con cosas que se dan en el Perú: cacao de Piura, aguaymanto de Cajamarca, café de Villa Rica, castaña de Madre de Dios. Los pintamos uno por uno y, cuando alguien compra, le pedimos que escriba algo. Nosotros lo pasamos a tinta.</p><p class="fo"><img src="img/peru-2-g.webp" width="1000" height="1000" loading="lazy" alt="Bombones de turrón, aguaymanto, castaña y cacao dentro de la caja dorada"></p>' },
    terminos: { t: 'Términos y privacidad', h: '<p>Esta es una tienda de ejemplo hecha por Pixel. La marca Posdata, los sabores, los precios y el pedido son inventados. No se cobra, no se envía y no se guarda ningún dato: la caja que armas y la carta que escribes se quedan en tu navegador.</p><h2>Fotos</h2><p>Los bombones, la caja y la cinta son fotos reales de Pexels. Recortamos el fondo y acomodamos los bombones en la caja. Quienes las tomaron no participan en esta tienda.</p>' },
    reclamos: { t: 'Libro de Reclamaciones', h: '<p>En una tienda real, aquí va el formulario que pide la ley peruana. En esta tienda de ejemplo no se guarda nada.</p><form novalidate><label>Tu nombre<input autocomplete="off"></label><label>Número de pedido<input autocomplete="off"></label><label>¿Qué pasó?<textarea></textarea></label><button class="b">Enviar reclamo</button></form>' }
  },
  graciasT: 'Tu caja ya está pedida.',
  pieNota: 'Posdata es una tienda de ejemplo hecha por Pixel. Marca, sabores y precios son inventados: aquí no se vende ni se cobra nada. Fotos: Pexels, editadas.'
};
return T;
})();
/* el número no se separa de su unidad al cortar la línea */
(T => {
  const q = s => s.replace(/(\d) (kg|g|ml|cm|mm|m|°C|días|semanas|bombones|sabores|de febrero|%)(?= |,|\.|;|:|<|\)|$)/g, '$1\u00a0$2').replace(/S\/ (\d)/g, 'S/\u00a0$1').replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0').replace(/(\d) ([ap])\. m\./g, '$1\u00a0$2.\u00a0m.');
  const va = (o, k) => { const d = Object.getOwnPropertyDescriptor(o, k); if (d?.get) return; const v = o[k]; if (typeof v === 'string') o[k] = q(v); else if (Array.isArray(v)) v.forEach((_, i) => va(v, i)); };
  T.NBU = q; T.productos.forEach(p => { ['d', 'info'].forEach(k => p[k] && va(p, k)); const c = p.crea; if (c) p.crea = k => { const r = c(k); if (r) va(r, 'info'); return r; }; });
  Object.values(T.SAB).forEach(s => va(s, 'd')); Object.values(T.categorias).forEach(c => va(c, 'd')); ['beneficios', 'boletin', 'envioCorto', 'lema'].forEach(k => T[k] && va(T, k)); Object.values(T.paginas).forEach(p => va(p, 'h'));
})(window.TIENDA);
/* palabras que la gente escribe y no salen en el nombre */
TIENDA.tambien = p => p.id === 'mia' ? 'personalizada' : 'san valentin regalo chocolates';
