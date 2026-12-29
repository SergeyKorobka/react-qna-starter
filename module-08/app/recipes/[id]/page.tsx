import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { RecipeDetails } from "@/components/RecipeDetails/RecipeDetails";
import { getRecipeById } from "@/services/recipes";

export async function generateMetadata({
  params,
}: PageProps<"/recipes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  return { title: recipe ? recipe.name : "Recipe not found" };
}

export default function RecipePage({ params }: PageProps<"/recipes/[id]">) {
  return (
    <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
      <RecipeContent params={params} />
    </Suspense>
  );
}

type RecipeContentProps = Pick<PageProps<"/recipes/[id]">, "params">;

async function RecipeContent({ params }: RecipeContentProps) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return <RecipeDetails recipe={recipe} />;
}
