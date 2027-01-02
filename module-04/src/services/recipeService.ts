import type { Recipe } from "@/types/recipe";

const apiUrl = import.meta.env.VITE_API_URL;
const apiToken = import.meta.env.VITE_API_TOKEN;

type RecipesResponse = {
  recipes: Recipe[];
};

export async function fetchRecipes(query: string): Promise<Recipe[]> {
  const params = new URLSearchParams({ search: query });

  const res = await fetch(`${apiUrl}/recipes?${params}`, {
    headers: { Authorization: `Bearer ${apiToken}` },
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: RecipesResponse = await res.json();
  return data.recipes;
}

export async function fetchCuisines(): Promise<string[]> {
  const res = await fetch(`${apiUrl}/cuisines`, {
    headers: { Authorization: `Bearer ${apiToken}` },
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const cuisines: string[] = await res.json();
  return cuisines;
}

// Крок 4. Новий рецепт. Параметр payload має готовий тип RecipePayload
export async function createRecipe() {
  // Запит: POST /recipes, заголовки Authorization і Content-Type: application/json
  // Якщо !res.ok: текст із поля message відповіді (тип ErrorResponse),
  // а коли його немає — "Could not add the recipe. Try again."
}
