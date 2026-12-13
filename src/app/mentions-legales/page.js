import styles from "./mentions-legales.module.css";

export default function MentionsLegales() {
  return (
    <section className="container py-5">
      <h1 className={`mb-4 ${styles.mentions__titre}`}>Mentions légales</h1>
      <h2 className="h5">Éditeur</h2>
      <p className={styles.mentions__texte}>
        PyroStars — studio de projets web. Contact : via le formulaire de la page Contact.
      </p>
      <h2 className="h5">Hébergement</h2>
      <p className={styles.mentions__texte}>
        Site hébergé par l&apos;infrastructure de déploiement du projet.
      </p>
      <h2 className="h5">Données personnelles</h2>
      <p className={styles.mentions__texte}>
        Les informations envoyées via le formulaire de contact sont utilisées uniquement
        pour répondre à votre demande et ne sont jamais cédées à des tiers.
      </p>
    </section>
  );
}
