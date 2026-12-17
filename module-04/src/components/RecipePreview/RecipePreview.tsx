// Крок 8. Замініть дані-приклад на дані з пропсу recipe.

import styles from "./RecipePreview.module.css";

export function RecipePreview() {
  return (
    <article className={styles.card}>
      <h3 className={styles.name}>Green borscht</h3>
      <p className={styles.meta}>Ukrainian, medium</p>
      <p className={styles.meta}>45 min, 4 servings</p>

      {/* Список показуємо, лише якщо mealType не порожній. Один li для кожного елемента */}
      <ul className={styles.tags}>
        <li className={styles.tag}>Dinner</li>
      </ul>

      <h4 className={styles.subtitle}>Ingredients</h4>
      {/* Інгредієнти через кому: join(", ") */}
      <p className={styles.ingredients}>Sorrel, Eggs, Potatoes</p>
    </article>
  );
}
