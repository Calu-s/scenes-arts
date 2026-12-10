// Navigation : menu mobile, site sans JavaScript, petits écrans, en-tête fixe.
import { test, expect } from "@playwright/test";
import { PAGES } from "./pages.js";

const LIENS_NAV = ["Accueil", "Créations", "Nos activités", "Nos artistes", "Entre Deux", "Contact"];

test.describe("mobile", () => {
  test.skip(({ viewport }) => viewport.width > 760, "menu replié seulement sous 760 px");

  test("menu mobile : s'ouvre et se ferme", async ({ page }) => {
    await page.goto("/index.html");
    const bouton = page.getByRole("button", { name: "Menu" });
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    await expect(nav).toBeHidden();
    await bouton.click();
    await expect(bouton).toHaveAttribute("aria-expanded", "true");
    await expect(nav).toBeVisible();
    await bouton.click();
    await expect(bouton).toHaveAttribute("aria-expanded", "false");
    await expect(nav).toBeHidden();
  });
});

test.describe("sans JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("navigation sans JS : les 6 liens sont visibles", async ({ page }) => {
    await page.goto("/index.html");
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    for (const nom of LIENS_NAV) {
      await expect(nav.getByRole("link", { name: nom, exact: true })).toBeVisible();
    }
  });
});

test.describe("320 px", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const fichier of PAGES) {
    test(`pas de débordement à 320 px : ${fichier}`, async ({ page }) => {
      await page.goto(`/${fichier}`);
      const largeur = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(largeur).toBeLessThanOrEqual(320);
    });
  }
});

test("ancre sous l'en-tête : le titre reste visible", async ({ page }) => {
  await page.goto("/activites.html#chant");
  const basEntete = await page.locator(".entete").evaluate((e) => e.getBoundingClientRect().bottom);
  const hautTitre = await page.locator("#chant h2").evaluate((e) => e.getBoundingClientRect().top);
  expect(hautTitre).toBeGreaterThan(basEntete);
});
