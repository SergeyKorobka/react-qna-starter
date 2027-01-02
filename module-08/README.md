# Q&A-сесія: Next.js, автентифікація M8

Завершуємо застосунок **Recipe Box**. Сьогодні додаємо реєстрацію, вхід і вихід. Після цього кожен користувач бачить лише свої рецепти. Ментор розвʼязує задачу по кроках.

Стартовий проєкт — це готовий результат модуля 7. Форми входу й реєстрації вже підключені до React Hook Form і схеми Zod, сторінки й типи теж готові. Лишається логіка сесії.

Замість `json-server` тепер працює бекенд з автентифікацією. Рецепти він віддає лише після входу. Новий користувач одразу отримує власну копію 50 рецептів.

## Як запустити

```bash
npm install
```

Скопіюйте `.env.example` у `.env.local`. Далі потрібні два термінали:

```bash
npm run server   # тестовий бекенд: http://localhost:3001
npm run dev      # застосунок: http://localhost:3000
```

Акаунти й рецепти зберігаються у файлі `server/db.json`. Щоб почати з чистої бази, зупиніть сервер, видаліть цей файл і запустіть сервер знову.

На старті сторінка `/recipes` показує `Something went wrong`. Так і має бути: бекенд відповідає 401, бо ми ще не ввійшли.

## Перевірка

```bash
npm run lint
npm run build
```

До кроку 4 збірка завершується помилкою `Failed to load cuisines`: кухні теж доступні лише після входу. Для збірки потрібен інтернет: Next.js завантажує шрифт.

## Структура

Нове порівняно з модулем 7:

```txt
actions/
└── auth.ts
app/(auth)/
├── login/page.tsx        готова сторінка
└── register/page.tsx     готова сторінка
components/
├── LoginForm/
├── RegisterForm/
└── UserMenu/
schemas/
└── auth.ts               готова схема обох форм
services/
├── auth.ts
└── users.ts
types/
├── session.ts            готовий тип Session
└── user.ts               готовий тип User
proxy.ts                  ← створюємо на кроці 6
```

Папка `(auth)` — група маршрутів. Дужки означають, що вона не входить в адресу: сторінки відкриваються на `/login` і `/register`.

## API

| Запит | Тіло | Успіх | Помилки |
| --- | --- | --- | --- |
| `POST /auth/register` | `{ email, password }` | 201, користувач і кука `session` | 400; 409 `This email is already registered` |
| `POST /auth/login` | `{ email, password }` | 200, користувач і кука `session` | 401 `Wrong email or password` |
| `POST /auth/logout` | — | 204 | — |
| `GET /users/me` | — | 200, користувач | 401 `Log in to continue` |

Користувач — це `{ id, email, createdAt, updatedAt }`. Помилки приходять у форматі `{ "message": "…" }`.

Запити до `/recipes` і `/cuisines` такі самі, як раніше, але без куки `session` відповідають 401.

## Дані для перевірки

| Що | Значення |
| --- | --- |
| Перший акаунт | `anna@example.com`, пароль `password123` |
| Другий акаунт (крок 4) | `bohdan@example.com`, пароль `password123` |
| Неправильний пароль (крок 3) | `password000` |

## Тексти повідомлень

| Де                                                 | Коли                   | Текст                                                     |
| -------------------------------------------------- | ---------------------- | --------------------------------------------------------- |
| `getSession`, `throw new Error`                    | у відповіді немає куки | `Could not start a session. Try again.`                   |
| `registerUser` і запасний текст у `registerAction` | `!res.ok`              | `message` з відповіді або `Could not sign up. Try again.` |
| `loginUser` і запасний текст у `loginAction`       | `!res.ok`              | `message` з відповіді або `Could not log in. Try again.`  |
| `registerAction`, `loginAction`, `error`           | дані не пройшли схему  | `Check your email and password.`                          |
| `logoutUser`, `throw new Error`                    | `!res.ok`              | `Could not log out. Try again.`                           |
| `getCurrentUser`, `throw new Error`                | `!res.ok`, крім 401    | `Failed to load the user`                                 |

## Кроки

Кроки 1–6 — основа. Крок 7 виконуємо, якщо лишається час.

### 🟢 Крок 1. Реєстрація в сервісі

Надіслати дані на бекенд і дістати сесію з відповіді.

1. У `services/auth.ts` написати функцію `getSession(res: Response): Session` без `export`.
2. Дістати куку через бібліотеку: `const cookie = parseSetCookie(res, { map: true }).session;`. Імпорт — з `set-cookie-parser`.
3. Якщо куки немає, кинути помилку з текстом із таблиці. Інакше повернути `{ value: cookie.value, maxAge: cookie.maxAge }`.
4. Написати й експортувати `registerUser(values: AuthFormValues)`: `POST` на `` `${process.env.API_URL}/auth/register` ``, заголовок `Content-Type: application/json`, тіло — `JSON.stringify(values)`.
5. Якщо `!res.ok`, прочитати відповідь як `ErrorResponse` і кинути помилку з `message` або запасним текстом.
6. Повернути `getSession(res)`.

**Перевірте:** `npx tsc --noEmit` не показує помилок. Роботу функції побачимо на кроці 2.

**Що тренуємо:** шлях куки: бекенд → сервер Next.js → браузер, заголовок `Set-Cookie`.

### 🟢 Крок 2. Дія реєстрації

Поставити куку в браузер і підключити форму.

1. У `actions/auth.ts` першим рядком написати `"use server";`.
2. Написати функцію `saveSession(session: Session)` без `export`: у файлі з `"use server"` кожна експортована функція доступна з браузера.
3. Отримати `const cookieStore = await cookies();` з `next/headers` і поставити куку:

```ts
cookieStore.set("session", session.value, {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: session.maxAge,
});
```

4. Написати дію `registerAction(values: unknown)`: перевірити дані через `authFormSchema.safeParse`, як у модулі 6.
5. У `try` викликати `registerUser(result.data)` і `saveSession(session)`. У `catch` повернути `{ error }` з текстом помилки.
6. Після `try…catch` викликати `redirect("/recipes")`.
7. У `RegisterForm` зробити `handleFormSubmit` асинхронною: викликати `registerAction`, помилку показати через `setError("root", { message: result.error })`.

**Перевірте:** зареєструйтеся з даними першого акаунта. У DevTools → Application → Cookies є `session` з позначкою HttpOnly. Сторінка `/recipes` ще показує помилку, це виправимо на кроці 4. Повторна реєстрація з тим самим email дає `This email is already registered`.

**Що тренуємо:** `cookies()` у Server Action, атрибути куки, захист від читання через JavaScript.

### 🟡 Крок 3. Вхід

Зробити вхід за зразком реєстрації.

1. У сервісі написати `loginUser(values: AuthFormValues)`: така сама функція, але адреса `/auth/login` і свій запасний текст.
2. В `actions/auth.ts` написати `loginAction(values: unknown)` за зразком `registerAction`.
3. Підключити `loginAction` у `LoginForm`.

**Перевірте:** з неправильним паролем форма показує `Wrong email or password`.

**Що тренуємо:** повторення кроків 1–2, однакова відповідь для невідомого email і неправильного пароля.

### 🟡 Крок 4. Приватні запити

Передати бекенду куку, щоб він знав, чиї рецепти повернути.

1. У `services/recipes.ts` у функції `getRecipes` перед `fetch` отримати `const cookieStore = await cookies();`.
2. Передати куки другим аргументом `fetch`: `{ headers: { Cookie: cookieStore.toString() } }`.
3. Повторити це в `getRecipeById`, `createRecipe` і `deleteRecipe`. У `createRecipe` заголовок `Content-Type` лишається.
4. У `services/cuisines.ts` розділити функцію на дві. `getCuisines` читає куки й викликає `fetchCuisines(cookieStore.toString())`.
5. `fetchCuisines(cookie: string)` без `export` містить `"use cache"`, `cacheLife("hours")` і запит із заголовком `Cookie: cookie`. Читати `cookies()` усередині `"use cache"` не можна.
6. В `app/recipes/new/page.tsx` перенести запит кухонь і форму в асинхронний компонент `NewRecipeContent`. Сторінка без `async` повертає:

```tsx
<Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
  <NewRecipeContent />
</Suspense>
```

**Перевірте:** `/recipes` показує рецепти. Додайте рецепт, потім в іншому браузері або у вікні інкогніто зареєструйте другий акаунт: цього рецепта там немає.

**Що тренуємо:** передачу куки із сервера на сервер, куку як ключ кешу, `Suspense` для даних запиту.

### 🟡 Крок 5. Вихід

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

### 🟡 Крок 6. Захист сторінок

Без входу `/recipes` показує помилку. Краще одразу відкрити сторінку входу.

1. Створити в корені проєкту, поруч із `next.config.ts`, файл `proxy.ts`.
2. Експортувати функцію `proxy(request: NextRequest)`. Якщо `!request.cookies.has("session")`, повернути `NextResponse.redirect(new URL("/login", request.url))`, інакше — `NextResponse.next()`. Обидва імпорти — з `next/server`.
3. Експортувати налаштування: `export const config = { matcher: ["/recipes/:path*"] };`.

**Перевірте:** після виходу адреси `/recipes` і `/recipes/new` відкривають `/login`. Головна доступна всім.

**Що тренуємо:** `proxy.ts`, `matcher`, різницю між зручністю на клієнті й захистом на бекенді.

### 🔴 Крок 7. Поточний користувач (додатково)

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
