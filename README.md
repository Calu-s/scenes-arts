# Scènes Arts — site de l'association

Site de l'association Scènes Arts (théâtre, chant, éloquence et bar associatif Entre Deux).
Site statique : HTML5, CSS3 et JavaScript vanilla, sans dépendance côté visiteur.

## Structure

```
scenes-arts-site/     le site publié (pages HTML, css/, js/)
  claude.md           règles du projet (couleurs, accessibilité, sécurité)
tests/                tests automatiques Playwright
scripts/              scripts de vérification du code
docs/                 plans et documentation (non publiés)
```

## Prérequis

- [Git](https://git-scm.com/)
- [Node.js LTS](https://nodejs.org/) (outils de développement uniquement) :
  `winget install OpenJS.NodeJS.LTS`

Première installation :

```powershell
npm ci
npx playwright install chromium
```

## Commandes

| Commande | Rôle |
|---|---|
| `npm run serve` | Sert le site sur http://localhost:8765 |
| `npm run lint` | Vérifie le HTML, le CSS et l'absence de couleurs en dur |
| `npm test` | Lance les tests navigateur (accessibilité, navigation, formulaire) |
| `npm run format` | Met en forme le code avec Prettier |

## Contribuer

1. Créer une branche depuis `main` (`git switch -c fix/mon-changement`).
2. Respecter les règles de [scenes-arts-site/claude.md](scenes-arts-site/claude.md) :
   couleurs uniquement via les variables CSS, accessibilité WCAG 2.2 AA, mobile d'abord.
3. Vérifier en local : `npm run lint` puis `npm test`.
4. Ouvrir une Pull Request : la CI doit être verte avant la fusion.
