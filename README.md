Вот **одним полотном** — копируйте всё целиком, без разрывов:

```markdown
# Botanica — React Layout

Макет лендинга «Botanica» на React + Vite с маршрутизацией между разделами.

## Требования

- Node.js 18+
- npm 9+
- Git

## Клонирование репозитория

```bash
git clone https://github.com/Karimsfiles2/botanica-window.git
cd botanica-app
```

## Установка зависимостей

```bash
npm install
```

## Запуск (dev)

```bash
npm run dev
```

Откройте http://localhost:5173

## Сборка (production)

```bash
npm run build
npm run preview
```

## Структура проекта

```
src/
├── components/     # Переиспользуемые UI-компоненты
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── HeroCard.jsx
│   ├── HeroCard.css
│   ├── HeroContent.jsx
│   ├── HeroContent.css
│   ├── BottomCard.jsx
│   ├── BottomCard.css
│   └── Layout.jsx
├── pages/          # Страницы разделов
│   ├── PageHome.jsx
│   ├── PageHome.css
│   ├── PageGarden.jsx
│   ├── PagePlants.jsx
│   ├── PageTips.jsx
│   ├── PageGallery.jsx
│   └── PageShop.jsx
├── App.jsx         # Роутинг
├── main.jsx        # Точка входа + BrowserRouter
└── index.css       # Базовые стили + шрифт Manrope
```

## Маршруты

| Путь | Раздел |
|---|---|
| `/` | Главная |
| `/garden` | Сад |
| `/plants` | Растения |
| `/tips` | Советы |
| `/gallery` | Галерея |
| `/shop` | Магазин |

## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | Запуск dev-сервера (Vite) |
| `npm run build` | Production-сборка в `dist/` |
| `npm run preview` | Локальный просмотр production-сборки |
| `npm run lint` | Проверка кода ESLint |

## Метрики

См. [METRICS.md](./METRICS.md)
```


```