import { prisma } from "@/lib/prisma";
import { validateContact } from "@/lib/validation";

export function createSiteService(client = prisma) {
  return {
    async listServices() {
      return client.service.findMany({ orderBy: [{ ordre: "asc" }, { id: "asc" }] });
    },

    async submitContactMessage(input) {
      const validation = validateContact(input);
      if (!validation.success) {
        return { success: false, errors: validation.errors };
      }
      const created = await client.contactMessage.create({
        data: {
          nom: validation.data.nom,
          email: validation.data.email,
          sujet: validation.data.sujet,
          message: validation.data.message,
        },
      });
      return { success: true, id: created.id };
    },
  };
}

export const siteService = createSiteService();
