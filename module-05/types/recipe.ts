// Крок 3. Назви типів і полів готові. Замініть unknown на правильні типи.

// Три можливі значення: "Easy", "Medium", "Hard"
export type Difficulty = unknown;

export type Recipe = {
  id: unknown;
  name: unknown;
  // null — у рецепта, який додав користувач
  image: unknown;
  cuisine: unknown;
  difficulty: unknown;
  timeMinutes: unknown;
  servings: unknown;
  // null — рецепт ще ніхто не оцінив
  rating: unknown;
  ingredients: unknown;
  instructions: unknown;
};

export type RecipesResponse = {
  recipes: Recipe[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
};
