// Крок 1. Назва типу і поля готові. Замініть unknown на правильні типи.
// authorEmail і publishDate зробіть необовʼязковими: ми їх надсилаємо,
// але сервер не повертає їх у відповіді.
export type Recipe = {
  id: unknown;
  name: unknown;
  cuisine: unknown;
  difficulty: unknown;
  mealType: unknown;
  prepTimeMinutes: unknown;
  servings: unknown;
  ingredients: unknown;
  authorEmail: unknown;
  publishDate: unknown;
};
