/*
 * Адресу API прочитайте в константу apiUrl зі змінної import.meta.env.VITE_API_URL.
 */

// Крок 1. Список кухонь. Тип відповіді сервера — CuisinesResponse з полем recipes
export async function fetchCuisines() {
  // Запит: GET /recipes?limit=0&select=cuisine
  // Якщо !res.ok: throw new Error(`Request failed with status ${res.status}`);
}

// Кроки 5 і 7. Новий рецепт
export async function createRecipe() {
  // Запит: POST /recipes/add
  //
  // Крок 5. Якщо !res.ok:
  //   throw new Error("Could not add the recipe. Try again.");
  //
  // Крок 7. Якщо запит не дійшов до сервера (.catch на fetch):
  //   throw new Error("No connection to the server. Try again.");
  // Якщо !res.ok — текст із поля message відповіді (тип ErrorResponse),
  // а коли його немає — запасний текст із кроку 5.
}
