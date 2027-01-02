/*
 * Recipe Box: форма нового рецепта. Повний опис кроків — у README.md.
 *
 * Це готовий результат модуля 3. Нове — форма RecipeForm і список кухонь для неї.
 * Кроки 1–5 виконуємо у файлах RecipeForm.tsx, schemas/recipe.ts і recipeService.ts.
 * Сюди повертаємося на кроці 4: новий рецепт додаємо на початок списку.
 */

import { useEffect, useState } from "react";
import { toast, Toaster } from "sonner";
import { SearchForm } from "@/components/SearchForm/SearchForm";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import { RecipeModal } from "@/components/RecipeModal/RecipeModal";
import { fetchCuisines, fetchRecipes } from "@/services/recipeService";
import type { Recipe } from "@/types/recipe";
import styles from "./App.module.css";

export function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Запити не залежать один від одного, тому виконуємо їх одночасно.
        const [recipesData, cuisinesData] = await Promise.all([
          fetchRecipes(""),
          fetchCuisines(),
        ]);
        setRecipes(recipesData);
        setCuisines(cuisinesData);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const searchRecipes = async (query: string) => {
    setRecipes([]);
    setIsError(false);
    setIsLoading(true);

    try {
      const data = await fetchRecipes(query);

      if (data.length === 0) {
        toast.error("No recipes found for your request.");
      }

      setRecipes(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Box</h1>
        <p className={styles.description}>
          Find a dish by its name and cook it tonight
        </p>
        <SearchForm onSearch={searchRecipes} isLoading={isLoading} />
      </header>

      <main className={styles.container}>
        <section className={styles.panel}>
          <h2 className={styles.heading}>New recipe</h2>
          {/* Крок 4: додати проп onCreated={addRecipe} */}
          <RecipeForm cuisines={cuisines} />
        </section>

        <section>
          <h2 className={styles.heading}>Recipes</h2>
          {isLoading && <Loader />}
          {isError && <ErrorMessage />}
          {recipes.length > 0 && (
            <RecipeGrid recipes={recipes} onSelect={setSelectedRecipe} />
          )}
        </section>
      </main>

      {selectedRecipe !== null && (
        <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
      )}

      <Toaster theme="light" />
    </div>
  );
}
