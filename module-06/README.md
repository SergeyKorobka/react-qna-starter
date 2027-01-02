# Q&A-сесія: Next.js, робота з даними M6

Продовжуємо застосунок **Recipe Box** з модуля 5. Сьогодні додаємо пошук і фільтр, які живуть в адресі сторінки, кеш і створення рецепта через Server Action. Ментор розвʼязує задачу по кроках.

Стартовий проєкт — це готовий результат модуля 5 і нові компоненти з розміткою та стилями. Форма рецепта вже підключена до React Hook Form і схеми Zod, як у модулі 4: лишається відправити дані. Місця, де потрібно дописати код, позначено коментарями з номером кроку.

## Як запустити

```bash
npm install
```

Скопіюйте `.env.example` у `.env.local`. Далі потрібні два термінали:

```bash
npm run server   # API: http://localhost:3001
npm run dev      # застосунок: http://localhost:3000
```

Під час кожного запуску `npm run server` дані повертаються до початкових.

## Перевірка

```bash
npm run lint
npm run build
```

Після кроку 6 для `npm run build` має працювати `npm run server`: Next.js запитує кухні під час збірки.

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
├── Pagination/
├── RecipeForm/
└── SearchBox/
schemas/
└── recipes.ts        готова схема форми
services/
└── cuisines.ts
utils/
├── getSearchParam.ts готова функція: параметр адреси як рядок або undefined
└── splitLines.ts     готова функція: текст → масив рядків
```

Усі файли вже є. У `types/recipe.ts` додано готові типи `RecipesQuery` і `RecipePayload`.

## API

| Запит | Що робить | Успіх | Помилки |
| --- | --- | --- | --- |
| `GET /recipes?search=&cuisine=&page=` | шукає за назвою, фільтрує за кухнею, по 12 рецептів на сторінку, нові спочатку | 200, `{ recipes, page, perPage, totalItems, totalPages }` | — |
| `GET /cuisines` | масив назв кухонь | 200, `["American", "Asian", …]` | — |
| `POST /recipes` | створює рецепт | 201, рецепт | 400, 409 |
| `DELETE /recipes/:id` | видаляє рецепт | 200, порожній обʼєкт | 404 |

Помилки 400 і 409 приходять у форматі `{ "message": "…" }`. Для 409 текст — `A recipe with this name already exists`, для 400 — опис поля, яке не підходить.

## Тексти повідомлень

| Де                                       | Коли                             | Текст                                                             |
| ---------------------------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `RecipesPage`, `MessagePanel`            | триває запит                     | `Loading…`                                                        |
| `RecipesPage`, `MessagePanel`, заголовок | нічого не знайдено               | `No recipes found`                                                |
| `RecipesPage`, `MessagePanel`, текст     | нічого не знайдено               | `Try another name or cuisine.`                                    |
| `getCuisines`, `throw new Error`         | `!res.ok`                        | `Failed to load cuisines`                                         |
| `createRecipe`, `throw new Error`        | `!res.ok`                        | `message` з відповіді або `Could not save the recipe. Try again.` |
| `createRecipeAction`, `error`            | дані не пройшли схему            | `Check the recipe fields and try again.`                          |
| `createRecipeAction`, `error`            | помилка не є екземпляром `Error` | `Something went wrong. Try again.`                                |
| `deleteRecipe`, `throw new Error`        | `!res.ok`                        | `Failed to delete the recipe`                                     |

## Кроки

Кроки 1–6 — основа. Кроки 7–8 виконуємо, якщо лишається час.

### 🟢 Крок 1. Параметри адреси

Навчити сторінку читати пошук і кухню з адреси.

1. У `getRecipes` додати параметр `query: RecipesQuery`.
2. Створити `const searchParams = new URLSearchParams()`. Якщо є `query.search`, додати параметр `search`, якщо є `query.cuisine` — `cuisine`.
3. Додати рядок параметрів до адреси: `` `${process.env.API_URL}/recipes?${searchParams}` ``.
4. У `RecipesPage` отримати проп `searchParams`. Тип пропсів — `PageProps<"/recipes">`.
5. Прочитати параметри: `const query = await searchParams;`, далі `const search = getSearchParam(query.search);` і так само `cuisine`.
6. Зібрати їх в обʼєкт `filters` і передати в `getRecipes(filters)`.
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
6. Подивитись у термінал `npm run server`: запит іде на кожну літеру. Передати в `setSearch` другий аргумент `{ limitUrlUpdates: debounce(300) }`. `debounce` імпортувати з `nuqs`.

**Перевірте:** текст зʼявляється в адресі, список оновлюється після паузи. Після перезавантаження сторінки пошук лишається.

**Що тренуємо:** стан в адресі, `shallow: false`, `debounce`, контрольоване поле.

### 🟡 Крок 3. Фільтр за кухнею

Завантажити кухні й додати другий параметр.

1. У `services/cuisines.ts` написати функцію `getCuisines`: запит на `/cuisines`, перевірка `res.ok`, результат типу `string[]`.
2. У `RecipesPage` виконати обидва запити одночасно: `const [{ recipes }, cuisines] = await Promise.all([getRecipes(filters), getCuisines()]);`.
3. Описати в `CuisineFilter` тип пропсів з `cuisines: string[]` і вивести `option` через `map`. `key`, `value` і текст — назва кухні.
4. Додати `useQueryState("cuisine", …)` з такими самими налаштуваннями, як у пошуку.
5. Додати `value` і `onChange` на `select`. Тип події — `React.ChangeEvent<HTMLSelectElement>`. `debounce` тут не потрібен.
6. Вивести фільтр поруч із пошуком:

```tsx
<div className={styles.filters}>
  <SearchBox />
  <CuisineFilter cuisines={cuisines} />
</div>
```

**Перевірте:** пошук `chicken` і кухня `Pakistani` разом дають три рецепти. Пункт All cuisines прибирає параметр з адреси.

**Що тренуємо:** `Promise.all`, повторне використання `useQueryState`, контрольований `select`.

### 🟡 Крок 4. Статична оболонка і Suspense

Зараз на дані чекає вся сторінка, навіть заголовок. Залишити чекати лише список.

1. У `app/recipes/page.tsx` створити асинхронний компонент `RecipesContent` без експорту. Тип пропсів — `Pick<PageProps<"/recipes">, "searchParams">`.
2. Перенести в нього читання параметрів, запити, фільтри й список. Повернути їх у фрагменті `<>…</>`.
3. `RecipesPage` зробити звичайною функцією без `async`: заголовок, а під ним замість фільтрів і списку:

```tsx
<Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
  <RecipesContent searchParams={searchParams} />
</Suspense>
```

4. Так само розділити `app/recipes/[id]/page.tsx`: `await params`, запит і `notFound()` перенести в асинхронний компонент `RecipeContent`. Сторінка повертає:

```tsx
<Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
  <RecipeContent params={params} />
</Suspense>
```

5. Видалити `app/recipes/loading.tsx`: його роботу виконує `Suspense`.

**Перевірте:** після оновлення сторінки заголовок Recipes видно одразу, а `Loading…` — лише на місці списку. `npm run build` позначає `/recipes` знаком `◐`: частина сторінки готова заздалегідь.

**Що тренуємо:** `Suspense`, статичну оболонку, поділ сторінки на статичну й динамічну частини.

### 🟡 Крок 5. Кеш кухонь

Не запитувати однаковий список щоразу.

1. Подивитись у термінал `npm run server`: разом з кожним пошуком іде запит на `/cuisines`.
2. Першим рядком функції `getCuisines` написати `"use cache";`, другим — `cacheLife("hours");`. `cacheLife` імпортувати з `next/cache`.

Рецепти не кешуємо: після додавання список має одразу показати зміни.

**Перевірте:** пошук більше не викликає запит на `/cuisines`. Якщо в DevTools увімкнено Disable cache, вимкніть цю опцію: з нею Next.js у режимі розробки пропускає кеш.

**Що тренуємо:** `"use cache"`, `cacheLife`, вибір, що варто кешувати.

### 🟡 Крок 6. Новий рецепт через Server Action

Надіслати форму на сервер без окремого API у застосунку.

1. У `RecipesPage` одразу після `<h1>` додати кнопку. Іконка `Plus` — з `lucide-react`:

```tsx
<ButtonLink href="/recipes/new">
  <Plus size={18} />
  Add recipe
</ButtonLink>
```

2. В `app/recipes/new/page.tsx` зробити сторінку асинхронною, отримати кухні через `getCuisines` і передати їх у форму.
3. У `services/recipes.ts` написати `createRecipe(payload: RecipePayload)`: метод `POST`, заголовок `Content-Type: application/json`, тіло — `JSON.stringify(payload)`.
4. Якщо `!res.ok`, прочитати відповідь у змінну типу `ErrorResponse` (одне необовʼязкове поле `message?: string`) і кинути помилку з `message` або запасним текстом з таблиці.
5. У `actions/recipes.ts` першим рядком написати `"use server";` і створити функцію `createRecipeAction(values: unknown)`.
6. Перевірити дані: `const result = recipeFormSchema.safeParse(values);`. Якщо `!result.success`, повернути `{ error: "…" }` з текстом із таблиці.
7. У `try` викликати `createRecipe`. Передати `...result.data`, а `ingredients` та `instructions` перетворити на масиви через `splitLines`.
8. У `catch` повернути `{ error }`: `error.message`, якщо помилка є екземпляром `Error`, інакше запасний текст.
9. Після `try…catch` викликати `revalidatePath("/recipes")` і `redirect("/recipes")`. Усередині `try` їх ставити не можна: `redirect` кидає виняток, і його перехопить `catch`.
10. У `RecipeForm` зробити `handleFormSubmit` асинхронною: викликати дію, а помилку показати через `setError("root", { message: result.error })`. `setError` отримати з `useForm`.

**Перевірте:**

- Рецепт з назвою `Classic Margherita Pizza` дає помилку `A recipe with this name already exists`, введені дані лишаються у формі.
- Рецепт з новою назвою зʼявляється першим у списку. Дані для нього — у таблиці нижче.
- У DevTools → Network запит іде на адресу застосунку, а не на порт 3001.

Дані для перевірки форми:

| Поле | Значення |
| --- | --- |
| Name | `Garlic Butter Pasta` |
| Cuisine | `Italian` |
| Difficulty | `Easy` |
| Time, min | `20` |
| Servings | `2` |
| Ingredients | `Pasta`, `Butter`, `Garlic` — кожен з нового рядка |
| Instructions | `Boil the pasta.`, `Melt the butter with garlic.`, `Mix and serve.` — кожен з нового рядка |

**Що тренуємо:** `"use server"`, перевірку даних на сервері, `revalidatePath`, `redirect`, помилку сервера у формі.

### 🔴 Крок 7. Пагінація (додатково)

Показати решту рецептів.

1. У `getRecipes` додати параметр `page` так само, як `search` і `cuisine`.
2. У `RecipesContent` прочитати `const requestedPage = getSearchParam(query.page);` і викликати `getRecipes({ ...filters, page: requestedPage })`. З відповіді отримати ще `page` і `totalPages`.
3. Описати в `Pagination` пропси: `page: number`, `totalPages: number`, `filters: RecipesQuery`.
4. Написати функцію `getPageUrl(pageNumber: number)`: зібрати `URLSearchParams` з `search`, `cuisine` і `page` та повернути `` `/recipes?${params}` ``.
5. Замість кнопки `Previous` показати посилання, якщо попередня сторінка є. За цим зразком зробити `Next`: умова `page < totalPages`, адреса `getPageUrl(page + 1)`.

```tsx
{page > 1 ? (
  <ButtonLink href={getPageUrl(page - 1)} variant="secondary">
    Previous
  </ButtonLink>
) : (
  <Button variant="secondary" disabled>
    Previous
  </Button>
)}
```

6. Вивести поточні числа в тексті `Page … of …`.
7. Показувати `Pagination` під списком, лише якщо список не порожній і `totalPages > 1`.
8. У `SearchBox` і `CuisineFilter` додати `const [, setPage] = useQueryState("page", parseAsString.withOptions({ shallow: false }));`. Разом зі зміною значення викликати `setPage(null)`, у пошуку — з тим самим `debounce`.

**Перевірте:** всього 5 сторінок. На третій сторінці оберіть кухню: список починається спочатку.

**Що тренуємо:** пагінацію через посилання, збереження фільтрів, скидання сторінки.

### 🔴 Крок 8. Видалення рецепта (додатково)

1. У сервісі написати `deleteRecipe(id: string)`: метод `DELETE`, помилка з текстом із таблиці.
2. У `actions/recipes.ts` написати `deleteRecipeAction(id: string)`: викликати `deleteRecipe`, потім `revalidatePath` для `/recipes` і `` `/recipes/${id}` ``, потім `redirect("/recipes")`.
3. Описати в `DeleteButton` проп `recipeId: string` і стан `isDeleting` з початковим значенням `false`.
4. За кліком увімкнути `isDeleting` і викликати дію. Поки вона виконується, кнопка неактивна й показує `Deleting…`.
5. Наприкінці `RecipeDetails`, після секції Instructions, додати кнопку:

```tsx
<div>
  <DeleteButton recipeId={recipe.id} />
</div>
```

**Перевірте:** після видалення відкривається список, рецепта в ньому немає.

**Що тренуємо:** виклик Server Action з обробника події, клієнтську кнопку всередині серверного компонента.
