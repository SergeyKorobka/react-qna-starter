import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { DifficultyBadge } from "@/components/DifficultyBadge/DifficultyBadge";
import styles from "./RecipeDetails.module.css";

// Крок 5. Отримайте recipe через пропси й замініть дані-приклад
export function RecipeDetails() {
  return (
    <div className={styles.wrapper}>
      <Link href="/recipes" className={styles.backLink}>
        <ChevronLeft size={18} />
        All recipes
      </Link>
      <article className={styles.card}>
        {/* Крок 5. Image з класом styles.image, 760 × 428 */}
        <div className={styles.body}>
          <div className={styles.heading}>
            <DifficultyBadge difficulty="Easy" />
            <h1>Classic Margherita Pizza</h1>
            <p className={styles.meta}>Italian · 35 min · 4 servings</p>
          </div>
          <section>
            <h2 className={styles.subtitle}>Ingredients</h2>
            {/* Крок 5. Один li для кожного інгредієнта */}
            <ul className={styles.list}>
              <li>Pizza dough</li>
            </ul>
          </section>
          <section>
            <h2 className={styles.subtitle}>Instructions</h2>
            {/* Крок 5. Один li для кожного кроку приготування */}
            <ol className={styles.list}>
              <li>Preheat the oven to 475°F (245°C).</li>
            </ol>
          </section>
        </div>
      </article>
    </div>
  );
}
