# Q&A-сесія: Форми та ефекти M3

Починаємо застосунок **Recipe Box**: список рецептів, пошук за назвою і вікно з подробицями. Це один проєкт до кінця курсу: у модулі 4 додаємо форму, у модулях 5–8 переносимо його на Next.js.

Компоненти з розміткою і стилями вже створено в папці `src/components`. Вони статичні: показують дані-приклад і поки не підключені в `App`. На занятті додаємо до них пропси, стан, запити та ефекти.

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

```txt
src/
├── components/
│   ├── App/
│   ├── ErrorMessage/        готовий
│   ├── Loader/              готовий
│   ├── RecipeGrid/
│   ├── RecipeModal/
│   └── SearchForm/
├── services/recipeService.ts
├── types/recipe.ts
└── vite-env.d.ts
```

Усі файли зі схеми вже є.

## API

| Запит                  | Відповідь                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `GET /recipes?search=` | `{ recipes, page, perPage, totalItems, totalPages }`, перші 12 рецептів; порожній `search` — без пошуку |

Кожен запит потребує заголовка `Authorization: Bearer <токен>`. Без нього відповідь 401.

## Запити для перевірки

| Запит        | Результат          |
| ------------ | ------------------ |
| `chicken`    | 8 рецептів         |
| `salad`      | 5 рецептів         |
| `zzz`        | нічого не знайдено |
| порожнє поле | знову весь список  |

## Тексти повідомлень

| Де                                | Коли                    | Текст                                            |
| --------------------------------- | ----------------------- | ------------------------------------------------ |
| `fetchRecipes`, `throw new Error` | `!res.ok`               | `` `Request failed with status ${res.status}` `` |
| `App`, `toast.error`              | масив рецептів порожній | `No recipes found for your request.`             |
| `Loader` (уже в компоненті)       | триває запит            | `Loading recipes, please wait...`                |
| `ErrorMessage` (уже в компоненті) | запит не вдався         | `There was an error, please try again...`        |

## Кроки

### 🟢 Крок 1. Змінні оточення, типи і сервіс

Винести запит до бекенда в окрему функцію. Файли вже є, у них потрібно дописати типи й код.

1. У `src/vite-env.d.ts` замінити `unknown` на тип змінних `VITE_API_URL` і `VITE_API_TOKEN`.
2. У `src/types/recipe.ts` замінити `unknown` на правильні типи за прикладом нижче. `Difficulty` — один із трьох рядків: `"Easy"`, `"Medium"` або `"Hard"`. Поле `rating` — число або `null`.
3. У `src/services/recipeService.ts` прочитати змінні оточення в константи `apiUrl` і `apiToken`.
4. Описати тип відповіді `RecipesResponse` з полем `recipes` — масивом `Recipe`. Решту полів відповіді не використовуємо, тому й не описуємо.
5. Дописати `fetchRecipes`: параметр `query` — рядок, тип результату — `Promise<Recipe[]>`.
6. Виконати запит на `/recipes`. Параметр `search` додати через `URLSearchParams`, токен — у заголовку:

```ts
const res = await fetch(`${apiUrl}/recipes?${params}`, {
  headers: { Authorization: `Bearer ${apiToken}` },
});
```

7. Якщо `!res.ok`, кинути помилку з текстом із таблиці.
8. Прочитати тіло відповіді й повернути масив `recipes`.

Приклад рецепта:

```json
{
  "id": "1",
  "name": "Classic Margherita Pizza",
  "image": "http://localhost:3001/images/recipes/1.webp",
  "cuisine": "Italian",
  "difficulty": "Easy",
  "timeMinutes": 35,
  "servings": 4,
  "rating": 4.6,
  "ingredients": ["Pizza dough", "Tomato sauce"],
  "instructions": ["Preheat the oven to 475°F (245°C).", "Slice and serve hot."]
}
```

**Перевірте:** `npx tsc -b` не показує помилок. Дані побачимо на кроці 2.

**Що тренуємо:** змінні оточення, заголовок `Authorization`, `URLSearchParams`, типізацію відповіді, перевірку `res.ok`.

### 🟢 Крок 2. Список рецептів

Завантажити рецепти одразу після відкриття сторінки й показати їх картками.

1. Створити в `App` стан `recipes` типу `Recipe[]` з початковим значенням `[]`.
2. Додати ефект з порожнім масивом залежностей. Усередині оголосити асинхронну функцію `loadRecipes`, викликати в ній `fetchRecipes("")`, записати результат у стан і одразу викликати саму функцію.
3. Описати в `RecipeGrid` тип `RecipeGridProps`: `recipes: Recipe[]` і `onSelect: (recipe: Recipe) => void`.
4. Вивести по одному `li` для кожного рецепта через `map`. `key` — `recipe.id`.
5. Замінити дані-приклад на дані рецепта: фото й `alt`, складність, кухню, назву, час, порції.
6. До класу `styles.badge` додати через `clsx` клас складності: `styles.easy`, `styles.medium` або `styles.hard`.
7. Оцінку показувати, лише якщо вона є:

```tsx
{
  recipe.rating !== null && (
    <span className={styles.metaItem}>
      <Star size={16} />
      {recipe.rating}
    </span>
  );
}
```

8. На клік по картці викликати `onSelect` з рецептом. Поки що передати з `App` функцію, яка виводить рецепт у консоль.
9. В `App` показати список, лише якщо `recipes.length > 0`:

```tsx
<section>
  <h2 className={styles.heading}>Recipes</h2>
  <RecipeGrid recipes={recipes} onSelect={(recipe) => console.log(recipe)} />
</section>
```

**Перевірте:** на сторінці 12 карток з фото, бейджі Easy і Medium мають різний колір. У Network два однакові запити: у режимі розробки StrictMode запускає ефект двічі.

**Що тренуємо:** запит в ефекті, `async/await` усередині ефекту, `map` і `key`, умовні класи через `clsx`.

### 🟡 Крок 3. Завантаження і помилка

Показати користувачу, що відбувається із запитом. Компоненти `Loader` і `ErrorMessage` готові.

1. Створити в `App` стани `isLoading` з початковим значенням `true` (запит стартує одразу) та `isError` зі значенням `false`.
2. Обгорнути запит у `loadRecipes` у `try…catch…finally`: у `catch` увімкнути `isError`, у `finally` вимкнути `isLoading`.
3. На початку `<main>` показати компоненти за умовою:

```tsx
{
  isLoading && <Loader />;
}
{
  isError && <ErrorMessage />;
}
```

**Перевірте:** після оновлення сторінки на мить видно `Loading recipes, please wait...`. Тимчасово зіпсуйте токен у `.env.local` і перезапустіть `npm run dev`: сервер відповідає 401, на сторінці — повідомлення про помилку.

**Що тренуємо:** окремі стани для даних, завантаження й помилки, `try…catch…finally`.

### 🟡 Крок 4. Пошук

Передати назву страви з форми в `App` і завантажити нові рецепти.

1. Описати в `SearchForm` тип `SearchFormProps`: `onSearch: (query: string) => void` і `isLoading: boolean`.
2. Звʼязати підпис з полем: отримати `fieldId` з хука `useId`, додати `htmlFor` до `label` і такий самий `id` до `input`: `` `${fieldId}-query` ``.
3. Написати `handleFormSubmit(formData: FormData)` і передати її в атрибут `action` форми. Прочитати поле: `formData.get("query") as string`. Викликати `onSearch` з текстом без пробілів по краях.
4. Передати `isLoading` у `disabled` кнопки.
5. В `App` написати асинхронну функцію `searchRecipes(query: string)`. На початку очистити рецепти, скинути помилку й увімкнути завантаження.
6. Далі виконати `fetchRecipes(query)` у такому самому `try…catch…finally`, як на кроці 3. Якщо масив порожній, показати `toast.error` з текстом із таблиці.
7. Відрендерити `<SearchForm onSearch={searchRecipes} isLoading={isLoading} />` у шапці під описом, а `<Toaster theme="light" />` — у кінці розмітки. `toast` і `Toaster` — з бібліотеки `sonner`.

**Перевірте:** `chicken` показує 8 рецептів, `zzz` — сповіщення, порожнє поле повертає весь список. У DevTools → Network увімкніть Offline: новий пошук показує помилку.

**Що тренуємо:** Form Actions, `FormData`, `useId`, колбек у пропсах. Запит після дії користувача — в обробнику, запит після відкриття сторінки — в ефекті.

### 🟡 Крок 5. Вікно рецепта

Показати подробиці рецепта у вікні поверх сторінки. Розмітка вікна вже є в `RecipeModal`.

1. Створити в `App` стан `selectedRecipe` типу `Recipe | null` з початковим значенням `null`. Передати `setSelectedRecipe` в `onSelect` сітки.
2. Описати тип `RecipeModalProps`: `recipe: Recipe` і `onClose: () => void`.
3. Замінити дані-приклад на дані рецепта. Складність вивести малими літерами через `toLowerCase()`. Інгредієнти й кроки — через `map`, `key` — сам текст.
4. Відрендерити розмітку через `createPortal` з `react-dom` у `document.body`.
5. Звʼязати вікно із заголовком: `titleId` з `useId`, `id={titleId}` на `h2` і `aria-labelledby={titleId}` на елементі з `role="dialog"`.
6. Закривати вікно кнопкою і кліком на бекдроп:

```tsx
const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
  if (event.target === event.currentTarget) {
    onClose();
  }
};
```

7. Написати в `App` функцію `closeModal`, яка записує `null` у `selectedRecipe`, і показати вікно:

```tsx
{
  selectedRecipe !== null && (
    <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
  );
}
```

**Перевірте:** вікно закривається кнопкою і кліком на бекдроп, а клік усередині вікна його не закриває. У DOM вікно лежить у кінці `body`.

**Що тренуємо:** портал, `null` замість окремого прапорця, `event.target` і `event.currentTarget`, доступність вікна.

### 🟡 Крок 6. Escape і блокування прокрутки

Додати в `RecipeModal` ефект з очищенням.

1. Оголосити в ефекті функцію `handleKeyDown(event: KeyboardEvent)`. Якщо `event.key === "Escape"`, вона викликає `onClose`.
2. Додати слухач `keydown` на `document`.
3. Там само встановити `document.body.style.overflow = "hidden"`.
4. Повернути функцію очищення: вона знімає слухач і записує в `overflow` порожній рядок.
5. Указати `onClose` у масиві залежностей.

**Перевірте:** поки вікно відкрите, сторінка не прокручується. `Escape` закриває вікно, і прокрутка знову працює.

**Що тренуємо:** `useEffect`, масив залежностей, функцію очищення.
