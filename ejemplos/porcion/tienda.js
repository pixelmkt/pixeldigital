/* Porción, centro de nutrición. Negocio de ejemplo */
window.TIENDA = (() => {
const lista = l => '<ul>' + l.map(x => `<li>${x}</li>`).join('') + '</ul>', tabla = (c, l) => `<table><thead><tr>${c.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${l.map(f => `<tr>${f.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const s = n => 'S/ ' + n.toLocaleString('en-US');

/* ---------- el programa: una primera consulta y después un control cada dos semanas. Todo lo demás se calcula de aquí ---------- */
const PRIMERA = 120, CONTROL = 80;
const D = { '1 mes': { m: 1, c: 3, p: 240, f: 'mes1' }, '3 meses': { m: 3, c: 7, p: 540, f: 'mes3' }, '6 meses': { m: 6, c: 13, p: 900, f: 'mes6' } }, KD = Object.keys(D);
KD.forEach(k => { const d = D[k]; d.mes = d.p / d.m; d.suelto = PRIMERA + (d.c - 1) * CONTROL; });
const DEVUELVE = 'Si lo dejas antes, te devolvemos las consultas que no usaste.', DONDE = '<p>En Jesús María o por videollamada. Dura y cuesta lo mismo. Solo la medición de grasa y músculo se hace en persona.</p>';

const v = p => ({ tallas: p.tp ? Object.keys(p.tp) : ['Única'], colores: [{ k: 'u', n: '', fotos: p.f || [p.id, p.id + '-2'], hex: '#c6dce8' }], ...p });
const cita = p => v({ sinEnvio: true, modo: ['En Jesús María', 'Por videollamada'], ...p }), cocina = p => v({ cat: ['cocina'], tipo: 'Para tu cocina', modo: ['Llega a tu casa'], ...p });
const P = [
  cita({ id: 'programa', n: 'Programa de nutrición', tipo: 'Programa', cat: ['programas'], f: KD.map(k => D[k].f), precio: D['1 mes'].p, tp: Object.fromEntries(KD.map(k => [k, D[k].p])), sel: '3 meses', uno: 1, sus: 'De 1, 3 o 6 meses', para: ['Una persona'],
    d: 'Empiezas con una consulta de una hora y nos vemos cada dos semanas. En cada control revisamos qué te funcionó y cambiamos lo que no.',
    info: [['Qué incluye', lista(['Una primera consulta de 60 minutos y un control de 30 cada dos semanas', 'Medición de grasa y músculo al empezar y en cada control', 'Tu guía de porciones y el menú de la semana, con lo que ya compras', 'Tus dudas por mensaje, de lunes a viernes'])], ['Cómo separas tus horas', '<p>Pagas hoy y te escribimos para separar la primera. Las demás las separas al salir de cada consulta. Tienes un mes extra para usarlas todas.</p>'], ['Dónde', DONDE], ['Pago y devolución', `<p>Es un solo pago y no se renueva. ${DEVUELVE}</p>`]],
    con: ['consulta', 'recetario', 'balanza', 'cuaderno'], alias: 'plan dieta mensual trimestral semestral paquete tratamiento acompanamiento un mes tres meses seis meses online virtual videollamada linea zoom bajar de peso adelgazar perder subir ganar' }),
  cita({ id: 'deporte', med: ['7', 'consultas'], n: 'Programa deportivo', tipo: 'Programa', cat: ['programas'], precio: 660, sus: 'Tres meses, S/ 220 al mes', para: ['Deporte'],
    d: 'Para quien entrena cuatro días o más. Qué comer antes, durante y después, según lo que corres o cargas.',
    info: [['Qué incluye', lista(['Siete consultas en tres meses: la primera de 60 minutos y seis controles de 30', 'Un menú para los días que entrenas y otro para los que descansas', 'Medición de grasa y músculo en cada control', 'Qué comer la semana y el día de tu carrera'])], ['Qué traer', '<p>Tu rutina de la semana y, si corres, la fecha de tu próxima carrera.</p>'], ['Dónde', DONDE], ['Pago y devolución', `<p>Es un solo pago y no se renueva. ${DEVUELVE}</p>`]],
    con: ['medicion', 'programa', 'tapers', 'balanza'], alias: 'deporte deportista gimnasio correr running maraton pesas musculo ciclismo futbol entrenar online virtual videollamada linea zoom' }),
  cita({ id: 'pareja', med: ['2', 'personas'], n: 'Programa en pareja', tipo: 'Programa', cat: ['programas'], precio: 900, sus: 'Tres meses, S/ 450 cada uno', para: ['Dos o más'],
    d: 'Comen en la misma mesa, así que vienen juntos. Un menú para la casa y una porción para cada uno.',
    info: [['Qué incluye', lista(['Siete consultas en tres meses para los dos, en la misma hora', 'Un solo menú y dos guías de porciones', 'Medición de grasa y músculo para cada uno', 'Sus dudas por mensaje, de lunes a viernes'])], ['Cuánto ahorran', `<p>Dos programas de tres meses por separado cuestan ${s(D['3 meses'].p * 2)}. Juntos pagan ${s(900)}.</p>`], ['Dónde', DONDE], ['Pago y devolución', '<p>Es un solo pago y no se renueva. Si lo dejan antes, les devolvemos las consultas que no usaron.</p>']],
    con: ['familia', 'recetario', 'tapers', 'programa'], alias: 'parejas novios esposos dos personas juntos roomies online virtual videollamada linea zoom' }),
  cita({ id: 'familia', med: ['4', 'personas, máximo'], n: 'Programa familiar', tipo: 'Programa', cat: ['programas'], precio: 1200, sus: 'Tres meses, hasta cuatro personas', para: ['Dos o más', 'Niños'],
    d: 'Hasta cuatro personas y una sola olla. Ordenamos la compra de la semana y cuánto se sirve cada uno, del más chico al abuelo.',
    info: [['Qué incluye', lista(['Siete consultas en tres meses para toda la casa: la primera de 90 minutos y seis de 45', 'Un menú familiar por semana, con su lista de compras', 'La porción de cada persona, según su edad', 'Sus dudas por mensaje, de lunes a viernes'])], ['Cuánto sale por persona', `<p>Si son cuatro, ${s(300)} cada uno por los tres meses.</p>`], ['Dónde', DONDE], ['Pago y devolución', '<p>Es un solo pago y no se renueva. Si lo dejan antes, les devolvemos las consultas que no usaron.</p>']],
    con: ['lonchera', 'pareja', 'recetario', 'tapers'], alias: 'familia hijos ninos abuelos casa online virtual videollamada linea zoom' }),
  cita({ id: 'consulta', med: ['60', 'minutos'], n: 'Primera consulta', tipo: 'Consulta', cat: ['consultas'], precio: PRIMERA, sus: '60 minutos', para: ['Una persona'],
    d: 'Una hora para contarnos qué comes, medirte y servir tu plato. Sales con una guía que ya puedes usar en la cena.',
    info: [['Qué traer', lista(['Fotos de lo que comiste en tres días normales, sin arreglarlas', 'Tus análisis de sangre, si te hiciste en los últimos seis meses', 'Ropa ligera, para la medición'])], ['Dónde', DONDE], ['Si luego tomas un programa', `<p>Te descontamos los ${s(PRIMERA)} si lo compras en los siete días siguientes. Escríbenos y te pasamos el precio final.</p>`], ['Si no puedes venir', '<p>Avísanos un día antes y cambiamos la hora sin costo.</p>']],
    con: ['programa', 'medicion', 'cuaderno', 'recetario'], alias: 'cita consulta nutricionista nutricional evaluacion inicial una hora online virtual videollamada linea zoom bajar de peso adelgazar perder subir ganar dieta' }),
  cita({ id: 'control', med: ['30', 'minutos'], n: 'Control', tipo: 'Consulta', cat: ['consultas'], precio: CONTROL, sus: '30 minutos', para: ['Una persona'],
    d: 'Para quien ya vino una vez. Vemos cómo te fue, te medimos y movemos las porciones que haga falta.',
    info: [['Qué incluye', lista(['Revisión de lo que comiste desde la última vez', 'Medición de grasa y músculo, si vienes en persona', 'Tu guía de porciones, actualizada'])], ['Cada cuánto', `<p>Cada dos semanas al empezar. Si vas a venir seguido, el programa sale a menos: tres meses cuestan ${s(D['3 meses'].p)} y por separado serían ${s(D['3 meses'].suelto)}.</p>`], ['Dónde', DONDE]],
    con: ['programa', 'medicion', 'cuaderno', 'balanza'], alias: 'seguimiento cita segunda consulta media hora online virtual videollamada linea zoom' }),
  cita({ id: 'medicion', med: ['15', 'minutos'], n: 'Medición de grasa y músculo', tipo: 'Consulta', cat: ['consultas'], precio: 50, sus: '15 minutos', modo: ['En Jesús María'], para: ['Una persona', 'Deporte'],
    d: 'Subes descalzo a una balanza de bioimpedancia y en un minuto tienes tus números. Te explicamos qué dice cada uno.',
    info: [['Cómo prepararte', lista(['Ven sin haber comido en las últimas tres horas', 'Sin haber entrenado ese día', 'Toma agua como siempre'])], ['Quién no debe hacerla', '<p>Si llevas marcapasos o estás embarazada, no uses esta balanza. Escríbenos y te medimos con cinta.</p>'], ['Dónde', '<p>Solo en persona, en Jesús María.</p>']],
    con: ['consulta', 'deporte', 'programa', 'cuaderno'], alias: 'peso balanza corporal bioimpedancia composicion porcentaje grasa musculo imc' }),
  cita({ id: 'lonchera', med: ['20', 'loncheras'], n: 'Loncheras del mes', tipo: 'Consulta', cat: ['consultas'], precio: 110, sus: 'Consulta de 45 minutos', para: ['Niños'],
    d: 'Veinte loncheras para cuatro semanas de colegio, armadas contigo y con lo que hay en tu mercado.',
    info: [['Qué incluye', lista(['Una consulta de 45 minutos, con tu hijo o sin él', 'Veinte loncheras distintas, con su lista de compras', 'Cambios si tiene alergias o hay algo que no le gusta'])], ['Para qué edades', '<p>De 3 a 12 años.</p>'], ['Dónde', '<p>En Jesús María o por videollamada. Dura y cuesta lo mismo.</p>']],
    con: ['familia', 'tapers', 'recetario', 'consulta'], alias: 'lonchera loncheras colegio nino ninos hijos refrigerio escolar' }),
  cocina({ id: 'balanza', med: ['2', 'kilos, máximo'], n: 'Balanza de cocina', precio: 89, sus: 'De aguja, hasta 2 kg', para: ['Una persona', 'Dos o más'],
    d: 'De aguja y sin pilas. Pones el plato, sirves y ves cuánto pesa. A las dos semanas casi no la necesitas.',
    info: [['Medidas y material', lista(['Pesa hasta 2 kg', 'Cuerpo de metal esmaltado color crema', 'Plato de acero que sale para lavarlo', 'Mide 22 cm de alto sin el plato'])], ['Cómo se cuida', '<p>Lava solo el plato. El cuerpo se limpia con un paño húmedo.</p>']],
    con: ['tapers', 'recetario', 'cuaderno', 'consulta'], alias: 'pesa pesar gramos comida' }),
  cocina({ id: 'tapers', med: ['3', 'tapers de un litro'], n: 'Tapers de vidrio', precio: 99, sus: 'Juego de tres, de un litro', para: ['Una persona', 'Dos o más', 'Deporte'],
    d: 'Cocinas el domingo y te llevas tres almuerzos servidos. Aguantan horno, microondas y congeladora.',
    info: [['Medidas y material', lista(['Tres tapers de un litro, con tapa hermética', 'Vidrio templado', 'Cada uno mide 20 × 15 × 6 cm'])], ['Cómo se cuidan', '<p>Van al lavavajillas. Al horno, sin la tapa. Espera a que enfríen antes de meterlos a la congeladora.</p>']],
    con: ['balanza', 'recetario', 'cuaderno', 'deporte'], alias: 'taper tupper tupperware envase envases lunch almuerzo meal prep' }),
  cocina({ id: 'recetario', med: ['60', 'almuerzos'], n: 'Recetario de la casa', precio: 69, sus: 'Sesenta almuerzos', para: ['Una persona', 'Dos o más', 'Niños'],
    d: 'Sesenta almuerzos de lunes a viernes, con la porción dibujada al lado de cada receta. Lentejas, ají de gallina y arroz con pollo incluidos.',
    info: [['Cómo es', lista(['Tapa dura, 160 páginas', 'Mide 21 × 26 cm', 'Cada receta trae la compra, los pasos y cuánto servir'])], ['Para cuántos', '<p>Las cantidades son para dos y traen la cuenta para cuatro.</p>']],
    con: ['balanza', 'tapers', 'cuaderno', 'pareja'], alias: 'libro recetas cocina comida peruana' }),
  cocina({ id: 'cuaderno', med: ['12', 'semanas'], n: 'Cuaderno de comidas', precio: 32, sus: 'Para doce semanas', para: ['Una persona'],
    d: 'A un lado anotas qué comiste y con cuánta hambre llegaste. Al otro dibujas tu plato. No cuenta calorías.',
    info: [['Cómo es', lista(['Doce semanas, una página por día', 'Papel blanco de 120 g, para lápiz o lapicero', 'Mide 15 × 21 cm'])], ['Para qué sirve', '<p>Tráelo a tu control y en cinco minutos sabemos cómo te fue.</p>']],
    con: ['recetario', 'balanza', 'consulta', 'tapers'], alias: 'diario libreta agenda anotar registro' })
];

const T = {
  id: 'porcion', nombre: 'Porción', lema: 'Consultas y programas de nutrición, en Jesús María y por videollamada.',
  logo: '<span class="lg"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3.6" aria-hidden="true"><path d="M14.6 28.9A13 13 0 0 1 14.6 3.1M17.9 3.15A13 13 0 0 1 28.9 14.3M28.9 17.7A13 13 0 0 1 17.9 28.85"/></svg>Porción</span>',
  avisos: ['Negocio y datos de ejemplo'],
  menu: [['Programas', '#/c/programas', 'mes3'], ['Consultas', '#/c/consultas', 'consulta'], ['Para tu cocina', '#/c/cocina', 'tapers'], ['Guía de porciones', '#/i/guia', 'familia']],
  envioGratis: 120, fletes: [10, 18], primera: 'programas', vaciaBoton: 'Ver programas', pedido: 'PO-1318', sinEnvioT: 'Te escribimos para separar tu hora',
  productos: P, DUR: D, KD, mes: '1 mes',
  relT: 'Va bien con', una: 1, cabSobre: true, get cabHasta() { const e = document.querySelector('.po'); return e ? e.offsetHeight - innerHeight * .5 : innerHeight; }, cabFuera: 120,
  nombreCorto: p => p.n, bajo: p => `<p class="ba">${p.sus}</p>`, tallaT: 'Cuánto dura', eligeTalla: 'Elige cuánto dura',
  categorias: {
    programas: { t: 'Programas', d: 'Una primera consulta y un control cada dos semanas. Pagas una vez y no se renueva.' },
    consultas: { t: 'Consultas', d: 'Para venir una vez, o para empezar y luego decidir.' },
    cocina: { t: 'Para tu cocina', d: 'Lo que te ayuda a servir la medida en tu casa. A Lima llega en uno o dos días hábiles.' },
    todo: { t: 'Todo', d: 'Programas, consultas y lo que ayuda en la cocina.', todo: 1 }
  },
  sobreC: () => '',
  facetas: [{ k: 'para', t: 'Para quién', de: p => p.para, ordena: ['Una persona', 'Dos o más', 'Niños', 'Deporte'] }, { k: 'modo', t: 'Cómo', de: p => p.modo, ordena: ['En Jesús María', 'Por videollamada', 'Llega a tu casa'] }],
  buscaTexto: 'Consulta o loncheras…', buscados: ['Primera consulta', 'Programa de 3 meses', 'Deporte', 'Loncheras', 'Balanza'],
  palabras: p => [p.sus, ...(p.para || []), ...(p.modo || [])].join(' , '), tema: p => p.sus, tambien: p => p.sinEnvio ? 'nutricionista nutricion alimentacion salud' : 'cocina utensilios',
  sugiere: ['recetario', 'balanza', 'cuaderno', 'tapers'], sugiereT: 'Para tu cocina',
  talla0: p => p.id === 'programa' ? T.mes : undefined,
  tallaL: i => i.id === 'programa' ? `${i.t}, ${D[i.t]?.c} consultas` : P.find(p => p.id === i.id).sus, fotoL: i => i.id === 'programa' && D[i.t] ? D[i.t].f : P.find(p => p.id === i.id).colores[0].fotos[0],
  beneficios: [['chat', 'Tu hora, por mensaje', 'Te escribimos de lunes a sábado y quedamos.'], ['cambio', 'La cambias sin costo', 'Avísanos un día antes.'], ['escudo', 'Un solo pago', 'El programa no se renueva.'], ['camion', 'Lo de cocina, a tu casa', 'En Lima, en uno o dos días hábiles.']],
  boletin: ['Una receta los domingos', 'Un almuerzo para la semana, con su lista de compras y su porción.', 'Quiero la receta'],
  envioCorto: 'A Lima cuesta S/ 10 y es gratis desde S/ 120. A provincia, S/ 18. Tienes 15 días para cambiarlo si no lo usaste.',
  distritos: [...['Miraflores', 'Barranco', 'Breña', 'Cercado de Lima', 'Jesús María', 'La Molina', 'La Victoria', 'Lince', 'Magdalena', 'Pueblo Libre', 'San Borja', 'San Isidro', 'San Luis', 'San Miguel', 'Surco', 'Surquillo'].map(d => [d, 1]), ...['Ate', 'Bellavista', 'Callao', 'Carabayllo', 'Chorrillos', 'Comas', 'El Agustino', 'Independencia', 'Los Olivos', 'Rímac', 'San Juan de Lurigancho', 'San Juan de Miraflores', 'San Martín de Porres', 'Santa Anita', 'Villa El Salvador', 'Villa María del Triunfo'].map(d => [d, 2]), ['Arequipa', 4], ['Chiclayo', 4], ['Cusco', 4], ['Ica', 3], ['Piura', 4], ['Trujillo', 4]],
  ejemplo: ['Ana Torres', 'ana.torres@ejemplo.pe', 'Av. Cuba 560, dpto. 402'],
  guia: { t: 'Guía de porciones', ico: 'libro', h: `<p>Un plato tendido, el de todos los días. La mitad para la verdura, un cuarto para la carne o la menestra y un cuarto para el arroz, la papa o los fideos.</p><p class="fo"><img src="at/p1-m.webp" srcset="at/p1-m.webp 720w, at/p1-g.webp 1280w" sizes="(min-width:700px) 460px, 84vw" width="1280" height="1280" loading="lazy" alt="Un plato con la mitad de ensalada, un cuarto de pollo y un cuarto de arroz"></p><h2>Cuánto es en tazas y a ojo</h2><div class="tb">${tabla(['Comida', 'Para empezar', 'A ojo'], [['Arroz cocido', '¾ de taza', 'Tu puño'], ['Papa o camote', 'Una unidad mediana', 'Tu puño'], ['Fideos cocidos', 'Una taza', 'Tus dos manos juntas, a medio llenar'], ['Pollo, carne o pescado', 'De 100 a 120 g', 'La palma de tu mano'], ['Lentejas, frejoles o garbanzos', '¾ de taza', 'Tu puño'], ['Ensalada', 'Dos tazas', 'Tus dos manos juntas, llenas']])}</div><p>Son medidas de partida para una persona adulta. Tu nutricionista las sube o las baja contigo.</p><p>La medida viene del «Plato para Comer Saludable» de la Escuela de Salud Pública de Harvard: medio plato de verduras y frutas, un cuarto de granos integrales y un cuarto de proteína. Nosotros empezamos con el arroz que ya comes.</p>` },
  paginas: {
    envios: { t: 'Envíos', h: `<p>Solo viaja lo de la cocina. Las consultas y los programas no tienen envío: pagas y te escribimos para separar tu hora.</p><div class="tb">${tabla(['Destino', 'Cuándo llega', 'Costo'], [['Lima y Callao', 'En uno o dos días hábiles', 'S/ 10, gratis desde S/ 120'], ['Ica', 'En tres días hábiles', 'S/ 18'], ['Arequipa, Chiclayo, Cusco, Piura y Trujillo', 'En cuatro días hábiles', 'S/ 18']])}</div><p>También puedes recogerlo el día de tu consulta. Dínoslo por mensaje y no te cobramos el envío.</p>` },
    cambios: { t: 'Cambios y devoluciones', h: '<h2>Cambiar la hora</h2><p>Avísanos un día antes y buscamos otra, sin costo. Si avisas el mismo día, esa consulta se cuenta como usada.</p><h2>Dejar el programa</h2><p>Te devolvemos las consultas que no usaste, al precio que tienen dentro del programa, por el mismo medio con el que pagaste.</p><h2>Algo de la cocina</h2><p>Tienes 15 días para cambiarlo o devolverlo si no lo usaste. Si llegó roto, mándanos una foto y te enviamos otro.</p>' },
    contacto: { t: 'Contacto', h: '<p>Atendemos de lunes a viernes de 8 a. m. a 8 p. m. y los sábados de 8 a. m. a 1 p. m., en Jesús María, Lima. Si ya pagaste, dinos tu número de pedido.</p><form novalidate><label>Tu nombre<input autocomplete="off"></label><label>Tu correo<input type="email" autocomplete="off"></label><label>Mensaje<textarea></textarea></label><button class="b">Enviar mensaje</button></form>' },
    nosotros: { t: 'Nosotros', h: '<p>Porción empezó con una pregunta que escuchamos en todas las primeras consultas: «¿y entonces ya no puedo comer arroz?». Sí puedes. Lo que revisamos es cuánto cabe en el plato y qué va al lado.</p><p>Por eso trabajamos con lo que ya se cocina en tu casa. Traes tu menú de siempre y salimos con el mismo menú, servido de otra manera.</p><p class="fo"><img src="img/lava-m.webp" srcset="img/lava-m.webp 800w, img/lava-g.webp 1500w" sizes="(min-width:700px) 620px, 90vw" width="1500" height="1000" loading="lazy" alt="Unas manos lavan una manzana en el caño, al lado de un bol con lechugas"></p><h2>Quién te atiende</h2><p>En la web de un centro real, aquí van el nombre de cada nutricionista, su foto y su número de colegiatura. Como este negocio es de ejemplo, no inventamos a nadie.</p><h2>Lo que no hacemos</h2><p>No prometemos kilos ni fechas. La consulta tampoco reemplaza a tu médico: si tienes un diagnóstico o tomas medicinas, cuéntanos antes de empezar.</p>' },
    terminos: { t: 'Términos y privacidad', h: '<p>Este es un negocio de ejemplo hecho por Pixel. La marca Porción, los programas, los precios y el pedido son inventados. No se cobra, no se envía y no se guarda ningún dato: tu bolsa se queda en tu navegador.</p><h2>Fotos</h2><p>Son fotos reales de Pexels, editadas. El plato de la portada está armado con siete de ellas, recortadas pedazo por pedazo. Las personas que aparecen no son nutricionistas ni clientes de este negocio.</p>' },
    reclamos: { t: 'Libro de Reclamaciones', h: '<p>En un negocio real, aquí va el formulario que pide la ley peruana. En este ejemplo no se guarda nada.</p><form novalidate><label>Tu nombre<input autocomplete="off"></label><label>Número de pedido<input autocomplete="off"></label><label>¿Qué pasó?<textarea></textarea></label><button class="b">Enviar reclamo</button></form>' }
  },
  get graciasT() { const u = window.X?.E.ultimo; return u && !u.l.some(i => P.find(p => p.id === i.id).sinEnvio) ? 'Ya lo estamos alistando.' : 'Listo. Nos\u00a0vemos\u00a0pronto.'; },
  pieNota: 'Porción es un negocio de ejemplo hecho por Pixel. Marca, programas y precios son inventados: aquí no se vende ni se cobra nada. Fotos: Pexels, editadas.'
};
return T;
})();
/* el número no se separa de su unidad al cortar la línea */
(T => {
  const q = s => s.replace(/(\d) (kg|g|ml|cm|mm|m|°C|días|mes|meses|minutos|semanas|páginas|años|%)(?= |,|\.|;|:|<|\)|$)/g, '$1\u00a0$2').replace(/S\/ (\d)/g, 'S/\u00a0$1').replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0').replace(/(\d) ([ap])\. m\./g, '$1\u00a0$2.\u00a0m.');
  const va = (o, k) => { const d = Object.getOwnPropertyDescriptor(o, k); if (!d || d.get) return; const v = o[k]; if (typeof v === 'string') o[k] = q(v); else if (Array.isArray(v)) v.forEach((_, i) => va(v, i)); };
  T.NBU = q; T.productos.forEach(p => ['d', 'sus', 'info'].forEach(k => va(p, k))); Object.values(T.categorias).forEach(c => va(c, 'd')); ['beneficios', 'boletin', 'envioCorto', 'lema'].forEach(k => va(T, k)); Object.values(T.paginas).forEach(p => va(p, 'h')); va(T.guia, 'h');
})(window.TIENDA);
