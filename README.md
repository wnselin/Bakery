# Хлебное Место — Bakery Website

[English](README.md) | [Русский](README.ru.md) | [Español](README.es.md)

![Хлебное Место — wood-fired bakery](assets/banner.png)

A static website for **Хлебное Место** ("Khlebnoye Mesto"), a fictional wood-fired bakery in Moscow founded in 1998.

**Live demo:** https://wnselin.github.io/Bakery/

## About the project

The site introduces the bakery, shows its nightly production schedule, offers a filterable price list, and provides contact details and a demo order form. It is built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step, and no backend.

### Features

- Responsive layout for desktop, tablet, and mobile
- Price list with category filters
- "Add to order" buttons that fill in the order form
- Name and phone validation in the order form
- Live open/closed status based on Moscow time
- Russian-language content with SEO metadata, Open Graph and Twitter cards, JSON-LD, `robots.txt`, and `sitemap.xml`
- Custom 404 page
- Logo, favicons, web app manifest, and Open Graph image

## Tech stack

- HTML5
- CSS3 (custom properties, Flexbox, Grid)
- Vanilla JavaScript (ES6)
- Google Fonts: Cormorant, Golos Text, PT Mono
- GitHub Pages for hosting

## Project structure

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

## Run locally

No build step is required. Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop hero](screenshots/desktop-hero.png) | ![Mobile hero](screenshots/mobile-hero.png) |
| ![Menu and prices](screenshots/desktop-menu.png) | ![Mobile menu](screenshots/mobile-menu.png) |

More screenshots are available in the [`screenshots`](screenshots) folder.

## Notes

- The order form is a front-end demo and does not send data anywhere.
- Хлебное Место, its address, phone number, and prices are fictional.

## License

Released under the [MIT License](LICENSE). © 2026 wnselin
