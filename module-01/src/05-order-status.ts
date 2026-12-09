/**
 * Задача 5. Union і літеральні типи
 *
 * 1. Створи тип OrderStatus з трьома значеннями: "new", "shipped", "delivered".
 * 2. Типізуй параметр status функції getStatusLabel через OrderStatus
 *    і явно вкажи тип результату.
 * 3. Змінна trackingCode може бути рядком або числом. Вкажи для неї union-тип.
 * 4. Додай виклик getStatusLabel("canceled") і переконайся, що редактор
 *    показує помилку. Потім видали цей виклик.
 */

function getStatusLabel(status) {
  if (status === "new") {
    return "Order received";
  }

  if (status === "shipped") {
    return "On the way";
  }

  return "Delivered";
}

let trackingCode = "UA-1024";
trackingCode = 1024;

console.log(getStatusLabel("shipped"), trackingCode);
