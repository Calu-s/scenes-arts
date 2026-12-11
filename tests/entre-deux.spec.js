// Page Entre Deux : la carte à jouer annonce son état (retournée ou non).
import { test, expect } from "@playwright/test";

test("carte à jouer : aria-pressed suit le retournement", async ({ page }) => {
  await page.goto("/entre-deux.html");
  const carte = page.locator("[data-carte-jeu]");
  await expect(carte).toHaveAttribute("aria-pressed", "true");
  await carte.click();
  await expect(carte).toHaveAttribute("aria-pressed", "false");
  await carte.click();
  await expect(carte).toHaveAttribute("aria-pressed", "true");
});
