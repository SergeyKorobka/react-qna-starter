import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/Button/ButtonLink";
import { CuisineFilter } from "@/components/CuisineFilter/CuisineFilter";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { Pagination } from "@/components/Pagination/Pagination";
import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { SearchBox } from "@/components/SearchBox/SearchBox";
import { getCuisines } from "@/services/cuisines";
import { getRecipes } from "@/services/recipes";
import { getSearchParam } from "@/utils/getSearchParam";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Recipes",
};

export default function RecipesPage({ searchParams }: PageProps<"/recipes">) {
  return (
    <div className={styles.page}>
      <div className={styles.headingRow}>
        <h1>Recipes</h1>
        <ButtonLink href="/recipes/new">
          <Plus size={18} />
          Add recipe
        </ButtonLink>
      </div>
      <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
        <RecipesContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

type RecipesContentProps = Pick<PageProps<"/recipes">, "searchParams">;

async function RecipesContent({ searchParams }: RecipesContentProps) {
  const query = await searchParams;
  const search = getSearchParam(query.search);
  const cuisine = getSearchParam(query.cuisine);
  const requestedPage = getSearchParam(query.page);
  const filters = { search, cuisine };

  const [{ recipes, page, totalPages }, cuisines] = await Promise.all([
    getRecipes({ ...filters, page: requestedPage }),
    getCuisines(),
  ]);

  return (
    <>
      <div className={styles.filters}>
        <SearchBox />
        <CuisineFilter cuisines={cuisines} />
      </div>
      {recipes.length > 0 ? (
        <RecipeGrid recipes={recipes} />
      ) : (
        <MessagePanel
          title="No recipes found"
          text="Try another name or cuisine."
          role="status"
        />
      )}
      {recipes.length > 0 && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} filters={filters} />
      )}
    </>
  );
}
