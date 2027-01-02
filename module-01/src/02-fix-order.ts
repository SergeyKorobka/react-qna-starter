/**
 * Задача 2. Виправ помилки типів
 *
 * У коді нижче TypeScript показує кілька помилок. Знайди їх і виправ так,
 * щоб у консолі вивелось: "Order #105: 3 x Notebook = 36".
 *
 * Значення в коді не змінюй — виправляй лише типи.
 */

type OrderItem = {
  title: string;
  price: string;
  quantity: number;
};

const item: OrderItem = {
  title: "Notebook",
  price: 12,
  quantity: 3,
};

const orderId: string = 105;

function getItemTotal(item: OrderItem): string {
  return item.price * item.quantity;
}

console.log(
  `Order #${orderId}: ${item.quantity} x ${item.title} = ${getItemTotal(item)}`,
);
