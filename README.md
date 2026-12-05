# ARKON group SL — Web corporativa

Web estática (HTML, CSS y JavaScript puros, sin compilación) de ARKON group SL, empresa de construcción y reformas en Madrid, Vigo y alrededores.

## Estructura

```
index.html            Portada: inicio, servicios, proyectos, proceso, nosotros, contacto
proyecto.html         Ficha de cada obra (proyecto.html?id=...)
aviso-legal.html      Aviso legal (LSSI-CE)
privacidad.html       Política de privacidad (RGPD)
cookies.html          Política de cookies
assets/css/styles.css Estilos (tokens de marca al principio del archivo)
assets/js/proyectos.js  Catálogo de proyectos: AQUÍ se añaden y editan obras
assets/js/main.js     Menú, filtros, carrusel, galería, formulario, mapa
assets/img/           Fotos optimizadas (WebP), logo y favicons
assets/fonts/         Cinzel, Montserrat y Cormorant (autoalojadas, sin cookies)
robots.txt, sitemap.xml, .htaccess
_material-cliente/    Originales recibidos (vídeo de inspiración, fotos, PDF). NO SE PUBLICA.
```

## Cómo subirla al hosting (Hostinger u otro)

Sube al directorio `public_html` todo **excepto** `_material-cliente/`, `.claude/`, `skills-lock.json` y `README.md`.

## Pendiente antes de publicar

Busca `TODO`, `TU-DOMINIO` y `[pendiente]` en los archivos:

| Dato | Dónde |
|---|---|
| Dominio real | `index.html` (canonical, Open Graph, datos estructurados), `robots.txt`, `sitemap.xml` |
| CIF | pie de todas las páginas, `aviso-legal.html`, `privacidad.html` |
| Domicilio social y datos registrales | `aviso-legal.html`, `privacidad.html`, bloque "Zona de trabajo" de contacto |
| Certificaciones y seguros reales | `index.html`, sección Nosotros (marcadores con borde punteado) |
| Reseñas reales de clientes | `index.html`, bloque comentado al final de Nosotros |
| Obras entregadas y m² construidos | `index.html`, bloque `cifras` (ahora: años, gestión integral, interlocutor, presupuesto) |
| Títulos y textos de los proyectos | `assets/js/proyectos.js` (redactados a partir de lo que se ve en cada foto) |
| Instagram | enlace a `@lsreformasgeneral` en el pie y en datos estructurados: cambiar si ARKON tiene cuenta propia |

## Formulario de contacto

Al ser una web estática, el formulario valida los datos y abre **WhatsApp** (698 687 879) o el **correo** con la solicitud ya redactada. Para recibir las solicitudes sin salir de la web, conecta el formulario a un servicio de formularios o a un script PHP del hosting.

## Añadir un proyecto

1. Exporta las fotos a `assets/img/` como `nombre-640.webp` y `nombre-1400.webp`.
2. Añade su entrada en `ARKON.IMAGENES` (tamaño y texto alternativo).
3. Copia un bloque de `ARKON.PROYECTOS` en `assets/js/proyectos.js` y edítalo.
4. Añade su URL a `sitemap.xml`.
