import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { RecipeDetails } from "@/components/RecipeDetails/RecipeDetails";
import { getRecipeById } from "@/services/recipes";

// await params і запит лежать у компоненті всередині Suspense. На кроці 4 так само
// розділимо сторінку списку.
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
