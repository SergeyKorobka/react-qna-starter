import Link from "next/link";
import styles from "./NavLink.module.css";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  // Крок 1. Активний пункт отримує aria-current="page", стилі для нього вже є
  return (
    <Link href={href} className={styles.link}>
      {children}
    </Link>
  );
}
