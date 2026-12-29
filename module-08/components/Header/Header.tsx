import { Suspense } from "react";
import Link from "next/link";
import { CookingPot } from "lucide-react";
import { NavLink } from "@/components/NavLink/NavLink";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { UserMenu } from "@/components/UserMenu/UserMenu";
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
        <Suspense fallback={navFallback}>
          <nav className={styles.nav} aria-label="Main">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/recipes">Recipes</NavLink>
          </nav>
        </Suspense>
        <div className={styles.actions}>
          <ThemeToggle />
          {/* Крок 5. Обгорніть у Suspense, у fallback — div з класом styles.userMenuFallback */}
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
