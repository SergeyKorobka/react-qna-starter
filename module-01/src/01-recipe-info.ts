/**
 * Задача 1. Типи змінних
 *
 * 1. Явно вкажіть тип змінних recipeName, timeMinutes і isVegetarian.
 * 2. Змінна rating оголошена без значення. Вкажіть для неї тип number.
 * 3. Наведіть курсор на difficulty і servings. Поясніть, який тип вивів
 *    TypeScript для кожної змінної і чому в difficulty тип літеральний.
 *
 * Значення та виведення в консоль не змінюйте.
 */

const recipeName = "Classic Margherita Pizza";
const timeMinutes = 35;
const isVegetarian = true;
let rating;

const difficulty = "Easy";
let servings = 4;

servings = 6;
rating = 4.6;

console.log(recipeName, timeMinutes, isVegetarian, rating);
console.log(difficulty, servings);
