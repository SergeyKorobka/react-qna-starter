# Q&A-сесія: Форми та ефекти M3

Застосунок **Recipe Finder**: пошук рецептів за назвою, картки страв і модальне
вікно з подробицями. Задача одна, ментор розвʼязує її по кроках.

Готові стилі лежать у файлах `.module.css` у папках `src/components`. Файли
компонентів `.tsx` створюються поруч зі стилями. На початку кожного файлу стилів
написано, які класи є, куди їх додати і які з них додаються динамічно.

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

## Структура після виконання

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

## Кроки

Кроки 1–6 — основа. Кроки 7–8 виконуємо, якщо лишається час.

### 🟢 Крок 1. Форма пошуку

Створити компонент `SearchForm`, який передає назву страви в `App` через
колбек-проп.

1. Описати тип `SearchFormProps` з пропсом `onSearch: (query: string) => void`.
2. Додати розмітку. `fieldId` отримати з хука `useId`, іконку `Search`
   імпортувати з `lucide-react`.
3. Написати функцію `handleFormSubmit(formData: FormData)` і передати її в
   атрибут `action` форми.
4. Якщо поле порожнє або містить лише пробіли, показати
   `toast.error("Please enter a recipe name.")` і вийти з функції.
5. Інакше викликати `onSearch` з текстом без пробілів на початку й у кінці.
6. В `App` відрендерити `SearchForm` у шапці та `<Toaster theme="dark" />` в
   кінці розмітки. Поки що `onSearch` виводить запит у консоль.

```tsx
<form className={styles.form}>
  <label className={styles.label} htmlFor={`${fieldId}-query`}>
    Recipe name
  </label>
  <div className={styles.row}>
    <input
      className={styles.input}
      type="text"
      name="query"
      id={`${fieldId}-query`}
      autoComplete="off"
      placeholder="pasta, salad, chicken..."
    />
    <button className={styles.button} type="submit">
      <Search size={18} />
      Search
    </button>
  </div>
</form>
```

**Перевірте:** порожня форма показує сповіщення, а після пошуку запит є в
консолі й поле очищене.

**Що тренуємо:** Form Actions, `FormData`, `useId`, колбек у пропсах, сповіщення
`sonner`.

### 🟢 Крок 2. Змінна оточення, тип і сервіс

Винести запит до API в окрему функцію.

1. Скопіювати `.env.example` у `.env.local` і перезапустити `npm run dev`.
2. Описати змінну `VITE_API_URL` у файлі `src/vite-env.d.ts`.
3. Створити у `src/types/recipe.ts` типи `Difficulty`
   (`"Easy" | "Medium" | "Hard"`) і `Recipe`.
4. Створити у `src/services/recipeService.ts` функцію
   `fetchRecipes(query: string): Promise<Recipe[]>`.
5. Адреса запиту — `/recipes/search`, параметр — `q`. Додати його через
   `URLSearchParams`.
6. Перевірити `res.ok` і кинути помилку, якщо відповідь неуспішна.
7. Описати тип відповіді `RecipesResponse` з полем `recipes` і повернути з
   функції масив рецептів.

```ts
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}
```

```ts
export type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: Difficulty;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  rating: number;
  ingredients: string[];
  instructions: string[];
};
```

**Перевірте:** якщо викликати `fetchRecipes("salad")` в обробнику пошуку, у
консолі буде масив рецептів.

**Що тренуємо:** змінні оточення, `URLSearchParams`, типізацію відповіді
сервера, перевірку `res.ok`.

### 🟡 Крок 3. Пошук, завантаження і помилка

Запустити запит із форми та показати його стан.

1. Створити в `App` стани `query`, `recipes` (тип `Recipe[]`), `isLoading` і
   `isError`.
2. Написати асинхронну функцію `searchRecipes(newQuery)`. Спершу вона записує
   `newQuery` у стан `query`, очищає рецепти й помилку та вмикає завантаження.
3. Викликати `fetchRecipes` у `try…catch`. У `catch` увімкнути `isError`, у
   `finally` вимкнути `isLoading`.
4. Якщо масив порожній, показати
   `toast.error("No recipes found for your request.")`.
5. Створити компоненти `Loader` і `ErrorMessage` без пропсів та показати їх за
   умовою.
6. Додати в `SearchForm` проп `isLoading: boolean` і передати його в `disabled`
   кнопки.

```tsx
// Loader
<p className={styles.text}>Loading recipes, please wait...</p>

// ErrorMessage
<p className={styles.text}>There was an error, please try again...</p>
```

**Перевірте:** запит `zzz` показує сповіщення. У DevTools → Network увімкніть
Offline: новий пошук показує повідомлення про помилку.

**Що тренуємо:** асинхронний запит з обробника, окремі стани для даних,
завантаження й помилки, `try…catch…finally`.

### 🟡 Крок 4. Сітка рецептів

Створити компонент `RecipeGrid` і показати в ньому знайдені рецепти.

1. Описати `RecipeGridProps`: `recipes: Recipe[]` і
   `onSelect: (recipe: Recipe) => void`.
2. Відрендерити картки через `map`, `key` узяти з `recipe.id`.
3. Порахувати загальний час як суму `prepTimeMinutes` і `cookTimeMinutes`.
4. Додати до `styles.badge` клас складності через `clsx`: `styles.easy`,
   `styles.medium` або `styles.hard`.
5. Клік на картку викликає `onSelect` з рецептом. Поки що `onSelect` в `App`
   виводить рецепт у консоль.
6. В `App` показати заголовок і сітку, лише якщо `recipes.length > 0`.

```tsx
<ul className={styles.grid}>
  {/* Елемент для кожного рецепта */}
  <li>
    <button type="button" className={styles.card}>
      <span className={styles.thumb}>
        <img
          className={styles.image}
          src="..."
          alt="Recipe name"
          loading="lazy"
        />
        {/* Динамічний клас: styles.easy, styles.medium або styles.hard */}
        <span className={clsx(styles.badge, styles.easy)}>Easy</span>
      </span>
      <span className={styles.info}>
        <span className={styles.cuisine}>Italian</span>
        <span className={styles.name}>Recipe name</span>
        <span className={styles.meta}>
          <span className={styles.metaItem}>
            <Clock size={16} />
            35 min
          </span>
          <span className={styles.metaItem}>
            <Users size={16} />4
          </span>
          <span className={styles.metaItem}>
            <Star size={16} />
            4.9
          </span>
        </span>
      </span>
    </button>
  </li>
</ul>
```

Розмітка результатів в `App`:

```tsx
<section>
  <div className={styles.toolbar}>
    <h2 className={styles.heading}>Results for “{query}”</h2>
  </div>
  {/* RecipeGrid */}
</section>
```

**Перевірте:** запит `chicken` показує картки, а бейджі Easy і Medium мають
різний колір.

**Що тренуємо:** `map`, `key` з `id`, умовні класи через `clsx`, умовний
рендеринг порівнянням.

### 🟡 Крок 5. Модальне вікно

Показати подробиці рецепта у вікні поверх сторінки.

1. Створити в `App` стан `selectedRecipe` типу `Recipe | null` і функцію
   `closeModal`, яка записує в нього `null`.
2. Передати в `RecipeGrid` функцію, яка записує обраний рецепт у стан.
3. Створити компонент `RecipeModal` з пропсами `recipe: Recipe` і
   `onClose: () => void`.
4. Відрендерити розмітку через `createPortal` у `document.body`. `titleId`
   отримати з `useId`.
5. Закривати вікно кнопкою і кліком на бекдроп. Клік усередині вікна його не
   закриває: для цього порівняти `event.target` і `event.currentTarget`.
6. Показувати `RecipeModal` в `App`, лише коли `selectedRecipe` не дорівнює
   `null`.

```tsx
<div className={styles.backdrop}>
  <div
    className={styles.modal}
    role="dialog"
    aria-modal="true"
    aria-labelledby={titleId}
  >
    <button
      type="button"
      className={styles.closeButton}
      aria-label="Close"
      autoFocus
    >
      <X size={20} />
    </button>
    <img className={styles.image} src="..." alt="Recipe name" />
    <div className={styles.content}>
      <h2 id={titleId} className={styles.title}>
        Recipe name
      </h2>
      <p className={styles.meta}>Italian cuisine, easy to cook</p>
      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>Prep</dt>
          <dd>15 min</dd>
        </div>
        <div className={styles.fact}>
          <dt>Cook</dt>
          <dd>20 min</dd>
        </div>
        <div className={styles.fact}>
          <dt>Servings</dt>
          <dd>4</dd>
        </div>
      </dl>
      <h3 className={styles.subtitle}>Ingredients</h3>
      <ul className={styles.ingredients}>
        {/* Елемент для кожного інгредієнта, key — його текст */}
        <li className={styles.ingredient}>Tomato sauce</li>
      </ul>
      <h3 className={styles.subtitle}>Instructions</h3>
      <ol className={styles.instructions}>
        {/* Елемент для кожного кроку рецепта, клас не потрібен */}
        <li>Slice and serve hot.</li>
      </ol>
    </div>
  </div>
</div>
```

**Перевірте:** вікно закривається кнопкою і кліком на бекдроп, а в DOM воно
лежить у кінці `body`.

**Що тренуємо:** портал, стан `null` замість окремого прапорця,
`React.MouseEvent`, доступність вікна.

### 🟡 Крок 6. Escape і блокування прокрутки

Додати в `RecipeModal` ефект з очищенням.

1. Додати в ефекті слухач `keydown` на `document`. Клавіша `Escape` викликає
   `onClose`.
2. Там само встановити `document.body.style.overflow = "hidden"`.
3. Повернути з ефекту функцію очищення: вона знімає слухач і повертає прокрутку
   (`""`).
4. Указати `onClose` у масиві залежностей.

**Перевірте:** `Escape` закриває вікно, а сторінка після цього знову
прокручується.

**Що тренуємо:** `useEffect`, масив залежностей, функцію очищення, подвійний
запуск ефекту в StrictMode.

### 🔴 Крок 7. Популярні рецепти на старті

Поки користувач нічого не шукав, показати шість рецептів з найвищим рейтингом.

1. Додати в сервіс функцію `fetchPopularRecipes()`. Адреса — `/recipes`,
   параметри: `sortBy=rating`, `order=desc`, `limit=6`.
2. Створити компонент `PopularRecipes` з пропсом `onSelect` і власними станами
   `recipes`, `isLoading` (початкове значення `true`) та `isError`.
3. Завантажити рецепти в ефекті з порожнім масивом залежностей. Асинхронну
   функцію оголосити всередині ефекту.
4. Показати `Loader`, `ErrorMessage` або `RecipeGrid` залежно від стану.
5. Відрендерити `PopularRecipes` в `App`, лише коли `query === ""`.

```tsx
<section>
  <h2 className={styles.heading}>Popular recipes</h2>
  {/* Loader, ErrorMessage, RecipeGrid */}
</section>
```

**Перевірте:** рецепти видно одразу після завантаження сторінки, а після першого
пошуку цей блок зникає.

**Що тренуємо:** запит в ефекті, `async/await` усередині ефекту, повторне
використання компонентів.

### 🔴 Крок 8. Фільтр за складністю (додатково)

Відфільтрувати знайдені рецепти без нового запиту.

1. Створити в `App` стан `difficulty` типу `Difficulty | ""`. Порожній рядок
   означає «усі».
2. Створити компонент `DifficultyFilter` з пропсами `value` та `onChange`.
   Елемент `select` зробити контрольованим.
3. Обчислити `visibleRecipes` під час рендеру через `filter`, без окремого
   стану.
4. Скидати фільтр на початку кожного нового пошуку.
5. Якщо після фільтрації рецептів немає, показати повідомлення.

```tsx
// DifficultyFilter, рендериться в App усередині .toolbar
<label className={styles.label}>
  Difficulty
  <select className={styles.select}>
    <option value="">All</option>
    <option value="Easy">Easy</option>
    <option value="Medium">Medium</option>
    <option value="Hard">Hard</option>
  </select>
</label>

// App
<p className={styles.message}>No recipes with this difficulty.</p>
```

**Перевірте:** запит `chicken` і фільтр Easy показують менше карток, а Hard
показує повідомлення.

**Що тренуємо:** контрольований елемент, `React.ChangeEvent`, похідні дані,
підйом стану.
