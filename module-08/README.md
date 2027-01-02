# Q&A-сесія: Next.js, автентифікація M8

Завершуємо **Recipe Box**. Сьогодні додаємо реєстрацію, вхід і вихід. Після цього кожен користувач бачить лише свої рецепти.

Стартовий проєкт — це готовий результат модуля 7. Форми, сторінки, типи і вхід (`loginUser`, `loginAction`, `LoginForm`) уже готові: реєстрацію пишемо за їхнім зразком.

Бекенд той самий, але замість токена тепер працює кука `session`. Новий користувач одразу отримує власну копію 50 рецептів.

## Як запустити

1. Встановити залежності: `npm install`.
2. Скопіювати `.env.example` у `.env.local`. Адреса бекенда там уже вписана.
3. Запустити застосунок: `npm run dev`. Після змін у `.env.local` перезапустити цю команду.

Поки бекенд не розміщено на сервері, запустіть [recipe-box-api](https://github.com/SergeyKorobka/recipe-box-api) локально: `npm install`, `cp .env.example .env`, `npm run dev`. У `.env.local` тоді вкажіть `API_URL=http://localhost:3001`.

На старті сторінка `/recipes` показує `Something went wrong`. Так і має бути: бекенд відповідає 401, бо ми ще не ввійшли.

## Перевірка

```bash
npm run lint
npm run build
```

До кроку 3 збірка завершується помилкою `Failed to load cuisines`: кухні теж доступні лише після входу. Для збірки потрібен інтернет: Next.js завантажує шрифт.

## Структура

Нове порівняно з модулем 7:

```txt
actions/
└── auth.ts               готова loginAction
app/(auth)/
├── login/page.tsx        готова сторінка
└── register/page.tsx     готова сторінка
components/
├── LoginForm/            готова форма
├── RegisterForm/
└── UserMenu/
schemas/
└── auth.ts               готова схема обох форм
services/
├── auth.ts               готові getSession і loginUser
└── users.ts
types/
├── session.ts            готовий тип Session
└── user.ts               готовий тип User
proxy.ts                  ← створюємо на кроці 5
```

Папка `(auth)` — група маршрутів. Дужки означають, що вона не входить в адресу: сторінки відкриваються на `/login` і `/register`.

## API

| Запит                 | Тіло                  | Успіх                            | Помилки                                     |
| --------------------- | --------------------- | -------------------------------- | ------------------------------------------- |
| `POST /auth/register` | `{ email, password }` | 201, користувач і кука `session` | 400; 409 `This email is already registered` |
| `POST /auth/login`    | `{ email, password }` | 200, користувач і кука `session` | 401 `Wrong email or password`               |
| `POST /auth/logout`   | —                     | 204                              | —                                           |
| `GET /users/me`       | —                     | 200, користувач                  | 401                                         |

Користувач — це `{ id, email, createdAt, updatedAt }`. Помилки приходять у форматі `{ "message": "…" }`.

Запити до `/recipes` і `/cuisines` такі самі, як раніше, але тепер із кукою.

## Дані для перевірки

Бекенд спільний для всіх, тому візьміть адреси зі своїм імʼям: чужу вже могли зареєструвати.

| Що                     | Приклад                                       |
| ---------------------- | --------------------------------------------- |
| Перший акаунт          | `olena-k-1@example.com`, пароль `password123` |
| Другий акаунт (крок 3) | `olena-k-2@example.com`, пароль `password123` |
| Неправильний пароль    | `password000`                                 |

## Тексти повідомлень

| Де                                                 | Коли                  | Текст                                                     |
| -------------------------------------------------- | --------------------- | --------------------------------------------------------- |
| `registerUser` і запасний текст у `registerAction` | `!res.ok`             | `message` з відповіді або `Could not sign up. Try again.` |
| `registerAction`, `error`                          | дані не пройшли схему | `Check your email and password.`                          |
| `logoutUser`, `throw new Error`                    | `!res.ok`             | `Could not log out. Try again.`                           |
| `getCurrentUser`, `throw new Error`                | `!res.ok`, крім 401   | `Failed to load the user`                                 |

## Кроки

Кроки 1–5 — основа. Крок 6 виконуємо, якщо лишається час.

### 🟢 Крок 1. Реєстрація в сервісі

Розібрати, як сесія потрапляє з бекенда в застосунок, і написати запит реєстрації.

1. У `services/auth.ts` прочитати готову `getSession`. Бекенд ставить куку заголовком `Set-Cookie`, але відповідь отримує сервер Next.js, а не браузер. Тому дістаємо куку з відповіді самі.
2. Прочитати готову `loginUser`: запит, помилка з поля `message`, сесія.
3. За її зразком написати й експортувати `registerUser(values: AuthFormValues)`. Відрізняються адреса `/auth/register` і запасний текст із таблиці.

**Перевірте:** `npx tsc --noEmit` не показує помилок. Роботу функції побачимо на кроці 2.

**Що тренуємо:** шлях куки: бекенд → сервер Next.js → браузер, заголовок `Set-Cookie`.

### 🟢 Крок 2. Дія реєстрації

Поставити куку в браузер і підключити форму.

1. У `actions/auth.ts` дописати `saveSession`: замість `console.log` отримати `const cookieStore = await cookies();` з `next/headers` і поставити куку:

```ts
cookieStore.set("session", session.value, {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: session.maxAge,
});
```

2. Прочитати готову `loginAction`: перевірка даних, запит, кука, `redirect` після `try…catch`.
3. За її зразком написати `registerAction(values: unknown)` з функцією `registerUser` і своїм запасним текстом.
4. У `RegisterForm` отримати `setError` з `useForm` і дописати обробник:

```tsx
const handleFormSubmit = async (values: AuthFormValues) => {
  const result = await registerAction(values);

  setError("root", { message: result.error });
};
```

**Перевірте:**

- Зареєструйтеся. У DevTools → Application → Cookies є `session` з позначкою HttpOnly, `document.cookie` в консолі її не показує.
- Сторінка `/recipes` ще показує помилку, це виправимо на кроці 3.
- Повторна реєстрація дає `This email is already registered`.
- Вхід теж запрацював: він використовує ту саму `saveSession`. З неправильним паролем форма показує `Wrong email or password`. Такий самий текст бекенд дає і для невідомого email, щоб не підказувати, хто зареєстрований.

**Що тренуємо:** `cookies()` у Server Action, атрибути куки, захист від читання через JavaScript.

### 🟡 Крок 3. Приватні запити

Передати бекенду куку, щоб він знав, чиї рецепти повернути.

1. У `services/recipes.ts` у функції `getRecipes` перед `fetch` отримати `const cookieStore = await cookies();`. Імпорт — з `next/headers`.
2. Замінити заголовок `Authorization` на куку: `Cookie: cookieStore.toString()`. Токен більше не потрібен: власника рецептів бекенд визначає за сесією.
3. Повторити це в `getRecipeById`, `createRecipe` і `deleteRecipe`. У `createRecipe` заголовок `Content-Type` лишається.
4. У `services/cuisines.ts` розділити функцію на дві. `getCuisines` читає куки й викликає `fetchCuisines(cookieStore.toString())`.
5. `fetchCuisines(cookie: string)` без `export` містить `"use cache"`, `cacheLife("hours")` і запит із заголовком `Cookie: cookie`. Читати `cookies()` усередині `"use cache"` не можна.
6. В `app/recipes/new/page.tsx` перенести запит кухонь і форму в асинхронний компонент `NewRecipeContent`. Сторінка без `async` повертає:

```tsx
<Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
  <NewRecipeContent />
</Suspense>
```

**Перевірте:** `/recipes` показує рецепти. Додайте рецепт, потім у вікні інкогніто зареєструйте другий акаунт: цього рецепта там немає.

**Що тренуємо:** передачу куки із сервера на сервер, куку як ключ кешу, `Suspense` для даних запиту.

### 🟡 Крок 4. Вихід

Показати кнопку виходу й закрити сесію.

1. У сервісі написати `logoutUser()`: `POST` на `/auth/logout` із заголовком `Cookie`. Якщо `!res.ok`, кинути помилку.
2. Написати дію `logoutAction()`: викликати `logoutUser`, видалити куку через `cookieStore.delete("session")` і викликати `redirect("/login")`.
3. Зробити `UserMenu` асинхронним. Прочитати куки й перевірити `cookieStore.has("session")`.
4. Якщо куки немає, лишити посилання Log in і Sign up. Якщо є, показати кнопку виходу:

```tsx
<div className={styles.menu}>
  <form action={logoutAction}>
    <Button variant="ghost" type="submit">
      Log out
    </Button>
  </form>
</div>
```

5. У `Header` обгорнути `UserMenu` у `<Suspense>`:

```tsx
<Suspense fallback={<div className={styles.userMenuFallback} />}>
  <UserMenu />
</Suspense>
```

**Перевірте:** Log out відкриває `/login`, кука `session` зникла, у шапці знову Log in і Sign up.

**Що тренуємо:** Server Action в атрибуті `action`, видалення куки, асинхронний компонент у шапці.

### 🟡 Крок 5. Захист сторінок

Без входу `/recipes` показує помилку. Краще одразу відкрити сторінку входу.

1. Створити в корені проєкту, поруч із `next.config.ts`, файл `proxy.ts`.
2. Експортувати функцію `proxy(request: NextRequest)`. Якщо `!request.cookies.has("session")`, повернути `NextResponse.redirect(new URL("/login", request.url))`, інакше — `NextResponse.next()`. Обидва імпорти — з `next/server`.
3. Експортувати налаштування: `export const config = { matcher: ["/recipes/:path*"] };`.

**Перевірте:** після виходу адреси `/recipes` і `/recipes/new` відкривають `/login`. Головна доступна всім.

**Що тренуємо:** `proxy.ts`, `matcher`, різницю між зручністю на клієнті й захистом на бекенді.

### 🔴 Крок 6. Поточний користувач (додатково)

Показати email у шапці й перевіряти сесію на бекенді.

1. У `services/users.ts` написати `getCurrentUser()`: `GET` на `/users/me` із заголовком `Cookie`.
2. На статус 401 повернути `null`: гість — звичайна ситуація. На інші помилки кинути `Error`.
3. У `UserMenu` замінити перевірку куки на `const user = await getCurrentUser();`.
4. Перед формою виходу показати email:

```tsx
<span className={styles.email}>{user.email}</span>
```

**Перевірте:** у шапці є email. Змініть значення куки `session` в DevTools → Application і відкрийте головну: шапка показує Log in, хоча кука є.

**Що тренуємо:** запит поточного користувача, 401 як звичайний стан, застарілу сесію.
