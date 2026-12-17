// Крок 3. Компонент готовий. Залишилось показати його в App за умовою.

import styles from "./ErrorMessage.module.css";

export function ErrorMessage() {
  return <p className={styles.text}>There was an error, please try again...</p>;
}
