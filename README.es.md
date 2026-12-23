# Хлебное Место — sitio web de panadería

[English](README.md) | [Русский](README.ru.md) | [Español](README.es.md)

![Хлебное Место — panadería de horno de leña](assets/banner.png)

Sitio web estático de **Хлебное Место** («Jlébnoye Mesto»), una panadería ficticia de horno de leña en Moscú fundada en 1998.

**Demo:** https://wnselin.github.io/Bakery/

## Sobre el proyecto

El sitio presenta la panadería, su horario de producción nocturna, una lista de precios con filtros, datos de contacto y un formulario de pedido de demostración. Está hecho con HTML, CSS y JavaScript puro: sin frameworks, sin compilación y sin backend.

### Funciones

- Diseño adaptable para escritorio, tableta y móvil
- Lista de precios con filtros por categoría
- Botones «Añadir al pedido» que completan el formulario
- Validación del nombre y del teléfono en el formulario
- Estado de abierto/cerrado en tiempo real según la hora de Moscú
- Contenido en ruso con metadatos SEO, tarjetas Open Graph y Twitter, JSON-LD, `robots.txt` y `sitemap.xml`
- Página 404 personalizada
- Logotipo, favicons, manifiesto de aplicación web e imagen para Open Graph

## Tecnologías

- HTML5
- CSS3 (variables, Flexbox, Grid)
- JavaScript puro (ES6)
- Google Fonts: Cormorant, Golos Text, PT Mono
- GitHub Pages como alojamiento

## Estructura del proyecto

```text
.
├── index.html
├── 404.html
├── styles.css
├── script.js
├── favicon.ico
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── LICENSE
├── assets/
│   ├── logo.png
│   ├── logo.jpg
│   ├── banner.png
│   ├── og-image.jpg
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   └── icon-512.png
└── screenshots/
    ├── desktop-hero.png
    ├── desktop-full.png
    ├── desktop-menu.png
    ├── desktop-production.png
    ├── tablet-hero.png
    ├── mobile-hero.png
    ├── mobile-full.png
    ├── mobile-menu.png
    └── 404.png
```

## Ejecutar en local

No hace falta compilar nada. Abra `index.html` en el navegador o use cualquier servidor estático:

```bash
python3 -m http.server 8000
```

Después, abra http://localhost:8000/.

## Capturas de pantalla

| Escritorio | Móvil |
| --- | --- |
| ![Pantalla principal](screenshots/desktop-hero.png) | ![Pantalla principal en móvil](screenshots/mobile-hero.png) |
| ![Menú y precios](screenshots/desktop-menu.png) | ![Menú en móvil](screenshots/mobile-menu.png) |

El resto de las capturas está en la carpeta [`screenshots`](screenshots).

## Notas

- El formulario de pedido es una demostración y no envía datos a ningún servidor.
- Хлебное Место, su dirección, teléfono y precios son ficticios.

## Licencia

Publicado bajo la [licencia MIT](LICENSE). © 2026 wnselin
