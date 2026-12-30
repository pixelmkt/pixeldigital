/* Estela: tienda de ejemplo con perfumes reales */
(() => {
const { NOTAS, productos, nomN } = DATOS, uso = k => productos.filter(p => p.claves.includes(k)).length;
const T = window.TIENDA = {
  id: 'estela', nombre: 'Estela', lema: 'Lo que queda cuando te vas.', envioGratis: 350, primera: 'todo', vaciaBoton: 'Ver perfumes', pedido: 'ES-20418', cabSobre: 1, cabFicha: () => innerWidth < 900 ? (document.querySelector('.gc')?.offsetHeight || 300) - 38 : 24, sinColor: 1, productos,
  avisos: ['Envío gratis en Lima desde S/ 350', 'Prueba 2 ml antes de abrir tu frasco', 'Tienda de ejemplo: aquí no se vende ni se cobra'],
  menu: [['Perfumes', '#/c/todo', 'valentino'], ['Para ellos', '#/c/ellos', 'bleu'], ['Para ellas', '#/c/ellas', 'n5'], ['Unisex', '#/c/unisex', 'ombre']],
  categorias: { todo: { t: 'Perfumes', d: '17 perfumes de 13 casas. Cada frasco llega sellado y con una muestra de 2 ml para que lo pruebes antes de abrirlo.', todo: 1 }, ellos: { t: 'Para ellos', d: 'Siete frascos, de la menta de Le Male al cedro de Bleu de Chanel.' }, ellas: { t: 'Para ellas', d: 'Ocho frascos, de la rosa de Twilly al café de Black Opium.' }, unisex: { t: 'Unisex', d: 'Cuero y cítricos que no preguntan de quién es el frasco.' },
    ...Object.fromEntries(Object.entries(NOTAS).map(([k, n]) => ['n-' + k, { t: 'Con ' + n[0].toLowerCase(), d: `${uso(k) === 1 ? 'Un perfume lleva' : uso(k) + ' perfumes llevan'} esta nota.`, oculta: 1, nota: k }])) },
  facetas: [{ k: 'marca', t: 'Casa', de: p => [p.marca], ordena: [...new Set(productos.map(p => p.marca))].sort() }, { k: 'nota', t: 'Nota', de: p => p.claves.filter(k => uso(k) > 1).map(nomN), ordena: Object.keys(NOTAS).concat('pachuli', 'pimienta', 'vetiver', 'romero', 'ambar', 'azahar', 'tuberosa').sort((a, b) => uso(b) - uso(a)).map(nomN) }, { k: 'tipo', t: 'Concentración', de: p => [p.tipo] }],
  buscaTexto: 'Perfume, casa o nota', buscados: ['Café', 'Rosa', 'Cuero', 'Chanel', 'Versace', 'Unisex'], sugiereT: 'También te puede gustar', sugiere: ['jpg-scandal', 'bleu-de-chanel', 'versace-bright-crystal'], relT: 'Se parecen en las notas',
  tallaT: 'Tamaño', tallaCorta: 'Frasco de', eligeTalla: 'Elige el tamaño', graciasT: 'Tu pedido ya está en su bolsa',
  sobre: p => `<p class="tj-s">${p.marca}</p>`, bajo: p => `<p class="tj-o">${p.tipo}</p>`,
  beneficios: [['camion', 'Envío gratis desde S/ 350', 'A Lima en 1 o 2 días hábiles'], ['cambio', 'Una muestra en cada pedido', '2 ml para probar antes de abrir'], ['escudo', 'Pago seguro', 'Yape, Plin, tarjeta o contra entrega'], ['chat', 'Te ayudamos a elegir', 'De lunes a sábado, de 9 a. m. a 7 p. m.']],
  boletin: ['Avísame cuando llegue uno nuevo', 'Un correo por perfume, con sus notas y su foto. Nada más.', 'Avísenme'],
  envioCorto: 'A Lima llega en 1 o 2 días hábiles y a provincias en 4. Pruébalo con la muestra de 2 ml y, si no te convence, devuelve el frasco sellado. <a href="#/i/cambios"><u>Cómo devolver</u></a>',
  distritos: [['Miraflores', 1], ['San Isidro', 1], ['Surco', 1], ['La Molina', 1], ['San Borja', 1], ['Barranco', 1], ['Jesús María', 1], ['Los Olivos', 2], ['San Juan de Lurigancho', 2], ['Ate', 2], ['Callao', 2], ['Arequipa', 4], ['Trujillo', 4], ['Cusco', 4]],
  ejemplo: ['Cliente de ejemplo', 'cliente@ejemplo.pe', 'Calle de ejemplo 123, dpto. 401'],
  pieNota: 'Tienda de ejemplo hecha por Pixel. Los perfumes y sus marcas pertenecen a sus dueños, que no participan en esta página. Los precios son de ejemplo: aquí no se vende ni se cobra nada.',
  guia: { t: 'Salida, corazón y fondo', ico: 'gota', h: '<p>Un perfume no huele igual todo el día. Primero sientes lo más ligero y al final queda lo más pesado.</p><h2>Salida</h2><p>Lo primero que hueles al aplicarlo. Suelen ser cítricos, hojas y especias, y es lo primero que se va.</p><h2>Corazón</h2><p>Aparece cuando la salida se apaga. Aquí están casi siempre las flores.</p><h2>Fondo</h2><p>Lo que queda en la piel y en la ropa: maderas, vainilla, cuero, ámbar.</p><h2>Cómo probarlo</h2><p>Aplícalo en la muñeca, no la frotes y espera. Decide con el fondo, no con la salida.</p>' },
  paginas: {
    envios: { t: 'Envíos', h: '<p>Preparamos tu pedido el mismo día si compras antes de las 2 p. m., de lunes a sábado.</p><table><thead><tr><th>Destino</th><th>Llega en</th><th>Cuesta</th></tr></thead><tbody><tr><td>Lima, zona centro y sur</td><td>1 día hábil</td><td>S/ 10</td></tr><tr><td>Lima norte, este y Callao</td><td>2 días hábiles</td><td>S/ 10</td></tr><tr><td>Provincias, por tierra</td><td>4 días hábiles</td><td>S/ 18</td></tr></tbody></table><p>Desde S/ 350 el envío a Lima y Callao es gratis.</p>' },
    cambios: { t: 'Cambios y devoluciones', h: '<p>Cada frasco viaja sellado y con una muestra de 2 ml del mismo perfume. Usa primero la muestra.</p><h2>Si no te gustó</h2><p>Escríbenos en los primeros 30 días. Recogemos el frasco sellado y te llevamos otro, o te devolvemos el dinero por el mismo medio con el que pagaste.</p><h2>Si llegó roto</h2><p>Mándanos una foto y sale uno nuevo ese mismo día.</p>' },
    contacto: { t: 'Contacto', h: '<p>Atendemos de lunes a sábado, de 9 a. m. a 7 p. m.</p><form><label>Tu nombre<input autocomplete="off"></label><label>Tu mensaje<textarea></textarea></label><button class="b">Enviar mensaje</button></form>' },
    nosotros: { t: 'Nosotros', h: '<p>La estela es lo que dejas en un cuarto cuando ya saliste. De ahí viene el nombre.</p><p>Elegimos pocos perfumes y los mostramos con sus notas, para que sepas a qué huele cada uno antes de comprarlo. Y con cada frasco va una muestra, porque ninguna foto reemplaza a tu piel.</p>' },
    terminos: { t: 'Términos y privacidad', h: '<p>Esta es una tienda de ejemplo hecha por Pixel. No vende productos, no cobra y no guarda tus datos: lo que escribes se queda en tu navegador.</p><p>Los nombres y los frascos de los perfumes pertenecen a sus marcas, que no participan en esta página. Las fotos son de Pexels.</p>' },
    reclamos: { t: 'Libro de Reclamaciones', h: '<p>Si algo salió mal con tu compra, cuéntanos aquí y te respondemos por correo.</p><form><label>Es un<select><option>Reclamo por el producto</option><option>Queja por la atención</option></select></label><label>Número de pedido<input placeholder="ES-00000" autocomplete="off"></label><label>¿Qué pasó?<textarea></textarea></label><button class="b">Enviar hoja</button></form>' }
  }
};
T.dentroF = p => POP.capa(p.k); T.prende = X => { POP.prende(X); window.ESCENAS?.prende(X); };
window.NOTAS_?.pon(T);
const PIEZAS = [window.VIAJE, window.MURO, window.NOTAS_, window.ESCENAS].filter(Boolean);
T.inicio = X => ({ t: '', html: PIEZAS.map(p => p.html(X)).join('') + X.beneficios() + X.boletin(), vive(v) { PIEZAS.forEach(p => p.vive(v, X)); } });
window.FICHA?.pon(T); window.BOLSA?.pon(T); window.ESCENAS?.pon?.(T);
})();
