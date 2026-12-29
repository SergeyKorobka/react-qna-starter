import { Button } from "@/components/Button/Button";
import styles from "./Pagination.module.css";

// Крок 7. Отримайте через пропси page, totalPages і filters
export function Pagination() {
  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {/* Крок 7. Не на першій сторінці — ButtonLink замість Button */}
      <Button variant="secondary" disabled>
        Previous
      </Button>
      <p className={styles.info}>Page 1 of 5</p>
      {/* Крок 7. Не на останній сторінці — ButtonLink замість Button */}
      <Button variant="secondary" disabled>
        Next
      </Button>
    </nav>
  );
}
