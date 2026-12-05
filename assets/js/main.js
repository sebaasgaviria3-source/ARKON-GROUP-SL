/* ==========================================================================
   ARKON group SL — Comportamiento de la web
   Vanilla JS, sin dependencias. Cada bloque se activa solo si su HTML existe,
   así el mismo archivo sirve para index.html, proyecto.html y páginas legales.
   ========================================================================== */
(function () {
  "use strict";

  /* Datos de contacto: cambiar aquí si cambian */
  var CONTACTO = {
    whatsapp: "34698687879",
    email: "Loropassos82@gmail.com"
  };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';

  /* Escapa texto antes de insertarlo como HTML */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* <img> responsive para una foto del catálogo */
  function imagen(nombre, sizes, extra) {
    var d = (window.ARKON && ARKON.IMAGENES[nombre]) || { w: 640, h: 480, alt: "" };
    return '<img src="assets/img/' + nombre + '-640.webp" srcset="assets/img/' + nombre + '-640.webp 640w, assets/img/' + nombre +
      '-1400.webp 1400w" sizes="' + sizes + '" width="' + d.w + '" height="' + d.h + '" alt="' + esc(d.alt) + '" ' + (extra || 'loading="lazy" decoding="async"') + ">";
  }

  /* ---------- Cabecera: fondo sólido al hacer scroll -------------------- */
  var cabecera = $(".cabecera");
  if (cabecera && !cabecera.classList.contains("fija")) {
    var alScroll = function () { cabecera.classList.toggle("solida", window.scrollY > 40); };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
  }

  /* ---------- Menú móvil ------------------------------------------------ */
  var botonMenu = $(".menu-boton");
  var menu = $("#menu-movil");
  if (botonMenu && menu) {
    var cerrarMenu = function (devolverFoco) {
      document.body.classList.remove("menu-abierto");
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.setAttribute("aria-label", "Abrir menú");
      menu.setAttribute("inert", "");
      if (devolverFoco) botonMenu.focus();
    };
    menu.setAttribute("inert", "");
    botonMenu.addEventListener("click", function () {
      var abierto = document.body.classList.toggle("menu-abierto");
      botonMenu.setAttribute("aria-expanded", String(abierto));
      botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
      if (abierto) { menu.removeAttribute("inert"); var p = $("a", menu); if (p) p.focus(); }
      else { menu.setAttribute("inert", ""); }
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { cerrarMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-abierto")) cerrarMenu(true);
    });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1024) cerrarMenu(false); });
  }

  /* ---------- Enlace activo del menú según la sección visible ---------- */
  var enlacesNav = $$(".nav__enlace[href^='#']");
  if (enlacesNav.length && "IntersectionObserver" in window) {
    var porId = {};
    enlacesNav.forEach(function (a) { porId[a.getAttribute("href").slice(1)] = a; });
    var obsNav = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting && porId[en.target.id]) {
          enlacesNav.forEach(function (a) { a.removeAttribute("aria-current"); });
          porId[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(porId).forEach(function (id) { var s = document.getElementById(id); if (s) obsNav.observe(s); });
  }

  /* ---------- Aparición suave al hacer scroll --------------------------- */
  function observarRevelado(elementos) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elementos.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    elementos.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Portada: rejilla de proyectos + filtros ------------------- */
  var rejilla = $("#rejilla-proyectos");
  if (rejilla && window.ARKON) {
    rejilla.innerHTML = ARKON.PROYECTOS.map(function (p) {
      return '<a class="proyecto revelar" href="proyecto.html?id=' + p.id + '" data-categoria="' + p.categoria + '">' +
        imagen(p.portada, "(min-width:1280px) 300px, (min-width:1024px) 33vw, (min-width:600px) 50vw, 100vw") +
        '<span class="proyecto__categoria">' + esc(ARKON.CATEGORIAS[p.categoria]) + "</span>" +
        '<span class="proyecto__info"><span class="proyecto__titulo">' + esc(p.titulo) + "</span><br>" +
        '<span class="proyecto__ver">Ver proyecto ' + FLECHA + "</span></span></a>";
    }).join("");

    var botonesFiltro = $$(".filtro");
    var aviso = $("#proyectos-vacio");
    var estado = $("#proyectos-estado");
    botonesFiltro.forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.getAttribute("data-filtro");
        botonesFiltro.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        rejilla.classList.toggle("sin-filtro", cat === "todos");
        var visibles = 0;
        $$(".proyecto", rejilla).forEach(function (card) {
          var ok = cat === "todos" || card.getAttribute("data-categoria") === cat;
          card.hidden = !ok;
          if (ok) { visibles++; card.classList.add("visible"); }
        });
        if (aviso) aviso.hidden = visibles > 0;
        if (estado) estado.textContent = visibles + (visibles === 1 ? " proyecto" : " proyectos") + " en " + b.textContent.trim();
      });
    });
  }

  /* ---------- Carrusel de obras ----------------------------------------- */
  $$("[data-carrusel]").forEach(function (c) {
    var pista = $(".carrusel__pista", c);
    var prev = $("[data-prev]", c);
    var next = $("[data-next]", c);
    if (!pista || !prev || !next) return;
    var paso = function () { var it = $(".carrusel__item", pista); return it ? it.getBoundingClientRect().width + 20 : pista.clientWidth; };
    var actualizar = function () {
      prev.disabled = pista.scrollLeft <= 4;
      next.disabled = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4;
    };
    prev.addEventListener("click", function () { pista.scrollBy({ left: -paso(), behavior: reduceMotion ? "auto" : "smooth" }); });
    next.addEventListener("click", function () { pista.scrollBy({ left: paso(), behavior: reduceMotion ? "auto" : "smooth" }); });
    pista.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    actualizar();
  });

  /* ---------- Mapa: se carga solo cuando el usuario lo pide -------------
     Así la web no instala cookies de terceros sin consentimiento. */
  var botonMapa = $("#cargar-mapa");
  if (botonMapa) {
    botonMapa.addEventListener("click", function () {
      var cont = botonMapa.closest(".mapa");
      var iframe = document.createElement("iframe");
      iframe.src = cont.getAttribute("data-src");
      iframe.title = "Mapa de la zona de trabajo de ARKON group SL";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      cont.innerHTML = "";
      cont.appendChild(iframe);
    });
  }

  /* ---------- Formulario de contacto ------------------------------------
     Web estática: el mensaje se envía por WhatsApp o por email con los datos
     ya redactados. Para recibirlo sin salir de la web, conectar el atributo
     action del formulario a un servicio de formularios o a un script PHP. */
  var form = $("#formulario-contacto");
  if (form) {
    var estadoForm = $("#formulario-estado");
    var tipoSel = form.elements.tipo;

    /* Preselecciona el tipo de obra si se llega desde la ficha de un proyecto */
    var tipoUrl = new URLSearchParams(location.search).get("tipo");
    if (tipoUrl && tipoSel && $("option[value='" + tipoUrl.replace(/[^a-z-]/g, "") + "']", tipoSel)) tipoSel.value = tipoUrl;

    var reglas = {
      nombre: function (v) { return v.trim().length >= 2 || "Escribe tu nombre."; },
      telefono: function (v) { return /^[+()\d\s-]{9,}$/.test(v.trim()) || "Escribe un teléfono de 9 cifras como mínimo."; },
      email: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Revisa el email: falta la @ o el dominio."; },
      mensaje: function (v) { return v.trim().length >= 10 || "Cuéntanos en unas palabras qué obra quieres hacer."; }
    };

    var validarCampo = function (nombre) {
      var campo = form.elements[nombre];
      var res = reglas[nombre](campo.value);
      var error = document.getElementById("error-" + nombre);
      var ok = res === true;
      campo.setAttribute("aria-invalid", String(!ok));
      if (error) error.textContent = ok ? "" : res;
      return ok;
    };

    Object.keys(reglas).forEach(function (n) {
      form.elements[n].addEventListener("blur", function () { if (this.value) validarCampo(n); });
    });

    var validar = function () {
      var primero = null;
      Object.keys(reglas).forEach(function (n) { if (!validarCampo(n) && !primero) primero = form.elements[n]; });
      var priv = form.elements.privacidad;
      var errPriv = $("#error-privacidad");
      if (!priv.checked) { errPriv.textContent = "Acepta la política de privacidad para enviar la solicitud."; if (!primero) primero = priv; }
      else errPriv.textContent = "";
      if (primero) {
        primero.focus();
        estadoForm.className = "formulario__estado error";
        estadoForm.textContent = "Revisa los campos marcados para enviar la solicitud.";
        return false;
      }
      return true;
    };

    var redactar = function () {
      var f = form.elements;
      var tipo = f.tipo.options[f.tipo.selectedIndex].text;
      return "Hola ARKON, solicito presupuesto.\n\n" +
        "Nombre: " + f.nombre.value.trim() + "\n" +
        "Teléfono: " + f.telefono.value.trim() + "\n" +
        (f.email.value.trim() ? "Email: " + f.email.value.trim() + "\n" : "") +
        "Tipo de obra: " + tipo + "\n" +
        (f.municipio.value.trim() ? "Municipio: " + f.municipio.value.trim() + "\n" : "") +
        "\n" + f.mensaje.value.trim();
    };

    var confirmar = function (canal) {
      estadoForm.className = "formulario__estado";
      estadoForm.textContent = "Mensaje preparado. Se ha abierto " + canal + " con tu solicitud: solo falta pulsar enviar.";
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validar()) return;
      window.open("https://wa.me/" + CONTACTO.whatsapp + "?text=" + encodeURIComponent(redactar()), "_blank", "noopener");
      confirmar("WhatsApp");
    });

    $("#enviar-email").addEventListener("click", function () {
      if (!validar()) return;
      location.href = "mailto:" + CONTACTO.email + "?subject=" + encodeURIComponent("Solicitud de presupuesto · " + form.elements.nombre.value.trim()) +
        "&body=" + encodeURIComponent(redactar());
      confirmar("tu programa de correo");
    });
  }

  /* ---------- Ficha de proyecto (proyecto.html) ------------------------- */
  var ficha = $("#ficha-proyecto");
  if (ficha && window.ARKON) {
    var id = new URLSearchParams(location.search).get("id");
    var lista = ARKON.PROYECTOS;
    var idx = -1;
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) idx = i;

    if (idx === -1) {
      document.title = "Proyecto no encontrado · ARKON group SL";
      $("#ficha-titulo").textContent = "Proyecto no encontrado";
      $("#ficha-resumen").textContent = "El enlace no corresponde a ningún proyecto publicado. Vuelve a la galería para ver todas las obras.";
      $("#ficha-migas-actual").textContent = "No encontrado";
      $("#ficha-cuerpo").innerHTML = '<a class="boton boton--oro" href="index.html#proyectos">Ver todos los proyectos</a>';
    } else {
      var p = lista[idx];
      var cat = ARKON.CATEGORIAS[p.categoria];

      document.title = p.titulo + " · Proyectos · ARKON group SL";
      var meta = $('meta[name="description"]');
      if (meta) meta.setAttribute("content", p.resumen);

      $("#ficha-hero").insertAdjacentHTML("afterbegin", imagen(p.portada, "100vw", 'fetchpriority="high" decoding="async"').replace("-640.webp\" srcset", "-1400.webp\" srcset"));
      $("#ficha-hero img").setAttribute("alt", "");
      $("#ficha-categoria").textContent = cat;
      $("#ficha-titulo").textContent = p.titulo;
      $("#ficha-resumen").textContent = p.resumen;
      $("#ficha-migas-actual").textContent = p.titulo;

      /* Galería */
      var principal = $("#galeria-principal");
      var minis = $("#galeria-miniaturas");
      var contador = $("#galeria-contador");
      var actual = 0;
      var mostrar = function (n) {
        actual = (n + p.galeria.length) % p.galeria.length;
        var nombre = p.galeria[actual];
        var img = $("img", principal);
        img.src = "assets/img/" + nombre + "-1400.webp";
        img.srcset = "assets/img/" + nombre + "-640.webp 640w, assets/img/" + nombre + "-1400.webp 1400w";
        img.alt = ARKON.IMAGENES[nombre].alt;
        contador.textContent = (actual + 1) + " / " + p.galeria.length;
        $$(".miniatura", minis).forEach(function (m, k) { m.setAttribute("aria-current", String(k === actual)); });
      };
      principal.insertAdjacentHTML("afterbegin", imagen(p.galeria[0], "(min-width:1240px) 1160px, 100vw", 'decoding="async"'));
      if (p.galeria.length > 1) {
        minis.innerHTML = p.galeria.map(function (n, k) {
          return '<button type="button" class="miniatura" aria-label="Ver foto ' + (k + 1) + ' de ' + p.galeria.length + '">' +
            '<img src="assets/img/' + n + '-640.webp" alt="" width="96" height="72" loading="lazy"></button>';
        }).join("");
        $$(".miniatura", minis).forEach(function (m, k) { m.addEventListener("click", function () { mostrar(k); }); });
        $("[data-prev]", principal).addEventListener("click", function () { mostrar(actual - 1); });
        $("[data-next]", principal).addEventListener("click", function () { mostrar(actual + 1); });
        principal.addEventListener("keydown", function (e) {
          if (e.key === "ArrowLeft") mostrar(actual - 1);
          if (e.key === "ArrowRight") mostrar(actual + 1);
        });
      } else {
        $$(".control", principal).forEach(function (b) { b.remove(); });
        minis.remove();
      }
      mostrar(0);

      /* Texto y ficha técnica */
      $("#ficha-descripcion").innerHTML = p.descripcion.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
      $("#ficha-trabajos").innerHTML = p.trabajos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
      $("#ficha-dato-categoria").textContent = cat;
      $("#ficha-dato-tipo").textContent = p.tipo;
      $("#ficha-dato-fotos").textContent = p.galeria.length + (p.galeria.length === 1 ? " foto" : " fotos");
      $("#ficha-consultar").href = "index.html?tipo=" + p.categoria + "#contacto";

      /* Proyecto anterior / siguiente */
      var ant = lista[(idx - 1 + lista.length) % lista.length];
      var sig = lista[(idx + 1) % lista.length];
      $("#ficha-navegacion").innerHTML =
        '<a href="proyecto.html?id=' + ant.id + '"><span>Proyecto anterior</span><strong>' + esc(ant.titulo) + "</strong></a>" +
        '<a href="proyecto.html?id=' + sig.id + '"><span>Proyecto siguiente</span><strong>' + esc(sig.titulo) + "</strong></a>";
    }
  }

  /* ---------- Año actual en el pie ------------------------------------- */
  $$("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Al final, para incluir también los elementos generados por JS */
  observarRevelado($$(".revelar"));
})();
