import { ButtonLink } from "@/components/Button/ButtonLink";
import styles from "./UserMenu.module.css";

export function UserMenu() {
  // Крок 4. Якщо є кука session, замість посилань покажіть форму з кнопкою Log out:
  //   <div className={styles.menu}>
  //     <form action={…}>
  //       <Button variant="ghost" type="submit">Log out</Button>
  //     </form>
  //   </div>
  // Крок 6. Перед формою — email: <span className={styles.email}>…</span>
  return (
    <div className={styles.menu}>
      <ButtonLink href="/login" variant="ghost">
        Log in
      </ButtonLink>
      <ButtonLink href="/register">Sign up</ButtonLink>
    </div>
  );
}
