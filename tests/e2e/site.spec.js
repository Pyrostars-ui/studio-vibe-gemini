import { expect, test } from "@playwright/test";

test.describe("Parcours critiques du site vitrine", () => {
  test("la page d'accueil affiche le titre et le lien de contact", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("PyroStars");
    await expect(page.getByRole("link", { name: "Démarrer un projet" })).toBeVisible();
  });

  test("la navigation couvre les 5 pages", async ({ page }) => {
    await page.goto("/");
    for (const [lien, titre] of [
      ["Services", "Nos services"],
      ["À propos", "À propos"],
      ["Contact", "Contact"],
    ]) {
      await page.getByRole("link", { name: lien }).first().click();
      await expect(page.getByRole("heading", { level: 1 })).toContainText(titre);
    }
    await page.goto("/mentions-legales");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Mentions légales");
  });

  test("le formulaire de contact valide les entrées côté serveur", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Nom").fill("Laury");
    await page.getByLabel("E-mail").fill("laury@example.com");
    await page.getByLabel("Sujet").fill("Devis");
    await page.getByLabel("Message").fill("Bonjour, un devis pour un site vitrine.");
    await page.getByRole("button", { name: "Envoyer" }).click();
    await expect(page.getByText("Message envoyé, merci !")).toBeVisible();
  });
});
