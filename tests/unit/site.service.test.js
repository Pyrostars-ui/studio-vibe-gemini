import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: {} }));

import { createSiteService } from "@/services/site.service";

function fauxPrisma() {
  const services = [
    { id: 2, slug: "apps", titre: "Applications web", description: "", icone: "🛠️", ordre: 2 },
    { id: 1, slug: "vitrines", titre: "Sites vitrines", description: "", icone: "🚀", ordre: 1 },
  ];
  const messages = [];
  return {
    service: {
      findMany: async ({ orderBy } = {}) => {
        const critere = (orderBy ?? [])[0] ?? {};
        const champ = Object.keys(critere)[0] ?? "id";
        return [...services].sort((a, b) => a[champ] - b[champ]);
      },
    },
    contactMessage: {
      create: async ({ data }) => {
        const message = { id: messages.length + 1, createdAt: new Date(), ...data };
        messages.push(message);
        return message;
      },
    },
    _messages: messages,
  };
}

describe("createSiteService", () => {
  it("liste les services triés par ordre croissant", async () => {
    const service = createSiteService(fauxPrisma());
    const liste = await service.listServices();
    expect(liste.map((s) => s.slug)).toEqual(["vitrines", "apps"]);
  });

  it("enregistre un message de contact valide", async () => {
    const client = fauxPrisma();
    const service = createSiteService(client);
    const resultat = await service.submitContactMessage({
      nom: "Laury",
      email: "laury@example.com",
      sujet: "Devis",
      message: "Bonjour, un devis pour un site vitrine please.",
    });
    expect(resultat.success).toBe(true);
    expect(client._messages).toHaveLength(1);
    expect(client._messages[0].email).toBe("laury@example.com");
  });

  it("refuse un message invalide sans toucher à la couche données", async () => {
    const client = fauxPrisma();
    const service = createSiteService(client);
    const resultat = await service.submitContactMessage({ nom: "L", email: "non", sujet: "", message: "" });
    expect(resultat.success).toBe(false);
    expect(resultat.errors.email).toBeDefined();
    expect(client._messages).toHaveLength(0);
  });
});
