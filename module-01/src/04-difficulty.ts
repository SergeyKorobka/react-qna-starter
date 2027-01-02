/**
 * Задача 4. Union і літеральні типи
 *
 * 1. Створіть тип Difficulty з трьома значеннями: "Easy", "Medium", "Hard".
 * 2. Типізуйте параметр difficulty функції getDifficultyLabel через Difficulty
 *    і явно вкажіть тип результату.
 * 3. Змінна amount може бути рядком або числом. Вкажіть для неї union-тип.
 * 4. Додайте виклик getDifficultyLabel("Extreme") і переконайтеся, що редактор
 *    показує помилку. Потім видаліть цей виклик.
 */

function getDifficultyLabel(difficulty) {
  if (difficulty === "Easy") {
    return "Good for beginners";
  }

  if (difficulty === "Medium") {
    return "Needs some practice";
  }

  return "For experienced cooks";
}

let amount = "a pinch";
amount = 200;

console.log(getDifficultyLabel("Medium"), amount);
