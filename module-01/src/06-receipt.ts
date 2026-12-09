/**
 * Задача 6. Типізація функцій
 *
 * 1. Типізуй параметри функції calculatePrice: price і quantity — числа,
 *    discount — необовʼязковий параметр-число (відсоток знижки).
 * 2. Явно вкажи тип результату calculatePrice.
 * 3. Типізуй параметр amount функції formatPrice. Поясни, чому в currency
 *    немає undefined у типі, хоча параметр можна не передавати.
 * 4. Типізуй параметри функції printReceipt і явно вкажи, що вона нічого
 *    не повертає.
 *
 * Тіла функцій і виклики не змінюй.
 */

function calculatePrice(price, quantity, discount) {
  const total = price * quantity;

  if (discount) {
    return total - (total * discount) / 100;
  }

  return total;
}

function formatPrice(amount, currency = "UAH") {
  return `${amount.toFixed(2)} ${currency}`;
}

function printReceipt(title, amount) {
  console.log(`${title}: ${formatPrice(amount)}`);
}

printReceipt("Keyboard", calculatePrice(1200, 2));
printReceipt("Mouse", calculatePrice(500, 3, 10));
