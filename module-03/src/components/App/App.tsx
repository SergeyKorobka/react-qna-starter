/*
 * Recipe Box: список рецептів. Повний опис кроків — у README.md.
 *
 * Компоненти з розміткою і стилями вже створено в папці src/components.
 * У App їх поки не підключено: імпортуйте кожен на своєму кроці.
 *
 * Крок 1. Змінні оточення, типи і сервіс fetchRecipes.
 * Крок 2. Ефект із запитом рецептів і сітка карток RecipeGrid.
 * Крок 3. Завантаження і помилка.
 * Крок 4. Форма пошуку SearchForm, функція searchRecipes і Toaster.
 * Крок 5. Модальне вікно RecipeModal.
 * Крок 6. Escape і блокування прокрутки в ефекті.
 */

import styles from "./App.module.css";

export function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Box</h1>
        <p className={styles.description}>
          Find a dish by its name and cook it tonight
        </p>
        {/* Крок 4: <SearchForm /> */}
      </header>

      <main className={styles.container}>
        {/* Крок 3: <Loader /> і <ErrorMessage /> за умовою */}
        {/* Крок 2: список, лише якщо рецептів більше нуля:
            <section>
              <h2 className={styles.heading}>Recipes</h2>
              <RecipeGrid />
            </section>
        */}
      </main>

      {/* Крок 5: <RecipeModal />, якщо рецепт обрано */}
      {/* Крок 4: <Toaster theme="light" /> */}
    </div>
  );
}
