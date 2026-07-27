# Brújula — versión instalable (PWA)

## Qué contiene

```
index.html                    tu app (con manifest y service worker enlazados)
manifest.json                 nombre, icono, color y modo pantalla completa
sw.js                         caché para abrir sin internet
icons/icon-192.png            icono Android
icons/icon-512.png            icono Android (alta resolución)
icons/icon-maskable-512.png   icono adaptable (Android recorta en círculo/squircle)
icons/apple-touch-icon.png    icono iPhone (180x180)
```

Mantén los archivos en esta misma estructura: las rutas son relativas, así
que funciona igual en la raíz de un dominio o en un subdirectorio.

## Publicar (elige una)

**Netlify Drop — lo más rápido**
1. Ve a https://app.netlify.com/drop
2. Arrastra la carpeta completa (o el .zip).
3. Te da una URL `https://algo.netlify.app`. Cámbiala en Site settings si quieres.

**GitHub Pages**
1. Crea un repositorio y sube los archivos manteniendo la estructura.
2. Settings → Pages → Source: `main`, carpeta `/ (root)`.
3. La URL será `https://tuusuario.github.io/tu-repo/`.

Cualquiera de las dos sirve HTTPS, que es requisito para que funcione el
service worker.

## Instalar en el móvil

**Android (Chrome)** — abre la URL, espera 2 segundos y aparecerá "Instalar
aplicación" en el menú ⋮ o como banner. Se instala con icono propio y sin
barra del navegador.

**iPhone (Safari)** — abre la URL → Compartir → Añadir a pantalla de inicio.
iOS no usa el manifest, usa las etiquetas `apple-mobile-web-app-*` que ya
tenía tu HTML, así que también abre a pantalla completa.

## Al actualizar la app

Si editas `index.html`, **sube la versión en `sw.js`**:

```js
const VERSION = 'brujula-v1';   // → 'brujula-v2'
```

Sin ese cambio el móvil puede seguir abriendo la versión cacheada durante
días. Con el cambio, la próxima apertura descarga lo nuevo.

## Sobre tus datos

Se guardan cifrados en el navegador (IndexedDB + localStorage) y están
atados al **origen**, es decir a la URL. Consecuencias:

- Si cambias de dominio más adelante, la app aparecerá vacía. Elige la URL
  definitiva antes de empezar a usarla en serio.
- Antes de cualquier mudanza, usa la exportación de datos de la propia app.
- Desinstalar la app o borrar los datos del navegador borra todo. No hay
  copia en ningún servidor: la app no hace ni una petición de red.
