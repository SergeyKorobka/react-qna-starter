import Image from "next/image";
import Link from "next/link";
import { Clock, Star } from "lucide-react";
import { DifficultyBadge } from "@/components/DifficultyBadge/DifficultyBadge";
import type { Recipe } from "@/types/recipe";
import styles from "./RecipeCard.module.css";

type RecipeCardProps = {
  recipe: Recipe;
};

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipes/${recipe.id}`} className={styles.card}>
      <span className={styles.thumb}>
        <Image
          className={styles.image}
          src={recipe.image ?? "/recipe-placeholder.png"}
          alt=""
          width={400}
          height={300}
        />
        <span className={styles.badge}>
          <DifficultyBadge difficulty={recipe.difficulty} />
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
          {recipe.rating !== null && (
            <span className={styles.metaItem}>
              <Star size={16} />
              {recipe.rating}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}
