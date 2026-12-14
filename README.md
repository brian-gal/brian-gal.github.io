# Brian Galvez — Portfolio

Portfolio personal enfocado en **Zoho CRM & Deluge** + desarrollo Full Stack. Sitio estático (HTML + CSS + JS puro), sin build, bilingüe ES/EN, modo claro/oscuro.

## Estructura

```
index.html        contenido (ES en el HTML, EN en atributos data-en)
assets/style.css  estilos y variables de color
assets/app.js     idioma, tema, menú, animaciones
assets/favicon.svg
```

## Publicar en GitHub Pages

1. Crear un repositorio nuevo en GitHub. Para tener la URL `https://TU-USUARIO.github.io` el repo debe llamarse exactamente `TU-USUARIO.github.io`.
2. Subir el contenido de esta carpeta a la rama `main`.
3. En el repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
4. En 1–2 minutos queda online.

## Personalizar

- **Foto**: guardar tu foto como `assets/photo.jpg` (cuadrada, ~400×400). Se muestra sola en la tarjeta del hero; si no existe, muestra las iniciales "BG".
- **Contacto**: buscar el link de WhatsApp, LinkedIn y Upwork en `index.html` (sección `#contacto`).
- **Textos en inglés**: cada elemento traducible tiene `data-en="..."` con la versión en inglés.
- **Colores**: variables al inicio de `assets/style.css` (`:root` claro, `:root[data-theme="dark"]` oscuro).
- **Capturas de proyectos**: están en `assets/img/` y se referencian desde `index.html`.

## Probar en local

```
npx serve .
```
