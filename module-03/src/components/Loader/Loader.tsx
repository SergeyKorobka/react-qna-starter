// Крок 3. Компонент готовий. Залишилось показати його в App за умовою.

import styles from "./Loader.module.css";

export function Loader() {
  return <p className={styles.text}>Loading recipes, please wait...</p>;
}
