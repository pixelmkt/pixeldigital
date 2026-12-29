/* Chat de WhatsApp de Pixel, con el cotizador adentro. Va en las 8 páginas.
 *
 * Sin JavaScript, el botón verde abre WhatsApp directo: su enlace sigue en el HTML.
 * Con JavaScript abre este chat. Lo que el cliente escribe, o la cotización que arma, se abre en WhatsApp
 * listo para enviar al número de Pixel. El chat no guarda nada ni lo manda a otro servidor.
 *
 * Abren el chat: el botón verde (.whatsapp-float, se crea si la página no lo tiene), el ícono de la barra
 * del celular (.barra-cot__wa), cualquier [data-cotiza] y los enlaces #chat, #cotiza y #cotiza-<producto>.
 * Los enlaces index.html#cotiza… de las otras páginas también abren el chat ahí mismo, sin ir al inicio.
 * #cotiza-plan se mantiene porque ya circula en anuncios y en la bio; abre lo mismo que #cotiza-suscripciones.
 */
(() => {
  'use strict';

  /* ===== Datos del cotizador =====
     Los montos son los que publican suscripciones.html, asesor-digital.html, servicios.html y el inicio;
     si cambian allá, cambian aquí. */
  const WA = '51975200420';
  const CON_FOTOS = 'Sí, están listas';
  // `va`: lo que conviene sumar a cada cotización, no el catálogo entero.
  const PRODUCTOS = {
    plan: {
      titulo: 'Suscripciones', cab: 'Cotiza tu app de Suscripciones', msg: 'mi APP de Suscripciones', pagina: 'suscripciones.html', shopify: true,
      suma: 'Suscripciones: que tu cliente vuelva a comprar solo',
      va: ['tienda', 'asesor', 'anuncios', 'ia'],
      preguntas: [
        { q: '¿Tu tienda ya está en Shopify?', c: 'Shopify', ops: ['Sí', 'Todavía no', 'Uso otra plataforma'] },
        { q: '¿Qué vendes que tu cliente vuelve a comprar?', c: 'Vendo', ops: ['Mascotas', 'Belleza', 'Café o alimentos', 'Cuidado personal', 'Canasta del mes', 'Otro'] },
        { q: '¿Cuántos clientes crees que se suscribirían?', c: 'Suscriptores', ops: ['Hasta 50', 'De 51 a 200', 'De 201 a 500', 'Más de 500'] },
      ],
      // [etiqueta, monto, frase corta para el mensaje]
      precio: r => {
        const m = { 'Hasta 50': '390', 'De 51 a 200': '690', 'De 201 a 500': '1,190' }[r[2]];
        return [['Instalación, una sola vez', 'S/ 3,900', 'S/ 3,900 de instalación'],
          ['Cuota mensual, ' + r[2].toLowerCase() + ' suscriptores', m ? 'S/ ' + m + ' /mes' : 'a cotizar', m ? 'S/ ' + m + ' al mes' : 'cuota mensual a cotizar']];
      },
      plazo: 'Tres semanas de desarrollo y una de ajuste, con los primeros cobros monitoreados.',
    },
    asesor: {
      titulo: 'Asesor Digital', cab: 'Cotiza tu asesor', msg: 'mi ASESOR digital', pagina: 'asesor-digital.html', shopify: true,
      suma: 'Asesor Digital: atiende y vende en el chat',
      va: ['tienda', 'plan', 'anuncios', 'ia'],
      preguntas: [
        { q: '¿Tu tienda ya está en Shopify?', c: 'Shopify', ops: ['Sí', 'Todavía no', 'Uso otra plataforma'] },
        { q: '¿Qué vendes?', c: 'Vendo', ops: ['Belleza', 'Mascotas', 'Ferretería', 'Tecnología', 'Regalos', 'Otro'] },
        { q: '¿Cuántas consultas de clientes te llegan al mes?', c: 'Consultas al mes', ops: ['Hasta 500', 'Hasta 2,000', 'Más de 2,000', 'No lo sé'] },
      ],
      // Se arma a medida de cada tienda: se cotiza según el catálogo y las consultas al mes.
      precio: () => [['Instalación y cuota mensual', 'a cotizar', 'instalación y cuota a cotizar según mi catálogo']],
      plazo: 'Dos semanas de puesta en marcha, casi todas cargando qué recomendar y cómo hablarle a tu cliente.',
    },
    tienda: {
      titulo: 'Tienda Shopify', cab: 'Cotiza tu tienda', msg: 'mi TIENDA Shopify', pagina: 'servicios.html',
      suma: 'Tienda Shopify: con tu marca y tu dominio',
      va: ['plan', 'asesor', 'anuncios', 'ia'],
      preguntas: [
        { q: '¿Dónde vendes hoy?', c: 'Vendo en', ops: ['Instagram y WhatsApp', 'Marketplace', 'Ferias', 'WordPress u otra web', 'Todavía en ningún lado'] },
        { q: '¿Cuántos productos vas a subir?', c: 'Productos', ops: ['Hasta 50', 'De 51 a 300', 'Más de 300'] },
        { q: '¿Tienes fotos de tus productos?', c: 'Fotos', ops: [CON_FOTOS, 'Sí, pero quiero mejores', 'No, las necesito'] },
        { q: '¿Para cuándo la quieres vendiendo?', c: 'La quiero', ops: ['Lo antes posible', 'En uno o dos meses', 'Estoy averiguando'] },
      ],
      // Quien no tiene fotos listas las ve como un extra de su tienda; sueltas no se ofrecen.
      precio: r => {
        const filas = [[r[0] === 'WordPress u otra web' ? 'Migración a Shopify' : 'Tienda nueva en Shopify', 'desde S/ 1,900', 'desde S/ 1,900']];
        if (r[2] !== CON_FOTOS) filas.push(['Fotos de tus productos', 'a cotizar', 'fotos de mis productos a cotizar']);
        return filas;
      },
      plazo: 'Cuatro semanas de la firma a la tienda vendiendo. Te enseñamos a manejarla y tienes dos meses de soporte.',
    },
    // Catálogo del 5 dic 2026. Lo nuevo va «a cotizar» hasta que tenga precio publicado; lo gratis es la entrada.
    web: {
      titulo: 'Página web', cab: 'Cotiza tu página web', msg: 'mi PÁGINA WEB', pagina: 'servicios.html#web', etiqueta: 'Precio',
      suma: 'Página web: con tu marca y tu WhatsApp',
      va: ['tienda', 'anuncios', 'ia', 'automatizacion'],
      preguntas: [
        { q: '¿Qué vende tu negocio?', c: 'Vendo', ops: ['Servicios', 'Productos', 'Las dos cosas'] },
        { q: '¿Tienes web hoy?', c: 'Web hoy', ops: ['No tengo', 'Tengo una que no me sirve', 'Solo redes sociales'] },
        { q: '¿Qué quieres que haga tu web?', c: 'Quiero', ops: ['Que me escriban por WhatsApp', 'Que reserven citas', 'Que me encuentren en Google', 'Todavía no lo sé'] },
      ],
      precio: () => [['Página web a tu medida', 'a cotizar', 'página web a cotizar'], ['Boceto de tu portada con tu marca', 'gratis', 'boceto gratis']],
      plazo: 'Te mandamos el boceto de tu portada en 48 horas.',
      // Quien vende productos necesita carrito: se le cotiza también la tienda.
      marca: r => r[0] !== 'Servicios' ? 'tienda' : null,
      aviso: r => r[0] !== 'Servicios' ? 'Si vendes productos, te conviene una tienda en Shopify: te la cotizamos también.' : null,
    },
    ia: {
      titulo: 'Diagnóstico de IA', cab: 'Pide tu diagnóstico de IA', msg: 'mi DIAGNÓSTICO de IA', pagina: 'servicios.html#ia', etiqueta: 'Precio',
      pide: 'Hola Pixel, quiero mi diagnóstico de IA gratis.', gratis: true,
      suma: 'Diagnóstico de IA gratis',
      va: ['taller', 'automatizacion', 'web', 'tienda', 'anuncios'],
      preguntas: [
        { q: '¿Cuántas personas trabajan en tu empresa?', c: 'Equipo', ops: ['De 1 a 4', 'De 5 a 20', 'De 21 a 200', 'Más de 200'] },
        { q: '¿Por dónde te escriben más tus clientes?', c: 'Me escriben por', ops: ['WhatsApp', 'Correo', 'Instagram', 'Teléfono'] },
        { q: '¿Qué tarea le quita más tiempo a tu equipo?', c: 'Tarea', ops: ['Responder lo mismo', 'Pedidos y cotizaciones', 'Reportes y Excel', 'Agendar citas', 'Otra'] },
      ],
      precio: () => [['Llamada de 20 minutos y tu «Mapa de 3 tareas»', 'gratis', 'diagnóstico gratis']],
      plazo: 'Tu «Mapa de 3 tareas» llega por escrito 48 horas después de la llamada.',
    },
    taller: {
      titulo: 'Taller de IA', cab: 'Cotiza tu taller de IA', msg: 'un TALLER de IA para mi equipo', pagina: 'servicios.html#taller', etiqueta: 'Precio',
      suma: 'Taller de IA: 3 horas con tu equipo',
      va: ['ia', 'automatizacion', 'web', 'anuncios'],
      preguntas: [
        { q: '¿Cuántas personas van a participar?', c: 'Participan', ops: ['Hasta 5', 'De 6 a 15', 'Más de 15'] },
        { q: '¿Qué área quieres capacitar?', c: 'Área', ops: ['Ventas y atención', 'Marketing', 'Administración', 'Todo el equipo'] },
        { q: '¿Cómo lo prefieres?', c: 'Lo quiero', ops: ['En línea', 'Presencial en Lima', 'Todavía no lo sé'] },
      ],
      precio: () => [['Taller de 3 horas para tu equipo', 'a cotizar', 'taller a cotizar']],
      plazo: 'Tu equipo sale con instrucciones listas para las tareas de tu rubro y una política de uso de IA de 1 página.',
      aviso: r => r[0] === 'Más de 15' ? 'Cada taller es para hasta 15 personas. Si son más, te lo cotizamos por grupos.' : null,
    },
    automatizacion: {
      titulo: 'Automatización con IA', cab: 'Cotiza tu automatización', msg: 'una AUTOMATIZACIÓN con IA', pagina: 'servicios.html#automatizacion', etiqueta: 'Precio',
      suma: 'Automatización con IA: una tarea que se hace sola',
      va: ['ia', 'taller', 'asesor', 'tienda'],
      preguntas: [
        { q: '¿Qué tarea quieres que se haga sola?', c: 'Tarea', ops: ['Responder mensajes', 'Pedidos y cotizaciones', 'Reportes y Excel', 'Avisos y recordatorios', 'Otra'] },
        { q: '¿Qué herramienta usas para eso?', c: 'Uso', ops: ['WhatsApp', 'Gmail', 'Google Sheets o Excel', 'Shopify', 'Otra'] },
        { q: '¿Cuántas veces al día la hacen?', c: 'Veces al día', ops: ['Menos de 10', 'De 10 a 50', 'Más de 50', 'No lo sé'] },
      ],
      precio: () => [['Un flujo funcionando con tus herramientas', 'a cotizar', 'flujo a cotizar']],
      plazo: 'Incluye manual de uso y 30 días de ajustes. La IA trabaja con la revisión de tu equipo.',
    },
    anuncios: {
      titulo: 'Anuncios', cab: 'Cotiza tus anuncios', msg: 'mis ANUNCIOS', pagina: 'servicios.html#anuncios', etiqueta: 'Precio',
      suma: 'Anuncios: Meta, Google y TikTok',
      va: ['tienda', 'web', 'plan', 'asesor', 'ia'],
      preguntas: [
        { q: '¿Dónde anuncias hoy?', c: 'Anuncio en', ops: ['Meta (Facebook e Instagram)', 'Google', 'TikTok', 'Todavía no anuncio'] },
        { q: '¿Cuánto inviertes al mes en anuncios?', c: 'Inversión al mes', ops: ['Menos de S/ 500', 'De S/ 500 a S/ 2,000', 'Más de S/ 2,000'] },
        { q: '¿Dónde vendes?', c: 'Vendo en', ops: ['Mi tienda o web', 'WhatsApp e Instagram', 'Local físico'] },
      ],
      precio: () => [['Gestión de anuncios', 'a cotizar', 'gestión a cotizar'], ['Revisión de tu cuenta: 3 hallazgos', 'gratis', 'revisión gratis']],
      plazo: 'La revisión gratis llega 48 horas después de que nos das acceso de lectura a tu cuenta.',
    },
  };
  const ELEGIR = [['web', 'Mi página web'], ['tienda', 'Mi tienda Shopify'], ['plan', 'Mi app de Suscripciones'],
    ['asesor', 'Mi asesor digital'], ['ia', 'Un diagnóstico de IA gratis'], ['taller', 'Un taller de IA'],
    ['automatizacion', 'Una automatización con IA'], ['anuncios', 'Mis anuncios']];

  /* ===== Utilidades ===== */
  const raiz = document.documentElement;
  const mov = () => raiz.classList.contains('mov');   // main.js la pone si el visitante no pidió reducir movimiento
  const urlWA = texto => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(texto);
  const SALUDO_WA = 'Hola Pixel, vengo de la web.';
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };
  const svg = (cls, d) => '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + d + '"/></svg>';
  const ICONO_WA = svg('chat-ico-wa', 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z');
  const ICONO_X = svg('chat-ico-x', 'M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z');
  const ICONO_ENVIAR = svg('chat-ico-enviar', 'M2.01 21 23 12 2.01 3 2 10l15 2-15 2z');

  // Ruta sin .html ni barra final: '/', '/servicios', '/suscripciones'… (Vercel sirve las dos formas).
  const ruta = p => p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/';
  const aqui = ruta(location.pathname);
  // En la página de un producto, el chat ofrece primero ese producto.
  const DESTACADO = { '/suscripciones': 'plan', '/asesor-digital': 'asesor' }[aqui];

  // #chat abre el chat; #cotiza, la lista para elegir; #cotiza-<producto>, ese producto.
  // Devuelve undefined si el ancla no es del chat, null para #chat, '' para elegir o la clave del producto.
  const RE_HASH = /^#(?:chat|cotiza(?:-(plan|suscripciones|asesor|tienda|web|ia|taller|automatizacion|anuncios))?)$/;
  const modoDeHash = h => {
    const m = h.match(RE_HASH);
    if (!m) return undefined;
    if (h === '#chat') return null;
    return m[1] === 'suscripciones' ? 'plan' : (m[1] || '');
  };

  function iniciar() {
    /* ===== Ventana del chat ===== */
    const panel = el('div', 'chat');
    panel.id = 'chat-pixel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'chat-pixel-titulo');
    panel.setAttribute('data-lenis-prevent', '');   // la rueda mueve el chat, no la página de atrás
    panel.innerHTML =
      '<div class="chat__fondo" data-chat-cerrar></div>' +
      '<div class="chat__ventana">' +
        '<div class="chat__cab">' +
          '<span class="chat__avatar" aria-hidden="true">P<i>.</i></span>' +
          '<div class="chat__quien">' +
            '<p class="chat__nombre" id="chat-pixel-titulo">Pixel</p>' +
            '<p class="chat__estado">' + ICONO_WA + '<span>Te respondemos por WhatsApp en menos de 24 horas</span></p>' +
          '</div>' +
          '<button type="button" class="chat__x" data-chat-cerrar aria-label="Cerrar el chat">' + ICONO_X + '</button>' +
        '</div>' +
        '<div class="chat__log" role="log" aria-live="polite"></div>' +
        '<div class="chat__escribe">' +
          '<textarea rows="1" maxlength="1000" placeholder="Escribe tu mensaje" aria-label="Escribe tu mensaje"></textarea>' +
          '<a class="chat__enviar" target="_blank" rel="noopener noreferrer" aria-label="Enviar por WhatsApp">' + ICONO_ENVIAR + '</a>' +
        '</div>' +
        '<p class="chat__pie">Tu mensaje se abre en WhatsApp, listo para enviar.</p>' +
      '</div>';
    document.body.appendChild(panel);
    const log = panel.querySelector('.chat__log');
    const area = panel.querySelector('textarea');
    const enviar = panel.querySelector('.chat__enviar');

    /* ===== Botones que abren el chat ===== */
    const lanzadores = [];
    const prepararLanzador = (a, conIcono) => {
      a.setAttribute('href', '#chat');
      a.removeAttribute('target');
      a.removeAttribute('rel');
      a.setAttribute('role', 'button');
      a.setAttribute('aria-controls', panel.id);
      a.setAttribute('aria-expanded', 'false');
      a.setAttribute('aria-label', 'Abrir el chat de WhatsApp de Pixel');
      if (conIcono) a.innerHTML = ICONO_WA + ICONO_X;
      // Como botón, también responde a la barra espaciadora.
      a.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); a.click(); } });
      lanzadores.push(a);
    };
    let flotante = document.querySelector('.whatsapp-float');
    if (!flotante) {
      flotante = el('a', 'whatsapp-float');
      document.body.appendChild(flotante);
    }
    prepararLanzador(flotante, true);
    document.querySelectorAll('.barra-cot__wa').forEach(a => prepararLanzador(a, false));

    /* ===== Conversación ===== */
    let foco = null;   // lo que recibe el foco al terminar cada paso: la primera opción o el botón de enviar
    let ver = null;    // desde dónde mostrar lo nuevo, si no es tu mensaje (la cotización, desde su título)

    const marcarNuevo = n => {
      if (!mov()) return;
      n.classList.add('chat__nuevo');
      n.addEventListener('animationend', () => n.classList.remove('chat__nuevo'), { once: true });
    };

    const burbuja = (quien, texto) => {
      const b = el('div', 'chat__msj chat__msj--' + quien, texto);
      log.appendChild(b);
      marcarNuevo(b);
      return b;
    };

    // Baja hasta lo nuevo: si cabe, hasta el final; si es largo (la cotización), desde su primera línea.
    const mostrar = desde => {
      requestAnimationFrame(() => {
        const max = log.scrollHeight - log.clientHeight;
        const y = desde ? Math.min(max, desde.offsetTop - 12) : max;
        log.scrollTo({ top: Math.max(0, y), behavior: mov() ? 'smooth' : 'auto' });
        if (foco && foco.isConnected) foco.focus({ preventScroll: true });
      });
    };

    // Opciones para tocar. Al elegir una, se vuelve tu mensaje y sigue la conversación.
    const opciones = lista => {
      const fila = el('div', 'chat__ops');
      lista.forEach(([texto, accion]) => {
        const b = el('button', 'chat__op', texto);
        b.type = 'button';
        b.addEventListener('click', () => {
          fila.remove();
          const tuyo = burbuja('tu', texto);
          foco = null;
          ver = null;
          accion();
          mostrar(ver || tuyo);
        });
        fila.appendChild(b);
      });
      log.appendChild(fila);
      marcarNuevo(fila);
      foco = fila.firstElementChild;
    };

    const elegir = () => {
      burbuja('pixel', '¿Qué quieres cotizar?');
      opciones(ELEGIR.map(([k, t]) => [t, () => cotizar(k)]));
    };

    const saludo = () => {
      burbuja('pixel', 'Hola, somos Pixel. ¿En qué te ayudamos?');
      burbuja('pixel', 'Escríbenos abajo o elige una opción.');
      const ops = [];
      if (DESTACADO) ops.push(['Cotizar ' + ELEGIR.find(e => e[0] === DESTACADO)[1].replace(/^Mi /, 'mi '), () => cotizar(DESTACADO)]);
      ops.push([DESTACADO ? 'Cotizar otra cosa' : 'Cotizar en un minuto', elegir],
        ['Boceto gratis de mi web', () => cotizar('web')],
        ['Diagnóstico de IA gratis', () => cotizar('ia')],
        ['Revisión gratis de mis anuncios', () => cotizar('anuncios')]);
      opciones(ops);
    };

    // Tres o cuatro preguntas, una por mensaje, con sus respuestas para tocar.
    const cotizar = prod => {
      const P = PRODUCTOS[prod], r = [], total = P.preguntas.length;
      const preguntar = i => {
        const Q = P.preguntas[i];
        const b = burbuja('pixel');
        b.append(el('span', 'chat__paso', (i + 1) + ' de ' + total), document.createTextNode(Q.q));
        opciones(Q.ops.map(o => [o, () => {
          r[i] = o;
          if (i + 1 < total) preguntar(i + 1); else cotizacion(prod, r.slice());
        }]));
      };
      preguntar(0);
    };

    // La cotización: precio publicado, plazo, lo que conviene sumar y el mensaje armado para WhatsApp.
    const cotizacion = (prod, r) => {
      const P = PRODUCTOS[prod];
      const sinShopify = P.shopify && r[0] !== 'Sí';
      const marcar = P.marca ? P.marca(r) : (sinShopify ? 'tienda' : null);   // la app necesita Shopify: la tienda va sí o sí
      const aviso = P.aviso ? P.aviso(r) : (sinShopify ? 'La app se instala sobre Shopify: te cotizamos también la tienda.' : null);

      // Corta para que en el celular se vea entera hasta «Enviar por WhatsApp»: las respuestas ya están arriba.
      const tarjeta = el('div', 'chat__msj chat__msj--pixel chat__cot');
      tarjeta.appendChild(el('p', 'chat__cot-tit', 'Tu cotización: ' + P.titulo));
      const filas = el('dl', 'chat__cot-filas');
      P.precio(r).forEach(([etiqueta, monto]) => {
        const f = el('div', monto === 'gratis' ? 'es-gratis' : null);
        f.append(el('dt', null, etiqueta), el('dd', null, monto));
        filas.appendChild(f);
      });
      tarjeta.append(filas, el('p', 'chat__cot-nota', P.plazo + (P.gratis ? '' : ' No incluye el 8% del recibo por honorarios.')));
      if (aviso) tarjeta.appendChild(el('p', 'chat__cot-aviso', aviso));

      const suma = el('fieldset', 'chat__suma');
      suma.appendChild(el('legend', null, 'Súmale a tu cotización'));
      P.va.forEach(k => {
        const lab = el('label'), inp = el('input');
        inp.type = 'checkbox';
        inp.value = k;
        inp.checked = k === marcar;
        lab.title = PRODUCTOS[k].suma;
        lab.append(inp, el('span', null, PRODUCTOS[k].titulo + (PRODUCTOS[k].gratis ? ' gratis' : '')));
        suma.appendChild(lab);
      });

      const wa = el('a', 'chat__cta');
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      wa.innerHTML = ICONO_WA + '<span>Enviar por WhatsApp</span>';
      const mensaje = () => {
        const lineas = [P.pide || 'Hola Pixel, quiero cotizar ' + P.msg + '.'];
        P.preguntas.forEach((Q, i) => lineas.push('· ' + Q.c + ': ' + r[i]));
        lineas.push((P.etiqueta || 'Precio publicado') + ': ' + P.precio(r).map(f => f[2]).join(' + ') + '.');
        const extra = [...suma.querySelectorAll('input:checked')].map(x => PRODUCTOS[x.value].titulo);
        if (extra.length) lineas.push('También quiero cotizar: ' + extra.join(' y ') + '.');
        return lineas.join('\n');
      };
      const actualizar = () => { wa.href = urlWA(mensaje()); };
      suma.addEventListener('change', actualizar);
      actualizar();
      // Píxel de Meta: la cotización enviada cuenta como Lead (el clic también suma el Contact de WhatsApp).
      wa.addEventListener('click', () => window.pixelLead && window.pixelLead({ content_name: 'Cotizador', content_category: P.titulo }));
      tarjeta.append(suma, wa);

      // «Ver cómo funciona» lleva a la página del producto; si ya estás en ella, no se muestra.
      const destino = new URL(P.pagina, location.href);
      if (ruta(destino.pathname) !== aqui || destino.hash) {
        const mas = el('a', 'chat__mas', 'Ver cómo funciona');
        mas.href = P.pagina;
        mas.addEventListener('click', () => cerrar(false));
        tarjeta.appendChild(mas);
      }
      log.appendChild(tarjeta);
      marcarNuevo(tarjeta);
      opciones([['Cambiar respuestas', () => cotizar(prod)], ['Cotizar otra cosa', elegir]]);
      foco = wa;
      ver = tarjeta;
    };

    /* ===== Escribir y enviar ===== */
    const ajustar = () => { area.style.height = 'auto'; area.style.height = Math.min(area.scrollHeight, 120) + 'px'; };
    const prepararEnvio = () => { enviar.href = urlWA(area.value.trim() || SALUDO_WA); };
    area.addEventListener('input', () => { ajustar(); prepararEnvio(); });
    // Enter envía; Shift + Enter hace otra línea.
    area.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
      e.preventDefault();
      if (area.value.trim()) enviar.click();
    });
    enviar.addEventListener('click', () => {
      prepararEnvio();   // el enlace sale con lo escrito en este momento
      const tuyo = burbuja('tu', area.value.trim() || SALUDO_WA);
      burbuja('pixel', 'Listo: tu mensaje se abrió en WhatsApp. Si no lo ves, escríbenos al +51 975 200 420.');
      foco = null;
      mostrar(tuyo);
      // Se limpia cuando el clic ya abrió WhatsApp con el texto.
      setTimeout(() => { area.value = ''; ajustar(); prepararEnvio(); }, 0);
    });
    prepararEnvio();

    /* ===== Abrir y cerrar ===== */
    let disparador = null, contado = false;

    const abrir = (modo, quien) => {
      if (quien) disparador = quien;
      panel.hidden = false;
      raiz.classList.add('chat-abierto');
      lanzadores.forEach(a => a.setAttribute('aria-expanded', 'true'));
      quitarInvitacion();
      visto();
      // Un botón de cotizar empieza de nuevo: las opciones que quedaron sin responder ya no valen.
      if (modo != null) log.querySelectorAll('.chat__ops').forEach(f => f.remove());
      const n = log.children.length;
      if (modo == null) {
        if (!n) saludo();
      } else {
        if (!n) burbuja('pixel', 'Hola, somos Pixel.');
        const P = PRODUCTOS[modo];
        if (P) { burbuja('pixel', P.cab + ' en un minuto: son ' + (P.preguntas.length === 4 ? 'cuatro' : 'tres') + ' preguntas.'); cotizar(modo); }
        else elegir();
      }
      if (!foco || !foco.isConnected) foco = panel.querySelector('.chat__x');
      mostrar(log.children[n] || null);
      // Píxel de Meta: cuántos abren el chat, para compararlo con los que envían.
      if (!contado && window.fbq) { contado = true; window.fbq('trackCustom', 'AbrirChat', { content_category: aqui }); }
    };

    const cerrar = (devolverFoco = true) => {
      if (panel.hidden) return;
      panel.hidden = true;
      raiz.classList.remove('chat-abierto');
      lanzadores.forEach(a => a.setAttribute('aria-expanded', 'false'));
      if (modoDeHash(location.hash) !== undefined) history.replaceState(null, '', location.pathname + location.search);
      if (devolverFoco) {
        const volver = disparador && disparador.isConnected && disparador.getClientRects().length ? disparador : flotante;
        volver.focus({ preventScroll: true });
      }
      disparador = null;
    };

    document.addEventListener('click', e => {
      const t = e.target.closest('[data-cotiza], [data-chat-cerrar], a[href]');
      if (!t) return;
      if (t.hasAttribute('data-chat-cerrar')) { cerrar(); return; }
      if (t.hasAttribute('data-cotiza')) { e.preventDefault(); abrir(t.dataset.cotiza, t); return; }
      if (lanzadores.includes(t)) { e.preventDefault(); if (panel.hidden) abrir(null, t); else cerrar(); return; }
      if (panel.contains(t) || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || t.target === '_blank') return;
      // Enlaces al chat o al cotizador del inicio (index.html#cotiza-tienda): se abre aquí mismo.
      let u;
      try { u = new URL(t.getAttribute('href'), location.href); } catch (err) { return; }
      if (u.origin !== location.origin) return;
      const p = ruta(u.pathname);
      if (p !== '/' && p !== aqui) return;
      const modo = modoDeHash(u.hash);
      if (modo === undefined) return;
      e.preventDefault();
      abrir(modo, t);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) cerrar(); });

    const porHash = () => { const m = modoDeHash(location.hash); if (m !== undefined) abrir(m); };
    window.addEventListener('hashchange', porHash);

    /* ===== Invitación: solo en escritorio y una vez por visita ===== */
    let invitacion = null, reloj = 0;
    // Quien ya abrió el chat o ya vio la invitación no la vuelve a ver en esta visita.
    function visto() { try { sessionStorage.setItem('chat-invitacion', '1'); } catch (e) { /* sin almacenamiento */ } }
    function quitarInvitacion() {
      clearTimeout(reloj);
      if (invitacion) { invitacion.remove(); invitacion = null; }
    }
    try {
      if (!sessionStorage.getItem('chat-invitacion') && window.matchMedia('(min-width: 768px)').matches) {
        reloj = setTimeout(() => {
          if (!panel.hidden || !flotante.getClientRects().length) return;
          visto();
          invitacion = el('div', 'chat-invitacion');
          invitacion.setAttribute('role', 'status');
          const ir = el('button', 'chat-invitacion__ir', 'Hola, ¿te ayudamos a cotizar? Escríbenos por aquí.');
          ir.type = 'button';
          ir.addEventListener('click', () => abrir(null, flotante));
          const x = el('button', 'chat-invitacion__x');
          x.type = 'button';
          x.setAttribute('aria-label', 'Cerrar el aviso');
          x.innerHTML = ICONO_X;
          x.addEventListener('click', quitarInvitacion);
          invitacion.append(ir, x);
          document.body.appendChild(invitacion);
          marcarNuevo(invitacion);
        }, 9000);
      }
    } catch (e) { /* almacenamiento bloqueado: sin invitación */ }

    porHash();
  }

  // Después de main.js (que también espera a DOMContentLoaded), para saber si hay movimiento.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
