# Q&A-сесія: Форми з React Hook Form M4

Продовжуємо **Recipe Box** з модуля 3: додаємо форму нового рецепта з перевіркою полів і відправкою на сервер. Новий рецепт зʼявляється першим у списку поруч із формою.

Стартовий проєкт — це готовий результат модуля 3. Розмітка форми, стилі, запит кухонь і допоміжна функція `splitLines` уже є, тому весь час іде на React Hook Form, схему й відправку.

## Як запустити

1. Встановити залежності: `npm install`.
2. Скопіювати `.env.example` у `.env.local`. Адреса бекенда там уже вписана.
3. Отримати токен: відкрити Swagger бекенда (`<адреса бекенда>/docs`), розгорнути `POST /tokens`, натиснути **Try it out**, вписати свій email і натиснути **Execute**. У відповіді буде поле `token`.
4. Вписати токен у `VITE_API_TOKEN` у файлі `.env.local`.
5. Запустити застосунок: `npm run dev`. Після змін у `.env.local` перезапустити цю команду.

Поки бекенд не розміщено на сервері, запустіть [recipe-box-api](https://github.com/SergeyKorobka/recipe-box-api) локально: `npm install`, `cp .env.example .env`, `npm run dev`. У `.env.local` тоді вкажіть `VITE_API_URL=http://localhost:3001`.

Токен один для модулів 3–7. З ним ви працюєте з власною копією 50 рецептів: те, що ви додасте в одному модулі, буде видно і в наступних.

Якщо бекенд відповідає `Invalid token. Get a new one with POST /tokens`, отримайте токен ще раз.

## Перевірка

```bash
npm run lint
npm run build
```

## Структура

Нове порівняно з модулем 3:

```txt
src/
├── components/RecipeForm/
├── schemas/recipe.ts
└── utils/splitLines.ts      готова функція: текст → масив рядків
```

У `types/recipe.ts` додано готовий тип `RecipePayload`, у `recipeService.ts` — готову функцію `fetchCuisines`.

## API

| Запит           | Успіх                  | Помилки                                         |
| --------------- | ---------------------- | ----------------------------------------------- |
| `GET /cuisines` | 200, масив назв кухонь | 401                                             |
| `POST /recipes` | 201, створений рецепт  | 400 — поле не підходить, 409 — така назва вже є |

Помилки приходять у форматі `{ "message": "…" }`. Фото сервер не приймає: кожен новий рецепт отримує стандартне зображення.

## Тексти повідомлень

Тексти помилок для полів — у таблицях кроків 2 і 3.

| Де                                  | Коли                             | Текст                                                            |
| ----------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `createRecipe`, `throw new Error`   | `!res.ok`                        | `message` з відповіді або `Could not add the recipe. Try again.` |
| `RecipeForm`, `toast.success`       | рецепт додано                    | `` `Recipe added: ${recipe.name}` ``                             |
| `RecipeForm`, `setError("root", …)` | помилка не є екземпляром `Error` | `Something went wrong. Try again.`                               |

## Дані для заповнення форми

| Поле         | Значення                                                                               |
| ------------ | -------------------------------------------------------------------------------------- |
| Recipe name  | `Tomato Basil Soup`                                                                    |
| Cuisine      | `Italian`                                                                              |
| Difficulty   | `Easy`                                                                                 |
| Time, min    | `30`                                                                                   |
| Servings     | `2`                                                                                    |
| Ingredients  | `Tomatoes`, `Basil`, `Cream` — кожен з нового рядка                                    |
| Instructions | `Fry the tomatoes.`, `Add basil and cream.`, `Blend and serve.` — кожен з нового рядка |

Якщо показуєте заняття вдруге з тим самим токеном, змініть назву: сервер не приймає однакові.

## Кроки

### 🟢 Крок 1. Поля під керуванням React Hook Form

Підключити всі поля форми до бібліотеки й побачити їхні значення в консолі.

1. Першим рядком у тілі `RecipeForm` написати `"use no memo";`. Це вимикає React Compiler для компонента: з ним React Hook Form працює з помилками.
2. Викликати `useForm` з початковими значеннями:

```tsx
const { register, handleSubmit } = useForm({
  defaultValues: {
    name: "",
    cuisine: "",
    difficulty: undefined,
    timeMinutes: 30,
    servings: 2,
    ingredients: "",
    instructions: "",
  },
});
```

3. Підключити кожне поле через `register`, наприклад `{...register("name")}`. Для списку `register` стоїть на `select`, а не на опціях. Назви полів — ключі з `defaultValues`.
4. Передати у форму `onSubmit={handleSubmit((values) => console.log(values))}`.

**Перевірте:** після відправки в консолі є обʼєкт з усіма сімома полями. Якщо змінити час, він стає рядком: це виправимо на кроці 3.

**Що тренуємо:** `useForm`, `register`, `handleSubmit`, `defaultValues`.

### 🟡 Крок 2. Схема і помилки під полями

Описати правила в одному місці й показати помилки.

1. У `src/schemas/recipe.ts` створити й експортувати схему `recipeFormSchema` через `z.object`. Правила — у таблиці, текст помилки передати в параметрі `error`. Рядок `export {};` прибрати.
2. Для `timeMinutes` і `servings` поки написати лише `z.coerce.number()`.
3. Експортувати тип: `export type RecipeFormValues = z.infer<typeof recipeFormSchema>;`.
4. Додати в `useForm` параметри `resolver: zodResolver(recipeFormSchema)` і `mode: "onTouched"`.
5. Додати `noValidate` на форму, щоб помилки показувала тільки схема.
6. Отримати `errors` через `formState: { errors }` і показати помилку під кожним полем. Готові рядки лежать у коментарях «Крок 2» і «Крок 3».

| Поле           | Правило                                        | Текст помилки                                   |
| -------------- | ---------------------------------------------- | ----------------------------------------------- |
| `name`         | `trim()`, від 3 до 60 символів                 | `At least 3 characters` / `Up to 60 characters` |
| `cuisine`      | `min(1)`: невибраний список дає порожній рядок | `Choose a cuisine`                              |
| `difficulty`   | `z.enum(["Easy", "Medium", "Hard"])`           | `Choose a difficulty`                           |
| `ingredients`  | `trim()`, `min(1)`                             | `Add at least one ingredient`                   |
| `instructions` | `trim()`, `min(1)`                             | `Add at least one step`                         |

Приклад правила:

```ts
name: z
  .string()
  .trim()
  .min(3, { error: "At least 3 characters" })
  .max(60, { error: "Up to 60 characters" }),
```

**Перевірте:** порожня форма не відправляється, рамки полів з помилками червоні. Помилка назви зникає після третьої літери.

**Що тренуємо:** правила Zod, порядок `trim` і `min`, `z.enum`, `z.infer`, `zodResolver`, `formState.errors`, режим `onTouched`.

### 🟡 Крок 3. Числа

Поле `type="number"` віддає рядок, а порожнє поле після перетворення стає нулем. Додати правила, які це враховують.

1. Після `z.coerce.number()` додати `int`, `min` і `max` з таблиці.

| Поле          | Правило            | Текст помилки                                                       |
| ------------- | ------------------ | ------------------------------------------------------------------- |
| `timeMinutes` | ціле, від 1 до 600 | `Enter a whole number` / `At least 1 minute` / `Up to 600 minutes`  |
| `servings`    | ціле, від 1 до 20  | `Enter a whole number` / `At least 1 serving` / `Up to 20 servings` |

**Перевірте:** порожній час дає `At least 1 minute`, `2.5` порції — `Enter a whole number`. У консолі обидва значення — числа.

**Що тренуємо:** `z.coerce.number`, перевірку порожнього числового поля.

### 🟡 Крок 4. Відправка на сервер

Надіслати рецепт і показати його у списку.

1. Дописати в сервісі `createRecipe(payload: RecipePayload): Promise<Recipe>`. Метод — `POST`, адреса — `/recipes`, тіло — `JSON.stringify(payload)`, заголовки:

```ts
headers: {
  Authorization: `Bearer ${apiToken}`,
  "Content-Type": "application/json",
},
```

2. Описати тип `ErrorResponse` з необовʼязковим полем `message: string`. Якщо `!res.ok`, прочитати тіло відповіді в змінну цього типу й кинути помилку з `message` або запасним текстом із таблиці.
3. Повернути рецепт із відповіді сервера.
4. У `RecipeForm` написати асинхронну `handleFormSubmit(values: RecipeFormValues)` і передати її в `handleSubmit`. Викликати в ній `createRecipe`:

```tsx
const recipe = await createRecipe({
  ...values,
  ingredients: splitLines(values.ingredients),
  instructions: splitLines(values.instructions),
});
```

5. Показати `toast.success` з назвою з відповіді сервера.
6. Додати в `RecipeFormProps` проп `onCreated: (recipe: Recipe) => void` і викликати його після сповіщення. В `App` передати функцію, яка додає рецепт на початок списку:

```tsx
const addRecipe = (recipe: Recipe) => {
  setRecipes((prevRecipes) => [recipe, ...prevRecipes]);
};
```

7. Отримати `isSubmitting` з `formState`. Поки триває запит, кнопка неактивна і має текст `Adding...`.
8. Очистити форму після успіху. `reset` отримати з `useForm`, `isSubmitSuccessful` — з `formState`:

```tsx
useEffect(() => {
  if (isSubmitSuccessful) {
    reset();
  }
}, [isSubmitSuccessful, reset]);
```

**Перевірте:** рецепт зʼявляється першим у списку зі стандартним зображенням, поля повертаються до початкових значень. У Network `ingredients` — масив, а `servings` — число.

**Що тренуємо:** POST-запит, перетворення даних форми для сервера, `isSubmitting`, `reset` в ефекті, оновлення списку без нового запиту.

### 🟡 Крок 5. Помилка сервера

Показати причину помилки над кнопкою і зберегти введені дані.

1. Обгорнути вміст `handleFormSubmit` у `try…catch`.
2. У `catch` викликати `setError`, який отримуємо з `useForm`:

```tsx
setError("root", {
  message:
    error instanceof Error
      ? error.message
      : "Something went wrong. Try again.",
});
```

3. Показати `errors.root` над кнопкою. Готовий рядок лежить у коментарі «Крок 5».

**Перевірте:** назва `Classic Margherita Pizza` дає `A recipe with this name already exists`, введені дані лишаються у формі. Змініть назву й відправте ще раз: помилка зникає.

**Що тренуємо:** `setError("root")`, `unknown` у `catch`, `instanceof Error`, помилку, яку знає лише сервер.
