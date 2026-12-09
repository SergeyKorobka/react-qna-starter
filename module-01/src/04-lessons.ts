/**
 * Задача 4. Типізація масивів
 *
 * 1. Вкажи тип масиву tags — масив рядків, а масиву scores — масив чисел.
 * 2. Створи тип Lesson для елемента масиву lessons і вкажи тип масиву через нього.
 * 3. Наведи курсор на titles і поясни, який тип повертає map.
 * 4. Рядок progress.completedLessons.push("Intro") показує помилку. Наведи
 *    курсор на completedLessons і поясни, чому TypeScript не дозволяє додати
 *    рядок. Створи тип Progress, щоб completedLessons був масивом рядків.
 *
 * Типи масивів записуй через [].
 */

const tags = ["react", "typescript", "vite"];
const scores = [90, 75, 100];

const lessons = [
  { id: 1, title: "Intro", duration: 15 },
  { id: 2, title: "Types", duration: 25 },
];

const titles = lessons.map((lesson) => lesson.title);

const progress = {
  course: "React Basics",
  completedLessons: [],
};

progress.completedLessons.push("Intro");

console.log(tags, scores, titles, progress);
