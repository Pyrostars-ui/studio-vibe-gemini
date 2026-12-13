import Link from "next/link";
import styles from "./Header.module.css";

const liens = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className={`navbar navbar-expand-lg navbar-dark ${styles.header}`}>
      <div className="container">
        <Link href="/" className={`navbar-brand fw-bold ${styles.header__marque}`}>
          PyroStars
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu-principal"
          aria-controls="menu-principal"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <nav className="collapse navbar-collapse" id="menu-principal">
          <ul className="navbar-nav ms-auto">
            {liens.map((lien) => (
              <li key={lien.href} className="nav-item">
                <Link href={lien.href} className="nav-link">
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
