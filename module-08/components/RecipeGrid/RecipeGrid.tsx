import { RecipeCard } from "@/components/RecipeCard/RecipeCard";
import type { Recipe } from "@/types/recipe";
import styles from "./RecipeGrid.module.css";

type RecipeGridProps = {
  recipes: Recipe[];
};

export function RecipeGrid({ recipes }: RecipeGridProps) {
  return (
    <ul className={styles.grid}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}
