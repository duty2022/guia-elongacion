# Guía de elongación · eib

Sitio estático (sin build). Archivos:

- `index.html`: la app completa (rutina, cronómetro y fichas "Cómo se hace")
- `img/`: ilustraciones de cada ejercicio (WebP) y la portada

## Publicar con GitHub + Vercel

1. En github.com crear un repositorio nuevo (por ejemplo `elongacion-eib`).
2. Subir el contenido de esta carpeta (`index.html`, `README.md` y la carpeta `img`) con "Add file > Upload files".
3. En vercel.com: "Add New > Project", elegir el repositorio e "Import".
4. Dejar todo por defecto (Framework: Other, sin build command) y "Deploy".
5. Cada cambio que subas a GitHub se publica solo.

## Editar un ejercicio

Cada ejercicio vive en el arreglo `S` dentro de `index.html`: `pasos`, `sentir`, `evitar`, `facil`, `tip` y la imagen (`img`). Para cambiar una imagen, reemplazá el archivo en `img/` con el mismo nombre.

## Nota sobre el código de acceso

El código se valida en el navegador, así que es una barrera simple, no seguridad real.
