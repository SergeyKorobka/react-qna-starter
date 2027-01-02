import type {
  Recipe,
  RecipePayload,
  RecipesQuery,
  RecipesResponse,
} from "@/types/recipe";

type ErrorResponse = {
  message?: string;
};

export async function getRecipes(query: RecipesQuery) {
  const searchParams = new URLSearchParams();

  if (query.search) {
    searchParams.set("search", query.search);
  }

  if (query.cuisine) {
    searchParams.set("cuisine", query.cuisine);
  }

  const res = await fetch(`${process.env.API_URL}/recipes?${searchParams}`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error("Failed to load recipes");
  }

  const data: RecipesResponse = await res.json();
  return data;
}

export async function getRecipeById(id: string) {
  const res = await fetch(`${process.env.API_URL}/recipes/${id}`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the recipe");
  }

  const recipe: Recipe = await res.json();
  return recipe;
}

export async function createRecipe(payload: RecipePayload) {
  const res = await fetch(`${process.env.API_URL}/recipes`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    // Сервер пояснює причину в полі message. Цей текст побачить користувач.
    const errorData: ErrorResponse = await res.json();
    throw new Error(
      errorData.message ?? "Could not save the recipe. Try again.",
    );
  }
}

export async function deleteRecipe(id: string) {
  const res = await fetch(`${process.env.API_URL}/recipes/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error("Failed to delete the recipe");
  }
}
