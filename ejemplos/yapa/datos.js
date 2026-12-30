/* datos.js: contenido de la tienda de ejemplo YAPA. Precios, valores de la etiqueta y repartos son inventados */
window.DATOS = {
  sabores: [
    { k: 'maracuya', n: 'Maracuyá', m: 'maracuyá', b: '#5A1468', t: '#FFC81E', o: '#FF6B1A', x: '#FFE9B0', l: '#5A1468', w: 4.49, f: 'f-mara2', lema: 'Ácida al primer sorbo, dulce al último.', largo: 'Pulpa colada, burbuja fina y esa acidez que te hace cerrar un ojo. Es la que más se repite.', jugo: 'jugo de maracuyá' },
    { k: 'fresa', n: 'Fresa', m: 'fresa', b: '#FFC9D6', t: '#D60F2E', o: '#FF4B6B', x: '#7A0A1E', l: '#C80A28', w: 2.52, f: 'f-fresa2', lema: 'Sabe a fresa madura, no a caramelo.', largo: 'Fresa de temporada, apenas dulce y bien roja. Pídela con hielo picado.', jugo: 'jugo de fresa' },
    { k: 'limon', n: 'Limón', m: 'limón', b: '#F6F3CF', t: '#0A7A3C', o: '#B8E02A', x: '#0B4A28', l: '#07662F', w: 2.4, f: 'f-limar1', lema: 'Cítrica, seca y con harta burbuja.', largo: 'Limón exprimido, seco y sin vueltas. La que mejor va con la comida.', jugo: 'jugo de limón' },
    { k: 'arandano', n: 'Arándano', m: 'arándano', b: '#C7CDFF', t: '#1F2491', o: '#FF6FA5', x: '#171A5E', l: '#1F2491', w: 4.33, f: 'f-aran1', lema: 'Suave, oscura y con un punto ácido.', largo: 'Arándano de la costa norte, redondo y sin apuro. Para quien no quiere tanto cítrico.', jugo: 'jugo de arándano' },
    { k: 'naranja', n: 'Naranja', m: 'naranja', b: '#07543B', t: '#FF9417', o: '#FFD23C', x: '#FFE7C2', l: '#07543B', w: 3.45, f: 'f-naran', lema: 'Como jugo recién exprimido, con burbujas.', largo: 'Naranja de desayuno en lata fría. Dulce de fruta, amarga al final.', jugo: 'jugo de naranja' }
  ],
  formatos: [
    { k: 'lata', t: '1 lata', d: '330 ml', n: 1, p: 6.9 },
    { k: 'six', t: 'Six', d: 'Pagas 5, te llevas 6', n: 6, p: 34.5 },
    { k: 'caja', t: 'Caja de 24', d: 'Pagas 20, te llevas 24', n: 24, p: 138 }
  ],
  tabla: [['Energía', '4 kcal', '13 kcal'], ['Grasas', '0 g', '0 g'], ['Carbohidratos', '0.9 g', '3 g'], ['Azúcares', '0.5 g', '1.7 g'], ['Sodio', '20 mg', '66 mg'], ['Cafeína', '32 mg', '106 mg']],
  envio: { costo: 8, gratis: 69 },
  zonas: [
    { h: 'entre 9 a. m. y 1 p. m.', d: ['Barranco', 'Jesús María', 'Lince', 'Magdalena', 'Miraflores', 'San Borja', 'San Isidro', 'Santiago de Surco', 'Surquillo'] },
    { h: 'entre 1 y 6 p. m.', d: ['Breña', 'Callao', 'Cercado de Lima', 'Chorrillos', 'La Molina', 'La Victoria', 'Pueblo Libre', 'San Miguel'] },
    { h: 'entre 3 y 8 p. m.', d: ['Ate', 'Comas', 'Los Olivos', 'San Juan de Lurigancho', 'San Juan de Miraflores', 'San Martín de Porres', 'Villa El Salvador', 'Villa María del Triunfo'] }
  ],
  preguntas: [
    ['¿Qué es la yapa?', 'Lo que la casera del mercado te da de más. Aquí funciona igual: por cada cinco latas, la sexta no se paga.'],
    ['¿Cuánta cafeína trae?', '32 mg por cada 100 ml, o sea 106 mg en la lata completa. Es más o menos lo de una taza de café filtrado.'],
    ['¿Quién no debería tomarla?', 'Menores de edad, gestantes y personas sensibles a la cafeína. Si tomas medicinas, pregúntale antes a tu médico.'],
    ['¿Tiene azúcar?', 'No le añadimos. Los 1.7 g de cada lata vienen del jugo de fruta y el resto del dulzor lo pone la sucralosa.'],
    ['¿Puedo mezclar sabores?', 'Sí. En el six eliges lata por lata; en la caja de 24 va un solo sabor.']
  ],
  paginas: {
    envios: { t: 'Envíos', h: '<p>Repartimos en Lima y Callao de lunes a sábado, menos feriados. Si pides antes de las 4 p. m., llega el siguiente día de reparto.</p><p>El envío cuesta S/ 8.00. Desde S/ 69.00 no se paga.</p><p>Las latas viajan en caja con hielo en gel, así que llegan frías.</p>' },
    cambios: { t: 'Cambios y devoluciones', h: '<p>Si una lata llega golpeada o abierta, te mandamos otra sin costo. Escríbenos el mismo día con una foto.</p><p>Las cajas cerradas se devuelven hasta siete días después de recibirlas.</p>' },
    terminos: { t: 'Términos y privacidad', h: '<p>YAPA es una bebida de ejemplo hecha por Pixel para mostrar cómo puede verse una tienda de este rubro. No existe, no se vende y nadie te va a cobrar.</p><p>Lo que escribes en los formularios se queda en tu navegador: no se guarda ni se envía a nadie.</p>' },
    reclamos: { t: 'Libro de Reclamaciones', h: '<p>Toda tienda que vende por internet en el Perú debe tener uno. Aquí va el formulario de ejemplo.</p><form novalidate><label>Tu nombre<input autocomplete="off" value="Diego Paredes"></label><label>Tipo<select><option>Reclamo: algo del producto</option><option>Queja: la atención</option></select></label><label>Cuéntanos qué pasó<textarea rows="4">Una de las latas del six llegó abollada.</textarea></label><button class="b">Enviar</button></form>' },
    contacto: { t: 'Contacto', h: '<p>Para bodegas, eventos o una duda, escríbenos por aquí.</p><form novalidate><label>Tu nombre<input autocomplete="off" value="Diego Paredes"></label><label>Tu correo<input type="email" autocomplete="off" value="diego@ejemplo.pe"></label><label>Mensaje<textarea rows="4">Hola, tengo una bodega en Surquillo y quiero vender Yapa.</textarea></label><button class="b">Enviar</button></form>' }
  }
};
