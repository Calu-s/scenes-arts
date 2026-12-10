# Scènes Arts — Plan de projet (feuille de route)

> **Pour les agents :** SOUS-SKILL REQUIS : utiliser superpowers:subagent-driven-development (recommandé) ou superpowers:executing-plans pour exécuter ce plan tâche par tâche. Les étapes utilisent des cases à cocher (`- [ ]`).

**Objectif :** amener le site statique actuel (6 pages) à un site associatif en ligne, testé automatiquement, conforme (WCAG 2.2 AA, mentions légales, RGPD) et facile à maintenir.

**Architecture :** on garde HTML/CSS/JS vanilla (règle de `claude.md`). On ajoute un outillage Node *de développement seulement* (lint + tests navigateur), une intégration continue GitHub, puis, si la décision D3 est validée, un générateur statique (Eleventy) pour supprimer la duplication d'en-tête et de pied de page. Aucun JavaScript n'est ajouté côté visiteur sans nécessité.

**Pile technique :** HTML5, CSS3, JS vanilla · Node LTS (dev) · Playwright + @axe-core/playwright (tests) · html-validate, stylelint, Prettier (qualité) · GitHub Actions (CI) · hébergement statique (D1).

**Spécification :** `scenes-arts-site/claude.md` + audit d'accessibilité du 2026-12-10 (commit `1e11c0c`).

## Contraintes globales

- Couleurs : uniquement les variables de `:root` (`--blanc #ffffff`, `--noir #111111`, `--rouge #c8102e`, `--rouge-fonce #9e0c24`, `--gris-clair #e6e6e6`, `--gris #555555`, `--fond-carte #f6f6f6`). Aucune couleur en dur ailleurs.
- Accessibilité : WCAG 2.2 niveau AA sur toutes les pages, vérifiée par test automatique.
- Mobile d'abord : tout fonctionne à 320 px de large et avec un zoom à 200 %.
- Le site fonctionne sans JavaScript (contenu et navigation lisibles).
- Sécurité : aucun secret dans le dépôt ; validation des données côté serveur ; formulaires protégés.
- Ne supprimer aucune fonctionnalité existante sans accord ; demander confirmation avant tout changement de structure ou de sécurité.
- Une branche par tâche, fusion dans `main` uniquement si la CI est verte.

## Décisions à prendre avant de commencer

| # | Question | Options | Recommandation |
|---|---|---|---|
| D1 | Hébergement | GitHub Pages · Netlify · hébergeur avec PHP (OVH, o2switch) | **Netlify** (gratuit, HTTPS, formulaires intégrés, en-têtes de sécurité) |
| D2 | Envoi du formulaire de contact | Netlify Forms · Formspree · script PHP maison | Suit D1 : **Netlify Forms** (pas de serveur à maintenir) |
| D3 | Supprimer la duplication en-tête/pied (6 copies) | Eleventy · garder du HTML pur | **Eleventy** : sorties HTML identiques, zéro JS ajouté côté visiteur |
| D4 | Nom de domaine | ex. `scenes-arts.fr` | À réserver par l'association (~10 €/an) |
| D5 | Contenus manquants (12 « à compléter ») | — | Fiche à remplir par l'association (Tâche 1.2) |

## Points de vigilance (Review Focus)

1. **Visiteur sans JavaScript** : le menu, le contenu et les liens restent utilisables → test `navigation sans JS` (Tâche 0.3).
2. **Petit écran / zoom 200 %** : pas de défilement horizontal à 320 px → test `pas de débordement à 320 px` (Tâche 0.3).
3. **Clavier seul** : menu fermable avec Échap, focus jamais caché sous l'en-tête fixe → tests Tâches 0.3 et 1.1.
4. **Envoi du formulaire qui échoue** (réseau, serveur, spam) : message d'erreur annoncé, données non perdues → test Tâche 5.1.
5. **Dates d'événements** : une soirée passée ne doit pas rester annoncée « à venir » → test Tâche 6.1.

---

## Phase 0 — Fondations professionnelles

### Tâche 0.1 : Normaliser le dépôt

**Fichiers :**
- Créer : `.gitattributes`, `.editorconfig`, `README.md`

- [ ] **Étape 1 :** fusionner `fix/accessibilite` dans `main` (`git switch main && git merge --ff-only fix/accessibilite`).
- [ ] **Étape 2 :** créer `.gitattributes` avec `* text=auto eol=lf` puis `git add --renormalize .`. Résultat attendu : plus d'avertissement « LF will be replaced by CRLF ».
- [ ] **Étape 3 :** créer `.editorconfig` (UTF-8, LF, indentation 2 espaces, ligne finale).
- [ ] **Étape 4 :** `README.md` : présentation, lancer le site en local, lancer les tests, règles de contribution (renvoi vers `claude.md`).
- [ ] **Étape 5 :** commit `chore: normaliser le dépôt (fins de ligne, editorconfig, README)`.

### Tâche 0.2 : Outillage qualité (lint)

**Prérequis :** Node LTS installé (`winget install OpenJS.NodeJS.LTS`).

**Fichiers :**
- Créer : `package.json`, `.htmlvalidate.json`, `.stylelintrc.json`, `.prettierrc`, `scripts/verifier-couleurs.mjs`

**Interfaces :**
- Produit : scripts npm `serve` (sert `scenes-arts-site/` sur le port 8765), `lint` (= `lint:html` + `lint:css` + `lint:couleurs`), `format`, `test`.

- [ ] **Étape 1 :** `npm init -y` puis `npm i -D html-validate stylelint stylelint-config-standard prettier http-server`.
- [ ] **Étape 2 :** `scripts/verifier-couleurs.mjs` : lit `css/style.css` et chaque `*.html`, échoue (code 1) si une couleur `#xxx`, `#xxxxxx`, `rgb(` ou `rgba(` apparaît hors du bloc `:root`, en affichant `fichier:ligne`.
- [ ] **Étape 3 :** lancer `npm run lint:couleurs`. Attendu : **ÉCHEC** sur les couleurs en dur actuelles (`#dddddd`, `#cccccc`, `#aaaaaa`, `#000`, `#333333`, `rgba(...)` dans `style.css`).
- [ ] **Étape 4 :** ajouter les variables manquantes dans `:root` (ex. `--gris-texte-sombre: #dddddd`, `--gris-onglet: #cccccc`…) et les utiliser ; mettre à jour la liste des couleurs dans `claude.md`.
- [ ] **Étape 5 :** `npm run lint` → attendu : **0 erreur**. Corriger ce que html-validate signale.
- [ ] **Étape 6 :** commit `chore: ajouter lint HTML/CSS et contrôle des couleurs`.

### Tâche 0.3 : Tests automatiques navigateur

**Fichiers :**
- Créer : `playwright.config.js`, `tests/pages.js`, `tests/accessibilite.spec.js`, `tests/navigation.spec.js`, `tests/formulaire.spec.js`

**Interfaces :**
- Produit : `tests/pages.js` exporte `PAGES = ["index.html", "creations.html", "activites.html", "artistes.html", "entre-deux.html", "contact.html"]`. Toute nouvelle page y est ajoutée.
- `playwright.config.js` : `webServer: { command: "npm run serve", port: 8765 }`, projets `ordinateur` (1280×800) et `mobile` (375×812).

- [ ] **Étape 1 :** `npm i -D @playwright/test @axe-core/playwright` puis `npx playwright install chromium`.
- [ ] **Étape 2 : tests d'accessibilité.** Pour chaque page de `PAGES` : `AxeBuilder.withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"])`, assertion `expect(resultats.violations).toEqual([])`.
- [ ] **Étape 3 : tests de navigation.**
  - `menu mobile` : clic sur « Menu » → `aria-expanded="true"` et nav visible ; second clic → `"false"`, nav cachée.
  - `navigation sans JS` (contexte `javaScriptEnabled: false`, mobile) : les 6 liens de nav sont visibles.
  - `pas de débordement à 320 px` : pour chaque page, `document.documentElement.scrollWidth <= 320`.
  - `ancre sous l'en-tête` : `activites.html#chant` → `#chant h2` a un `top` supérieur au `bottom` de `.entete`.
- [ ] **Étape 4 : tests du formulaire.** Envoi vide → `.message-ok` vide ; envoi valide → texte exact `Merci, votre message a bien été pris en compte.` ; labels contiennent « (obligatoire) » pour nom, e-mail, message.
- [ ] **Étape 5 :** `npm test` → attendu : **tout passe** (ces tests figent les corrections déjà faites). Si axe trouve une violation, la corriger dans cette tâche.
- [ ] **Étape 6 :** commit `test: tests Playwright (axe, navigation, formulaire)`.

### Tâche 0.4 : Dépôt GitHub et intégration continue

**Fichiers :**
- Créer : `.github/workflows/qualite.yml`

- [ ] **Étape 1 :** créer le dépôt GitHub (privé ou public, au choix de l'association) et pousser `main`.
- [ ] **Étape 2 :** workflow sur `push` et `pull_request` : `npm ci` → `npm run lint` → `npx playwright install --with-deps chromium` → `npm test` ; rapport Playwright en artefact en cas d'échec.
- [ ] **Étape 3 :** protéger `main` : fusion par Pull Request uniquement, CI obligatoire.
- [ ] **Étape 4 :** ouvrir une PR de test → attendu : coche verte.

---

## Phase 1 — Finitions accessibilité et contenu

### Tâche 1.1 : Avertissements restants de l'audit

**Fichiers :** `index.html:46`, `entre-deux.html:40,56`, `artistes.html:46-47`, `index.html:72`, `js/main.js`
**Tests :** `tests/navigation.spec.js`, nouveau `tests/entre-deux.spec.js`

- [ ] **Étape 1 : tests qui échouent.**
  - `Échap ferme le menu` (mobile) : menu ouvert, touche `Escape` → `aria-expanded="false"` et focus sur le bouton « Menu ».
  - `carte à jouer` : le bouton a `aria-pressed` ; il passe de `"true"` à `"false"` au clic.
- [ ] **Étape 2 :** `npm test` → ÉCHEC sur ces 2 tests.
- [ ] **Étape 3 :** dans `main.js`, gestion de `keydown` Échap sur le menu et mise à jour de `aria-pressed` dans le clic de la carte (valeur initiale `"true"` dans le HTML, car elle démarre retournée).
- [ ] **Étape 4 :** HTML : `aria-hidden="true"` sur ♠ et ♥ du titre de l'accueil ; retirer `aria-label` du `.neon` ; retirer `aria-live` du panneau d'onglets ; retirer les liens `href="#"` tant que les URL ne sont pas connues (texte simple à la place).
- [ ] **Étape 5 :** `npm test` → tout passe. Commit `fix(a11y): traiter les avertissements de l'audit`.

### Tâche 1.2 : Contenus réels

- [ ] **Étape 1 :** produire `docs/contenus-a-fournir.md` : la liste des 12 « à compléter » (page, emplacement, type d'information attendu) + photos souhaitées (format, droits à l'image signés).
- [ ] **Étape 2 :** corriger `activites.html:70` (« tout les 36 du mois10000€ » = texte de test).
- [ ] **Étape 3 :** intégrer les contenus fournis par l'association ; images en `.webp`, avec `width`/`height` et un `alt` qui décrit ce que l'image apporte.
- [ ] **Étape 4 :** `npm test` → tout passe. Commit `content: contenus réels`.

---

## Phase 2 — Factorisation (si D3 = Eleventy)

### Tâche 2.1 : Migrer vers Eleventy sans changer le rendu

**Fichiers :**
- Créer : `eleventy.config.js`, `src/_includes/base.njk`, `src/_includes/entete.njk`, `src/_includes/pied.njk`, `src/*.njk` (une par page)
- Déplacer : `scenes-arts-site/css`, `scenes-arts-site/js` → `src/` (copie passthrough)
- Sortie : `_site/` (ajoutée à `.gitignore`)

**Interfaces :**
- Chaque page déclare en front matter : `title`, `description`, `nav` (clé de la page active : `accueil`, `creations`, `activites`, `artistes`, `entre-deux`, `contact`).
- `entete.njk` pose `aria-current="page"` sur le lien dont la clé vaut `nav`.
- `npm run build` génère `_site/` ; `npm run serve` sert désormais `_site/`.

- [ ] **Étape 1 :** générer `_site/` et comparer au HTML actuel (`diff`) : seuls les espaces peuvent différer.
- [ ] **Étape 2 :** `npm test` contre `_site/` → tout passe.
- [ ] **Étape 3 :** mettre à jour `README.md`, `claude.md` (nouvelle structure) et la CI (`npm run build` avant les tests).
- [ ] **Étape 4 :** commit `refactor: gabarits Eleventy pour l'en-tête et le pied de page`.

---

## Phase 3 — Conformité légale et RGPD

### Tâche 3.1 : Mentions légales et confidentialité

- [ ] **Étape 1 :** pages `mentions-legales` et `confidentialite`, ajoutées à `PAGES`. Mentions obligatoires (LCEN) : nom de l'association, siège, n° RNA, directeur·rice de publication, hébergeur (nom, adresse, téléphone). Confidentialité : données du formulaire, finalité, durée de conservation, droits RGPD, contact.
- [ ] **Étape 2 :** liens vers ces pages dans le pied de page.
- [ ] **Étape 3 :** `npm test` → tout passe (axe inclus). Commit `feat: mentions légales et politique de confidentialité`.

### Tâche 3.2 : Héberger les polices localement

Les polices chargées depuis Google transmettent l'adresse IP des visiteurs à Google : à éviter en RGPD.

- [ ] **Étape 1 : test qui échoue** `aucune requête externe` : pour chaque page, aucune requête vers un domaine autre que `localhost`.
- [ ] **Étape 2 :** télécharger Fraunces et Manrope en `woff2` (licence OFL) dans `fonts/`, déclarer les `@font-face` avec `font-display: swap`, supprimer l'`@import` Google.
- [ ] **Étape 3 :** `npm test` → passe. Commit `perf: polices hébergées localement (RGPD)`.

---

## Phase 4 — Référencement (SEO)

### Tâche 4.1 : Bases SEO

- [ ] **Étape 1 :** tests : chaque page a un `<title>` unique, une meta description unique de 50 à 160 caractères, un seul `h1`, des balises `og:title`, `og:description`, `og:image`.
- [ ] **Étape 2 :** ajouter Open Graph, favicon (`favicon.svg` + `apple-touch-icon.png`), `robots.txt`, `sitemap.xml`, page `404.html`.
- [ ] **Étape 3 :** JSON-LD : `Organization` (accueil), `Event` pour chaque soirée (`name`, `startDate`, `endDate`, `location`). Test : le JSON se lit avec `JSON.parse` et `@type` vaut la valeur attendue.
- [ ] **Étape 4 :** `npm test` → passe. Commit `feat(seo): métadonnées, sitemap, données structurées`.

---

## Phase 5 — Formulaire de contact réel (selon D2)

### Tâche 5.1 : Envoi réel et protection

**Fichiers :** `contact.html`, `js/main.js`, `tests/formulaire.spec.js`

- [ ] **Étape 1 : tests qui échouent** (requête réseau simulée avec `page.route`) :
  - réponse 200 → message de succès dans `.message-ok` (`role="status"`) et formulaire vidé ;
  - réponse 500 ou réseau coupé → message d'erreur dans un élément `role="alert"`, **champs conservés** ;
  - champ piège (honeypot) `name="site_web"`, caché visuellement et à `tabindex="-1"`, présent et vide.
- [ ] **Étape 2 :** brancher le formulaire sur le service choisi (D2) avec `fetch`. Sans JS, le formulaire s'envoie normalement (attribut `action`).
- [ ] **Étape 3 :** côté service : validation serveur, anti-spam activé, notification par e-mail à l'adresse de l'association.
- [ ] **Étape 4 :** `npm test` → passe. Test manuel d'un envoi réel. Commit `feat: envoi réel du formulaire de contact`.

---

## Phase 6 — Événements faciles à mettre à jour

### Tâche 6.1 : Données des soirées centralisées

Aujourd'hui la soirée poker est écrite deux fois (accueil et Entre Deux).

- [ ] **Étape 1 : tests** :
  - une soirée dont la date de fin est passée affiche `Cette soirée est passée : la prochaine sera bientôt annoncée.` (horloge simulée avec `page.clock`) ;
  - pendant la soirée : `C'est en ce moment !`.
- [ ] **Étape 2 :** avec Eleventy : `src/_data/evenements.json` (`titre`, `debut`, `fin` au format ISO avec fuseau `+01:00`, `description`) qui alimente l'accueil, Entre Deux et le JSON-LD `Event`. Sans Eleventy : dates avec fuseau explicite dans `data-debut` / `data-fin`.
- [ ] **Étape 3 :** `npm test` → passe. Commit `feat: événements centralisés`.

---

## Phase 7 — Mise en ligne

### Tâche 7.1 : Déploiement (selon D1)

- [ ] **Étape 1 :** relier le dépôt GitHub à l'hébergeur : déploiement automatique de `main`, préversion pour chaque PR.
- [ ] **Étape 2 :** domaine (D4) et HTTPS.
- [ ] **Étape 3 :** en-têtes de sécurité : `Content-Security-Policy: default-src 'self'` (+ le service de formulaire), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. Le script inline `document.documentElement.classList.add("js")` doit être autorisé par une empreinte (`sha256-…`) ou déplacé.
- [ ] **Étape 4 :** Lighthouse sur chaque page : **≥ 90** en Performance, **100** en Accessibilité, Bonnes pratiques et SEO.

### Tâche 7.2 : Recette avant lancement

- [ ] Test au lecteur d'écran NVDA (Windows) sur les 6 pages et le formulaire.
- [ ] Test sur un vrai téléphone Android et un iPhone.
- [ ] Navigation au clavier seul sur tout le site.
- [ ] Envoi réel du formulaire reçu par l'association.
- [ ] Liens morts : 0.
- [ ] Validation finale par l'association, puis annonce.

---

## Phase 8 — Maintenance

- Méthode de travail : une branche par changement → Pull Request → CI verte → fusion → déploiement automatique.
- `docs/guide-mise-a-jour.md` : comment un membre de l'association modifie une soirée, un horaire ou un texte, sans connaissances techniques.
- Mise à jour des dépendances de développement une fois par trimestre (`npm outdated`).
- Re-audit d'accessibilité et Lighthouse à chaque nouvelle page.

## Ordre conseillé et effort estimé

| Phase | Dépend de | Effort |
|---|---|---|
| 0 Fondations | — | 1 séance |
| 1 Finitions | 0 | 1 séance + contenus de l'association |
| 2 Eleventy | 0, D3 | 1 séance |
| 3 Légal/RGPD | 0 | ½ séance |
| 4 SEO | 0 (idéalement 2) | ½ séance |
| 5 Formulaire | D1, D2 | 1 séance |
| 6 Événements | 2 | ½ séance |
| 7 Mise en ligne | 3, 5, D1, D4 | 1 séance |
