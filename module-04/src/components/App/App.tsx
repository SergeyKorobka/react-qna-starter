/*
 * Recipe Book: форма нового рецепта. Повний опис кроків — у README.md.
 *
 * Компоненти з розміткою і стилями вже створено в папці src/components.
 *
 * Крок 1. Змінна оточення, тип Recipe, fetchCuisines і завантаження кухонь в ефекті.
 * Кроки 2–7 виконуємо у файлі RecipeForm.tsx і в сервісі recipeService.ts.
 * Крок 5. Додати сюди Toaster.
 * Крок 8. Картка останнього рецепта RecipePreview і useLocalStorage (додатково).
 */

import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import styles from "./App.module.css";

export function App() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Book</h1>
        <p className={styles.description}>Share a dish you love to cook</p>
      </header>

      <main className={styles.layout}>
        <section className={styles.panel}>
          <h2 className={styles.heading}>New recipe</h2>
          {/* Крок 1: помилка завантаження кухонь, клас message:
              <p className={styles.message}>
                Could not load cuisines. Please reload the page.
              </p>
          */}
          <RecipeForm />
        </section>

        <aside className={styles.panel}>
          <h2 className={styles.heading}>Last added recipe</h2>
          {/* Крок 8: <RecipePreview />, якщо рецепт уже є, інакше — цей текст */}
          <p className={styles.empty}>
            Your recipe will appear here after you add it.
          </p>
        </aside>
      </main>

      {/* Крок 5: <Toaster theme="light" /> */}
    </>
  );
}
