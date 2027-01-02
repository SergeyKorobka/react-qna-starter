# Q&A-сесія: Компоненти та стан M2

Застосунок **Movie Night Snacks**: кошик снеків для кіновечора. Задача одна, ментор розв'язує її по кроках.

Готові стилі лежать у файлах `.module.css` у папках `src/components`. Файли компонентів `.tsx` створюються поруч зі стилями.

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

## Дані й тексти

Снеки:

| `id` | `name` | `price` |
| --- | --- | --- |
| `popcorn` | `Popcorn` | 120 |
| `nachos` | `Nachos` | 150 |
| `soda` | `Soda` | 60 |

Тексти:

| Де | Текст |
| --- | --- |
| `Header`, заголовок | `Movie Night Snacks` |
| `Header`, опис | `Choose snacks for tonight's movie` |
| Заголовки панелей | `Menu` і `Your order` |
| `EmptyCart` | `Your cart is empty. Add some snacks!` |
| Кнопка очищення | `Clear cart` |
| Рядки підсумку | `Items`, `Subtotal`, `Discount 10%`, `Total` |
| Валюта після суми | `UAH` |

Знижка: 10%, якщо сума замовлення 500 UAH або більше. Знижку округлюємо до цілого.

Розмітку з класами копіюйте з кроків. Вона статична: дані-приклад замінюємо на пропси під час заняття. У кожному компоненті потрібен імпорт стилів, наприклад `import styles from "./Header.module.css";`.

## Кроки

Кроки 1–5 — основа. Кроки 6–7 виконуємо, якщо лишається час.

### 🟢 Крок 1. Шапка і панель з children

Створити перші два компоненти й показати їх в `App`.

1. Створити файл `src/components/Header/Header.tsx` і компонент `Header` з такою розміткою:

```tsx
<header className={styles.header}>
  <h1 className={styles.title}>Movie Night Snacks</h1>
  <p className={styles.description}>Choose snacks for tonight&apos;s movie</p>
</header>
```

2. Створити файл `src/components/Panel/Panel.tsx` і компонент `Panel`. Розмітка:

```tsx
<section className={styles.panel}>
  <h2 className={styles.title}>Menu</h2>
  <p>Panel content</p>
</section>
```

3. Описати тип `PanelProps`: `title: string` і `children: React.ReactNode`. Замінити в розмітці текст заголовка на `title`, а абзац — на `children`.
4. В `App` усередині `<div className={styles.app}>` показати шапку й дві панелі. Абзаци тимчасові: замінимо їх на кроках 2 і 5.

```tsx
<Header />

<Panel title="Menu">
  <p>Snacks</p>
</Panel>

<Panel title="Your order">
  <p>Summary</p>
</Panel>
```

**Перевірте:** на сторінці є шапка й дві білі картки із заголовками `Menu` і `Your order`.

**Що тренуємо:** компоненти, пропси, типізацію `children` через `React.ReactNode`, CSS-модулі.

### 🟢 Крок 2. Дані та список снеків

Описати дані й показати список снеків.

1. Створити файл `src/types/snack.ts` і експортувати з нього три типи:
   - `SnackId` — один із рядків `"popcorn"`, `"nachos"` або `"soda"`;
   - `Snack` — `id` типу `SnackId`, `name` — рядок, `price` — число;
   - `Cart` — поля `popcorn`, `nachos` і `soda`, усі — числа (кількість кожного снеку).
2. У файлі `App.tsx` над компонентом додати масив:

```tsx
const snacks: Snack[] = [
  { id: "popcorn", name: "Popcorn", price: 120 },
  { id: "nachos", name: "Nachos", price: 150 },
  { id: "soda", name: "Soda", price: 60 },
];
```

3. Створити файл `src/components/ProductList/ProductList.tsx` і компонент `ProductList`. Розмітка:

```tsx
<ul className={styles.list}>
  <li className={styles.item}>
    <div>
      <p className={styles.name}>Popcorn</p>
      <p className={styles.price}>120 UAH</p>
    </div>

    <div className={styles.controls}>
      <button type="button" className={styles.button}>
        −
      </button>
      <span className={styles.quantity}>0</span>
      <button type="button" className={styles.button}>
        +
      </button>
    </div>
  </li>
</ul>
```

4. Описати тип `ProductListProps` з пропсом `snacks: Snack[]`.
5. Вивести `<li>` для кожного снеку через `map`. `key` — `snack.id`. Назву й ціну взяти зі снеку, кількість поки лишити `0`.
6. В `App` у панелі `Menu` замінити абзац на `<ProductList snacks={snacks} />`.

**Перевірте:** у панелі `Menu` три снеки: Popcorn 120 UAH, Nachos 150 UAH, Soda 60 UAH. Кнопки ще не працюють.

**Що тренуємо:** `map`, `key` з `id`, типи пропсів, `import type`, аліас `@/`.

### 🟡 Крок 3. Стан кошика і додавання

Зберігати кількість кожного снеку в стані `App`.

1. Над компонентом `App` додати порожній кошик. Він знадобиться ще й на кроці 6:

```tsx
const emptyCart: Cart = { popcorn: 0, nachos: 0, soda: 0 };
```

2. Створити в `App` стан `cart` типу `Cart` з початковим значенням `emptyCart`.
3. Написати функцію `addItem(id: SnackId)`. Вона створює копію кошика, у якій кількість снеку `id` більша на 1. Потрібне поле вказати через обчислюваний ключ `[id]`.
4. Додати в `ProductListProps` пропси `cart: Cart` і `onAdd: (id: SnackId) => void`. Передати їх з `App`.
5. У розмітці замість `0` показати `cart[snack.id]`, а за кліком на «+» викликати `onAdd` з `snack.id`.

**Перевірте:** клік на «+» біля Popcorn змінює лише його кількість.

**Що тренуємо:** `useState` з обʼєктом, оновлення стану копією, обчислюваний ключ `[id]`, підйом стану, колбек у пропсах.

### 🟡 Крок 4. Зменшення кількості й підсвітка

Дати змогу прибрати снек і виділити обрані.

1. Написати в `App` функцію `removeItem(id: SnackId)` за зразком `addItem`. Якщо кількість уже 0, вийти з функції.
2. Додати в `ProductListProps` проп `onRemove: (id: SnackId) => void` і викликати його за кліком на «−».
3. Кнопці «−» додати `disabled`, коли кількість дорівнює 0.
4. Якщо кількість більша за 0, рядок має ще й клас `selected`. `clsx` уже встановлено, імпорт — `import clsx from "clsx";`:

```tsx
className={clsx(styles.item, quantity > 0 && styles.selected)}
```

`quantity` — константа `cart[snack.id]` на початку функції в `map`.

**Перевірте:** спочатку всі кнопки «−» неактивні. Після кліку на «+» рядок підсвічується, а «−» повертає кількість до 0 і прибирає підсвітку.

**Що тренуємо:** обробники подій зі стрілковою функцією, атрибут `disabled`, `clsx` для умовних класів.

### 🟡 Крок 5. Підсумок замовлення

Порахувати кількість і вартість без нового стану.

1. Обчислити в `App` `totalItems` — суму кількостей усіх снеків.
2. Обчислити `totalPrice` через `reduce` по масиву `snacks`: ціна снеку × його кількість у кошику.
3. Створити файл `src/components/CartSummary/CartSummary.tsx` і компонент `CartSummary`. Розмітка:

```tsx
<div>
  <p className={styles.stat}>
    Items: <strong>3</strong>
  </p>
  <p className={styles.stat}>
    Total: <strong>300 UAH</strong>
  </p>
</div>
```

4. Описати тип `CartSummaryProps`: `totalItems: number` і `totalPrice: number`. Підставити їх замість чисел.
5. В `App` у панелі `Your order` замінити абзац на `CartSummary`.

**Перевірте:** 2 Popcorn і 1 Soda дають `Items: 3` і `Total: 300 UAH`.

**Що тренуємо:** похідні значення, чому не потрібен додатковий `useState`, передачу даних через пропси.

### 🔴 Крок 6. Порожній кошик і очищення

Показати повідомлення, коли кошик порожній, і дати змогу очистити його.

1. Створити файл `src/components/EmptyCart/EmptyCart.tsx` і компонент `EmptyCart` з розміткою:

```tsx
<p className={styles.message}>Your cart is empty. Add some snacks!</p>
```

2. В `App` показати в панелі `Your order` компонент `CartSummary`, якщо `totalItems > 0`, інакше — `EmptyCart`.
3. Написати в `App` функцію `clearCart`, яка записує в стан `emptyCart`.
4. Додати в `CartSummaryProps` проп `onClear: () => void` і передати в нього `clearCart`.
5. Останнім елементом у `CartSummary` додати кнопку, яка за кліком викликає `onClear`:

```tsx
<button type="button" className={styles.button}>
  Clear cart
</button>
```

**Перевірте:** на старті видно `Your cart is empty. Add some snacks!`. Після додавання снеку зʼявляється підсумок, а `Clear cart` повертає повідомлення й обнуляє всі кількості.

**Що тренуємо:** умовний рендеринг тернарним оператором, скидання стану, колбеки без параметрів.

### 🔴 Крок 7. Знижка (додатково)

Порахувати знижку 10% для замовлень від 500 UAH.

1. Над компонентом `App` додати константу `DISCOUNT_THRESHOLD` зі значенням `500`.
2. Обчислити `discount`: якщо `totalPrice` не менша за `DISCOUNT_THRESHOLD`, це 10% від неї, округлені через `Math.round`, інакше `0`.
3. Обчислити `finalPrice` — різницю `totalPrice` і `discount`.
4. Додати в `CartSummaryProps` пропси `discount: number` і `finalPrice: number`.
5. У `CartSummary` замінити рядок `Total` на три рядки:

```tsx
<p className={styles.stat}>
  Subtotal: <strong>540 UAH</strong>
</p>
<p className={clsx(styles.stat, styles.discount)}>
  Discount 10%: <strong>−54 UAH</strong>
</p>
<p className={styles.stat}>
  Total: <strong>486 UAH</strong>
</p>
```

6. Підставити в них `totalPrice`, `discount` і `finalPrice`. Рядок зі знижкою показувати через `&&`, лише якщо `discount > 0`.

**Перевірте:** 2 Popcorn і 2 Nachos дають `Subtotal: 540 UAH`, `Discount 10%: −54 UAH` і `Total: 486 UAH`. Без одного Nachos сума 390 UAH, рядка зі знижкою немає.

**Що тренуємо:** ще одне похідне значення, умовний рендеринг через `&&`.
