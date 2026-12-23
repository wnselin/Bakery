# Хлебное Место — сайт пекарни

[English](README.md) | [Русский](README.ru.md) | [Español](README.es.md)

![Хлебное Место — дровяная пекарня](assets/banner.png)

Статичный сайт вымышленной дровяной пекарни «Хлебное Место» в Москве, основанной в 1998 году.

**Демо:** https://wnselin.github.io/Bakery/

## О проекте

На сайте есть информация о пекарне, расписание ночной смены, меню с ценами, контакты и демонстрационная форма заказа. Проект собран на чистых HTML, CSS и JavaScript — без фреймворков, сборки и бэкенда.

### Возможности

- Адаптивная вёрстка для компьютеров, планшетов и телефонов
- Меню с фильтрами по категориям
- Кнопки «В заказ», которые добавляют позиции в форму заказа
- Проверка имени и телефона в форме
- Статус «открыто / закрыто» по московскому времени
- Русскоязычный контент, SEO-метатеги, Open Graph и Twitter-карточки, JSON-LD, `robots.txt` и `sitemap.xml`
- Кастомная страница 404
- Логотип, фавиконы, web-app manifest и изображение для Open Graph

## Технологии

- HTML5
- CSS3 (переменные, Flexbox, Grid)
- Чистый JavaScript (ES6)
- Google Fonts: Cormorant, Golos Text, PT Mono
- GitHub Pages для хостинга

## Структура проекта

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

## Локальный запуск

Сборка не нужна. Откройте `index.html` в браузере или запустите любой статический сервер:

```bash
python3 -m http.server 8000
```

После этого перейдите на http://localhost:8000/.

## Скриншоты

| Компьютер | Телефон |
| --- | --- |
| ![Главный экран](screenshots/desktop-hero.png) | ![Главный экран на телефоне](screenshots/mobile-hero.png) |
| ![Меню и цены](screenshots/desktop-menu.png) | ![Меню на телефоне](screenshots/mobile-menu.png) |

Остальные скриншоты лежат в папке [`screenshots`](screenshots).

## Примечания

- Форма заказа работает только на стороне браузера и никуда не отправляет данные.
- «Хлебное Место», адрес, телефон и цены вымышлены.

## Лицензия

Проект распространяется по лицензии [MIT](LICENSE). © 2026 wnselin
