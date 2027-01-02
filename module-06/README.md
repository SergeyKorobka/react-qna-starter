# Q&A-сесія: Next.js, робота з даними M6

Продовжуємо **Recipe Box** з модуля 5. Сьогодні додаємо пошук і фільтр, які живуть в адресі сторінки, кеш і створення рецепта через Server Action.

Стартовий проєкт — це готовий результат модуля 5 і нові компоненти з розміткою та стилями. Форма рецепта вже підключена до React Hook Form і схеми Zod, як у модулі 4: лишається відправити дані. Функції сервісів теж готові. Місця, де потрібно дописати код, позначено коментарями з номером кроку.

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

Після кроку 5 для `npm run build` має працювати бекенд: Next.js запитує кухні під час збірки.

## Структура

Нове порівняно з модулем 5:

```txt
actions/
└── recipes.ts
app/recipes/new/
└── page.tsx
components/
├── CuisineFilter/
├── DeleteButton/
├── RecipeForm/
└── SearchBox/
schemas/
└── recipes.ts        готова схема форми
services/
├── cuisines.ts       готова функція getCuisines
└── recipes.ts        готові createRecipe і deleteRecipe
utils/
├── getSearchParam.ts готова функція: параметр адреси як рядок або undefined
└── splitLines.ts     готова функція: текст → масив рядків
```

Усі файли вже є. У `types/recipe.ts` додано готові типи `RecipesQuery` і `RecipePayload`. Сторінку рецепта вже розділено на оболонку й `RecipeContent` усередині `Suspense`: на кроці 4 так само розділимо список.

## API

| Запит                           | Що робить                                                          | Успіх                                                     | Помилки  |
| ------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------- | -------- |
| `GET /recipes?search=&cuisine=` | шукає за назвою, фільтрує за кухнею, нові спочатку, до 12 рецептів | 200, `{ recipes, page, perPage, totalItems, totalPages }` | 401      |
| `GET /cuisines`                 | масив назв кухонь                                                  | 200, `["American", "Asian", …]`                           | 401      |
| `POST /recipes`                 | створює рецепт                                                     | 201, рецепт                                               | 400, 409 |
| `DELETE /recipes/:id`           | видаляє рецепт                                                     | 204                                                       | 404      |

Помилки приходять у форматі `{ "message": "…" }`. Для 409 текст — `A recipe with this name already exists`.

Запити застосунку до бекенда видно в терміналі `npm run dev`. Тримайте його на видноті: на ньому тримаються кроки 2 і 4.

## Тексти повідомлень

| Де                            | Коли                             | Текст                                    |
| ----------------------------- | -------------------------------- | ---------------------------------------- |
| `createRecipeAction`, `error` | дані не пройшли схему            | `Check the recipe fields and try again.` |
| `createRecipeAction`, `error` | помилка не є екземпляром `Error` | `Something went wrong. Try again.`       |

Тексти для сторінок — у розмітці кроків.

## Кроки

Кроки 1–5 — основа. Крок 6 виконуємо, якщо лишається час.

### 🟢 Крок 1. Параметри адреси

Навчити сторінку читати пошук і кухню з адреси.

1. У `getRecipes` додати параметр `query: RecipesQuery`.
2. Створити `const searchParams = new URLSearchParams()`. Якщо є `query.search`, додати параметр `search`, якщо є `query.cuisine` — `cuisine`.
3. Додати рядок параметрів до адреси: `` `${process.env.API_URL}/recipes?${searchParams}` ``.
4. У `RecipesPage` отримати проп `searchParams`. Тип пропсів — `PageProps<"/recipes">`.
5. Прочитати параметри: `const query = await searchParams;`, далі `const search = getSearchParam(query.search);` і так само `cuisine`.
6. Передати їх у запит: `getRecipes({ search, cuisine })`.
7. Якщо `recipes.length` дорівнює 0, замість `RecipeGrid` показати повідомлення:

```tsx
<MessagePanel
  title="No recipes found"
  text="Try another name or cuisine."
  role="status"
/>
```

**Перевірте:** `/recipes?search=chicken` показує лише страви з куркою, `/recipes?cuisine=Greek` — дві грецькі, `/recipes?search=zzz` — повідомлення.

**Що тренуємо:** `searchParams` як Promise, `URLSearchParams`, порожній стан.

### 🟢 Крок 2. Пошук

Звʼязати поле пошуку з адресою через бібліотеку `nuqs`.

1. В `app/layout.tsx` обгорнути вміст `<body>` у `NuqsAdapter` з `nuqs/adapters/next/app`:

```tsx
<NuqsAdapter>
  <Header />
  <main>{children}</main>
  <Footer />
</NuqsAdapter>
```

2. Вивести пошук над списком рецептів:

```tsx
<div className={styles.filters}>
  <SearchBox />
</div>
```

3. У `SearchBox` отримати значення з адреси:

```tsx
const [search, setSearch] = useQueryState(
  "search",
  parseAsString.withDefault("").withOptions({ shallow: false }),
);
```

4. Додати полю `value={search}` і `onChange={handleChange}`.
5. Написати `handleChange(event: React.ChangeEvent<HTMLInputElement>)`: викликати `setSearch(event.target.value)`.
6. Подивитись у термінал `npm run dev`: запит іде на кожну літеру. Передати в `setSearch` другий аргумент `{ limitUrlUpdates: debounce(300) }`. `debounce` імпортувати з `nuqs`.

**Перевірте:** текст зʼявляється в адресі, список оновлюється після паузи. Після перезавантаження сторінки пошук лишається.

**Що тренуємо:** стан в адресі, `shallow: false`, `debounce`, контрольоване поле.

### 🟡 Крок 3. Фільтр за кухнею

Додати другий параметр і список кухонь.

1. У `RecipesPage` виконати обидва запити одночасно. Функція `getCuisines` у `services/cuisines.ts` готова:

```tsx
const [{ recipes }, cuisines] = await Promise.all([
  getRecipes({ search, cuisine }),
  getCuisines(),
]);
```

2. Описати в `CuisineFilter` тип пропсів з `cuisines: string[]` і вивести `option` через `map`. `key`, `value` і текст — назва кухні.
3. Додати `useQueryState("cuisine", …)` з такими самими налаштуваннями, як у пошуку.
4. Додати `value` і `onChange` на `select`. Тип події — `React.ChangeEvent<HTMLSelectElement>`. `debounce` тут не потрібен.
5. Вивести фільтр поруч із пошуком:

```tsx
<div className={styles.filters}>
  <SearchBox />
  <CuisineFilter cuisines={cuisines} />
</div>
```

**Перевірте:** пошук `chicken` і кухня `Pakistani` разом дають три рецепти. Пункт All cuisines прибирає параметр з адреси.

**Що тренуємо:** `Promise.all`, повторне використання `useQueryState`, контрольований `select`.

### 🟡 Крок 4. Suspense і кеш

Зараз на дані чекає вся сторінка, навіть заголовок. Залишити чекати лише список і не запитувати кухні щоразу.

1. У `app/recipes/page.tsx` створити асинхронний компонент `RecipesContent` без експорту. Тип пропсів — `Pick<PageProps<"/recipes">, "searchParams">`.
2. Перенести в нього читання параметрів, запити, фільтри й список. Повернути їх у фрагменті `<>…</>`.
3. `RecipesPage` зробити звичайною функцією без `async`: заголовок, а під ним замість фільтрів і списку:

```tsx
<Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
  <RecipesContent searchParams={searchParams} />
</Suspense>
```

4. Видалити `app/recipes/loading.tsx`: його роботу виконує `Suspense`.
5. Подивитись у термінал: разом з кожним пошуком іде запит на `/cuisines`.
6. У `getCuisines` першим рядком функції написати `"use cache";`, другим — `cacheLife("hours");`. `cacheLife` імпортувати з `next/cache`.

Рецепти не кешуємо: після додавання список має одразу показати зміни.

**Перевірте:** після оновлення сторінки заголовок Recipes видно одразу, а `Loading…` — лише на місці списку. Пошук більше не викликає запит на `/cuisines`. Якщо в DevTools увімкнено Disable cache, вимкніть цю опцію: з нею Next.js у режимі розробки пропускає кеш.

**Що тренуємо:** `Suspense`, статичну й динамічну частини сторінки, `"use cache"`, `cacheLife`, вибір, що варто кешувати.

### 🟡 Крок 5. Новий рецепт через Server Action

Надіслати форму на сервер без окремого API у застосунку.

1. У `RecipesPage` одразу після `<h1>` додати кнопку. Іконка `Plus` — з `lucide-react`:

```tsx
<ButtonLink href="/recipes/new">
  <Plus size={18} />
  Add recipe
</ButtonLink>
```

2. В `app/recipes/new/page.tsx` зробити сторінку асинхронною, отримати кухні через `getCuisines` і передати їх у форму.
3. У `actions/recipes.ts` першим рядком написати `"use server";` і створити функцію `createRecipeAction(values: unknown)`.
4. Перевірити дані: `const result = recipeFormSchema.safeParse(values);`. Якщо `!result.success`, повернути `{ error: "…" }` з текстом із таблиці.
5. У `try` викликати `createRecipe`: ця функція в сервісі готова, її писали в модулі 4. Передати `...result.data`, а `ingredients` та `instructions` перетворити на масиви через `splitLines`.
6. У `catch` повернути `{ error }`: `error.message`, якщо помилка є екземпляром `Error`, інакше запасний текст.
7. Після `try…catch` викликати `revalidatePath("/recipes")` і `redirect("/recipes")`. Усередині `try` їх ставити не можна: `redirect` кидає виняток, і його перехопить `catch`.
8. У `RecipeForm` зробити `handleFormSubmit` асинхронною: викликати дію, а помилку показати через `setError("root", { message: result.error })`. `setError` отримати з `useForm`.

**Перевірте:**

- Рецепт з назвою `Classic Margherita Pizza` дає помилку `A recipe with this name already exists`, введені дані лишаються у формі.
- Рецепт з новою назвою зʼявляється першим у списку зі стандартним зображенням. Дані для нього — у таблиці нижче.
- У DevTools → Network запит іде на адресу застосунку, а не на бекенд.

Дані для перевірки форми:

| Поле         | Значення                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------ |
| Recipe name  | `Garlic Butter Pasta`                                                                      |
| Cuisine      | `Italian`                                                                                  |
| Difficulty   | `Easy`                                                                                     |
| Time, min    | `20`                                                                                       |
| Servings     | `2`                                                                                        |
| Ingredients  | `Pasta`, `Butter`, `Garlic` — кожен з нового рядка                                         |
| Instructions | `Boil the pasta.`, `Melt the butter with garlic.`, `Mix and serve.` — кожен з нового рядка |

Якщо показуєте заняття вдруге з тим самим токеном, змініть назву або видаліть старий рецепт.

**Що тренуємо:** `"use server"`, перевірку даних на сервері, `revalidatePath`, `redirect`, помилку сервера у формі.

### 🔴 Крок 6. Видалення рецепта (додатково)

1. У `actions/recipes.ts` написати `deleteRecipeAction(id: string)`: викликати готову функцію `deleteRecipe`, потім `revalidatePath` для `/recipes` і `` `/recipes/${id}` ``, потім `redirect("/recipes")`.
2. Описати в `DeleteButton` проп `recipeId: string` і стан `isDeleting` з початковим значенням `false`.
3. За кліком увімкнути `isDeleting` і викликати дію. Поки вона виконується, кнопка неактивна й показує `Deleting…`.
4. Наприкінці `RecipeDetails`, після секції Instructions, додати кнопку:

```tsx
<div>
  <DeleteButton recipeId={recipe.id} />
</div>
```

**Перевірте:** після видалення відкривається список, рецепта в ньому немає.

**Що тренуємо:** виклик Server Action з обробника події, клієнтську кнопку всередині серверного компонента.
