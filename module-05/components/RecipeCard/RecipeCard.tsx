import Link from "next/link";
import { Clock, Star } from "lucide-react";
import { DifficultyBadge } from "@/components/DifficultyBadge/DifficultyBadge";
import styles from "./RecipeCard.module.css";

// Крок 4. Отримайте recipe через пропси й замініть дані-приклад
export function RecipeCard() {
  return (
    <Link href="/recipes/1" className={styles.card}>
      <span className={styles.thumb}>
        {/* Крок 4. Image з класом styles.image, 400 × 300 */}
        <span className={styles.badge}>
          <DifficultyBadge difficulty="Easy" />
        </span>
      </span>
      <span className={styles.info}>
        <span className={styles.cuisine}>Italian</span>
        <span className={styles.name}>Classic Margherita Pizza</span>
        <span className={styles.meta}>
          <span className={styles.metaItem}>
            <Clock size={16} />
            35 min
          </span>
          {/* Крок 4. Показуйте оцінку, лише якщо rating не null */}
          <span className={styles.metaItem}>
            <Star size={16} />
            4.6
          </span>
        </span>
      </span>
    </Link>
  );
}
