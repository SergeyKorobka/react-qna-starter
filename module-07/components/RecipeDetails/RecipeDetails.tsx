import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { DeleteButton } from "@/components/DeleteButton/DeleteButton";
import { DifficultyBadge } from "@/components/DifficultyBadge/DifficultyBadge";
import type { Recipe } from "@/types/recipe";
import styles from "./RecipeDetails.module.css";

type RecipeDetailsProps = {
  recipe: Recipe;
};

export function RecipeDetails({ recipe }: RecipeDetailsProps) {
  return (
    <div className={styles.wrapper}>
      <Link href="/recipes" className={styles.backLink}>
        <ChevronLeft size={18} />
        All recipes
      </Link>
      <article className={styles.card}>
        <Image
          className={styles.image}
          src={recipe.image ?? "/recipe-placeholder.png"}
          alt=""
          width={760}
          height={428}
        />
        <div className={styles.body}>
          <div className={styles.heading}>
            <DifficultyBadge difficulty={recipe.difficulty} />
            <h1>{recipe.name}</h1>
            <p className={styles.meta}>
              {recipe.cuisine} · {recipe.timeMinutes} min · {recipe.servings}{" "}
              servings
            </p>
          </div>
          <section>
            <h2 className={styles.subtitle}>Ingredients</h2>
            <ul className={styles.list}>
              {recipe.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={styles.subtitle}>Instructions</h2>
            <ol className={styles.list}>
              {recipe.instructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <div>
            <DeleteButton recipeId={recipe.id} />
          </div>
        </div>
      </article>
    </div>
  );
}
