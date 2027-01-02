/**
 * Задача 5. Типізація функцій
 *
 * 1. Типізуйте параметри функції getTotalTime: prepMinutes — число,
 *    cookMinutes — необовʼязковий параметр-число. Явно вкажіть тип результату.
 * 2. Типізуйте параметр minutes функції formatTime. Поясніть, чому в unit
 *    немає undefined у типі, хоча параметр можна не передавати.
 * 3. Типізуйте параметри функції printTime і явно вкажіть, що вона нічого
 *    не повертає.
 * 4. Типізуйте функцію forEachStep: steps — масив рядків, onStep — функція,
 *    яка приймає рядок та його індекс і нічого не повертає.
 * 5. У колбеку не вказуйте типи параметрів вручну: вони мають взятися з типу
 *    onStep.
 *
 * Тіла функцій і виклики не змінюйте.
 */

function getTotalTime(prepMinutes, cookMinutes) {
  if (cookMinutes) {
    return prepMinutes + cookMinutes;
  }

  return prepMinutes;
}

function formatTime(minutes, unit = "min") {
  return `${minutes} ${unit}`;
}

function printTime(name, minutes) {
  console.log(`${name}: ${formatTime(minutes)}`);
}

function forEachStep(steps, onStep) {
  steps.forEach((step, index) => onStep(step, index));
}

printTime("Pizza", getTotalTime(20, 15));
printTime("Greek salad", getTotalTime(10));

forEachStep(["Boil the pasta", "Add the sauce"], (step, index) => {
  console.log(`Step ${index + 1}: ${step}`);
});
