/**
 * Задача 8. Узагальнена функція і колбек
 *
 * 1. Зроби функцію getLastItem узагальненою: вона приймає масив елементів
 *    типу T і повертає T | undefined.
 * 2. Наведи курсор на lastScore і lastTag і переконайся, що типи визначились
 *    з аргументів.
 * 3. Типізуй функцію processItems: items — масив чисел, onEach — функція,
 *    яка приймає число та його індекс і нічого не повертає.
 * 4. У колбеку не вказуй типи параметрів вручну: вони мають взятися з типу
 *    onEach.
 * 5. Ускладнення: зроби processItems узагальненою, щоб вона працювала
 *    й з масивом рядків. Додай виклик для масиву ["react", "vite"].
 */

function getLastItem(items) {
  return items[items.length - 1];
}

const lastScore = getLastItem([90, 75, 100]);
const lastTag = getLastItem(["react", "vite"]);

function processItems(items, onEach) {
  items.forEach((item, index) => onEach(item, index));
}

processItems([10, 20, 30], (value, index) => {
  console.log(`#${index + 1}: ${value}`);
});

console.log(lastScore, lastTag);
