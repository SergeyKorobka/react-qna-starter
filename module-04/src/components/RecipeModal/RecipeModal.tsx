import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { Recipe } from "@/types/recipe";
import styles from "./RecipeModal.module.css";

type RecipeModalProps = {
  recipe: Recipe;
  onClose: () => void;
};

export function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  // Через цей id скрінрідер називає вікно назвою рецепта.
  const titleId = useId();

  // Слухач на document і стилі body — робота поза React, тому пишемо її в ефекті.
  useEffect(() => {
    // Тип KeyboardEvent тут браузерний, без React., бо слухач додаємо через addEventListener.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
    // Ефект використовує onClose, тому onClose є в залежностях.
  }, [onClose]);

  // target — елемент, на який клікнули; currentTarget — сам бекдроп.
  // Вони однакові тільки тоді, коли клікнули повз вікно.
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  // Портал переносить розмітку в кінець body, тому стилі батьківських елементів
  // не обріжуть вікно. У дереві React компонент лишається всередині App.
  return createPortal(
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {/* На кнопці лише іконка, тому підпис для скрінрідера задає aria-label. */}
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close"
          autoFocus
        >
          <X size={20} />
        </button>

        <img className={styles.image} src={recipe.image} alt={recipe.name} />

        <div className={styles.content}>
          <h2 id={titleId} className={styles.title}>
            {recipe.name}
          </h2>
          <p className={styles.meta}>
            {recipe.cuisine} cuisine, {recipe.difficulty.toLowerCase()} to cook
          </p>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Time</dt>
              <dd>{recipe.timeMinutes} min</dd>
            </div>
            <div className={styles.fact}>
              <dt>Servings</dt>
              <dd>{recipe.servings}</dd>
            </div>
          </dl>

          <h3 className={styles.subtitle}>Ingredients</h3>
          <ul className={styles.ingredients}>
            {/* Рядки в рецепті не повторюються, тому сам текст підходить як key. */}
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient} className={styles.ingredient}>
                {ingredient}
              </li>
            ))}
          </ul>

          <h3 className={styles.subtitle}>Instructions</h3>
          <ol className={styles.instructions}>
            {recipe.instructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>,
    document.body,
  );
}
