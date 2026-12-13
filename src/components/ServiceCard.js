import styles from "./ServiceCard.module.css";

export default function ServiceCard({ titre, description, icone }) {
  return (
    <article className={`card h-100 ${styles.carte}`}>
      <div className="card-body">
        <span className={styles.carte__icone} aria-hidden="true">
          {icone}
        </span>
        <h2 className={`h5 card-title ${styles.carte__titre}`}>{titre}</h2>
        <p className="card-text">{description}</p>
      </div>
    </article>
  );
}
