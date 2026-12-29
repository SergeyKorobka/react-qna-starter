"use client";

import { useEffect, useId } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createRecipeAction } from "@/actions/recipes";
import { Button } from "@/components/Button/Button";
import { ButtonLink } from "@/components/Button/ButtonLink";
import { recipeFormSchema, type RecipeFormValues } from "@/schemas/recipes";
import styles from "./RecipeForm.module.css";

type RecipeFormProps = {
  cuisines: string[];
};

export function RecipeForm({ cuisines }: RecipeFormProps) {
  const id = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(recipeFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      cuisine: "",
      timeMinutes: 30,
      servings: 2,
      ingredients: "",
      instructions: "",
    },
  });

  // Після переходу Next.js тримає сторінку в памʼяті разом з введеним текстом,
  // тому очищаємо форму, коли користувач залишає сторінку.
  useEffect(() => {
    return () => reset();
  }, [reset]);

  const handleFormSubmit = async (values: RecipeFormValues) => {
    const result = await createRecipeAction(values);

    setError("root", { message: result.error });
  };

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <h1 className={styles.title}>New recipe</h1>

      <div className="field">
        <label className="label" htmlFor={`${id}-name`}>
          Recipe name
        </label>
        <input
          className="input"
          id={`${id}-name`}
          aria-invalid={!!errors.name}
          {...register("name")}
        />
        {errors.name && <p className="fieldError">{errors.name.message}</p>}
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={`${id}-cuisine`}>
            Cuisine
          </label>
          <select
            className="input"
            id={`${id}-cuisine`}
            aria-invalid={!!errors.cuisine}
            {...register("cuisine")}
          >
            <option value="">Choose a cuisine</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
          {errors.cuisine && (
            <p className="fieldError">{errors.cuisine.message}</p>
          )}
        </div>

        <div className="field">
          <label className="label" htmlFor={`${id}-difficulty`}>
            Difficulty
          </label>
          <select
            className="input"
            id={`${id}-difficulty`}
            aria-invalid={!!errors.difficulty}
            {...register("difficulty")}
          >
            <option value="">Choose a difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          {errors.difficulty && (
            <p className="fieldError">{errors.difficulty.message}</p>
          )}
        </div>

        <div className="field">
          <label className="label" htmlFor={`${id}-time`}>
            Time, min
          </label>
          <input
            className="input"
            id={`${id}-time`}
            type="number"
            aria-invalid={!!errors.timeMinutes}
            {...register("timeMinutes")}
          />
          {errors.timeMinutes && (
            <p className="fieldError">{errors.timeMinutes.message}</p>
          )}
        </div>

        <div className="field">
          <label className="label" htmlFor={`${id}-servings`}>
            Servings
          </label>
          <input
            className="input"
            id={`${id}-servings`}
            type="number"
            aria-invalid={!!errors.servings}
            {...register("servings")}
          />
          {errors.servings && (
            <p className="fieldError">{errors.servings.message}</p>
          )}
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor={`${id}-ingredients`}>
          Ingredients, one per line
        </label>
        <textarea
          className="input"
          id={`${id}-ingredients`}
          rows={4}
          aria-invalid={!!errors.ingredients}
          {...register("ingredients")}
        />
        {errors.ingredients && (
          <p className="fieldError">{errors.ingredients.message}</p>
        )}
      </div>

      <div className="field">
        <label className="label" htmlFor={`${id}-instructions`}>
          Instructions, one step per line
        </label>
        <textarea
          className="input"
          id={`${id}-instructions`}
          rows={4}
          aria-invalid={!!errors.instructions}
          {...register("instructions")}
        />
        {errors.instructions && (
          <p className="fieldError">{errors.instructions.message}</p>
        )}
      </div>

      {errors.root && (
        <p className="formError" role="alert">
          {errors.root.message}
        </p>
      )}

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save recipe"}
        </Button>
        <ButtonLink href="/recipes" variant="ghost">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
