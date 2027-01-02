/**
 * Задача 10. Типізований HTTP-запит
 *
 * Функція fetchTodos завантажує список задач з JSONPlaceholder.
 *
 * 1. Створи тип Todo з полями id (число), title (рядок) і completed
 *    (логічне значення).
 * 2. Вкажи тип змінної todos у місці отримання відповіді та явно вкажи
 *    тип результату fetchTodos.
 * 3. У showCompletedCount виправ помилку в catch: перед зверненням
 *    до error.message перевір, що error — екземпляр Error.
 * 4. Зміни адресу запиту на неіснуючу (наприклад, /todoz) і переконайся,
 *    що в консолі виводиться повідомлення про помилку.
 */

async function fetchTodos() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=10",
  );

  if (!res.ok) {
    throw new Error(`Failed to load todos: ${res.status}`);
  }

  const todos = await res.json();
  return todos;
}

async function showCompletedCount() {
  try {
    const todos = await fetchTodos();
    const completed = todos.filter((todo) => todo.completed);
    console.log(`Completed: ${completed.length} of ${todos.length}`);
  } catch (error) {
    console.log(error.message);
  }
}

showCompletedCount();
