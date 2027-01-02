/**
 * Задача 9. Службові типи та організація типів
 *
 * 1. Перенеси тип Product у файл src/types/product.ts і експортуй його.
 *    Імпортуй тип сюди через import type.
 * 2. Опиши тип NewProduct — Product без поля id.
 * 3. Опиши тип ProductUpdate — поля NewProduct, усі необовʼязкові.
 * 4. Опиши тип ProductCard — тільки поля title і price.
 * 5. Типізуй параметри й результати функцій createProduct, updateProduct
 *    і toCard через ці типи.
 *
 * Для пунктів 2–4 використай службові типи, а не копіюй поля.
 */

type Product = {
  id: string;
  title: string;
  price: number;
  inStock: boolean;
};

function createProduct(data) {
  return { id: crypto.randomUUID(), ...data };
}

function updateProduct(product, changes) {
  return { ...product, ...changes };
}

function toCard(product) {
  return { title: product.title, price: product.price };
}

const phone = createProduct({ title: "Phone", price: 15000, inStock: true });
const updatedPhone = updateProduct(phone, { price: 13999 });

console.log(toCard(updatedPhone));
