/**
 * Задача 1. Типи змінних
 *
 * 1. Явно вкажи тип змінних courseTitle, lessonsCount і isPublished.
 * 2. Змінна rating оголошена без значення. Вкажи для неї тип number.
 * 3. Наведи курсор на level і maxStudents. Поясни, який тип вивів TypeScript
 *    для кожної змінної і чому в level тип літеральний.
 *
 * Значення та виведення в консоль не змінюй.
 */

const courseTitle = "React Basics";
const lessonsCount = 12;
const isPublished = true;
let rating;

const level = "beginner";
let maxStudents = 30;

maxStudents = 35;
rating = 4.8;

console.log(courseTitle, lessonsCount, isPublished, rating);
console.log(level, maxStudents);
