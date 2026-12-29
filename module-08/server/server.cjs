// Тестовий бекенд Recipe Box для модуля 8: рецепти, автентифікація на куках.
// Тільки для локальної перевірки. Робочий бекенд розробляється окремо за специфікацією.
// Запуск: npm run server. Дані лежать у server/db.json і не зникають після перезапуску.
// Щоб почати з чистої бази, видаліть server/db.json.
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");

const PORT = Number(process.env.PORT ?? 3001);
const PER_PAGE = 12;
const DELAY_MS = 400; // щоб встигнути побачити стан завантаження
const SESSION_SECONDS = 60 * 60 * 24 * 30;

const dbPath = path.join(__dirname, "db.json");
const seed = JSON.parse(
  fs.readFileSync(path.join(__dirname, "db.seed.json"), "utf8"),
).recipes;

const db = fs.existsSync(dbPath)
  ? JSON.parse(fs.readFileSync(dbPath, "utf8"))
  : { users: [], sessions: [], recipes: [] };
const save = () => fs.writeFileSync(dbPath, JSON.stringify(db));

const CUISINES = [...new Set(seed.map((recipe) => recipe.cuisine))].toSorted();
const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const isInt = (value, min, max) =>
  Number.isInteger(value) && value >= min && value <= max;

const isTextList = (value, maxLength) =>
  Array.isArray(value) &&
  value.length >= 1 &&
  value.length <= 30 &&
  value.every(
    (item) =>
      typeof item === "string" &&
      item.trim() !== "" &&
      item.length <= maxLength,
  );

// Обидві перевірки повертають текст першої помилки або null
function validateRecipe(body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";

  if (name.length < 3 || name.length > 60) {
    return "Name must be 3 to 60 characters";
  }
  if (!CUISINES.includes(body.cuisine)) {
    return "Unknown cuisine";
  }
  if (!DIFFICULTIES.includes(body.difficulty)) {
    return "Difficulty must be Easy, Medium or Hard";
  }
  if (!isInt(body.timeMinutes, 1, 600)) {
    return "Time must be a whole number from 1 to 600";
  }
  if (!isInt(body.servings, 1, 20)) {
    return "Servings must be a whole number from 1 to 20";
  }
  if (!isTextList(body.ingredients, 100)) {
    return "Add 1 to 30 ingredients, up to 100 characters each";
  }
  if (!isTextList(body.instructions, 500)) {
    return "Add 1 to 30 steps, up to 500 characters each";
  }

  return null;
}

function validateCredentials(body) {
  if (
    typeof body.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    return "Enter a valid email";
  }
  if (
    typeof body.password !== "string" ||
    body.password.length < 8 ||
    body.password.length > 64
  ) {
    return "Password must be 8 to 64 characters";
  }

  return null;
}

const hashPassword = (password, salt) =>
  crypto.scryptSync(password, salt, 64).toString("hex");

const toPublicUser = ({ id, email, createdAt, updatedAt }) => ({
  id,
  email,
  createdAt,
  updatedAt,
});

const toPublicRecipe = ({ ownerId, ...recipe }) => recipe;

function getToken(req) {
  const pair = (req.headers.cookie ?? "")
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith("session="));

  return pair?.slice("session=".length);
}

function startSession(res, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = Date.now() + SESSION_SECONDS * 1000;

  db.sessions.push({ token, userId, expiresAt });
  res.cookie("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS * 1000,
  });
}

function requireUser(req, res, next) {
  const token = getToken(req);
  const session = db.sessions.find(
    (item) => item.token === token && item.expiresAt > Date.now(),
  );
  const user = db.users.find((item) => item.id === session?.userId);

  if (!user) {
    return res.status(401).json({ message: "Log in to continue" });
  }

  req.user = user;
  next();
}

const app = express();
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.on("finish", () =>
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`),
  );
  setTimeout(next, DELAY_MS);
});
app.use(express.json());
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

app.post("/auth/register", (req, res) => {
  const message = validateCredentials(req.body);

  if (message) {
    return res.status(400).json({ message });
  }

  const email = req.body.email.trim().toLowerCase();

  if (db.users.some((user) => user.email === email)) {
    return res
      .status(409)
      .json({ message: "This email is already registered" });
  }

  const now = new Date().toISOString();
  const salt = crypto.randomBytes(16).toString("hex");
  const user = {
    id: crypto.randomUUID(),
    email,
    salt,
    passwordHash: hashPassword(req.body.password, salt),
    createdAt: now,
    updatedAt: now,
  };

  db.users.push(user);
  // Стартовий набір: кожен новий користувач отримує власну копію всіх рецептів
  db.recipes.push(
    ...seed.map((recipe) => ({
      ...recipe,
      id: crypto.randomUUID(),
      ownerId: user.id,
    })),
  );
  startSession(res, user.id);
  save();
  res.status(201).json(toPublicUser(user));
});

app.post("/auth/login", (req, res) => {
  const email = String(req.body.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(req.body.password ?? "");
  const user = db.users.find((item) => item.email === email);

  if (!user || hashPassword(password, user.salt) !== user.passwordHash) {
    return res.status(401).json({ message: "Wrong email or password" });
  }

  startSession(res, user.id);
  save();
  res.json(toPublicUser(user));
});

app.post("/auth/logout", (req, res) => {
  const token = getToken(req);

  db.sessions = db.sessions.filter((item) => item.token !== token);
  save();
  res.clearCookie("session", { path: "/" });
  res.status(204).end();
});

app.get("/users/me", requireUser, (req, res) => {
  res.json(toPublicUser(req.user));
});

app.get("/cuisines", requireUser, (req, res) => {
  res.json(CUISINES);
});

app.get("/recipes", requireUser, (req, res) => {
  const search = String(req.query.search ?? "")
    .trim()
    .toLowerCase();
  const cuisine = String(req.query.cuisine ?? "");
  const requestedPage = Number(req.query.page ?? 1);
  const page = isInt(requestedPage, 1, 10000) ? requestedPage : 1;

  const found = db.recipes
    .filter(
      (recipe) =>
        recipe.ownerId === req.user.id &&
        recipe.name.toLowerCase().includes(search) &&
        (cuisine === "" || recipe.cuisine === cuisine),
    )
    .toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));

  res.json({
    recipes: found
      .slice((page - 1) * PER_PAGE, page * PER_PAGE)
      .map(toPublicRecipe),
    page,
    perPage: PER_PAGE,
    totalItems: found.length,
    totalPages: Math.ceil(found.length / PER_PAGE),
  });
});

// Чужий рецепт відповідає так само, як неіснуючий: 404
const findOwnRecipe = (req) =>
  db.recipes.find(
    (recipe) => recipe.id === req.params.id && recipe.ownerId === req.user.id,
  );

app.get("/recipes/:id", requireUser, (req, res) => {
  const recipe = findOwnRecipe(req);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  res.json(toPublicRecipe(recipe));
});

app.post("/recipes", requireUser, (req, res) => {
  const message = validateRecipe(req.body);

  if (message) {
    return res.status(400).json({ message });
  }

  const name = req.body.name.trim();
  const isTaken = db.recipes.some(
    (recipe) =>
      recipe.ownerId === req.user.id &&
      recipe.name.toLowerCase() === name.toLowerCase(),
  );

  if (isTaken) {
    return res
      .status(409)
      .json({ message: "A recipe with this name already exists" });
  }

  const now = new Date().toISOString();
  const recipe = {
    id: crypto.randomUUID(),
    ownerId: req.user.id,
    name,
    image: null,
    cuisine: req.body.cuisine,
    difficulty: req.body.difficulty,
    timeMinutes: req.body.timeMinutes,
    servings: req.body.servings,
    rating: null,
    ingredients: req.body.ingredients.map((item) => item.trim()),
    instructions: req.body.instructions.map((item) => item.trim()),
    createdAt: now,
    updatedAt: now,
  };

  db.recipes.push(recipe);
  save();
  res.status(201).json(toPublicRecipe(recipe));
});

app.delete("/recipes/:id", requireUser, (req, res) => {
  const recipe = findOwnRecipe(req);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  db.recipes = db.recipes.filter((item) => item.id !== recipe.id);
  save();
  res.status(204).end();
});

app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.use((error, req, res, next) => {
  res.status(error.status ?? 500).json({ message: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Recipe Box API: http://localhost:${PORT}`);
});
