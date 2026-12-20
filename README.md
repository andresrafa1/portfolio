# Andrés Rafael — Portfolio

Sitio estático (HTML, CSS y JS, sin build) con el sistema visual de Wallbit (Brandbook 2026).

## Estructura

- `index.html` — página y textos fijos en español
- `js/content.js` — contenido editable: redes, tarjetas, eventos, galería, experiencia y textos en inglés
- `js/main.js` — idioma ES/EN, galería y menú
- `css/style.css` — estilos y tokens de marca
- `assets/` — fotos, logos y fuentes
- `vercel.json` — configuración de Vercel

## Probar en local

```
npx serve .
```

## Publicar en Vercel

1. Sube estos archivos a la raíz de tu repo en GitHub.
2. En vercel.com/new importa el repo con Framework Preset "Other", Build Command vacío y Output Directory `.`.
3. Deploy. Cada push a `main` vuelve a publicar solo.
