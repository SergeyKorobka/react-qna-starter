# Q&A-сесія: Основи Next.js M5

Переносимо **Recipe Box** на Next.js. Сьогодні робимо спільний layout, список рецептів і сторінку рецепта. На цих самих даних у модулі 3 ми писали `useEffect`, `isLoading` та `isError`: порівняйте, що тепер робить Next.js.

Типи й компоненти з розміткою і стилями готові, тому весь час іде на сторінки, маршрути й серверні запити. Місця, де потрібно дописати код, позначено коментарями з номером кроку.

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

## Структура

```txt
app/
├── recipes/
│   ├── [id]/
│   │   ├── not-found.tsx      ← крок 6
│   │   └── page.tsx           ← крок 4
│   ├── error.tsx              ← крок 5
│   ├── loading.tsx            ← крок 5
│   ├── page.module.css
│   └── page.tsx               ← крок 2
├── layout.tsx
└── page.tsx
components/
├── Header/                    крок 1
├── NavLink/                   крок 1
├── RecipeCard/                крок 3
└── …                          решта готові
services/
└── recipes.ts
types/
└── recipe.ts                  готові типи
```

Файли зі стрілкою створюємо на занятті, решта вже є.

## API

| Запит              | Відповідь                                                               |
| ------------------ | ----------------------------------------------------------------------- |
| `GET /recipes`     | `{ recipes, page, perPage, totalItems, totalPages }`, перші 12 рецептів |
| `GET /recipes/:id` | один рецепт; статус 404, якщо рецепта немає                             |

Кожен запит потребує заголовка `Authorization: Bearer <токен>`. Запити застосунку до бекенда видно в терміналі `npm run dev`.

## Тексти повідомлень

| Де                                 | Коли      | Текст                       |
| ---------------------------------- | --------- | --------------------------- |
| `getRecipes`, `throw new Error`    | `!res.ok` | `Failed to load recipes`    |
| `getRecipeById`, `throw new Error` | `!res.ok` | `Failed to load the recipe` |

Тексти для сторінок — у розмітці кроків.

## Кроки

### 🟢 Крок 1. Layout і навігація

Показати шапку й футер на всіх сторінках і підсвітити активний пункт меню.

1. В `app/layout.tsx` замінити вміст `<body>`. `Header` і `Footer` імпортувати з `components`:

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
6. У `Header` замінити `{navFallback}` на меню:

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

### 🟢 Крок 2. Список рецептів

Створити маршрут `/recipes` і завантажити дані на сервері.

1. У `services/recipes.ts` написати асинхронну функцію `getRecipes`:

```ts
const res = await fetch(`${process.env.API_URL}/recipes`, {
  headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
});
```

2. Якщо `!res.ok`, кинути помилку з текстом із таблиці. Записати `await res.json()` у змінну з типом `RecipesResponse` і повернути її.
3. Створити файл `app/recipes/page.tsx` з асинхронним компонентом `RecipesPage` і експортом за замовчуванням. Отримати рецепти: `const { recipes } = await getRecipes();`.
4. Повернути розмітку. Стилі вже є в `page.module.css`:

```tsx
<div className={styles.page}>
  <div className={styles.headingRow}>
    <h1>Recipes</h1>
  </div>
  <RecipeGrid recipes={recipes} />
</div>
```

5. На головній під текстом додати кнопку. Іконка `ArrowRight` — з `lucide-react`:

```tsx
<ButtonLink href="/recipes">
  View recipes
  <ArrowRight size={18} />
</ButtonLink>
```

Тимчасово додайте `console.log(recipes)` у `RecipesPage`. Повідомлення зʼявиться в терміналі: компонент виконується на сервері.

**Перевірте:** кнопка на головній відкриває `/recipes`, там 12 карток, поки що без фото. У DevTools → Network немає ні запиту до бекенда, ні токена.

**Що тренуємо:** маршрут через папку й `page.tsx`, асинхронний серверний компонент, змінні оточення без `NEXT_PUBLIC_`.

### 🟡 Крок 3. Фото рецептів

Додати оптимізовані зображення.

1. У `RecipeCard` перед `<span className={styles.badge}>` додати `Image` з `next/image`:

```tsx
<Image
  className={styles.image}
  src={recipe.image}
  alt=""
  width={400}
  height={300}
/>
```

2. Відкрити `/recipes` і прочитати помилку про хост, який не налаштовано.
3. Дозволити фото з бекенда в `next.config.ts`, в обʼєкті `images`:

```ts
remotePatterns: [new URL(`${process.env.API_URL}/images/**`)],
```

**Перевірте:** у карток є фото. У DevTools → Network → Img вони надходять з адреси `/_next/image` і важать менше за оригінал.

**Що тренуємо:** `next/image`, `width` і `height`, `remotePatterns`.

### 🟡 Крок 4. Сторінка рецепта

Створити динамічний маршрут.

1. Написати в сервісі `getRecipeById(id: string)`: запит на `` `${process.env.API_URL}/recipes/${id}` `` з таким самим заголовком. Якщо `!res.ok`, кинути помилку з текстом із таблиці. Повернути значення типу `Recipe`.
2. Створити `app/recipes/[id]/page.tsx` з асинхронним компонентом `RecipePage`. Тип пропсів — `PageProps<"/recipes/[id]">`, імпортувати його не потрібно.
3. Отримати `id`: `const { id } = await params;`.
4. Завантажити рецепт і повернути `<RecipeDetails recipe={recipe} />`. Компонент готовий.

**Перевірте:** клік на картку відкриває рецепт, пункт Recipes у меню лишається активним.

**Що тренуємо:** папку `[id]`, `params` як Promise, `PageProps`.

### 🟡 Крок 5. Завантаження і помилка

Показати стани, які в модулі 3 робили через `isLoading` та `isError`.

1. Створити `app/recipes/loading.tsx` з компонентом `Loading`:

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
- Тимчасово змініть у `.env.local` адресу на `API_URL=http://localhost:9999` і оновіть сторінку: є повідомлення про помилку. Поверніть адресу й натисніть Try again: рецепти зʼявились. У режимі розробки поверх сторінки відкриється вікно Next.js з помилкою, закрийте його.

**Що тренуємо:** `loading.tsx`, `error.tsx`, повторний запит через `retry`.

### 🔴 Крок 6. Рецепт не знайдено

Адреса `/recipes/hello` зараз показує `Something went wrong`. Замінити це на зрозуміле повідомлення.

1. У `getRecipeById` перед перевіркою `res.ok` повернути `null`, якщо `res.status === 404`.
2. У `RecipePage`, якщо рецепта немає, викликати `notFound()` з `next/navigation`.
3. Створити `app/recipes/[id]/not-found.tsx` з компонентом `RecipeNotFound`:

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
