import { Button } from "@/components/Button/Button";
import { ButtonLink } from "@/components/Button/ButtonLink";
import type { RecipesQuery } from "@/types/recipe";
import styles from "./Pagination.module.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  filters: RecipesQuery;
};

export function Pagination({ page, totalPages, filters }: PaginationProps) {
  // Пошук і кухню переносимо в кожне посилання, інакше перехід скине фільтри.
  const getPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams();

    if (filters.search) {
      params.set("search", filters.search);
    }

    if (filters.cuisine) {
      params.set("cuisine", filters.cuisine);
    }

    params.set("page", String(pageNumber));

    return `/recipes?${params}`;
  };

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {page > 1 ? (
        <ButtonLink href={getPageUrl(page - 1)} variant="secondary">
          Previous
        </ButtonLink>
      ) : (
        <Button variant="secondary" disabled>
          Previous
        </Button>
      )}
      <p className={styles.info}>
        Page {page} of {totalPages}
      </p>
      {page < totalPages ? (
        <ButtonLink href={getPageUrl(page + 1)} variant="secondary">
          Next
        </ButtonLink>
      ) : (
        <Button variant="secondary" disabled>
          Next
        </Button>
      )}
    </nav>
  );
}
