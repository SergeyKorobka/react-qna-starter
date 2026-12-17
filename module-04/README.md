# Q&A-сесія: Форми з React Hook Form M4

Застосунок **Recipe Book**: форма нового рецепта з перевіркою полів і відправкою на сервер. Задача одна, ментор розвʼязує її по кроках.

Розмітка форми вже готова у файлі `src/components/RecipeForm/RecipeForm.tsx`, тому весь час іде на схему, перевірку й відправку. Стилі в темній темі лежать у файлах `.module.css`. Місця, де розмітка додається динамічно, позначено коментарями з прикладом і потрібним класом.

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

## Структура після виконання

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

## Кроки

Кроки 1–6 — основа. Кроки 7–8 виконуємо, якщо лишається час.

### 🟢 Крок 1. Кухні для списку

Завантажити список кухонь і передати його у форму.

1. Скопіювати `.env.example` у `.env.local` і перезапустити `npm run dev`.
2. Описати змінну `VITE_API_URL` у файлі `src/vite-env.d.ts`.
3. Створити у `src/types/recipe.ts` тип `Recipe`.
4. Створити у `src/services/recipeService.ts` функцію `fetchCuisines(): Promise<string[]>`. Адреса — `/recipes?limit=0&select=cuisine`. Сервер повертає обʼєкт з масивом `recipes`.
5. Перевірити `res.ok`, прибрати повтори через `Set` і впорядкувати кухні за абеткою.
6. Створити в `App` стани `cuisines` та `isError` і завантажити кухні в ефекті, який виконується один раз.
7. Додати в `RecipeForm` проп `cuisines: string[]` і передати в нього масив.
8. Якщо запит не вдався, показати повідомлення над формою.

```ts
export type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
  mealType: string[];
  prepTimeMinutes: number;
  servings: number;
  ingredients: string[];
  authorEmail?: string;
  publishDate?: string;
};
```

```tsx
<p className={styles.message}>
  Could not load cuisines. Please reload the page.
</p>
```

**Перевірте:** `console.log(cuisines)` у `RecipeForm` показує масив кухонь без повторів.

**Що тренуємо:** повторення модуля 3: змінні оточення, сервіс, запит в ефекті.

### 🟢 Крок 2. Поля під керуванням React Hook Form

Підключити всі поля форми до бібліотеки.

1. Описати над компонентом схему `recipeSchema` поки без правил: `z.string()` для текстових полів, списку, радіокнопок і дати, `z.array(z.string())` для чекбоксів, `z.coerce.number()` для чисел.
2. Вивести тип `RecipeFormValues` через `z.infer`.
3. Першим рядком у тілі компонента написати `"use no memo";`.
4. Викликати `useForm<RecipeFormValues>` з `defaultValues`: `prepTimeMinutes` — `30`, `servings` — `2`, `mealType` — `[]`, решта — порожні рядки.
5. Підключити кожне поле через `register`. Радіокнопки отримують одну назву `difficulty`, чекбокси — `mealType`.
6. Створити опції списку з масиву `cuisines`.
7. Написати `handleFormSubmit`, яка виводить значення в консоль, і передати її в `onSubmit` через `handleSubmit`.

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

1. Додати правила з таблиці.
2. Підключити схему через `resolver: zodResolver(recipeSchema)` і `mode: "onTouched"`. Узагальнений тип у `useForm` прибрати.
3. Додати `noValidate` на форму.
4. Показати `errors` під кожним полем, крім Meal type. Місця позначено коментарями «Крок 3».

| Поле | Правило | Текст помилки |
| --- | --- | --- |
| `name` | від 3 до 60 символів без пробілів по краях | `At least 3 characters` / `Up to 60 characters` |
| `cuisine` | обовʼязкове | `Choose a cuisine` |
| `difficulty` | обовʼязкове | `Choose a difficulty` |
| `ingredients` | від 1 до 500 символів без пробілів по краях | `Add at least one ingredient` / `Up to 500 characters` |

```tsx
{errors.name && <p className={styles.error}>{errors.name.message}</p>}
```

**Перевірте:** порожня форма не відправляється, рамки полів з помилками стають червоними. Помилка назви зникає після третьої літери.

**Що тренуємо:** правила Zod, порядок `trim` і `min`, `zodResolver`, `formState.errors`, режим `onTouched`.

### 🟡 Крок 4. Особливі поля

Додати правила для полів, які дають не те значення, якого чекаємо.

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

1. Додати в сервіс функцію `createRecipe(recipe: Omit<Recipe, "id">): Promise<Recipe>`. Адреса — `/recipes/add`, метод — `POST`, тіло — JSON із заголовком `Content-Type`.
2. Зробити `handleFormSubmit` асинхронною і викликати в ній `createRecipe`.
3. Перетворити `ingredients` з рядка на масив: поділити за переносом рядка, прибрати пробіли по краях і порожні рядки.
4. Показати сповіщення з назвою з відповіді сервера: `Recipe added: …`.
5. Додати `<Toaster theme="dark" />` в `App`.
6. Поки триває запит (`isSubmitting`), кнопка неактивна і має текст `Adding...`.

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

1. У `createRecipe` замінити помилку мережі текстом `No connection to the server. Try again.`.
2. Якщо відповідь неуспішна, узяти текст із поля `message` тіла відповіді. Запасний текст — `Could not add the recipe. Try again.`.
3. У `handleFormSubmit` обгорнути запит у `try…catch` і викликати `setError("root", { message })`.
4. Якщо помилка не є екземпляром `Error`, показати `Something went wrong. Try again.`.
5. Показати `errors.root` над кнопкою.

```tsx
{errors.root && <p className={styles.formError}>{errors.root.message}</p>}
```

**Перевірте два сценарії:**

- DevTools → Network → Offline: зʼявляється `No connection to the server. Try again.`, дані лишаються у формі.
- Тимчасово замініть у `createRecipe` адресу `/recipes/add` на `/http/400/This recipe already exists`. Сервер відповість кодом 400, і цей текст буде над кнопкою. Потім поверніть адресу назад.

**Що тренуємо:** `try…catch` у сабміті, `setError("root")`, `unknown` та `instanceof Error`.

### 🔴 Крок 8. Останній рецепт (додатково)

Показати доданий рецепт праворуч від форми й зберегти його після перезавантаження.

1. Створити компонент `RecipePreview` з пропсом `recipe: Recipe`.
2. Створити в `App` стан `lastRecipe` через `useLocalStorage<Recipe | null>("qna-last-recipe", null)` з бібліотеки `usehooks-ts`.
3. Додати в `RecipeForm` проп `onCreated: (recipe: Recipe) => void` і викликати його після успішної відправки.
4. Якщо `lastRecipe` не дорівнює `null`, показати `RecipePreview`, інакше — текст із класом `empty`.
5. Список `tags` показувати, лише якщо `mealType` не порожній.

```tsx
<article className={styles.card}>
  <h3 className={styles.name}>Recipe name</h3>
  <p className={styles.meta}>Italian, medium</p>
  <p className={styles.meta}>45 min, 4 servings</p>
  <ul className={styles.tags}>
    {/* Елемент для кожного типу страви, key — його назва */}
    <li className={styles.tag}>Dinner</li>
  </ul>
  <h4 className={styles.subtitle}>Ingredients</h4>
  {/* Інгредієнти через кому: recipe.ingredients.join(", ") */}
  <p className={styles.ingredients}>Sorrel, Eggs, Potatoes</p>
</article>
```

**Перевірте:** після перезавантаження сторінки рецепт лишається на місці.

**Що тренуємо:** хук з бібліотеки, `useLocalStorage`, колбек у пропсах, умовний рендеринг.
