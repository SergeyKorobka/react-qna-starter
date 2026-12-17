/*
 * Адресу API прочитайте в константу apiUrl зі змінної import.meta.env.VITE_API_URL.
 * Тип відповіді сервера — RecipesResponse з полем recipes.
 */

// Крок 2. Пошук рецептів за назвою
export async function fetchRecipes() {
  // Запит: GET /recipes/search, параметр q
  // Якщо !res.ok: throw new Error(`Request failed with status ${res.status}`);
}

// Крок 7. Шість рецептів з найвищим рейтингом
export async function fetchPopularRecipes() {
  // Запит: GET /recipes, параметри sortBy=rating, order=desc, limit=6
  // Якщо !res.ok: throw new Error(`Request failed with status ${res.status}`);
}
