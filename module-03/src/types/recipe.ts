// Крок 1. Назви типів і полів готові. Замініть unknown на правильні типи.

// Три можливі значення: "Easy", "Medium", "Hard"
export type Difficulty = unknown;

export type Recipe = {
  id: unknown;
  name: unknown;
  image: unknown;
  cuisine: unknown;
  difficulty: unknown;
  timeMinutes: unknown;
  servings: unknown;
  // Число або null, якщо рецепт ще ніхто не оцінив
  rating: unknown;
  ingredients: unknown;
  instructions: unknown;
};
