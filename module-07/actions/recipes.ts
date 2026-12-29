"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { recipeFormSchema } from "@/schemas/recipes";
import { createRecipe, deleteRecipe } from "@/services/recipes";
import { splitLines } from "@/utils/splitLines";

export async function createRecipeAction(values: unknown) {
  const result = recipeFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Check the recipe fields and try again." };
  }

  try {
    await createRecipe({
      ...result.data,
      ingredients: splitLines(result.data.ingredients),
      instructions: splitLines(result.data.instructions),
    });
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.",
    };
  }

  // redirect працює через спеціальний виняток. Усередині try його перехопив би catch.
  revalidatePath("/recipes");
  redirect("/recipes");
}

export async function deleteRecipeAction(id: string) {
  await deleteRecipe(id);
  revalidatePath("/recipes");
  revalidatePath(`/recipes/${id}`);
  redirect("/recipes");
}
