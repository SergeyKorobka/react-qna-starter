import { z } from "zod";

export const recipeFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { error: "At least 3 characters" })
    .max(60, { error: "Up to 60 characters" }),
  cuisine: z.string().min(1, { error: "Choose a cuisine" }),
  difficulty: z.enum(["Easy", "Medium", "Hard"], {
    error: "Choose a difficulty",
  }),
  timeMinutes: z.coerce
    .number()
    .int({ error: "Enter a whole number" })
    .min(1, { error: "At least 1 minute" })
    .max(600, { error: "Up to 600 minutes" }),
  servings: z.coerce
    .number()
    .int({ error: "Enter a whole number" })
    .min(1, { error: "At least 1 serving" })
    .max(20, { error: "Up to 20 servings" }),
  ingredients: z
    .string()
    .trim()
    .min(1, { error: "Add at least one ingredient" }),
  instructions: z.string().trim().min(1, { error: "Add at least one step" }),
});

export type RecipeFormValues = z.infer<typeof recipeFormSchema>;
