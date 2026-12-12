# kr3-responsive-shop — Toys Shop

Учебный адаптивный многостраничный сайт магазина мягких игрушек (HTML/CSS, без CSS-фреймворков). Контрольная работа №3.

## Страницы
index.html, catalog.html, product.html (мягкая косатка), order.html, contacts.html

## Адаптивные решения
- Mobile First, viewport на всех страницах, responsive.css подключён после style.css
- Брейкпоинты: 600 / 768 / 1200 px (min-width)
- Шапка: кнопка «Меню» на мобильных, горизонтальная навигация от 768 px (Flexbox)
- Hero: колонка на телефоне, две колонки от 768 px; picture с разными изображениями
- Карточки (Grid): 1 -> 2 -> 4 колонки; в каталоге 1 -> 2 -> 3
- Каталог: фильтр (морские / лесные / сказочные) над списком на телефоне и слева от 768 px
- Изображения: max-width:100%, width/height, loading="lazy", srcset + sizes
- Форма заявки: одна колонка, от 768 px две; поля 44 px
- Таблица характеристик: карточный вид на экране < 600 px
- Модальное окно на элементе dialog

## Доступность
Семантические теги, skip-link, aria-current, видимый :focus-visible, alt у изображений, label у полей, prefers-reduced-motion.

## Изображения
Подключены ссылками (https://...). Сейчас это заглушки placehold.co; для реальных фото замените URL в src/srcset.

## Lighthouse
Скриншот отчёта: lighthouse/accessibility-report.png
