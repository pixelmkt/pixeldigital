/* guias.js: registro de las guías, descarga y textos para copiar.

   Los datos de quien se registra salen de su navegador directo a Formspree, el mismo servicio del
   formulario de contacto, y llegan como correo a Pixel. Aquí no se guardan: ni en la web, ni en el
   repo, ni en el navegador de la persona.

   Para una guía nueva no se toca este archivo: cambian los data-* del formulario
   (data-guia, data-pdf y los textos que acepta la persona) y los textos de su página.

   Hay dos casillas: la primera es para recibir la guía; la segunda, opcional, para que Pixel
   escriba sobre sus servicios. Sin la segunda, la guía se entrega igual. */
(function () {
  'use strict';

  var AVISO = 'https://formspree.io/f/mdklbdky';
  var WA = 'https://wa.me/51975200420?text=';
  var ESPERA = 6000;      // corte de cada intento de envío
  var PACIENCIA = 2500;   // lo máximo que la persona espera antes de recibir su guía

  /* ========== De dónde llega la visita ==========
     El utm del enlace o la red desde la que entró. Se recuerda solo mientras dura la pestaña, para
     no perderlo al pasar de guias.html a la página de la guía. */
  function origen() {
    var clave = 'guias-origen', o = '';
    try { o = sessionStorage.getItem(clave) || ''; } catch (e) { /* almacenamiento bloqueado */ }
    var q = new URLSearchParams(location.search);
    var utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
      .map(function (k) { return q.get(k); }).filter(Boolean).join(' / ');
    if (utm) o = utm;
    if (!o) {
      var ua = navigator.userAgent || '';
      try {
        var host = document.referrer ? new URL(document.referrer).hostname : '';
        if (host && host !== location.hostname) o = host;
      } catch (e) { /* referente raro */ }
      if (!o) o = /Instagram/i.test(ua) ? 'Instagram' : /FBAN|FBAV/i.test(ua) ? 'Facebook' : /LinkedInApp/i.test(ua) ? 'LinkedIn' : 'Directo';
    }
    o = o.slice(0, 160);
    try { sessionStorage.setItem(clave, o); } catch (e) { /* almacenamiento bloqueado */ }
    return o;
  }
  var ORIGEN = origen();

  /* ========== WhatsApp ==========
     9 dígitos que empiezan con 9 son un celular de Perú. Otro país: con + y su código. */
  function normalizaWa(valor) {
    var s = String(valor || '').trim();
    var conCodigo = /^(\+|00)/.test(s);
    var d = s.replace(/\D/g, '');
    if (conCodigo) d = d.replace(/^00/, '');
    if (!conCodigo && /^9\d{8}$/.test(d)) return '+51' + d;
    if (/^519\d{8}$/.test(d)) return '+' + d;
    if (conCodigo && !/^51/.test(d) && d.length >= 8 && d.length <= 15) return '+' + d;
    return '';
  }

  /* ========== Aviso a Pixel ==========
     Único lugar que conoce el servicio de correo: si un día se cambia por otro, se cambia aquí.
     Devuelve una promesa que falla si el correo no salió. */
  function avisar(datos) {
    function intento(n) {
      var cuerpo = new FormData();
      Object.keys(datos).forEach(function (k) { cuerpo.append(k, datos[k]); });
      var corte = 'AbortController' in window ? new AbortController() : null;
      var reloj = setTimeout(function () { if (corte) corte.abort(); }, ESPERA);
      var opciones = { method: 'POST', body: cuerpo, headers: { 'Accept': 'application/json' }, keepalive: true };
      if (corte) opciones.signal = corte.signal;
      return fetch(AVISO, opciones).then(function (r) {
        clearTimeout(reloj);
        if (r.ok) return true;
        var err = new Error('aviso ' + r.status);
        err.definitivo = r.status < 500 && r.status !== 429;
        throw err;
      }).catch(function (err) {
        clearTimeout(reloj);
        if (n < 1 && !err.definitivo) return intento(n + 1);
        throw err;
      });
    }
    return intento(0);
  }

  /* ========== Registro y gracias ========== */
  var form = document.getElementById('registro-guia');
  if (form) iniciarRegistro(form);

  function iniciarRegistro(form) {
    var caja = document.getElementById('registro');
    var alta = document.getElementById('registro-alta');
    var gracias = document.getElementById('gracias');
    var boton = form.querySelector('button[type="submit"]');
    var textoBoton = boton.textContent;
    var guia = form.getAttribute('data-guia');
    var pdf = new URL(form.getAttribute('data-pdf'), location.href).href;
    var enApp = /Instagram|FBAN|FBAV|LinkedInApp|musical_ly|BytedanceWebview/i.test(navigator.userAgent || '');

    if (window.fbq) fbq('track', 'ViewContent', { content_name: guia, content_category: 'Guía' });

    /* Enlaces con ancla al registro: además de bajar, dejan el cursor en el primer campo (solo con teclado y mouse). */
    var fino = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.querySelectorAll('a[href="#registro"]').forEach(function (a) {
      a.addEventListener('click', function () {
        if (fino && !alta.hidden) setTimeout(function () { form.elements['Nombre'].focus({ preventScroll: true }); }, 700);
      });
    });

    /* En el celular, el botón flotante de WhatsApp se aparta mientras el registro está en pantalla. */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (vistos) {
        document.body.classList.toggle('registro-a-la-vista', vistos[vistos.length - 1].isIntersecting);
      }, { rootMargin: '0px 0px -12% 0px' }).observe(caja);
    }

    var reglas = [
      { campo: 'Nombre', error: 'e-nombre', revisa: function (v) { return v ? '' : 'Escribe tu nombre.'; } },
      { campo: 'WhatsApp', error: 'e-whatsapp', revisa: function (v) {
        if (!v) return 'Escribe tu número de WhatsApp.';
        return normalizaWa(v) ? '' : 'Escribe los 9 dígitos de tu celular, por ejemplo 987 654 321. Si no es de Perú, empieza con + y el código de tu país.';
      } },
      { campo: 'Marca', error: 'e-marca', revisa: function (v) { return v ? '' : 'Escribe tu web, tu Instagram o el nombre de tu negocio.'; } },
      { campo: 'Paga anuncios en Meta', error: 'e-anuncios', revisa: function (v) { return v ? '' : 'Elige una opción.'; } },
      { campo: 'Acepta mensajes', error: 'e-acepta', revisa: function (v) { return v ? '' : 'Para descargar la guía, marca esta casilla.'; } }
    ];

    function valor(campo) {
      var el = form.elements[campo];
      if (!el) return '';
      if (el.type === 'checkbox') return el.checked ? 'Sí' : '';
      return String(el.value || '').trim();
    }
    function primero(campo) {
      var el = form.elements[campo];
      return el && el.length && !el.tagName ? el[0] : el;
    }
    function pinta(regla) {
      var msg = regla.revisa(valor(regla.campo));
      var el = form.elements[regla.campo];
      document.getElementById(regla.error).textContent = msg;
      if (el && el.tagName) {
        if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      } else {
        var grupo = primero(regla.campo).closest('.opciones');
        if (msg) grupo.setAttribute('data-mal', '1'); else grupo.removeAttribute('data-mal');
      }
      return msg;
    }

    /* El error se borra apenas se corrige; no aparece mientras la persona todavía escribe por primera vez. */
    reglas.forEach(function (regla) {
      var quita = function () { if (document.getElementById(regla.error).textContent) pinta(regla); };
      var el = form.elements[regla.campo];
      (el.tagName ? [el] : Array.prototype.slice.call(el)).forEach(function (c) {
        c.addEventListener('input', quita);
        c.addEventListener('change', quita);
      });
    });

    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (boton.disabled) return;
      var malos = reglas.filter(function (r) { return pinta(r); });
      if (malos.length) { primero(malos[0].campo).focus(); return; }

      var nombre = valor('Nombre'), marca = valor('Marca'), paga = valor('Paga anuncios en Meta');
      var servicios = !!valor('Acepta servicios');
      var registro = {
        'subject': '[Pixel lead] Guía' + (servicios ? ' y servicios' : '') + ': ' + guia + ' (' + marca.slice(0, 80) + ')',
        'Guía': guia,
        'Nombre': nombre,
        'WhatsApp': normalizaWa(valor('WhatsApp')),
        'Marca': marca,
        'Paga anuncios en Meta': paga,
        'Escribirle sobre servicios': servicios ? 'Sí' : 'No',
        'Origen': ORIGEN,
        'Fecha (Lima)': new Date().toLocaleString('es-PE', { timeZone: 'America/Lima', dateStyle: 'medium', timeStyle: 'short' }),
        /* Solo lo que la persona marcó, con las mismas palabras que leyó. */
        'Aceptó': form.getAttribute('data-acepta') + (servicios ? ' ' + form.getAttribute('data-acepta-servicios') : '') +
          ' (' + form.getAttribute('data-aviso') + ')',
        'Registro': Math.random().toString(36).slice(2, 8)
      };

      boton.disabled = true;
      boton.textContent = 'Preparando tu guía…';

      /* Casilla trampa llena: es un robot. Ve la página de gracias, pero no se avisa ni se mide nada. */
      var robot = !!valor('_gotcha');
      var aviso = robot ? Promise.resolve(false) : avisar(registro);
      var estado = aviso.then(function (ok) {
        if (ok && window.fbq) fbq('track', 'Lead', { content_name: guia, content_category: 'Guía' });
        return 'ok';
      }, function () { return 'falla'; });

      /* La guía se entrega siempre, aunque el aviso tarde o falle. */
      var paciencia = new Promise(function (r) { setTimeout(function () { r('tarda'); }, PACIENCIA); });
      Promise.race([estado, paciencia]).then(function () {
        mostrarGracias({ nombre: nombre, marca: marca, paga: paga });
        estado.then(function (r) { if (r === 'falla') mostrarFalla(); });
      });
    });

    function mostrarGracias(p) {
      var corto = (p.nombre || '').split(/\s+/)[0].slice(0, 24);
      document.getElementById('gracias-t').textContent = corto ? 'Listo, ' + corto + '. Aquí está tu guía.' : 'Aquí está tu guía.';

      var abrir = document.getElementById('gracias-pdf');
      abrir.href = pdf;
      if (enApp) {
        abrir.removeAttribute('download');
        document.getElementById('gracias-app').hidden = false;
      }
      var mensaje = 'Hola, ' + (p.nombre ? 'soy ' + p.nombre + (p.marca ? ', de ' + p.marca : '') + '. D' : 'd') +
        'escargué la guía «' + guia + '». La guardo aquí: ' + pdf;
      document.getElementById('gracias-wa').href = WA + encodeURIComponent(mensaje);

      /* El siguiente paso depende de si ya paga anuncios. Sin respuesta (enlace abierto en otro navegador), los dos. */
      document.querySelectorAll('[data-sigue]').forEach(function (b) {
        b.hidden = !!p.paga && b.getAttribute('data-sigue') !== (p.paga === 'Sí' ? 'anuncios' : 'ia');
      });

      alta.hidden = true;
      gracias.hidden = false;
      boton.disabled = false;
      boton.textContent = textoBoton;

      /* Si abre esta página en otro navegador desde el menú de Instagram, llega directo a su guía. */
      try {
        var u = new URL(location.href);
        u.searchParams.set('listo', '1'); u.hash = '';
        history.replaceState(null, '', u);
      } catch (e) { /* sin historial */ }

      if (window.ScrollTrigger) ScrollTrigger.refresh();
      caja.scrollIntoView({ block: 'start' });
      document.getElementById('gracias-t').focus({ preventScroll: true });
    }

    function mostrarFalla() {
      document.getElementById('gracias-falla').hidden = false;
    }

    if (new URLSearchParams(location.search).get('listo') === '1') mostrarGracias({});
  }

  /* ========== Textos para copiar (plantillas-whatsapp.html) ========== */
  var anuncio = document.getElementById('copiado');
  function copiar(texto) {
    function alaAntigua() {
      var t = document.createElement('textarea');
      t.value = texto; t.setAttribute('readonly', '');
      t.style.position = 'fixed'; t.style.top = '0'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); t.setSelectionRange(0, texto.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(t);
      return ok ? Promise.resolve() : Promise.reject(new Error('sin permiso'));
    }
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto).catch(alaAntigua);
    return alaAntigua();
  }

  document.querySelectorAll('.copiar').forEach(function (b) {
    var etiqueta = b.textContent, reloj;
    b.addEventListener('click', function () {
      var fuente = document.getElementById(b.getAttribute('data-copia'));
      var texto = fuente.innerText.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
      copiar(texto).then(function () {
        b.textContent = 'Copiado'; b.classList.add('listo');
        if (anuncio) anuncio.textContent = 'Texto copiado.';
      }, function () {
        /* Sin permiso para copiar: queda seleccionado para copiarlo a mano. */
        var r = document.createRange(); r.selectNodeContents(fuente);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
        b.textContent = 'Seleccionado';
        if (anuncio) anuncio.textContent = 'Tu navegador no deja copiar solo. El texto quedó seleccionado.';
      });
      clearTimeout(reloj);
      reloj = setTimeout(function () {
        b.textContent = etiqueta; b.classList.remove('listo');
        if (anuncio) anuncio.textContent = '';
      }, 2200);
    });
  });

  var marca = document.getElementById('tu-marca');
  if (marca) {
    var huecos = document.querySelectorAll('[data-hueco="marca"]');
    marca.addEventListener('input', function () {
      var v = marca.value.trim();
      huecos.forEach(function (h) {
        h.textContent = v || '[tu marca]';
        h.classList.toggle('lleno', !!v);
      });
    });
  }
})();
