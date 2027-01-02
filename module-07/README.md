# Q&A-сесія: Next.js, SEO і продуктивність M7

Продовжуємо **Recipe Box** з модуля 6. Сьогодні додаємо назви сторінок, превʼю посилання, оптимізовані зображення і шрифт, а наприкінці — перемикач теми.

Стартовий проєкт — це готовий результат модуля 6. Кольори темної теми, стилі й розмітка кнопки `ThemeToggle` вже є. Картинки лежать у папці `assets`.

## Як запустити

1. Встановити залежності: `npm install`.
2. Скопіювати `.env.example` у `.env.local`. Адреса бекенда там уже вписана.
3. Отримати токен: відкрити Swagger бекенда (`<адреса бекенда>/docs`), розгорнути `POST /tokens`, натиснути **Try it out**, вписати свій email і натиснути **Execute**. У відповіді буде поле `token`.
4. Вписати токен у `API_TOKEN` у файлі `.env.local`.
5. Запустити застосунок: `npm run dev`. Після змін у `.env.local` перезапустити цю команду.

Поки бекенд не розміщено на сервері, запустіть [recipe-box-api](https://github.com/SergeyKorobka/recipe-box-api) локально: `npm install`, `cp .env.example .env`, `npm run dev`. У `.env.local` тоді вкажіть `API_URL=http://localhost:3001`.

Токен один для модулів 3–7. З ним ви працюєте з власною копією 50 рецептів: те, що ви додасте в одному модулі, буде видно і в наступних.

Якщо бекенд відповідає `Invalid token. Get a new one with POST /tokens`, отримайте токен ще раз.

## Перевірка

```bash
npm run lint
npm run build
```

Для `npm run build` має працювати бекенд. Після кроку 5 потрібен ще й інтернет: Next.js завантажує шрифт під час збірки.

Під час збірки може зʼявитися попередження `metadataBase property in metadata export is not set`. Це нормально: адреса сайту стане відома після деплою.

## Структура

Нове порівняно з модулем 6:

```txt
assets/
├── hero.jpg              → public/ (крок 4)
├── icon.png              → app/ (крок 3)
└── opengraph-image.jpg   → app/ (крок 3)
components/
└── ThemeToggle/
```

## Тексти

| Де                                       | Текст                                                                       |
| ---------------------------------------- | --------------------------------------------------------------------------- |
| Назва за замовчуванням                   | `Recipe Box`                                                                |
| Шаблон назви                             | `%s · Recipe Box`                                                           |
| `/recipes`                               | `Recipes`                                                                   |
| `/recipes/new`                           | `New recipe`                                                                |
| Рецепта немає                            | `Recipe not found`                                                          |
| Open Graph, `title`                      | `Your favourite recipes in one box`                                         |
| Open Graph, `description`                | `Find a dish by name, pick a cuisine and add the recipes you love to cook.` |
| `alt` картинки на головній               | `Pizza, pasta, salad, curry and tacos on a table`                           |
| Кнопка теми, `aria-label` у світлій темі | `Switch to dark theme`                                                      |
| Кнопка теми, `aria-label` у темній темі  | `Switch to light theme`                                                     |

## Кроки

Кроки 1–5 — основа. Крок 6 виконуємо, якщо лишається час.

### 🟢 Крок 1. Назви сторінок

Дати кожній сторінці свою назву у вкладці браузера.

1. В `app/layout.tsx` замінити рядок `title` на обʼєкт з полями `default` і `template`. Тексти — у таблиці, `·` скопіюйте звідти.
2. В `app/recipes/page.tsx` експортувати `metadata` типу `Metadata` з `title: "Recipes"`.
3. Так само додати `metadata` на сторінку `/recipes/new`.

**Перевірте:** у вкладці `/recipes` написано `Recipes · Recipe Box`, на головній — `Recipe Box`.

**Що тренуємо:** `metadata`, `title.default` і `title.template`, успадкування метаданих від layout.

### 🟡 Крок 2. Назва рецепта у вкладці

Для сторінки рецепта назва залежить від даних.

1. В `app/recipes/[id]/page.tsx` експортувати асинхронну функцію `generateMetadata`. Параметр — `{ params }: PageProps<"/recipes/[id]">`, результат — `Promise<Metadata>`.
2. Отримати `id` через `await params` і рецепт через `getRecipeById`.
3. Повернути `title`: назва рецепта, а якщо його немає — `Recipe not found`.

**Перевірте:** `/recipes/1` має назву `Classic Margherita Pizza · Recipe Box`, `/recipes/hello` — `Recipe not found · Recipe Box`. Оновіть сторінку й подивіться в термінал `npm run dev`: на рецепт іде один запит, хоча функцію викликано двічі.

**Що тренуємо:** `generateMetadata`, обʼєднання однакових запитів під час рендеру.

### 🟢 Крок 3. Іконка і превʼю посилання

Підготувати застосунок до того, що посиланням поділяться в месенджері.

1. Перенести `icon.png` з `assets` в `app`. Next.js сам додасть іконку вкладки.
2. Перенести `opengraph-image.jpg` з `assets` в `app`. Це картинка превʼю.
3. На головній експортувати `metadata` з полем `openGraph`: `title` і `description` з таблиці. `images` вказувати не потрібно.

**Перевірте:** у вкладці є іконка. DevTools → Elements → `<head>` містить теги `og:title`, `og:description` і `og:image`.

**Що тренуємо:** файли-метадані `icon` і `opengraph-image`, поле `openGraph`.

### 🟡 Крок 4. Картинка на головній

Показати велике зображення так, щоб воно не сповільнювало сторінку.

1. Створити в `public` файл `hero.jpg`: перенести його з `assets`.
2. На головній після `<div className={styles.content}>…</div>` додати картинку. `Image` — з `next/image`:

```tsx
<div className={styles.imageWrapper}>
  <Image
    className={styles.image}
    src="/hero.jpg"
    alt="Pizza, pasta, salad, curry and tacos on a table"
    fill
    sizes="(max-width: 860px) 100vw, 516px"
    preload
  />
</div>
```

3. Пояснити атрибути:
   - `fill` — розмір картинки задає обгортка, тому `width` і `height` не потрібні;
   - `sizes` — на вузькому екрані картинка займає всю ширину, на широкому — 516 пікселів;
   - `preload` — ця картинка найбільша на першому екрані, її завантажуємо одразу.

**Перевірте:** DevTools → Network → Img: файл надходить у форматі WebP і важить менше за оригінал. Без `sizes` браузер завантажив би більший файл: приберіть атрибут на хвилину й порівняйте.

**Що тренуємо:** `fill`, `sizes`, `preload`, різницю з `width` і `height` у картці рецепта.

### 🟢 Крок 5. Шрифт

Підключити Inter без запиту до Google у браузері користувача.

1. В `app/layout.tsx` імпортувати `Inter` з `next/font/google`.
2. Над компонентом створити константу:

```tsx
const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});
```

3. Додати `className={inter.variable}` на `<html>`.
4. В `app/globals.css` у стилях `body` замінити шрифт на `font-family: var(--font-inter, system-ui), sans-serif;`.

**Перевірте:** шрифт змінився, у Network файл `.woff2` надходить з `localhost`. Для підсумку запустіть `npm run build`, `npm start` і Lighthouse на головній: DevTools → Lighthouse → Desktop.

**Що тренуємо:** `next/font`, CSS-змінну шрифту, перевірку продуктивності на збірці.

### 🔴 Крок 6. Перемикач теми (додатково)

Додати темну тему, яка памʼятає вибір. Кольори вже є в `globals.css` під `[data-theme="dark"]`.

1. В `app/layout.tsx` усередині `NuqsAdapter` обгорнути вміст у `ThemeProvider` з `@wrksz/themes/next`:

```tsx
<NuqsAdapter>
  <ThemeProvider attribute="data-theme">
    <Header />
    <main>{children}</main>
    <Footer />
  </ThemeProvider>
</NuqsAdapter>
```

2. Додати `suppressHydrationWarning` на `<html>`.
3. У `Header` після навігації, за `</Suspense>`, додати кнопку теми:

```tsx
<div className={styles.actions}>
  <ThemeToggle />
</div>
```

4. У `ThemeToggle` описати тип `Theme`: `"light" | "dark"`. Отримати `const { resolvedTheme, setTheme } = useTheme<Theme>();` з `@wrksz/themes/client`.
5. Обчислити `isDark`. У темній темі показати іконку `Sun`, у світлій — `Moon`, підпис `aria-label` узяти з таблиці.
6. За кліком викликати `setTheme` з протилежною темою.
7. Показувати іконку, лише коли `resolvedTheme` відомий: `{resolvedTheme && <Icon size={20} />}`.

**Перевірте:** тема змінюється і лишається після оновлення сторінки. У вікні інкогніто тема збігається з темою системи.

**Що тренуємо:** провайдер контексту в layout, хук бібліотеки, `suppressHydrationWarning`.
