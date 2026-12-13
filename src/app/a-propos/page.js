import styles from "./a-propos.module.css";

export default function APropos() {
  return (
    <section className="container py-5">
      <h1 className={`mb-4 ${styles.apropos__titre}`}>À propos</h1>
      <p className={styles.apropos__texte}>
        PyroStars est un studio de projets web. Nous combinons une stack moderne
        (Next.js App Router en JavaScript pur, React, Prisma, PostgreSQL, Bootstrap)
        avec une exigence qualité stricte : lint, tests unitaires, d&apos;intégration
        et de bout en bout, et CI bloquante avant chaque revue.
      </p>
    </section>
  );
}
