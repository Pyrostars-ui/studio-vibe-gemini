import { describe, expect, it } from "vitest";
import { validateContact } from "@/lib/validation";

const valide = {
  nom: "Laury",
  email: "laury@example.com",
  sujet: "Site vitrine",
  message: "Bonjour, je souhaite un devis pour un site vitrine.",
};

describe("validateContact", () => {
  it("accepte une entrée valide et la nettoie", () => {
    const resultat = validateContact({ ...valide, nom: "  Laury  " });
    expect(resultat.success).toBe(true);
    expect(resultat.data.nom).toBe("Laury");
  });

  it("rejette un e-mail invalide", () => {
    const resultat = validateContact({ ...valide, email: "pas-un-email" });
    expect(resultat.success).toBe(false);
    expect(resultat.errors.email).toBeDefined();
  });

  it("rejette un message trop court", () => {
    const resultat = validateContact({ ...valide, message: "court" });
    expect(resultat.success).toBe(false);
    expect(resultat.errors.message).toBeDefined();
  });

  it("rejette les champs manquants", () => {
    const resultat = validateContact({});
    expect(resultat.success).toBe(false);
    expect(resultat.errors.nom).toBeDefined();
    expect(resultat.errors.email).toBeDefined();
    expect(resultat.errors.sujet).toBeDefined();
    expect(resultat.errors.message).toBeDefined();
  });
});
