/*
 * Розмітка форми готова, класи розставлено. Форма поки нічого не робить:
 * кнопка Add recipe просто перезавантажує сторінку.
 *
 * Крок 1. useForm, register для кожного поля і handleSubmit.
 *         Першим рядком тіла компонента — директива "use no memo";
 * Крок 2. Схема recipeFormSchema, zodResolver, noValidate і помилки під полями.
 * Крок 3. Правила й помилки для чисел.
 * Крок 4. Відправка рецепта через createRecipe, сповіщення і скидання форми.
 * Крок 5. Помилка сервера над кнопкою через setError("root", ...).
 */

import { useId } from "react";
import styles from "./RecipeForm.module.css";

type RecipeFormProps = {
  cuisines: string[];
};

export function RecipeForm({ cuisines }: RecipeFormProps) {
  const fieldId = useId();

  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-name`}>
          Recipe name
        </label>
        <input className={styles.input} type="text" id={`${fieldId}-name`} />
        {/* Крок 2: {errors.name && <p className={styles.error}>{errors.name.message}</p>} */}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-cuisine`}>
            Cuisine
          </label>
          <select className={styles.input} id={`${fieldId}-cuisine`}>
            <option value="">Choose a cuisine</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
          {/* Крок 2: {errors.cuisine && <p className={styles.error}>{errors.cuisine.message}</p>} */}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-difficulty`}>
            Difficulty
          </label>
          <select className={styles.input} id={`${fieldId}-difficulty`}>
            <option value="">Choose a difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          {/* Крок 2: {errors.difficulty && <p className={styles.error}>{errors.difficulty.message}</p>} */}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-time`}>
            Time, min
          </label>
          <input
            className={styles.input}
            type="number"
            id={`${fieldId}-time`}
          />
          {/* Крок 3: {errors.timeMinutes && <p className={styles.error}>{errors.timeMinutes.message}</p>} */}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-servings`}>
            Servings
          </label>
          <input
            className={styles.input}
            type="number"
            id={`${fieldId}-servings`}
          />
          {/* Крок 3: {errors.servings && <p className={styles.error}>{errors.servings.message}</p>} */}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-ingredients`}>
          Ingredients, one per line
        </label>
        <textarea className={styles.textarea} id={`${fieldId}-ingredients`} />
        {/* Крок 2: {errors.ingredients && <p className={styles.error}>{errors.ingredients.message}</p>} */}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-instructions`}>
          Instructions, one step per line
        </label>
        <textarea className={styles.textarea} id={`${fieldId}-instructions`} />
        {/* Крок 2: {errors.instructions && <p className={styles.error}>{errors.instructions.message}</p>} */}
      </div>

      {/* Крок 5: {errors.root && <p className={styles.formError}>{errors.root.message}</p>} */}

      {/* Крок 4: disabled={isSubmitting}, а текст під час запиту — Adding... */}
      <button className={styles.button} type="submit">
        Add recipe
      </button>
    </form>
  );
}
