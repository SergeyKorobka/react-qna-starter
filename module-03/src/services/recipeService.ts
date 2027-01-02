/*
 * Адресу API і токен прочитайте в константи apiUrl та apiToken зі змінних
 * import.meta.env.VITE_API_URL та import.meta.env.VITE_API_TOKEN.
 * Тип відповіді сервера — RecipesResponse з полем recipes.
 */

// Крок 1. Рецепти: усі або знайдені за назвою
export async function fetchRecipes() {
  // Запит: GET /recipes, параметр search
  // Заголовок: Authorization: Bearer <токен>
  // Якщо !res.ok: throw new Error(`Request failed with status ${res.status}`);
}
