# Q&A-сесія: Форми з React Hook Form M4

Застосунок **Recipe Book**: форма нового рецепта з перевіркою полів і відправкою на сервер. Задача одна, ментор розвʼязує її по кроках.

Компоненти з розміткою і стилями вже створено в папці `src/components`, тому весь час іде на схему, перевірку й відправку. Місця, де розмітка додається динамічно, позначено коментарями з прикладом і потрібним класом.

Дані беремо з навчального API [DummyJSON](https://dummyjson.com/docs/recipes). Він приймає новий рецепт і повертає його з `id`, але нічого не зберігає. Тому `id` щоразу однаковий.

## Як запустити

```bash
npm install
npm run dev
```

## Перевірка

```bash
npm run lint
npm run build
```

## Структура

```txt
src/
├── components/
│   ├── App/
│   ├── RecipeForm/
│   └── RecipePreview/
├── services/
│   └── recipeService.ts
├── types/
│   └── recipe.ts
├── index.css
├── main.tsx
└── vite-env.d.ts
```

Усі файли зі схеми вже є. Створити потрібно тільки `.env.local` (крок 1).

## Тексти повідомлень

Тексти помилок для полів форми — у таблицях кроків 3 і 4. Решта текстів:

| Де | Коли | Текст |
| --- | --- | --- |
| `fetchCuisines`, `throw new Error` | відповідь неуспішна, `!res.ok` | `` `Request failed with status ${res.status}` `` |
| `App`, клас `message` | кухні не завантажились | `Could not load cuisines. Please reload the page.` |
| `createRecipe`, `throw new Error` | відповідь неуспішна, `!res.ok` | `message` з відповіді або `Could not add the recipe. Try again.` |
| `createRecipe`, `throw new Error` | запит не дійшов до сервера, `.catch` на `fetch` | `No connection to the server. Try again.` |
| `RecipeForm`, `setError("root", …)` | помилка не є екземпляром `Error` | `Something went wrong. Try again.` |
| `RecipeForm`, `toast.success` | рецепт додано | `` `Recipe added: ${recipe.name}` `` |

## Дані для заповнення форми

| Поле | Значення |
| --- | --- |
| Recipe name | `Green borscht` |
| Cuisine | будь-яка зі списку |
| Publish date | сьогодні або пізніше |
| Prep time, min | `45` |
| Servings | `4` |
| Difficulty | `Medium` |
| Meal type | `Lunch` і `Dinner` |
| Ingredients | `Sorrel`, `Eggs`, `Potatoes` — кожен з нового рядка |
| Author email | можна не заповнювати |

## Кроки

Кроки 1–6 — основа. Кроки 7–8 виконуємо, якщо лишається час.

### 🟢 Крок 1. Кухні для списку

Завантажити список кухонь і передати його у форму. Файли типів і сервісу вже є, у них потрібно дописати типи й код.

1. Скопіювати `.env.example` у `.env.local` і перезапустити `npm run dev`.
2. У `src/vite-env.d.ts` указати тип змінної `VITE_API_URL`.
3. У `src/types/recipe.ts` замінити `unknown` на правильні типи за прикладом рецепта нижче. Поля `authorEmail` і `publishDate` — необовʼязкові рядки.
4. У `src/services/recipeService.ts` прочитати адресу API зі змінної оточення в константу `apiUrl`.
5. Описати тип відповіді `CuisinesResponse` з полем `recipes`. Кожен елемент масиву містить лише `id` і `cuisine`: отримати такий тип із `Recipe` через `Pick`.
6. Дописати функцію `fetchCuisines(): Promise<string[]>`. Адреса — `/recipes?limit=0&select=cuisine`: усі рецепти, але тільки з полем `cuisine`.
7. Якщо `!res.ok`, кинути помилку з текстом `` `Request failed with status ${res.status}` ``.
8. Отримати масив назв кухонь через `map`, прибрати повтори через `Set`, упорядкувати за абеткою через `toSorted()` і повернути з функції.
9. Створити в `App` стани `cuisines` (тип `string[]`, початкове значення `[]`) та `isError` (початкове значення `false`).
10. Завантажити кухні в ефекті з порожнім масивом залежностей. Усередині ефекту оголосити асинхронну функцію `loadCuisines` з `try…catch` і викликати її. У `catch` увімкнути `isError`.
11. Описати в `RecipeForm` тип `RecipeFormProps` з пропсом `cuisines: string[]` і передати масив з `App`.
12. Якщо `isError` дорівнює `true`, показати над формою повідомлення:

```tsx
<p className={styles.message}>
  Could not load cuisines. Please reload the page.
</p>
```

Приклад рецепта:

```json
{
  "id": 51,
  "name": "Green borscht",
  "cuisine": "Ukrainian",
  "difficulty": "Medium",
  "mealType": ["Lunch", "Dinner"],
  "prepTimeMinutes": 45,
  "servings": 4,
  "ingredients": ["Sorrel", "Eggs", "Potatoes"]
}
```

**Перевірте:** `console.log(cuisines)` у `RecipeForm` показує масив кухонь без повторів.

**Що тренуємо:** повторення модуля 3: змінні оточення, сервіс, запит в ефекті; службовий тип `Pick`.

### 🟢 Крок 2. Поля під керуванням React Hook Form

Підключити всі поля форми до бібліотеки.

1. Описати над компонентом схему `recipeSchema` поки без правил: `z.string()` для текстових полів, списку, радіокнопок і дати, `z.array(z.string())` для чекбоксів, `z.coerce.number()` для чисел. Назви полів — у таблиці нижче.
2. Вивести тип `RecipeFormValues` через `z.infer<typeof recipeSchema>`.
3. Першим рядком у тілі компонента написати `"use no memo";`.
4. Викликати `useForm<RecipeFormValues>` з `defaultValues`: `prepTimeMinutes` — `30`, `servings` — `2`, `mealType` — `[]`, решта — порожні рядки.
5. Підключити кожне поле через `register`. Усі радіокнопки отримують одну назву `difficulty`, усі чекбокси — `mealType`. Для списку `register` стоїть на `select`, а не на опціях.
6. Вивести опції списку з масиву `cuisines` через `map`. `key`, `value` і текст — назва кухні. Опцію `Choose a cuisine` залишити першою.
7. Написати `handleFormSubmit(values: RecipeFormValues)`, яка виводить значення в консоль, і передати її в `onSubmit` форми як `handleSubmit(handleFormSubmit)`.

| Підпис у формі | Назва поля |
| --- | --- |
| Recipe name | `name` |
| Cuisine | `cuisine` |
| Publish date | `publishDate` |
| Prep time, min | `prepTimeMinutes` |
| Servings | `servings` |
| Difficulty | `difficulty` |
| Meal type | `mealType` |
| Ingredients | `ingredients` |
| Author email | `authorEmail` |

**Перевірте:** після відправки в консолі є обʼєкт з усіма девʼятьма полями. Числа поки що можуть бути рядками: схему ще не підключено до форми. ESLint підкреслить `recipeSchema`, бо поки що з неї беремо лише тип. Попередження зникне на кроці 3.

**Що тренуємо:** `useForm`, `register`, `handleSubmit`, `defaultValues`, `z.infer`, різні типи полів.

### 🟡 Крок 3. Правила і помилки під полями

Додати в схему прості правила, підключити її до форми й показати помилки.

1. Додати в схему правила з таблиці. Текст помилки передати в параметрі `error`.
2. Підключити схему в `useForm` через `resolver: zodResolver(recipeSchema)` і додати `mode: "onTouched"`. Узагальнений тип `<RecipeFormValues>` прибрати.
3. Додати `noValidate` на форму.
4. Отримати `errors` з `formState` і показати помилку під кожним полем, крім Meal type. Готові рядки лежать у коментарях «Крок 3».

| Поле | Правило | Текст помилки |
| --- | --- | --- |
| `name` | від 3 до 60 символів без пробілів по краях | `At least 3 characters` / `Up to 60 characters` |
| `cuisine` | обовʼязкове, `min(1)` | `Choose a cuisine` |
| `difficulty` | обовʼязкове, `min(1)` | `Choose a difficulty` |
| `ingredients` | від 1 до 500 символів без пробілів по краях | `Add at least one ingredient` / `Up to 500 characters` |

**Перевірте:** порожня форма не відправляється, рамки полів з помилками стають червоними. Помилка назви зникає після третьої літери.

**Що тренуємо:** правила Zod, порядок `trim` і `min`, `zodResolver`, `formState.errors`, режим `onTouched`.

### 🟡 Крок 4. Особливі поля

Додати правила для полів, які дають не те значення, якого чекаємо. Помилки під ними вже виводяться з кроку 3.

| Поле | Правило | Текст помилки |
| --- | --- | --- |
| `prepTimeMinutes` | число від 1 до 600 | `At least 1 minute` / `Up to 600 minutes` |
| `servings` | число від 1 до 20 | `At least 1 serving` / `Up to 20 servings` |
| `authorEmail` | необовʼязкове; якщо заповнене — коректний email | `Enter a valid email` |
| `publishDate` | обовʼязкове; не раніше сьогодні | `Select a date` / `This date is in the past` |

1. Для чисел додати `min` і `max` після `z.coerce.number()`.
2. Для email використати `z.email(...).or(z.literal(""))`.
3. Для дати поставити `min(1)`, а після нього `refine` з порівнянням із `new Date().toLocaleDateString("en-CA")`.

**Перевірте:** порожній час дає `At least 1 minute`, порожній email не дає помилки, а вчорашня дата дає `This date is in the past`.

**Що тренуємо:** `z.coerce.number`, необовʼязкове поле через `or`, власне правило `refine`.

### 🟡 Крок 5. Відправка на сервер

Надіслати рецепт POST-запитом.

1. Дописати в сервісі функцію `createRecipe`. Параметр `recipe` має тип `Omit<Recipe, "id">`, бо `id` дає сервер. Тип результату — `Promise<Recipe>`.
2. Виконати запит на `/recipes/add`: метод `POST`, заголовок `Content-Type: application/json`, тіло — `JSON.stringify(recipe)`.
3. Якщо `!res.ok`, кинути помилку з текстом `Could not add the recipe. Try again.`.
4. Повернути з функції рецепт із відповіді сервера.
5. Зробити `handleFormSubmit` асинхронною і викликати в ній `createRecipe`. Передати всі значення форми, а `ingredients` перетворити з рядка на масив: поділити за переносом рядка (`"\n"`), прибрати пробіли по краях і порожні рядки.
6. Показати `` toast.success(`Recipe added: ${recipe.name}`) ``. Назву взяти з відповіді сервера.
7. Додати `<Toaster theme="light" />` з бібліотеки `sonner` в кінець розмітки `App`.
8. Отримати `isSubmitting` з `formState`. Поки триває запит, кнопка неактивна і має текст `Adding...`.

Помилку запиту тут ще ніхто не ловить, вона потрапить у консоль. Користувачу покажемо її на кроці 7.

**Перевірте:** у Network є POST-запит, `ingredients` у ньому — масив, а `servings` — число.

**Що тренуємо:** POST-запит, `Omit`, перетворення даних форми, `isSubmitting`.

### 🟡 Крок 6. Скидання форми

Очистити форму після успішної відправки.

1. Отримати з `useForm` метод `reset` і значення `isSubmitSuccessful` з `formState`.
2. Написати ефект: якщо `isSubmitSuccessful` дорівнює `true`, викликати `reset()`.
3. Указати `isSubmitSuccessful` і `reset` у масиві залежностей.

**Перевірте:** після відправки поля повертаються до початкових значень, а помилка не зʼявляється з першої літери.

**Що тренуємо:** `isSubmitSuccessful`, `reset` в ефекті, залежності ефекту.

### 🔴 Крок 7. Помилка сервера

Показати помилку над кнопкою і зберегти введені дані.

1. У `createRecipe` додати `.catch` на `fetch` і кинути в ньому помилку з текстом `No connection to the server. Try again.`.
2. Описати в сервісі тип `ErrorResponse` з необовʼязковим полем `message` типу `string`.
3. Якщо `!res.ok`, прочитати тіло відповіді: `await res.json().catch(() => ({}))`. Кинути помилку з текстом із поля `message`, а якщо його немає — із запасним текстом `Could not add the recipe. Try again.`.
4. У `handleFormSubmit` обгорнути запит і сповіщення у `try…catch`.
5. У `catch` викликати `setError("root", { message })`. Якщо помилка є екземпляром `Error`, узяти її `message`, інакше — текст `Something went wrong. Try again.`.
6. Показати `errors.root` над кнопкою. Готовий рядок лежить у коментарі «Крок 7».

**Перевірте два сценарії:**

- DevTools → Network → Offline: зʼявляється `No connection to the server. Try again.`, дані лишаються у формі.
- Тимчасово замініть у `createRecipe` адресу `/recipes/add` на `/http/400/This recipe already exists`. Сервер відповість кодом 400, і цей текст буде над кнопкою. Потім поверніть адресу назад.

**Що тренуємо:** `try…catch` у сабміті, `setError("root")`, `unknown` та `instanceof Error`.

### 🔴 Крок 8. Останній рецепт (додатково)

Показати доданий рецепт праворуч від форми й зберегти його після перезавантаження. Розмітка картки вже є в `RecipePreview`.

1. Описати тип `RecipePreviewProps` з пропсом `recipe: Recipe` і замінити дані-приклад на дані рецепта. Складність вивести малими літерами через `toLowerCase()`.
2. Вивести `mealType` через `map`, `key` — назва. Список показувати, лише якщо масив не порожній.
3. Інгредієнти вивести одним рядком через `join(", ")`.
4. Створити в `App` стан `lastRecipe` через `useLocalStorage<Recipe | null>("qna-last-recipe", null)` з бібліотеки `usehooks-ts`.
5. Додати в `RecipeFormProps` проп `onCreated: (recipe: Recipe) => void` і викликати його після сповіщення про успіх. В `App` передати в нього функцію зміни `lastRecipe`.
6. Якщо `lastRecipe` не дорівнює `null`, показати `RecipePreview`, інакше — текст із класом `empty`, який уже є в розмітці.

**Перевірте:** після відправки рецепт зʼявляється праворуч і лишається на місці після перезавантаження сторінки.

**Що тренуємо:** хук з бібліотеки, `useLocalStorage`, колбек у пропсах, умовний рендеринг.
