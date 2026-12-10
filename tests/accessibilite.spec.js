// Audit automatique WCAG 2.2 AA (axe-core) de chaque page, sur ordinateur et mobile.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PAGES } from "./pages.js";

for (const page of PAGES) {
  test(`${page} : aucune violation WCAG 2.2 AA`, async ({ page: onglet }) => {
    await onglet.goto(`/${page}`);
    const resultats = await new AxeBuilder({ page: onglet })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const resume = resultats.violations.map((v) => `${v.id} (${v.nodes.length}) : ${v.help}`);
    expect(resume).toEqual([]);
  });
}
