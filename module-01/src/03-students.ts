/**
 * Задача 3. Тип обʼєкта
 *
 * 1. Створи тип Student з полями:
 *    - id — рядок, тільки для читання;
 *    - name — рядок;
 *    - age — число;
 *    - email — необовʼязковий рядок.
 * 2. Вкажи тип Student для змінних firstStudent і secondStudent.
 * 3. Додай рядок firstStudent.id = "s3" і переконайся, що TypeScript показує
 *    помилку. Потім видали цей рядок.
 * 4. Поясни, чому для secondStudent немає помилки, хоча в нього немає email.
 */

const firstStudent = {
  id: "s1",
  name: "Alice",
  age: 21,
  email: "alice@mail.com",
};

const secondStudent = {
  id: "s2",
  name: "Bob",
  age: 23,
};

firstStudent.age = 22;

console.log(firstStudent, secondStudent);
