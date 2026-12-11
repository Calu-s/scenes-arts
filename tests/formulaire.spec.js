// Formulaire de contact : champs obligatoires et message de confirmation.
import { test, expect } from "@playwright/test";

const CONFIRMATION = "Merci, votre message a bien été pris en compte.";

test.beforeEach(async ({ page }) => {
  await page.goto("/contact.html");
});

test("les champs obligatoires sont indiqués dans le texte", async ({ page }) => {
  for (const nom of [
    "Nom (obligatoire)",
    "Adresse e-mail (obligatoire)",
    "Message (obligatoire)",
  ]) {
    await expect(page.getByLabel(nom)).toHaveAttribute("required", "");
  }
});

test("envoi incomplet : pas de confirmation", async ({ page }) => {
  await page.getByRole("button", { name: "Envoyer le message" }).click();
  await expect(page.getByRole("status")).toHaveText("");
});

test("envoi complet : confirmation annoncée et formulaire vidé", async ({ page }) => {
  await page.getByLabel("Nom (obligatoire)").fill("Camille");
  await page.getByLabel("Adresse e-mail (obligatoire)").fill("camille@example.org");
  await page.getByLabel("Message (obligatoire)").fill("Bonjour !");
  await page.getByRole("button", { name: "Envoyer le message" }).click();
  await expect(page.getByRole("status")).toHaveText(CONFIRMATION);
  await expect(page.getByLabel("Nom (obligatoire)")).toHaveValue("");
});
