// Крок 8. Зробіть select контрольованим: пропси value та onChange.

import styles from "./DifficultyFilter.module.css";

export function DifficultyFilter() {
  return (
    <label className={styles.label}>
      Difficulty
      <select className={styles.select}>
        <option value="">All</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
    </label>
  );
}
