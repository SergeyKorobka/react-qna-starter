import Link from "next/link";
import { CookingPot } from "lucide-react";
import styles from "./Header.module.css";

export function Header() {
  const navFallback = (
    <nav className={styles.nav} aria-label="Main">
      <span className={styles.navFallback}>Home</span>
      <span className={styles.navFallback}>Recipes</span>
    </nav>
  );

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <CookingPot size={20} />
          </span>
          Recipe Box
        </Link>
        {/* Крок 1. Замініть на Suspense: у fallback — navFallback,
            усередині — такий самий nav, але з двома NavLink */}
        {navFallback}
      </div>
    </header>
  );
}
