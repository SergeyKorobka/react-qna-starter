import type { Metadata } from "next";
import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import { getCuisines } from "@/services/cuisines";

export const metadata: Metadata = {
  title: "New recipe",
};

export default async function NewRecipePage() {
  const cuisines = await getCuisines();

  return <RecipeForm cuisines={cuisines} />;
}
