# Q&A-сесія: Форми та ефекти M3

Застосунок **Recipe Finder**: пошук рецептів за назвою, картки страв і модальне
вікно з подробицями. Задача одна, ментор розвʼязує її по кроках.

Компоненти з розміткою і стилями вже створено в папці `src/components`. Вони
статичні: показують дані-приклад і поки не підключені в `App`. На занятті
додаємо до них пропси, стан, запити та ефекти.

Дані беремо з навчального API [DummyJSON](https://dummyjson.com/docs/recipes).
Реєстрація і токен не потрібні.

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
│   ├── DifficultyFilter/
│   ├── ErrorMessage/
│   ├── Loader/
│   ├── PopularRecipes/
│   ├── RecipeGrid/
│   ├── RecipeModal/
│   └── SearchForm/
├── services/
│   └── recipeService.ts
├── types/
│   └── recipe.ts
├── index.css
├── main.tsx
└── vite-env.d.ts
```

Усі файли зі схеми вже є. Створити потрібно тільки `.env.local` (крок 2).

## Запити для перевірки

| Запит | Результат |
| --- | --- |
| `chicken`, `salad`, `pasta` | є рецепти |
| `zzz` | нічого не знайдено |

## Тексти повідомлень

| Де                                    | Коли                                | Текст                                            |
| ------------------------------------- | ----------------------------------- | ------------------------------------------------ |
| `SearchForm`, `toast.error`           | порожнє поле або самі пробіли       | `Please enter a recipe name.`                    |
| `recipeService.ts`, `throw new Error` | відповідь неуспішна, `!res.ok`      | `` `Request failed with status ${res.status}` `` |
| `App`, `toast.error`                  | масив рецептів порожній             | `No recipes found for your request.`             |
| `ErrorMessage` (уже в компоненті)     | запит завершився будь-якою помилкою | `There was an error, please try again...`        |
| `App`, клас `message`                 | немає рецептів з обраною складністю | `No recipes with this difficulty.`               |

Якщо немає мережі, `fetch` кидає помилку сам, і власний текст для неї не
потрібен. Обидві помилки, мережі та `!res.ok`, ловить один `catch`, а користувач
бачить `ErrorMessage`.

## Кроки

Кроки 1–6 — основа. Кроки 7–8 виконуємо, якщо лишається час.

### 🟢 Крок 1. Форма пошуку

Навчити `SearchForm` передавати назву страви в `App` через колбек-проп.

1. Описати тип `SearchFormProps` з пропсом `onSearch: (query: string) => void` і
   додати проп у компонент.
2. Звʼязати підпис з полем: отримати `fieldId` з хука `useId`, додати `htmlFor`
   до `label` і такий самий `id` до `input`: `` `${fieldId}-query` ``.
3. Написати функцію `handleFormSubmit(formData: FormData)` і передати її в
   атрибут `action` форми.
4. Прочитати значення поля `query` з `formData`.
5. Якщо поле порожнє або містить лише пробіли, показати
   `toast.error("Please enter a recipe name.")` з бібліотеки `sonner` і вийти з
   функції.
6. Інакше викликати `onSearch` з текстом без пробілів на початку й у кінці.
7. В `App` відрендерити `SearchForm` у шапці під описом і
   `<Toaster theme="light" />` з бібліотеки `sonner` у кінці розмітки. Поки що
   передати в `onSearch` функцію, яка виводить запит у консоль.

**Перевірте:** порожня форма показує сповіщення, а після пошуку запит є в
консолі й поле очищене.

**Що тренуємо:** Form Actions, `FormData`, `useId`, колбек у пропсах, сповіщення
`sonner`.

### 🟢 Крок 2. Змінна оточення, типи і сервіс

Винести запит до API в окрему функцію. Файли вже є, у них потрібно дописати типи
й код.

1. Скопіювати `.env.example` у `.env.local` і перезапустити `npm run dev`.
2. У `src/vite-env.d.ts` указати тип змінної `VITE_API_URL`.
3. У `src/types/recipe.ts` замінити `unknown` на правильні типи. `Difficulty` —
   один із трьох рядків: `"Easy"`, `"Medium"` або `"Hard"`. Типи полів `Recipe`
   визначити за прикладом відповіді нижче. Для поля `difficulty` використати тип
   `Difficulty`.
4. У `src/services/recipeService.ts` прочитати адресу API зі змінної оточення в
   константу `apiUrl`.
5. Описати тип відповіді `RecipesResponse` з полем `recipes` — масивом `Recipe`.
6. Дописати функцію `fetchRecipes`: параметр `query` — рядок, тип результату —
   `Promise<Recipe[]>`.
7. Виконати запит на `/recipes/search`. Параметр `q` додати через
   `URLSearchParams`.
8. Якщо `!res.ok`, кинути помилку з текстом
   `` `Request failed with status ${res.status}` ``.
9. Прочитати тіло відповіді й повернути з функції масив `recipes`.

Приклад відповіді сервера:

```json
{
  "recipes": [
    {
      "id": 1,
      "name": "Classic Margherita Pizza",
      "image": "https://cdn.dummyjson.com/recipe-images/1.webp",
      "cuisine": "Italian",
      "difficulty": "Easy",
      "prepTimeMinutes": 20,
      "cookTimeMinutes": 15,
      "servings": 4,
      "rating": 4.6,
      "ingredients": ["Pizza dough", "Tomato sauce"],
      "instructions": [
        "Preheat the oven to 475°F (245°C).",
        "Slice and serve hot."
      ]
    }
  ],
  "total": 2,
  "skip": 0,
  "limit": 2
}
```

Сервер повертає й інші поля, але ми описуємо тільки ті, які використовуємо.

**Перевірте:** якщо викликати `fetchRecipes("salad").then(console.log)` у
функції, яку передали в `onSearch`, у консолі буде масив рецептів.

**Що тренуємо:** змінні оточення, `URLSearchParams`, типізацію відповіді
сервера, перевірку `res.ok`.

### 🟡 Крок 3. Пошук, завантаження і помилка

Запустити запит із форми та показати його стан. Компоненти `Loader` і
`ErrorMessage` уже готові.

1. Створити в `App` стани: `query` (початкове значення `""`), `recipes` (тип
   `Recipe[]`, початкове значення `[]`), `isLoading` і `isError` (початкове
   значення `false`).
2. Написати асинхронну функцію `searchRecipes(newQuery: string)` і передати її в
   `onSearch` замість виводу в консоль.
3. На початку функції записати `newQuery` у стан `query`, очистити рецепти,
   скинути помилку й увімкнути завантаження.
4. Викликати `fetchRecipes(newQuery)` у `try…catch` і записати результат у стан
   `recipes`.
5. Якщо масив порожній, показати
   `toast.error("No recipes found for your request.")`.
6. У `catch` увімкнути `isError`, у `finally` вимкнути `isLoading`.
7. Усередині `<main>` показати `Loader`, коли `isLoading` дорівнює `true`, і `ErrorMessage`, коли
   `isError` дорівнює `true`.
8. Додати в `SearchForm` проп `isLoading: boolean` і передати його в `disabled`
   кнопки.

**Перевірте:** запит `zzz` показує сповіщення. У DevTools → Network увімкніть
Offline: новий пошук показує `There was an error, please try again...`.

**Що тренуємо:** асинхронний запит з обробника, окремі стани для даних,
завантаження й помилки, `try…catch…finally`.

### 🟡 Крок 4. Сітка рецептів

Показати знайдені рецепти в `RecipeGrid`. Розмітка картки вже є, у ній замінюємо
дані-приклад на справжні.

1. Описати тип `RecipeGridProps`: `recipes: Recipe[]` і
   `onSelect: (recipe: Recipe) => void`.
2. Вивести по одному `li` для кожного рецепта через `map`. `key` узяти з
   `recipe.id`.
3. Підставити дані рецепта: `image` і `name` для фото та його `alt`,
   `difficulty`, `cuisine`, `name`, `servings`.
4. Час порахувати як суму `prepTimeMinutes` і `cookTimeMinutes`.
5. Рейтинг показати з одним знаком після коми через `toFixed(1)`.
6. До базового класу `styles.badge` додати через `clsx` клас складності:
   `styles.easy`, `styles.medium` або `styles.hard`.
7. На клік по картці викликати `onSelect` з рецептом.
8. В `App` показати заголовок і `RecipeGrid`, лише якщо `recipes.length > 0`.
   Поки що передати в `onSelect` функцію, яка виводить рецепт у консоль.

Розмітка результатів для `App`:

```tsx
<section>
  <div className={styles.toolbar}>
    <h2 className={styles.heading}>Results for “{query}”</h2>
  </div>
  {/* RecipeGrid */}
</section>
```

**Перевірте:** запит `chicken` показує картки, а бейджі Easy і Medium мають
різний колір. Клік на картку виводить рецепт у консоль.

**Що тренуємо:** `map`, `key` з `id`, умовні класи через `clsx`, умовний
рендеринг порівнянням.

### 🟡 Крок 5. Модальне вікно

Показати подробиці рецепта у вікні поверх сторінки. Розмітка вікна вже є в
`RecipeModal`.

1. Створити в `App` стан `selectedRecipe` типу `Recipe | null` з початковим
   значенням `null`.
2. Передати в `onSelect` компонента `RecipeGrid` функцію, яка записує рецепт у
   `selectedRecipe`.
3. Створити в `App` функцію `closeModal`, яка записує в `selectedRecipe`
   значення `null`.
4. Описати тип `RecipeModalProps`: `recipe: Recipe` і `onClose: () => void`.
5. Замінити дані-приклад на дані рецепта. Складність вивести малими літерами
   через `toLowerCase()`.
6. Вивести інгредієнти та інструкції через `map`. `key` — сам текст рядка.
7. Звʼязати вікно із заголовком: отримати `titleId` з хука `useId`, додати
   `id={titleId}` до `h2` і `aria-labelledby={titleId}` до елемента з
   `role="dialog"`.
8. Відрендерити розмітку через `createPortal` з `react-dom` у `document.body`.
9. Закривати вікно кліком на кнопку: викликати `onClose`.
10. Закривати вікно кліком на бекдроп. Написати
    `handleBackdropClick(event: React.MouseEvent<HTMLDivElement>)`, яка викликає
    `onClose`, тільки якщо `event.target === event.currentTarget`.
11. Показувати `RecipeModal` в `App`, лише коли `selectedRecipe` не дорівнює
    `null`. Передати в нього `selectedRecipe` і `closeModal`.

**Перевірте:** вікно закривається кнопкою і кліком на бекдроп, а клік усередині
вікна його не закриває. У DOM вікно лежить у кінці `body`.

**Що тренуємо:** портал, стан `null` замість окремого прапорця,
`React.MouseEvent`, доступність вікна.

### 🟡 Крок 6. Escape і блокування прокрутки

Додати в `RecipeModal` ефект з очищенням.

1. Оголосити в ефекті функцію `handleKeyDown(event: KeyboardEvent)`. Якщо
   натиснуто `Escape`, вона викликає `onClose`.
2. Додати слухач `keydown` на `document`.
3. Там само встановити `document.body.style.overflow = "hidden"`.
4. Повернути з ефекту функцію очищення: вона знімає слухач і записує в
   `overflow` порожній рядок.
5. Указати `onClose` у масиві залежностей.

**Перевірте:** поки вікно відкрите, сторінка не прокручується. `Escape` закриває
вікно, і прокрутка знову працює.

**Що тренуємо:** `useEffect`, масив залежностей, функцію очищення, подвійний
запуск ефекту в StrictMode.

### 🔴 Крок 7. Популярні рецепти на старті

Поки користувач нічого не шукав, показати шість рецептів з найвищим рейтингом.
Завантажує їх `App` у ті самі стани, що й пошук, а `PopularRecipes` лише
показує.

1. Дописати в сервісі функцію `fetchPopularRecipes(): Promise<Recipe[]>`. Адреса
   — `/recipes`, параметри: `sortBy=rating`, `order=desc`, `limit=6`.
2. Якщо `!res.ok`, кинути помилку з текстом
   `` `Request failed with status ${res.status}` ``.
3. В `App` змінити початкове значення `isLoading` на `true`: запит стартує
   одразу після монтування.
4. Додати в `App` ефект з порожнім масивом залежностей. Усередині ефекту
   оголосити асинхронну функцію `loadPopularRecipes` і одразу викликати її.
5. У `loadPopularRecipes` викликати `fetchPopularRecipes()` у
   `try…catch…finally` і оновити стани `recipes`, `isError` та `isLoading`.
6. Описати тип `PopularRecipesProps`: `recipes: Recipe[]` і
   `onSelect: (recipe: Recipe) => void`. Відрендерити під заголовком
   `RecipeGrid`.
7. Показати `PopularRecipes` в `App`, якщо `query === ""` і рецептів більше
   нуля. Передати в `onSelect` ту саму функцію, що й у сітку результатів.
8. Блок результатів пошуку показувати, лише якщо `query !== ""` і рецептів
   більше нуля.

**Перевірте:** рецепти видно одразу після завантаження сторінки, клік відкриває
вікно, а після першого пошуку цей блок зникає.

**Що тренуємо:** запит в ефекті, `async/await` усередині ефекту, спільний стан
для двох запитів, повторне використання компонентів.

### 🔴 Крок 8. Фільтр за складністю (додатково)

Відфільтрувати знайдені рецепти без нового запиту.

1. Створити в `App` стан `difficulty` типу `Difficulty | ""` з початковим
   значенням `""`. Порожній рядок означає «усі».
2. Описати тип `DifficultyFilterProps`: `value: Difficulty | ""` і
   `onChange: (difficulty: Difficulty | "") => void`.
3. Зробити `select` контрольованим: `value` з пропсу і обробник
   `handleChange(event: React.ChangeEvent<HTMLSelectElement>)`.
4. У `handleChange` викликати `onChange` з `event.currentTarget.value`. Це
   значення має тип `string`, тому уточнити його через `as Difficulty | ""`.
5. Обчислити в `App` масив `visibleRecipes` під час рендеру через `filter`, без
   окремого стану. Передати його в `RecipeGrid` замість `recipes`.
6. Відрендерити `DifficultyFilter` усередині `.toolbar` після заголовка.
7. Скидати `difficulty` до `""` на початку `searchRecipes`.
8. Якщо після фільтрації рецептів немає, замість сітки показати повідомлення:

```tsx
<p className={styles.message}>No recipes with this difficulty.</p>
```

**Перевірте:** запит `chicken` і фільтр Easy показують менше карток, Hard
показує повідомлення, а новий пошук скидає фільтр.

**Що тренуємо:** контрольований елемент, `React.ChangeEvent`, похідні дані,
підйом стану.
