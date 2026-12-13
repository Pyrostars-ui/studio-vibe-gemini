import ServiceCard from "@/components/ServiceCard";
import styles from "./services.module.css";

const services = [
  {
    titre: "Sites vitrines",
    description:
      "Des sites rapides, accessibles et bien référencés, pensés pour convertir vos visiteurs.",
    icone: "🚀",
  },
  {
    titre: "Applications web",
    description:
      "Des applications métier sur mesure avec Next.js, Prisma et PostgreSQL.",
    icone: "🛠️",
  },
  {
    titre: "Accompagnement qualité",
    description:
      "Lint, tests et CI exigés à chaque livraison : aucun compromis sur la qualité.",
    icone: "✅",
  },
];

export default function Services() {
  return (
    <section className="container py-5">
      <h1 className={`mb-4 ${styles.services__titre}`}>Nos services</h1>
      <div className="row g-4">
        {services.map((service) => (
          <div key={service.titre} className="col-md-6 col-lg-4">
            <ServiceCard
              titre={service.titre}
              description={service.description}
              icone={service.icone}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
