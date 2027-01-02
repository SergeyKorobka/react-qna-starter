/**
 * Задача 7. Узагальнена функція і службові типи
 *
 * 1. Зробіть функцію getLastItem узагальненою: вона приймає масив елементів
 *    типу T і повертає T | undefined. Наведіть курсор на lastRating і lastTag:
 *    типи мають визначитися з аргументів.
 * 2. Перенесіть тип Recipe у новий файл src/types/recipe.ts і експортуйте його.
 *    Імпортуйте тип сюди через import type.
 * 3. Опишіть тип NewRecipe — Recipe без поля id.
 * 4. Опишіть тип RecipeUpdate — поля NewRecipe, усі необовʼязкові.
 * 5. Опишіть тип RecipeCard — тільки поля name і timeMinutes.
 * 6. Типізуйте параметри й результати функцій createRecipe, updateRecipe
 *    і toCard через ці типи.
 *
 * Для пунктів 3–5 використайте службові типи, а не копіюйте поля.
 */

type Recipe = {
  id: string;
  name: string;
  timeMinutes: number;
  servings: number;
};

function getLastItem(items) {
  return items[items.length - 1];
}

const lastRating = getLastItem([4.6, 4.9, 5]);
const lastTag = getLastItem(["pasta", "salad"]);

function createRecipe(data) {
  return { id: crypto.randomUUID(), ...data };
}

function updateRecipe(recipe, changes) {
  return { ...recipe, ...changes };
}

function toCard(recipe) {
  return { name: recipe.name, timeMinutes: recipe.timeMinutes };
}

const pasta = createRecipe({ name: "Pasta", timeMinutes: 25, servings: 2 });
const updatedPasta = updateRecipe(pasta, { timeMinutes: 20 });

console.log(lastRating, lastTag);
console.log(toCard(updatedPasta));
