import type { Recipe, RecipesResponse } from "@/types/recipe";

export async function getRecipes() {
  const res = await fetch(`${process.env.API_URL}/recipes`);

  // fetch не кидає помилку на відповіді 4xx і 5xx, тому перевіряємо res.ok самі.
  if (!res.ok) {
    throw new Error("Failed to load recipes");
  }

  const data: RecipesResponse = await res.json();
  return data;
}

export async function getRecipeById(id: string) {
  const res = await fetch(`${process.env.API_URL}/recipes/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the recipe");
  }

  const recipe: Recipe = await res.json();
  return recipe;
}
