/**
 * Задача 3. Тип обʼєкта і масиви
 *
 * 1. Створіть тип Recipe з полями:
 *    - id — рядок, тільки для читання;
 *    - name — рядок;
 *    - servings — число;
 *    - ingredients — масив рядків;
 *    - rating — необовʼязкове число.
 * 2. Вкажіть для recipes тип «масив рецептів». Типи масивів записуйте через [].
 * 3. Додайте рядок recipes[0].id = "3" і переконайтеся, що TypeScript показує
 *    помилку. Потім видаліть цей рядок.
 * 4. Поясніть, чому для другого рецепта немає помилки, хоча в нього немає rating.
 * 5. Наведіть курсор на names і поясніть, який тип повертає map.
 * 6. Рядок cookbook.favourites.push(...) показує помилку. Наведіть курсор на
 *    favourites і поясніть, чому TypeScript не дозволяє додати рядок. Створіть
 *    тип Cookbook, щоб favourites був масивом рядків.
 */

const recipes = [
  {
    id: "1",
    name: "Classic Margherita Pizza",
    servings: 4,
    ingredients: ["Pizza dough", "Tomato sauce"],
    rating: 4.6,
  },
  {
    id: "2",
    name: "Green Borscht",
    servings: 6,
    ingredients: ["Sorrel", "Eggs", "Potatoes"],
  },
];

const names = recipes.map((recipe) => recipe.name);

const cookbook = {
  title: "Family recipes",
  favourites: [],
};

cookbook.favourites.push("Green Borscht");

console.log(names, cookbook);
