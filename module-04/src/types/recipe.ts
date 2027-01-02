export type Difficulty = "Easy" | "Medium" | "Hard";

export type Recipe = {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  difficulty: Difficulty;
  timeMinutes: number;
  servings: number;
  // null — рецепт ще ніхто не оцінив.
  rating: number | null;
  ingredients: string[];
  instructions: string[];
};

// Дані, які надсилаємо на сервер. Решту полів додає він сам.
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
