// Локальний API для модулів 5–7: json-server з базою рецептів DummyJSON (ліцензія MIT).
// Запуск: npm run server. Під час кожного запуску дані повертаються до server/db.seed.json.
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const jsonServer = require("json-server");

const PORT = 3001;
const PER_PAGE = 12;
const DELAY_MS = 400; // щоб встигнути побачити стан завантаження

const seedPath = path.join(__dirname, "db.seed.json");
const dbPath = path.join(__dirname, "db.json");
fs.copyFileSync(seedPath, dbPath);

const app = jsonServer.create();
const router = jsonServer.router(dbPath);
const recipes = () => router.db.get("recipes");

const CUISINES = [
  ...new Set(
    recipes()
      .value()
      .map((recipe) => recipe.cuisine),
  ),
].toSorted();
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

// Повертає текст першої помилки або null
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

app.use(jsonServer.defaults({ logger: true, noCors: true }));
app.use(jsonServer.bodyParser);
app.use((req, res, next) => setTimeout(next, DELAY_MS));

app.get("/cuisines", (req, res) => {
  res.json(CUISINES);
});

app.get("/recipes", (req, res) => {
  const search = String(req.query.search ?? "")
    .trim()
    .toLowerCase();
  const cuisine = String(req.query.cuisine ?? "");
  const requestedPage = Number(req.query.page ?? 1);
  const page = isInt(requestedPage, 1, 10000) ? requestedPage : 1;

  const found = recipes()
    .value()
    .filter(
      (recipe) =>
        recipe.name.toLowerCase().includes(search) &&
        (cuisine === "" || recipe.cuisine === cuisine),
    )
    .toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));

  res.json({
    recipes: found.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    page,
    perPage: PER_PAGE,
    totalItems: found.length,
    totalPages: Math.ceil(found.length / PER_PAGE),
  });
});

app.post("/recipes", (req, res) => {
  const message = validateRecipe(req.body);

  if (message) {
    return res.status(400).json({ message });
  }

  const name = req.body.name.trim();
  const isTaken = recipes()
    .value()
    .some((recipe) => recipe.name.toLowerCase() === name.toLowerCase());

  if (isTaken) {
    return res
      .status(409)
      .json({ message: "A recipe with this name already exists" });
  }

  const now = new Date().toISOString();
  const recipe = {
    id: crypto.randomUUID(),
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

  recipes().push(recipe).write();
  res.status(201).json(recipe);
});

// GET /recipes/:id і DELETE /recipes/:id обробляє сам json-server
app.use(router);

app.listen(PORT, () => {
  console.log(`Recipe Box API: http://localhost:${PORT}`);
});
