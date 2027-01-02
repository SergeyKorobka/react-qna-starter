/**
 * Задача 2. Виправ помилки типів
 *
 * У коді нижче TypeScript показує кілька помилок. Знайдіть їх і виправте так,
 * щоб у консолі вивелось: "Recipe #7: 3 x Tomato = 36 UAH".
 *
 * Значення в коді не змінюйте — виправляйте лише типи.
 */

type Ingredient = {
  name: string;
  price: string;
  quantity: number;
};

const ingredient: Ingredient = {
  name: "Tomato",
  price: 12,
  quantity: 3,
};

const recipeNumber: string = 7;

function getTotal(ingredient: Ingredient): string {
  return ingredient.price * ingredient.quantity;
}

console.log(
  `Recipe #${recipeNumber}: ${ingredient.quantity} x ${ingredient.name} = ${getTotal(ingredient)} UAH`,
);
