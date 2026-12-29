"use client";

import { Moon } from "lucide-react";
import styles from "./ThemeToggle.module.css";

// Крок 6. Темна тема: іконка Sun, підпис Switch to light theme.
// Світла тема: іконка Moon, підпис Switch to dark theme.
export function ThemeToggle() {
  return (
    <button
      className={styles.toggle}
      type="button"
      aria-label="Switch to dark theme"
    >
      <Moon size={20} />
    </button>
  );
}
