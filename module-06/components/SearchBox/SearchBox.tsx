"use client";

import { useId } from "react";
import styles from "./SearchBox.module.css";

export function SearchBox() {
  const id = useId();

  // Крок 2. Значення поля зберігайте в адресі через useQueryState

  return (
    <div className={`field ${styles.box}`}>
      <label className="label" htmlFor={id}>
        Search
      </label>
      <input
        className="input"
        id={id}
        type="search"
        placeholder="Search by name"
      />
    </div>
  );
}
