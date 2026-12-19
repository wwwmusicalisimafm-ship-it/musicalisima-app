# Musicalísima FM 97.1 — Aplicación instalable

PWA para Android, iPhone, iPad y ordenadores. No necesita instalar dependencias ni compilar.
Radio: https://stream.zeno.fm/a972sf9drchvv

## Publicar gratis en GitHub Pages

1. Entra a https://github.com y crea una cuenta gratuita (o ingresa a la tuya).
2. Crea un repositorio público llamado `musicalisima-app`.
3. Descomprime el ZIP. Entra al repositorio, pulsa **Add file > Upload files** y sube TODO el contenido de la carpeta del proyecto, incluyendo la carpeta `icons`. Deben quedar `index.html`, `app.js`, `style.css`, `sw.js`, `manifest.webmanifest` e `icons/` directamente en la raíz del repositorio.
4. Confirma la carga con **Commit changes**.
5. En **Settings > Pages > Build and deployment**, elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y pulsa **Save**.
6. Espera la publicación; GitHub mostrará la URL. Será del estilo `https://TU-USUARIO.github.io/musicalisima-app/` (no es una URL real hasta publicarla).
7. Abre la URL HTTPS desde un Android y un iPhone y verifica la radio y la instalación. En iPhone, la instalación se realiza con Safari > Compartir > Añadir a pantalla de inicio. En Android, usa Chrome > menú > Instalar aplicación. La página incluye un botón de instalación e instrucciones.

## Vincular a Odoo

Entra como editor a tu página de Musicalísima, añade un botón de texto **Instala nuestra app**, y pega la URL de GitHub Pages publicada. Guarda y prueba el enlace. El sitio web institucional no requiere ningún cambio técnico adicional.

## Ajustes

- Para cambiar la transmisión, actualiza la URL en `index.html` y `app.js`.
- No hemos añadido números de WhatsApp, redes sociales ni horarios porque no se suministraron enlaces ni programación confirmados.
- El icono y el logo son los de Musicalísima con el lema actualizado.
- No se incluye analítica ni publicidad propia. El proveedor de streaming podría aplicar sus propias condiciones o publicidad.
- La interfaz puede abrirse sin internet tras una primera visita; el audio en vivo siempre requiere internet.
- La reproducción en segundo plano depende del navegador, sistema operativo y ajustes del teléfono.
- Cada actualización del paquete debe cambiar el nombre de caché (por ejemplo, musicalisima-v2) en `sw.js`.

## Prueba local (opcional)

Desde la carpeta del proyecto, ejecuta `python -m http.server 8000`, abre `http://localhost:8000`. El service worker funciona en localhost o HTTPS. Abrir el HTML directamente desde el explorador de archivos no permite probar la instalación.

