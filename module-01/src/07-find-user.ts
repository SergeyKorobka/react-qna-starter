/**
 * Задача 7. null і undefined
 *
 * 1. Створи тип User з полями id (число), name (рядок) і city
 *    (необовʼязковий рядок). Вкажи тип масиву users.
 * 2. Змінна selectedUserId спочатку має значення null, а потім — число.
 *    Вкажи для неї тип.
 * 3. Типізуй параметр і результат функції findUser. Що повертає find,
 *    якщо елемент не знайдено?
 * 4. Типізуй параметр функції printUserCity і виправ помилку звертання до
 *    user.name: якщо користувача не знайдено, виведи "User not found".
 * 5. Якщо міста немає, виведи "<імʼя>: city not set".
 */

const users = [
  { id: 1, name: "Alice", city: "Kyiv" },
  { id: 2, name: "Bob" },
];

let selectedUserId = null;
selectedUserId = 2;

function findUser(id) {
  return users.find((user) => user.id === id);
}

function printUserCity(id) {
  const user = findUser(id);
  console.log(`${user.name} lives in ${user.city}`);
}

printUserCity(1);
printUserCity(selectedUserId);
printUserCity(3);
