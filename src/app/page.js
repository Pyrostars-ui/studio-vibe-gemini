import Link from "next/link";
import styles from "./page.module.css";

export default function Accueil() {
  return (
    <section className={`container py-5 ${styles.hero}`}>
      <h1 className={`display-4 fw-bold ${styles.hero__titre}`}>
        PyroStars — des projets web qui décollent
      </h1>
      <p className={`lead ${styles.hero__sousTitre}`}>
        Studio spécialisé dans les sites vitrines et applications web sur mesure :
        Next.js, React, Prisma et PostgreSQL.
      </p>
      <Link href="/contact" className={`btn btn-primary btn-lg ${styles.hero__bouton}`}>
        Démarrer un projet
      </Link>
    </section>
  );
}
