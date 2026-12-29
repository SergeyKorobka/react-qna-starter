import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Button/ButtonLink";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Home cooking</p>
        <h1 className={styles.title}>Your favourite recipes in one box</h1>
        <p className={styles.text}>
          Find a dish by name, pick a cuisine and add the recipes you love to
          cook.
        </p>
        <ButtonLink href="/recipes">
          View recipes
          <ArrowRight size={18} />
        </ButtonLink>
      </div>
    </section>
  );
}
