export type Difficulty = "Easy" | "Medium" | "Hard";

export type Recipe = {
  id: string;
  name: string;
  // null — у рецепта, який додав користувач
  image: string | null;
  cuisine: string;
  difficulty: Difficulty;
  timeMinutes: number;
  servings: number;
  // null — рецепт ще ніхто не оцінив
  rating: number | null;
  ingredients: string[];
  instructions: string[];
};

export type RecipesResponse = {
  recipes: Recipe[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
};

export type RecipesQuery = {
  search?: string;
  cuisine?: string;
  page?: string;
};

// Дані, які застосунок надсилає на сервер. Решту полів додає сам сервер.
export type RecipePayload = Pick<
  Recipe,
  | "name"
  | "cuisine"
  | "difficulty"
  | "timeMinutes"
  | "servings"
  | "ingredients"
  | "instructions"
>;
