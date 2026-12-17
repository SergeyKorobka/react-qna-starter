/*
 * Розмітка форми готова, класи розставлено. Форма поки нічого не робить:
 * кнопка Add recipe просто перезавантажує сторінку.
 *
 * Крок 2. Схема recipeSchema без правил, тип RecipeFormValues, useForm і register
 *         для кожного поля. Першим рядком тіла компонента — директива "use no memo";
 * Крок 3. Правила схеми, zodResolver, noValidate і помилки під полями.
 * Крок 4. Особливі поля: числа, необовʼязковий email, дата.
 * Крок 5. Відправка рецепта на сервер через createRecipe.
 *         Сповіщення: toast.success(`Recipe added: ${recipe.name}`)
 * Крок 6. Скидання форми в ефекті після успішної відправки.
 * Крок 7. Помилка сервера над кнопкою через setError("root", ...).
 *         Якщо помилка не є екземпляром Error: "Something went wrong. Try again."
 *
 * Помилку показуємо останнім елементом усередині свого .field або .group:
 *   {errors.name && <p className={styles.error}>{errors.name.message}</p>}
 * Рамка такого поля стане червоною сама.
 */

import { useId } from "react";
import styles from "./RecipeForm.module.css";

export function RecipeForm() {
  const fieldId = useId();

  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-name`}>
          Recipe name
        </label>
        <input
          className={styles.input}
          type="text"
          id={`${fieldId}-name`}
          placeholder="Grandma's borscht"
        />
        {/* Крок 3: {errors.name && <p className={styles.error}>{errors.name.message}</p>} */}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-cuisine`}>
            Cuisine
          </label>
          <select className={styles.input} id={`${fieldId}-cuisine`}>
            <option value="">Choose a cuisine</option>
            {/* Крок 2: <option key={cuisine} value={cuisine}>{cuisine}</option> */}
          </select>
          {/* Крок 3: {errors.cuisine && <p className={styles.error}>{errors.cuisine.message}</p>} */}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-date`}>
            Publish date
          </label>
          <input className={styles.input} type="date" id={`${fieldId}-date`} />
          {/* Крок 3: {errors.publishDate && <p className={styles.error}>{errors.publishDate.message}</p>} */}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-time`}>
            Prep time, min
          </label>
          <input
            className={styles.input}
            type="number"
            id={`${fieldId}-time`}
          />
          {/* Крок 3: {errors.prepTimeMinutes && <p className={styles.error}>{errors.prepTimeMinutes.message}</p>} */}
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

      <fieldset className={styles.group}>
        <legend className={styles.label}>Difficulty</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="radio" value="Easy" />
            Easy
          </label>
          <label className={styles.option}>
            <input type="radio" value="Medium" />
            Medium
          </label>
          <label className={styles.option}>
            <input type="radio" value="Hard" />
            Hard
          </label>
        </div>
        {/* Крок 3: {errors.difficulty && <p className={styles.error}>{errors.difficulty.message}</p>} */}
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.label}>Meal type (optional)</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="checkbox" value="Breakfast" />
            Breakfast
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="Lunch" />
            Lunch
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="Dinner" />
            Dinner
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="Dessert" />
            Dessert
          </label>
        </div>
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-ingredients`}>
          Ingredients, one per line
        </label>
        <textarea className={styles.textarea} id={`${fieldId}-ingredients`} />
        {/* Крок 3: {errors.ingredients && <p className={styles.error}>{errors.ingredients.message}</p>} */}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-email`}>
          Author email (optional)
        </label>
        <input className={styles.input} type="email" id={`${fieldId}-email`} />
        {/* Крок 3: {errors.authorEmail && <p className={styles.error}>{errors.authorEmail.message}</p>} */}
      </div>

      {/* Крок 7: {errors.root && <p className={styles.formError}>{errors.root.message}</p>} */}

      {/* Крок 5: disabled={isSubmitting}, а текст під час запиту — Adding... */}
      <button className={styles.button} type="submit">
        Add recipe
      </button>
    </form>
  );
}
