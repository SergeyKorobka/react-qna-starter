import { RecipeCard } from "@/components/RecipeCard/RecipeCard";
import styles from "./RecipeGrid.module.css";

// Крок 4. Отримайте recipes через пропси й виведіть картки через map
export function RecipeGrid() {
  return (
    <ul className={styles.grid}>
      <li>
        <RecipeCard />
      </li>
    </ul>
  );
}
