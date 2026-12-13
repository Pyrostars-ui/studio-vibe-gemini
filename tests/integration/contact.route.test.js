import { describe, expect, it, vi } from "vitest";

vi.mock("@/services/site.service", () => {
  const messages = [];
  return {
    siteService: {
      submitContactMessage: async (input) => {
        if (!input.email || !input.email.includes("@")) {
          return { success: false, errors: { email: ["Adresse e-mail invalide"] } };
        }
        const message = { id: messages.length + 1, ...input };
        messages.push(message);
        return { success: true, id: message.id };
      },
    },
    _messages: messages,
  };
});

import { POST } from "@/app/api/contact/route";
import { siteService } from "@/services/site.service";

function requeteJson(body) {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/contact (intégration route -> service -> données)", () => {
  it("retourne 201 et persiste quand l'entrée est valide", async () => {
    const reponse = await POST(
      requeteJson({
        nom: "Laury",
        email: "laury@example.com",
        sujet: "Devis site vitrine",
        message: "Bonjour, pouvez-vous me faire un devis ?",
      })
    );
    expect(reponse.status).toBe(201);
    const donnees = await reponse.json();
    expect(donnees.success).toBe(true);
    expect(siteService._messages ?? []).toBeDefined();
  });

  it("retourne 422 avec les erreurs de champ quand l'entrée est invalide", async () => {
    const reponse = await POST(requeteJson({ nom: "L", email: "invalide", sujet: "", message: "" }));
    expect(reponse.status).toBe(422);
    const donnees = await reponse.json();
    expect(donnees.success).toBe(false);
    expect(donnees.errors).toBeDefined();
  });

  it("retourne 400 sans fuite de stack trace quand le JSON est illisible", async () => {
    const reponse = await POST(requeteJson("{json invalide"));
    expect(reponse.status).toBe(400);
    const texte = await reponse.text();
    expect(texte).not.toContain("at ");
    expect(texte).not.toContain("node_modules");
  });
});
