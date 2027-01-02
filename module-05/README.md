# Q&A-сесія: Основи Next.js M5

Застосунок **Recipe Box**: каталог рецептів на Next.js. Це перше з чотирьох занять, на яких ми розвиваємо один застосунок. Сьогодні робимо спільний layout, список рецептів і сторінку рецепта. Ментор розвʼязує задачу по кроках.

Компоненти з розміткою і стилями вже створено в папці `components`, тому весь час іде на сторінки, маршрути й серверні запити. Місця, де потрібно дописати код, позначено коментарями з номером кроку.

Дані віддає локальний сервер `json-server`. У ньому 50 рецептів з [DummyJSON](https://dummyjson.com/docs/recipes), фото завантажуються з сайту DummyJSON.

## Як запустити

```bash
npm install
```

Потрібні два термінали:

```bash
npm run server   # API: http://localhost:3001
npm run dev      # застосунок: http://localhost:3000
```

Під час кожного запуску `npm run server` дані повертаються до початкових. Сервер навмисно відповідає із затримкою 400 мс, щоб було видно стан завантаження.

## Перевірка

```bash
npm run lint
npm run build
```

## Структура

```txt
app/
├── recipes/
│   ├── [id]/
│   │   ├── not-found.tsx      ← крок 7
│   │   └── page.tsx           ← крок 5
│   ├── error.tsx              ← крок 6
│   ├── loading.tsx            ← крок 6
│   ├── page.module.css
│   └── page.tsx               ← крок 2
├── globals.css
├── layout.tsx
├── page.module.css
└── page.tsx
components/
├── Button/                    Button.tsx і ButtonLink.tsx
├── DifficultyBadge/
├── Footer/
├── Header/
├── MessagePanel/
├── NavLink/
├── RecipeCard/
├── RecipeDetails/
└── RecipeGrid/
server/                        локальний API, змінювати не потрібно
services/
└── recipes.ts
types/
└── recipe.ts
```

Файли зі стрілкою створюємо на занятті, решта вже є.

Компоненти `Button`, `ButtonLink`, `DifficultyBadge`, `Footer` і `MessagePanel` повністю готові.

## API

| Запит              | Відповідь                                                               |
| ------------------ | ----------------------------------------------------------------------- |
| `GET /recipes`     | `{ recipes, page, perPage, totalItems, totalPages }`, перші 12 рецептів |
| `GET /recipes/:id` | один рецепт; статус 404, якщо рецепта немає                             |

## Тексти повідомлень

| Де                                 | Коли            | Текст                                                   |
| ---------------------------------- | --------------- | ------------------------------------------------------- |
| `getRecipes`, `throw new Error`    | `!res.ok`       | `Failed to load recipes`                                |
| `getRecipeById`, `throw new Error` | `!res.ok`       | `Failed to load the recipe`                             |
| `loading.tsx`                      | триває запит    | `Loading…`                                              |
| `error.tsx`, заголовок             | запит не вдався | `Something went wrong`                                  |
| `error.tsx`, текст                 | запит не вдався | `We could not load the recipes. Try again in a moment.` |
| `not-found.tsx`, заголовок         | рецепта немає   | `Recipe not found`                                      |
| `not-found.tsx`, текст             | рецепта немає   | `It may have been deleted, or the link is wrong.`       |
| `error.tsx`, кнопка                | запит не вдався | `Try again`                                             |
| `not-found.tsx`, посилання         | рецепта немає   | `Back to recipes`                                       |
| Головна, кнопка                    | завжди          | `View recipes`                                          |

## Кроки

Кроки 1–6 — основа. Крок 7 виконуємо, якщо лишається час.

### 🟢 Крок 1. Layout і навігація

Показати шапку й футер на всіх сторінках і підсвітити активний пункт меню.

1. В `app/layout.tsx` усередині `<body>` замінити вміст на такий:

```tsx
<body>
  <Header />
  <main>{children}</main>
  <Footer />
</body>
```

2. Зробити `NavLink` клієнтським: першим рядком файлу написати `"use client"`.
3. Отримати поточну адресу через `usePathname` з `next/navigation`.
4. Обчислити `isActive`: для `href === "/"` адреса має точно збігатися, для інших — починатися з `href`.
5. Передати в `Link` атрибут `aria-current`: `"page"` для активного пункту, інакше `undefined`. Стилі для нього вже є.
6. У `Header` замінити `{navFallback}` на меню з двома `NavLink`:

```tsx
<Suspense fallback={navFallback}>
  <nav className={styles.nav} aria-label="Main">
    <NavLink href="/">Home</NavLink>
    <NavLink href="/recipes">Recipes</NavLink>
  </nav>
</Suspense>
```

**Перевірте:** шапка й футер є на головній, пункт Home підкреслено. Сторінки `/recipes` ще немає, тому пункт Recipes відкриває 404.

**Що тренуємо:** `layout.tsx`, `children`, `Link`, `usePathname`, `"use client"`, `Suspense`.

### 🟢 Крок 2. Сторінка рецептів

Створити новий маршрут і перейти на нього з головної.

1. Створити файл `app/recipes/page.tsx` і компонент `RecipesPage` з експортом за замовчуванням.
2. Додати розмітку. Стилі вже є в `page.module.css`:

```tsx
<div className={styles.page}>
  <div className={styles.headingRow}>
    <h1>Recipes</h1>
  </div>
  <RecipeGrid />
</div>
```

3. На головній під текстом додати кнопку. Іконка `ArrowRight` — з `lucide-react`:

```tsx
<ButtonLink href="/recipes">
  View recipes
  <ArrowRight size={18} />
</ButtonLink>
```

**Перевірте:** кнопка на головній відкриває `/recipes` без перезавантаження сторінки, там видно одну картку-приклад.

**Що тренуємо:** маршрут через папку й `page.tsx`, експорт за замовчуванням, навігацію через `Link`.

### 🟡 Крок 3. Змінна оточення, типи і запит

Підготувати запит на список рецептів.

1. Скопіювати `.env.example` у `.env.local`. Next.js підхопить файл сам.
2. У `types/recipe.ts` замінити `unknown` на правильні типи за прикладом нижче. `Difficulty` — три рядки через `|`. Поля `image` і `rating` можуть бути `null`.
3. У `services/recipes.ts` написати асинхронну функцію `getRecipes`: запит на `` `${process.env.API_URL}/recipes` ``.
4. Якщо `!res.ok`, кинути помилку з текстом `Failed to load recipes`.
5. Записати `await res.json()` у змінну з типом `RecipesResponse` і повернути її.

Приклад рецепта:

```json
{
  "id": "1",
  "name": "Classic Margherita Pizza",
  "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
  "cuisine": "Italian",
  "difficulty": "Easy",
  "timeMinutes": 35,
  "servings": 4,
  "rating": 4.6,
  "ingredients": ["Pizza dough", "Tomato sauce"],
  "instructions": ["Preheat the oven to 475°F (245°C)."]
}
```

**Перевірте:** `npx tsc --noEmit` не показує помилок, а http://localhost:3001/recipes відкриває дані в браузері.

**Що тренуємо:** змінні оточення без `NEXT_PUBLIC_`, типізацію відповіді, перевірку `res.ok`.

### 🟡 Крок 4. Список рецептів

Отримати дані в серверному компоненті й показати картки.

1. Зробити `RecipesPage` асинхронним і отримати рецепти: `const { recipes } = await getRecipes();`.
2. Описати в `RecipeGrid` тип `RecipeGridProps` з пропсом `recipes: Recipe[]` і передати масив зі сторінки.
3. Вивести картки через `map`. `key` на `<li>` — `recipe.id`.
4. Описати в `RecipeCard` тип `RecipeCardProps` з пропсом `recipe: Recipe` і замінити дані-приклад на дані рецепта. Посилання веде на `` `/recipes/${recipe.id}` ``.
5. Рядок з оцінкою показувати, лише якщо вона є:

```tsx
{recipe.rating !== null && (
  <span className={styles.metaItem}>
    <Star size={16} />
    {recipe.rating}
  </span>
)}
```

6. Перед `<span className={styles.badge}>` додати `Image` з `next/image`. Для рецепта без фото беремо готову заглушку `/recipe-placeholder.png`:

```tsx
<Image
  className={styles.image}
  src={recipe.image ?? "/recipe-placeholder.png"}
  alt=""
  width={400}
  height={300}
/>
```

7. Відкрити сторінку й прочитати помилку про хост `cdn.dummyjson.com`. Дозволити його в `next.config.ts`:

```ts
images: {
  remotePatterns: [{ protocol: "https", hostname: "cdn.dummyjson.com" }],
},
```

Тимчасово додайте `console.log(recipes)` у `RecipesPage`. Повідомлення зʼявиться в терміналі: компонент виконується на сервері.

**Перевірте:** на сторінці 12 карток з фото. У DevTools → Network немає запиту на порт 3001.

**Що тренуємо:** асинхронний серверний компонент, `next/image`, `remotePatterns`, оператор `??`.

### 🟡 Крок 5. Сторінка рецепта

Створити динамічний маршрут.

1. Написати в сервісі функцію `getRecipeById(id: string)`: запит на `` `${process.env.API_URL}/recipes/${id}` ``. Якщо `!res.ok`, кинути помилку `Failed to load the recipe`. Повернути значення типу `Recipe`.
2. Описати в `RecipeDetails` тип `RecipeDetailsProps` з пропсом `recipe: Recipe` і замінити дані-приклад.
3. Вивести `ingredients` та `instructions` через `map`. `key` — сам текст рядка.
4. На початку `<article>` додати фото:

```tsx
<Image
  className={styles.image}
  src={recipe.image ?? "/recipe-placeholder.png"}
  alt=""
  width={760}
  height={428}
/>
```

5. Створити `app/recipes/[id]/page.tsx` з асинхронним компонентом `RecipePage`. Тип пропсів — `PageProps<"/recipes/[id]">`, імпортувати його не потрібно.
6. Отримати `id` через `await params`, завантажити рецепт і передати його в `RecipeDetails`.

**Перевірте:** клік на картку відкриває рецепт, пункт Recipes у меню лишається активним.

**Що тренуємо:** папку `[id]`, `params` як Promise, `PageProps`.

### 🟡 Крок 6. Завантаження і помилка

Показати стани, які раніше робили через `isLoading` та `isError`.

1. Створити `app/recipes/loading.tsx` з компонентом `Loading`. Розмітка:

```tsx
<MessagePanel text="Loading…" role="status" />
```

2. Створити `app/recipes/error.tsx`. Перший рядок — `"use client"`, назва компонента — `RecipesError`.
3. Описати тип `RecipesErrorProps`: `error: unknown` і `retry: () => void`.
4. Показати повідомлення з кнопкою:

```tsx
<MessagePanel
  title="Something went wrong"
  text="We could not load the recipes. Try again in a moment."
  role="alert"
>
  <Button variant="secondary" onClick={retry}>
    Try again
  </Button>
</MessagePanel>
```

**Перевірте:**

- Перехід на `/recipes` на мить показує `Loading…`.
- Зупиніть `npm run server` (Ctrl+C) й оновіть сторінку: є повідомлення про помилку. Запустіть сервер знову й натисніть Try again: рецепти зʼявились. У режимі розробки поверх сторінки відкриється вікно Next.js з помилкою, закрийте його.
- `npm run build` проходить без помилок.

**Що тренуємо:** `loading.tsx`, `error.tsx`, повторний запит через `retry`.

### 🔴 Крок 7. Рецепт не знайдено (додатково)

Адреса `/recipes/hello` зараз показує `Something went wrong`. Замінити це на зрозуміле повідомлення.

1. У `getRecipeById` перед перевіркою `res.ok` повернути `null`, якщо `res.status === 404`.
2. У `RecipePage`, якщо рецепта немає, викликати `notFound()` з `next/navigation`.
3. Створити `app/recipes/[id]/not-found.tsx` з компонентом `RecipeNotFound`. Розмітка:

```tsx
<MessagePanel
  title="Recipe not found"
  text="It may have been deleted, or the link is wrong."
>
  <ButtonLink href="/recipes" variant="secondary">
    Back to recipes
  </ButtonLink>
</MessagePanel>
```

**Перевірте:** `/recipes/hello` показує `Recipe not found`, а `/recipes/1` відкриває піцу.

**Що тренуємо:** різницю між «не знайдено» і помилкою, `notFound`, `not-found.tsx`.
