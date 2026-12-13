import { z } from "zod";

export const contactSchema = z.object({
  nom: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères").max(100),
  email: z.string().trim().email("Adresse e-mail invalide").max(254),
  sujet: z.string().trim().min(3, "Le sujet doit contenir au moins 3 caractères").max(150),
  message: z
    .string()
    .trim()
    .min(10, "Le message doit contenir au moins 10 caractères")
    .max(5000),
});

export function validateContact(data) {
  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }
  return { success: true, data: parsed.data };
}
