/*
 * Recipe Finder: пошук рецептів. Повний опис кроків — у README.md.
 *
 * Компоненти з розміткою і стилями вже створено в папці src/components.
 * У App їх поки не підключено: імпортуйте кожен на своєму кроці.
 *
 * Крок 1. Форма пошуку SearchForm у шапці та Toaster.
 * Крок 2. Змінна оточення, типи і сервіс fetchRecipes.
 * Крок 3. Стани query, recipes, isLoading, isError і функція searchRecipes.
 * Крок 4. Сітка карток RecipeGrid.
 * Крок 5. Модальне вікно RecipeModal.
 * Крок 6. Escape і блокування прокрутки в ефекті.
 * Крок 7. Ефект із запитом популярних рецептів і компонент PopularRecipes.
 * Крок 8. Фільтр за складністю DifficultyFilter (додатково).
 *
 * Тексти сповіщень для searchRecipes:
 *   нічого не знайдено — toast.error("No recipes found for your request.")
 */

import styles from "./App.module.css";

export function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Finder</h1>
        <p className={styles.description}>
          Find a dish by its name and cook it tonight
        </p>
        {/* Крок 1: <SearchForm /> */}
      </header>

      <main className={styles.container}>
        {/* Крок 7: <PopularRecipes />, поки користувач нічого не шукав */}
        {/* Крок 3: <Loader /> і <ErrorMessage /> за умовою */}
        {/* Крок 4: заголовок результатів і <RecipeGrid />, приклад розмітки:
            <section>
              <div className={styles.toolbar}>
                <h2 className={styles.heading}>Results for “{query}”</h2>
              </div>
              <RecipeGrid />
            </section>
        */}
        {/* Крок 8: <DifficultyFilter /> усередині .toolbar, а якщо рецептів з обраною складністю немає:
            <p className={styles.message}>No recipes with this difficulty.</p>
        */}
      </main>

      {/* Крок 5: <RecipeModal />, якщо рецепт обрано */}
      {/* Крок 1: <Toaster theme="light" /> */}
    </div>
  );
}
