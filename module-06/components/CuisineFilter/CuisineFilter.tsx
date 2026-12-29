"use client";

import { useId } from "react";
import styles from "./CuisineFilter.module.css";

// Крок 3. Отримайте cuisines через пропси
export function CuisineFilter() {
  const id = useId();

  // Крок 3. Обрану кухню зберігайте в адресі через useQueryState

  return (
    <div className={`field ${styles.filter}`}>
      <label className="label" htmlFor={id}>
        Cuisine
      </label>
      <select className="input" id={id}>
        <option value="">All cuisines</option>
        {/* Крок 3. Одна option для кожної кухні */}
      </select>
    </div>
  );
}
