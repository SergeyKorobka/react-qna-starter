import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { getRecipes } from "@/services/recipes";
import styles from "./page.module.css";

export default async function RecipesPage() {
  const { recipes } = await getRecipes();

  return (
    <div className={styles.page}>
      <div className={styles.headingRow}>
        <h1>Recipes</h1>
      </div>
      <RecipeGrid recipes={recipes} />
    </div>
  );
}
