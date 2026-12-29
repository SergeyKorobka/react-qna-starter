import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import { getCuisines } from "@/services/cuisines";

export default async function NewRecipePage() {
  const cuisines = await getCuisines();

  return <RecipeForm cuisines={cuisines} />;
}
