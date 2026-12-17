// Крок 1. Форма пошуку: пропси, useId, Form Actions і сповіщення.
// Крок 3. Неактивна кнопка під час запиту.

import { Search } from "lucide-react";
import styles from "./SearchForm.module.css";

export function SearchForm() {
  return (
    <form className={styles.form}>
      <label className={styles.label}>Recipe name</label>
      <div className={styles.row}>
        <input
          className={styles.input}
          type="text"
          name="query"
          autoComplete="off"
          placeholder="pasta, salad, chicken..."
        />
        <button className={styles.button} type="submit">
          <Search size={18} />
          Search
        </button>
      </div>
    </form>
  );
}
