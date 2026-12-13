"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

const ETAT_INITIAL = { nom: "", email: "", sujet: "", message: "" };

export default function ContactForm() {
  const [formulaire, setFormulaire] = useState(ETAT_INITIAL);
  const [erreurs, setErreurs] = useState({});
  const [statut, setStatut] = useState("inactif");

  function mettreAJour(champ) {
    return (event) => setFormulaire({ ...formulaire, [champ]: event.target.value });
  }

  async function soumettre(event) {
    event.preventDefault();
    setStatut("envoi");
    setErreurs({});
    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formulaire),
      });
      const donnees = await reponse.json();
      if (reponse.ok && donnees.success) {
        setStatut("envoye");
        setFormulaire(ETAT_INITIAL);
      } else {
        setErreurs(donnees.errors || { message: ["Envoi impossible"] });
        setStatut("erreur");
      }
    } catch {
      setErreurs({ message: ["Erreur réseau, réessayez plus tard"] });
      setStatut("erreur");
    }
  }

  return (
    <form onSubmit={soumettre} className={styles.formulaire} noValidate>
      <div className="mb-3">
        <label htmlFor="nom" className="form-label">Nom</label>
        <input
          id="nom"
          type="text"
          className="form-control"
          value={formulaire.nom}
          onChange={mettreAJour("nom")}
        />
        {erreurs.nom && <p className={styles.formulaire__erreur}>{erreurs.nom[0]}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">E-mail</label>
        <input
          id="email"
          type="email"
          className="form-control"
          value={formulaire.email}
          onChange={mettreAJour("email")}
        />
        {erreurs.email && <p className={styles.formulaire__erreur}>{erreurs.email[0]}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="sujet" className="form-label">Sujet</label>
        <input
          id="sujet"
          type="text"
          className="form-control"
          value={formulaire.sujet}
          onChange={mettreAJour("sujet")}
        />
        {erreurs.sujet && <p className={styles.formulaire__erreur}>{erreurs.sujet[0]}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="message" className="form-label">Message</label>
        <textarea
          id="message"
          className="form-control"
          rows="5"
          value={formulaire.message}
          onChange={mettreAJour("message")}
        ></textarea>
        {erreurs.message && <p className={styles.formulaire__erreur}>{erreurs.message[0]}</p>}
      </div>
      <button
        type="submit"
        className={`btn btn-primary ${styles.formulaire__bouton}`}
        disabled={statut === "envoi"}
      >
        {statut === "envoi" ? "Envoi en cours…" : "Envoyer"}
      </button>
      {statut === "envoye" && (
        <p className={styles.formulaire__succes}>Message envoyé, merci !</p>
      )}
      {erreurs.message && statut === "erreur" && (
        <p className={styles.formulaire__erreur}>{erreurs.message[0]}</p>
      )}
    </form>
  );
}
