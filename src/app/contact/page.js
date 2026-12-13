import ContactForm from "@/components/ContactForm";
import styles from "./contact.module.css";

export default function Contact() {
  return (
    <section className="container py-5">
      <h1 className={`mb-4 ${styles.contact__titre}`}>Contact</h1>
      <p className={styles.contact__texte}>
        Un projet en tête ? Écrivez-nous via le formulaire ci-dessous.
      </p>
      <ContactForm />
    </section>
  );
}
