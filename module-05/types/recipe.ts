export type Difficulty = "Easy" | "Medium" | "Hard";

export type Recipe = {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  difficulty: Difficulty;
  timeMinutes: number;
  servings: number;
  // null — рецепт ще ніхто не оцінив
  rating: number | null;
  ingredients: string[];
  instructions: string[];
};

// Відповідь на запит списку. Сервер віддає рецепти сторінками, по 12 на кожній.
export type RecipesResponse = {
  recipes: Recipe[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
};
