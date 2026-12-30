/* datos.js: todo lo que dice la web de TONELADA. Gimnasio, precios, horarios y ocupación son de ejemplo */
window.DATOS = {
  planes: [
    { k: '10', color: 'Verde', hex: '#0FA14B', tx: '#ffffff', dias: 10, precio: 99, corto: 'Para empezar sin dejar tu rutina.', largo: 'Dos o tres días por semana. Aprendes los movimientos con poco peso y con alguien al lado.', trae: ['Una sede, la que elijas', 'Primera semana con entrenador', 'Tu cuaderno de pesos en el celular'] },
    { k: '15', color: 'Amarillo', hex: '#FFC60A', tx: '#15171A', dias: 15, precio: 139, corto: 'Tres o cuatro veces por semana.', largo: 'El ritmo en el que el cuerpo empieza a notar la diferencia. Entras a las clases en grupo.', trae: ['Una sede, la que elijas', 'Todas las clases en grupo', 'Una revisión de técnica al mes'] },
    { k: '20', color: 'Azul', hex: '#1457C8', tx: '#ffffff', dias: 20, precio: 179, corto: 'Para quien ya no falta.', largo: 'Casi todos los días de semana. Te armamos el plan de cargas y lo ajustamos cada mes.', trae: ['Las tres sedes', 'Todas las clases en grupo', 'Plan de cargas mes a mes', 'Dos revisiones de técnica al mes'] },
    { k: '25', color: 'Rojo', hex: '#E0232E', tx: '#ffffff', dias: 25, precio: 249, corto: 'Todos los días que abrimos.', largo: 'El disco más pesado del soporte. Entras cuando quieras, a la sede que quieras y con quien quieras los sábados.', trae: ['Las tres sedes', 'Todas las clases en grupo', 'Plan de cargas mes a mes', 'Una revisión de técnica por semana', 'Los sábados vienes con alguien'] }
  ],
  tiempos: [{ k: 'mes', t: 'Mes a mes', m: 1, d: 0, n: 'Lo dejas cuando quieras' }, { k: 'tri', t: '3 meses', m: 3, d: .10, n: 'Pagas 10 % menos' }, { k: 'ano', t: '12 meses', m: 12, d: .20, n: 'Pagas 20 % menos' }],
  extras: [
    { k: 'tecnica', t: 'Una hora de técnica', n: 'Tú, la barra y un entrenador', precio: 70, hex: '#E0232E' },
    { k: 'casillero', t: 'Casillero propio', n: 'Dejas tus zapatillas todo el mes', precio: 20, hex: '#1457C8' },
    { k: 'compa', t: 'Dos pases para alguien más', n: 'Vienen juntos cualquier día', precio: 40, hex: '#FFC60A' }
  ],
  clases: [
    { k: 'barra', t: 'Barra', hex: '#E0232E', d: 'Peso muerto, sentadilla y press. Grupos de ocho y un entrenador mirando.', min: 60 },
    { k: 'saltos', t: 'Saltos', hex: '#FFC60A', d: 'Cajón, soga y carreras cortas. Sales sin aire y con ganas de volver.', min: 45 },
    { k: 'anillas', t: 'Anillas', hex: '#0FA14B', d: 'De colgarte diez segundos a tu primera dominada completa.', min: 45 },
    { k: 'agarre', t: 'Agarre', hex: '#1457C8', d: 'Manos, antebrazos y tiza. Lo que falla primero cuando el peso sube.', min: 30 }
  ],
  dias: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  horas: ['06:00', '07:00', '12:30', '18:30', '19:30', '20:30'],
  /* fila por hora, columna por dia: clase y sede */
  tabla: [
    ['barra', 'saltos', 'barra', 'anillas', 'barra', ''],
    ['saltos', 'barra', 'agarre', 'barra', 'saltos', 'barra'],
    ['agarre', '', 'saltos', '', 'agarre', 'saltos'],
    ['barra', 'anillas', 'barra', 'saltos', 'barra', ''],
    ['saltos', 'barra', 'anillas', 'barra', 'saltos', ''],
    ['', 'agarre', '', 'agarre', 'anillas', '']
  ],
  sedes: [
    { k: 'surco', t: 'Surco', foto: 'surco', d: '900 m², ocho soportes de sentadilla y discos de los cuatro colores.', h: 'Lunes a viernes de 5:30 a. m. a 11 p. m. Sábados hasta las 6 p. m.', oc: [3, 7, 6, 3, 2, 2, 4, 4, 3, 3, 5, 9, 9, 7, 4, 2] },
    { k: 'lince', t: 'Lince', foto: 'lince', d: '640 m², seis plataformas y una pista de empuje de 20 metros.', h: 'Lunes a viernes de 5:30 a. m. a 11 p. m. Sábados hasta las 6 p. m.', oc: [2, 6, 7, 4, 3, 2, 5, 5, 3, 3, 4, 8, 10, 8, 5, 3] },
    { k: 'olivos', t: 'Los Olivos', foto: 'olivos', d: '1,100 m², doce soportes y estacionamiento para bicicletas.', h: 'Lunes a viernes de 5:30 a. m. a 11 p. m. Sábados hasta las 6 p. m.', oc: [4, 8, 6, 4, 2, 2, 3, 4, 4, 4, 6, 10, 9, 8, 6, 3] }
  ],
  preguntas: [
    ['Nunca levanté una barra. ¿Puedo ir igual?', 'Sí. La primera semana entrenas con la barra vacía, que pesa 15 o 20 kg, y con un entrenador que te corrige. El peso sube cuando el movimiento sale bien.'],
    ['¿Qué pasa si uso menos días de los que pagué?', 'Hasta cinco días que no usaste pasan al mes siguiente. Los ves en tu cuenta.'],
    ['¿Puedo pausar mi membresía?', 'Sí, hasta 30 días al año, por viaje, trabajo o salud. Se avisa un día antes y no se paga ese tiempo.'],
    ['¿Puedo cambiar de disco?', 'Cuando quieras. Si subes, pagas la diferencia. Si bajas, el cambio corre desde el mes siguiente.'],
    ['¿Qué llevo el primer día?', 'Ropa cómoda, zapatillas de suela plana, una toalla y agua. La tiza la ponemos nosotros.']
  ],
  paginas: {
    reglas: { t: 'Reglas de la sala', h: '<ol class="num"><li><b>Los discos vuelven a su sitio.</b> El rojo con el rojo.</li><li><b>La barra se baja, no se suelta,</b> salvo en las plataformas.</li><li><b>Toalla siempre.</b> Si la olvidaste, te prestamos una.</li><li><b>Se comparte el soporte.</b> Entre serie y serie entra otra persona.</li><li><b>Si algo duele, se para.</b> Avísale a quien esté a cargo.</li></ol>' },
    terminos: { t: 'Términos y privacidad', h: '<p>TONELADA es un gimnasio de ejemplo hecho por Pixel para mostrar cómo puede verse una web de este rubro. No existe, no tiene sedes y no cobra nada.</p><p>Lo que escribes en los formularios se queda en tu navegador: no se guarda ni se envía a nadie.</p>' },
    reclamos: { t: 'Libro de Reclamaciones', h: '<p>Toda web que vende en el Perú debe tener uno. Aquí va el formulario de ejemplo.</p><form novalidate><label>Tu nombre<input autocomplete="off" value="Camila Rojas"></label><label>Tipo<select><option>Reclamo: algo del servicio</option><option>Queja: la atención</option></select></label><label>Cuéntanos qué pasó<textarea rows="4">El casillero que me asignaron estaba ocupado.</textarea></label><button class="b">Enviar</button></form>' },
    contacto: { t: 'Contacto', h: '<p>Escríbenos y te responde la persona que está en recepción.</p><form novalidate><label>Tu nombre<input autocomplete="off" value="Camila Rojas"></label><label>Tu correo<input type="email" autocomplete="off" value="camila@ejemplo.pe"></label><label>Mensaje<textarea rows="4">Hola, quiero saber si hay sitio en la clase de barra del martes a las 7:30 p. m.</textarea></label><button class="b">Enviar</button></form>' }
  }
};
