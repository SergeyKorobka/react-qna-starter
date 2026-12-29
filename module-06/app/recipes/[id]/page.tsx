import { notFound } from "next/navigation";
import { RecipeDetails } from "@/components/RecipeDetails/RecipeDetails";
import { getRecipeById } from "@/services/recipes";

export default async function RecipePage({
  params,
}: PageProps<"/recipes/[id]">) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return <RecipeDetails recipe={recipe} />;
}
