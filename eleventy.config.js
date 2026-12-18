// Eleventy : assemble les pages de scenes-arts-site/ avec l'en-tête et le pied communs (_includes/base.njk).
// Sortie dans _site/, c'est ce dossier qui est mis en ligne.
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    "scenes-arts-site/css": "css",
    "scenes-arts-site/js": "js",
    "scenes-arts-site/images": "images",
    "scenes-arts-site/.htaccess": ".htaccess",
  });
  eleventyConfig.ignores.add("scenes-arts-site/claude.md");
  // Adresses plates comme avant : contact.html et non contact/index.html
  eleventyConfig.addGlobalData("permalink", () => (data) => `${data.page.filePathStem}.html`);
  eleventyConfig.addGlobalData("layout", "base.njk");
  eleventyConfig.addGlobalData("racine", "");
  eleventyConfig.addGlobalData("navigation", [
    { nom: "Accueil", fichier: "index.html" },
    { nom: "Créations", fichier: "creations.html" },
    { nom: "Nos activités", fichier: "activites.html" },
    { nom: "Entre Deux", fichier: "entre-deux.html" },
    { nom: "Contact", fichier: "contact.html" },
  ]);
}

export const config = {
  dir: { input: "scenes-arts-site", output: "_site" },
  htmlTemplateEngine: "njk",
};
