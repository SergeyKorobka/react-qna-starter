"use client";

import { useId } from "react";
import { parseAsString, useQueryState } from "nuqs";
import styles from "./CuisineFilter.module.css";

type CuisineFilterProps = {
  cuisines: string[];
};

export function CuisineFilter({ cuisines }: CuisineFilterProps) {
  const id = useId();
  const [cuisine, setCuisine] = useQueryState(
    "cuisine",
    parseAsString.withDefault("").withOptions({ shallow: false }),
  );
  const [, setPage] = useQueryState(
    "page",
    parseAsString.withOptions({ shallow: false }),
  );

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    // Порожнє значення збігається з withDefault(""), тому nuqs прибирає параметр з адреси.
    setCuisine(event.target.value);
    setPage(null);
  };

  return (
    <div className={`field ${styles.filter}`}>
      <label className="label" htmlFor={id}>
        Cuisine
      </label>
      <select className="input" id={id} value={cuisine} onChange={handleChange}>
        <option value="">All cuisines</option>
        {cuisines.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
