import clsx from "clsx";
import { Clock, Star, Users } from "lucide-react";
import type { Recipe } from "@/types/recipe";
import styles from "./RecipeGrid.module.css";

type RecipeGridProps = {
  recipes: Recipe[];
  onSelect: (recipe: Recipe) => void;
};

export function RecipeGrid({ recipes, onSelect }: RecipeGridProps) {
  return (
    <ul className={styles.grid}>
      {recipes.map((recipe) => (
        // key беремо з даних. Індекс або useId тут не підходять.
        <li key={recipe.id}>
          {/* Картка — це button, а не div з onClick: її можна відкрити з клавіатури. */}
          <button
            type="button"
            className={styles.card}
            onClick={() => onSelect(recipe)}
          >
            <span className={styles.thumb}>
              <img
                className={styles.image}
                src={recipe.image}
                alt={recipe.name}
                loading="lazy"
              />
              {/* Базовий клас badge є завжди, а колір додає один із класів-варіантів. */}
              <span
                className={clsx(
                  styles.badge,
                  recipe.difficulty === "Easy" && styles.easy,
                  recipe.difficulty === "Medium" && styles.medium,
                  recipe.difficulty === "Hard" && styles.hard,
                )}
              >
                {recipe.difficulty}
              </span>
            </span>

            <span className={styles.info}>
              <span className={styles.cuisine}>{recipe.cuisine}</span>
              <span className={styles.name}>{recipe.name}</span>
              <span className={styles.meta}>
                <span className={styles.metaItem}>
                  <Clock size={16} />
                  {recipe.timeMinutes} min
                </span>
                <span className={styles.metaItem}>
                  <Users size={16} />
                  {recipe.servings}
                </span>
                {/* Порівнюємо з null: за умовою recipe.rating && … оцінка 0 вивелася б як «0». */}
                {recipe.rating !== null && (
                  <span className={styles.metaItem}>
                    <Star size={16} />
                    {recipe.rating}
                  </span>
                )}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
