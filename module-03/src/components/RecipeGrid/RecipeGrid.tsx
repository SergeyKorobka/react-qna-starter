// Крок 2. Замініть дані-приклад на дані з пропсів і виведіть картки через map.

import clsx from "clsx";
import { Clock, Star, Users } from "lucide-react";
import styles from "./RecipeGrid.module.css";

export function RecipeGrid() {
  return (
    <ul className={styles.grid}>
      {/* Один li для кожного рецепта */}
      <li>
        <button type="button" className={styles.card}>
          <span className={styles.thumb}>
            <img
              className={styles.image}
              src="https://recipe-box-api.goit.study/images/recipes/1.webp"
              alt="Classic Margherita Pizza"
              loading="lazy"
            />
            {/* Другий клас залежить від складності: styles.easy, styles.medium або styles.hard */}
            <span className={clsx(styles.badge, styles.easy)}>Easy</span>
          </span>

          <span className={styles.info}>
            <span className={styles.cuisine}>Italian</span>
            <span className={styles.name}>Classic Margherita Pizza</span>
            <span className={styles.meta}>
              <span className={styles.metaItem}>
                <Clock size={16} />
                35 min
              </span>
              <span className={styles.metaItem}>
                <Users size={16} />4
              </span>
              {/* Оцінку показуємо, лише якщо вона не null */}
              <span className={styles.metaItem}>
                <Star size={16} />
                4.6
              </span>
            </span>
          </span>
        </button>
      </li>
    </ul>
  );
}
