// Vérifie la règle de claude.md : aucune couleur en dur hors du bloc :root.
// Analyse les fichiers CSS et, dans le HTML, les attributs style="" et les blocs <style>.
// Sortie : liste "fichier:ligne  valeur" et code 1 si une couleur en dur est trouvée.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const RACINE = "scenes-arts-site";
const COULEUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/g;

function fichiers(dossier) {
  return readdirSync(dossier, { withFileTypes: true }).flatMap((e) => {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) return fichiers(chemin);
    return /\.(css|html)$/.test(e.name) ? [chemin] : [];
  });
}

// Renvoie, pour chaque ligne, le texte à contrôler (vide si la ligne est exemptée).
function lignesCss(texte) {
  let dansRoot = false;
  return texte.split("\n").map((ligne) => {
    if (/^\s*:root\s*\{/.test(ligne)) dansRoot = true;
    const aControler = dansRoot ? "" : ligne;
    if (dansRoot && ligne.includes("}")) dansRoot = false;
    return aControler;
  });
}

function lignesHtml(texte) {
  let dansStyle = false;
  return texte.split("\n").map((ligne) => {
    if (/<style[\s>]/.test(ligne)) dansStyle = true;
    const aControler = dansStyle ? ligne : (ligne.match(/style="[^"]*"/g) || []).join(" ");
    if (ligne.includes("</style>")) dansStyle = false;
    return aControler;
  });
}

const erreurs = [];
for (const fichier of fichiers(RACINE)) {
  const texte = readFileSync(fichier, "utf8");
  const lignes = fichier.endsWith(".css") ? lignesCss(texte) : lignesHtml(texte);
  lignes.forEach((ligne, i) => {
    for (const m of ligne.matchAll(COULEUR)) {
      erreurs.push(`${relative(".", fichier)}:${i + 1}  ${m[0]}`);
    }
  });
}

if (erreurs.length) {
  console.error(`Couleurs en dur hors de :root (${erreurs.length}) — utiliser une variable CSS :`);
  erreurs.forEach((e) => console.error("  " + e));
  process.exit(1);
}
console.log("Couleurs : OK, toutes passent par les variables de :root.");
