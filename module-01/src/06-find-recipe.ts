/**
 * Задача 6. null і undefined
 *
 * 1. Створіть тип Recipe з полями id (рядок), name (рядок) і cuisine
 *    (необовʼязковий рядок). Вкажіть тип масиву recipes.
 * 2. Змінна selectedId спочатку має значення null, а потім — рядок.
 *    Вкажіть для неї тип.
 * 3. Типізуйте параметр і результат функції findRecipe. Що повертає find,
 *    якщо елемент не знайдено?
 * 4. Типізуйте параметр функції printCuisine і виправте помилку звертання до
 *    recipe.name: якщо рецепта немає, виведіть "Recipe not found".
 * 5. Якщо кухні немає, виведіть "<назва>: cuisine not set".
 */

const recipes = [
  { id: "1", name: "Classic Margherita Pizza", cuisine: "Italian" },
  { id: "2", name: "Grandma's cake" },
];

let selectedId = null;
selectedId = "2";

function findRecipe(id) {
  return recipes.find((recipe) => recipe.id === id);
}

function printCuisine(id) {
  const recipe = findRecipe(id);
  console.log(`${recipe.name}: ${recipe.cuisine} cuisine`);
}

printCuisine("1");
printCuisine(selectedId);
printCuisine("3");
