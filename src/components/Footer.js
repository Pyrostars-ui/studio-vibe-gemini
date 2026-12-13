import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const annee = new Date().getFullYear();
  return (
    <footer className={`py-4 mt-auto ${styles.footer}`}>
      <div className="container d-flex flex-column flex-md-row justify-content-between gap-2">
        <span>© {annee} PyroStars — Studio de projets web.</span>
        <Link href="/mentions-legales" className={styles.footer__lien}>
          Mentions légales
        </Link>
      </div>
    </footer>
  );
}
