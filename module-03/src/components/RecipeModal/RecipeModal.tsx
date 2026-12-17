// Крок 5. Пропси, портал, закриття кнопкою і кліком на бекдроп.
// Крок 6. Ефект: Escape і блокування прокрутки.
// Дані-приклад замініть на дані з пропсів.

import { X } from "lucide-react";
import styles from "./RecipeModal.module.css";

export function RecipeModal() {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal} role="dialog" aria-modal="true">
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Close"
          autoFocus
        >
          <X size={20} />
        </button>

        <img
          className={styles.image}
          src="https://cdn.dummyjson.com/recipe-images/1.webp"
          alt="Classic Margherita Pizza"
        />

        <div className={styles.content}>
          <h2 className={styles.title}>Classic Margherita Pizza</h2>
          <p className={styles.meta}>Italian cuisine, easy to cook</p>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Prep</dt>
              <dd>20 min</dd>
            </div>
            <div className={styles.fact}>
              <dt>Cook</dt>
              <dd>15 min</dd>
            </div>
            <div className={styles.fact}>
              <dt>Servings</dt>
              <dd>4</dd>
            </div>
          </dl>

          <h3 className={styles.subtitle}>Ingredients</h3>
          <ul className={styles.ingredients}>
            {/* Один li для кожного інгредієнта */}
            <li className={styles.ingredient}>Pizza dough</li>
          </ul>

          <h3 className={styles.subtitle}>Instructions</h3>
          <ol className={styles.instructions}>
            {/* Один li для кожного кроку рецепта, клас не потрібен */}
            <li>Slice and serve hot.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
