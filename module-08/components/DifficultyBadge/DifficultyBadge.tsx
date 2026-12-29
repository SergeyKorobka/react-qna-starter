import clsx from "clsx";
import styles from "./DifficultyBadge.module.css";

type DifficultyBadgeProps = {
  difficulty: "Easy" | "Medium" | "Hard";
};

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return (
    <span
      className={clsx(
        styles.badge,
        difficulty === "Easy" && styles.easy,
        difficulty === "Medium" && styles.medium,
        difficulty === "Hard" && styles.hard,
      )}
    >
      {difficulty}
    </span>
  );
}
