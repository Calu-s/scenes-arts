# Scènes Arts — Plan de projet (feuille de route)

> **Pour les agents :** SOUS-SKILL REQUIS : utiliser superpowers:subagent-driven-development (recommandé) ou superpowers:executing-plans pour exécuter ce plan tâche par tâche. Les étapes utilisent des cases à cocher (`- [ ]`).

**Objectif :** amener le site statique actuel (6 pages) à un site associatif en ligne, testé automatiquement, conforme (WCAG 2.2 AA, mentions légales, RGPD) et facile à maintenir.

**Architecture :** on garde HTML/CSS/JS vanilla (règle de `claude.md`). On ajoute un outillage Node *de développement seulement* (lint + tests navigateur), une intégration continue GitHub, puis, si la décision D3 est validée, un générateur statique (Eleventy) pour supprimer la duplication d'en-tête et de pied de page. Aucun JavaScript n'est ajouté côté visiteur sans nécessité.

**Pile technique :** HTML5, CSS3, JS vanilla · Node LTS (dev) · Playwright + @axe-core/playwright (tests) · html-validate, stylelint, Prettier (qualité) · GitHub Actions (CI) · hébergement OVH mutualisé, PHP disponible (D1).

**Spécification :** `scenes-arts-site/claude.md` + audit d'accessibilité du 2026-12-10 (commit `1e11c0c`).

## Comment lire ce plan

Les **numéros de phase** sont des identifiants stables : ils ne donnent pas l'ordre de travail. L'ordre est fixé par les **jalons V1 → V3** (section « Jalons » en fin de document) : le site est **mis en ligne dès la V1**, puis amélioré en continu ; chaque changement fusionné dans `main` part en ligne automatiquement.

## Contraintes globales

- Couleurs : uniquement les variables de `:root` (`--blanc #ffffff`, `--noir #111111`, `--rouge #c8102e`, `--rouge-fonce #9e0c24`, `--gris-clair #e6e6e6`, `--gris #555555`, `--fond-carte #f6f6f6`). Aucune couleur en dur ailleurs.
- Accessibilité : WCAG 2.2 niveau AA sur toutes les pages, vérifiée par test automatique.
- Mobile d'abord : tout fonctionne à 320 px de large et avec un zoom à 200 %.
- Le site fonctionne sans JavaScript (contenu et navigation lisibles).
- Animations : discrètes, 500 ms maximum, déclarées uniquement sous `prefers-reduced-motion: no-preference` ; aucun contenu caché quand JavaScript est absent. Pas de rideau qui s'ouvre à l'accueil.
- Sécurité : aucun secret dans le dépôt ; validation des données côté serveur ; formulaires protégés.
- Ne supprimer aucune fonctionnalité existante sans accord ; demander confirmation avant tout changement de structure ou de sécurité.
- Une branche par tâche, fusion dans `main` uniquement si la CI est verte ; après la V1, chaque fusion est mise en ligne automatiquement (aperçu en ligne pour chaque Pull Request).
- Tous les comptes du projet (domaine, GitHub, OVH, HelloAsso, Brevo, Supabase) sont créés avec l'adresse de l'association et ont **au moins deux administrateurs** (Tâche 8.3).

## Décisions à prendre avant de commencer

| # | Question | Options | Recommandation |
|---|---|---|---|
| D1 | Hébergement | GitHub Pages · Netlify · hébergeur avec PHP (OVH, o2switch) | ✅ **Décidé : OVH** (hébergement mutualisé avec PHP ; HTTPS Let's Encrypt inclus ; en-têtes de sécurité par `.htaccess`) |
| D2 | Envoi du formulaire de contact | Netlify Forms · Formspree · script PHP maison | ✅ **Décidé : script PHP sur OVH** (`contact.php`, données gardées chez l'hébergeur, aucun service tiers) |
| D3 | Supprimer la duplication en-tête/pied (6 copies) | Eleventy · garder du HTML pur | **Eleventy** : sorties HTML identiques, zéro JS ajouté côté visiteur |
| D4 | Nom de domaine **et adresse e-mail** | ex. `scenes-arts.fr` + `contact@scenes-arts.fr` | ✅ **Décidé : `scenes-arts.fr` (chez OVH) + `scenes.arts@gmail.com`** ; une adresse `@scenes-arts.fr` reste possible plus tard (offre e-mail OVH) |
| D5 | Contenus manquants (12 « à compléter ») | — | Fiche à remplir par l'association (Tâche 1.2) |
| D6 | Compte HelloAsso | Création par un·e responsable de l'association | **À créer** (gratuit) : formules d'adhésion et billetteries à paramétrer |
| D7 | Service de lettre d'information | Brevo · Mailchimp · Buttondown | **Brevo** (entreprise française, offre gratuite, données en Europe) |
| D8 | Hébergement des vidéos | YouTube (mode sans cookie) · Vimeo · PeerTube | **YouTube sans cookie derrière une façade** (rien n'est chargé avant le clic) |
| D9 | Compte Supabase (espace adhérents, Phase 11) | Création par un·e responsable, région UE (Paris ou Francfort) | **À créer** (gratuit) au début de la Phase 11 ; contrat de traitement des données (DPA) à accepter |
| D10 | Contenus que l'association modifie elle-même (textes, tarifs, horaires) | Passer par un·e développeur·se · outil d'édition en ligne (Decap CMS) après Eleventy | **À décider tôt** : si oui, Tâche 2.2 |
| D11 | Mesure d'audience | Aucune · Plausible (payant, ~9 €/mois) · GoatCounter (gratuit pour les associations) | **GoatCounter** : sans cookie, donc sans bandeau |

## Points de vigilance (Review Focus)

1. **Visiteur sans JavaScript** : le menu, le contenu et les liens restent utilisables → test `navigation sans JS` (Tâche 0.3).
2. **Petit écran / zoom 200 %** : pas de défilement horizontal à 320 px → test `pas de débordement à 320 px` (Tâche 0.3).
3. **Clavier seul** : menu fermable avec Échap, focus jamais caché sous l'en-tête fixe → tests Tâches 0.3 et 1.1.
4. **Envoi du formulaire qui échoue** (réseau, serveur, spam) : message d'erreur annoncé, données non perdues → test Tâche 6.1.
5. **Dates d'événements** : une soirée passée ne doit pas rester annoncée « à venir » → test Tâche 7.1.

---

## Phase 0 — Fondations professionnelles

Tâches 0.1 à 0.3 ✅ terminées le 2026-12-10 (commit `5de1009`) · 0.4 ✅ terminée le 2026-12-11 (dépôt public `Calu-s/scenes-arts`, `main` protégée : PR et CI obligatoires) · 0.5 ✅ terminée le 2026-12-11 (Safari/WebKit, Lighthouse, Prettier, Dependabot ; sur WebKit, le test « Maj+Tab » est ignoré car Safari saute les liens à la touche Tab par défaut) · 0.6 ✅ terminée le 2026-12-11 (jalons, tickets, CHANGELOG, modèle de PR ; version `0.1.0` jusqu'à la V1).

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

### Tâche 0.5 : Qualité continue

**Fichiers :** `playwright.config.js`, `.github/workflows/qualite.yml`, `.github/dependabot.yml`, `lighthouserc.json`, `package.json`

- [ ] **Étape 1 : Safari.** Ajouter le projet Playwright `iphone` (`devices["iPhone 13"]`, moteur WebKit) qui lance `accessibilite.spec.js`, `navigation.spec.js` et `formulaire.spec.js`. `npx playwright install webkit` ; en CI `--with-deps chromium webkit`. Attendu : tout passe aussi sur WebKit (corriger sinon).
- [ ] **Étape 2 : performance à chaque changement.** `@lhci/cli` avec `lighthouserc.json` : toutes les pages de `PAGES`, seuils **Performance ≥ 0,9**, **Accessibilité = 1**, **Bonnes pratiques ≥ 0,9**, **SEO ≥ 0,9** ; script `npm run lighthouse` ; étape ajoutée à la CI.
- [ ] **Étape 3 : mise en forme vérifiée.** Script `format:verifier` (`prettier --check`) ajouté à `lint` ; passer `npm run format` une fois sur tout le code (commit séparé, sans autre changement).
- [ ] **Étape 4 : dépendances à jour.** `.github/dependabot.yml` : npm et GitHub Actions, une fois par mois, regroupées en une seule Pull Request.
- [ ] **Étape 5 :** `npm run lint && npm test` → passe. Commit `ci: Safari, Lighthouse, Prettier et Dependabot`.

### Tâche 0.6 : Suivi du projet

- [ ] **Étape 1 :** créer sur GitHub les jalons **V1**, **V1.x**, **V2**, **V3** et un ticket par tâche de ce plan (titre = « Tâche N.N : … », lien vers la section).
- [ ] **Étape 2 :** tableau de projet GitHub (À faire · En cours · En revue · Terminé) partagé avec l'association.
- [ ] **Étape 3 :** `CHANGELOG.md` (une entrée par version mise en ligne, en langage simple) et numéro de version dans `package.json` (V1 = `1.0.0`).
- [ ] **Étape 4 :** modèle de Pull Request (`.github/pull_request_template.md`) : ce qui change, captures avant/après, cases « tests passent », « testé sur mobile », « claude.md respecté ».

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

### Tâche 1.3 : Formulaire de contact sans fuite de données

Aujourd'hui, sans JavaScript, le formulaire s'envoie en `GET` : nom, e-mail et message apparaissent **dans l'adresse de la page** (historique, journaux du serveur). Avec JavaScript, il affiche « Merci » alors que rien n'est envoyé. Les deux doivent être réglés **avant toute mise en ligne**.

**Fichiers :** `contact.html`, `js/main.js`, `tests/formulaire.spec.js`

- [ ] **Étape 1 : tests qui échouent** :
  - `sans JS, aucune donnée dans l'adresse` (`javaScriptEnabled: false`) : remplir et envoyer → l'URL de la page obtenue ne contient ni `nom=`, ni `email=`, ni `message=` ;
  - le formulaire a `method="post"`.
- [ ] **Étape 2 :** `method="post"` sur le formulaire. Tant que la Tâche 6.1 n'est pas faite : afficher au-dessus du formulaire « Le formulaire sera bientôt actif. En attendant, écrivez-nous à `scenes.arts@gmail.com` » et désactiver l'envoi (le « Merci » trompeur disparaît).
- [ ] **Étape 3 :** `npm test` → passe. Commit `fix(rgpd): formulaire de contact sans données dans l'adresse`.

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

### Tâche 2.2 : Contenus modifiables par l'association (si D10)

**Fichiers :** `src/admin-contenus/config.yml` (Decap CMS), `src/_data/*.json` (textes, tarifs, horaires), `docs/guide-mise-a-jour.md`

- [ ] **Étape 1 :** sortir les contenus choisis en D10 dans des fichiers de données (`tarifs.json`, `horaires.json`, textes d'accueil) ; captures de référence inchangées.
- [ ] **Étape 2 :** Decap CMS à l'adresse `/admin-contenus/`, connexion par compte GitHub (petit relais OAuth en PHP sur OVH, car Netlify Identity n'est pas disponible) ; chaque modification crée une Pull Request (relue, testée par la CI, puis publiée).
- [ ] **Étape 3 :** test : la page `/admin-contenus/` n'est pas indexée (`noindex`) et exige une connexion ; `npm test` → passe.
- [ ] **Étape 4 :** `docs/guide-mise-a-jour.md` avec captures d'écran ; essai par un membre non technique. Commit `feat: édition des contenus par l'association`.

À partir de la Phase 11, les **événements** passent dans l'admin de l'espace adhérents ; Decap CMS reste pour les textes.

---

## Phase 3 — Design visuel

Objectif : un rendu professionnel et soigné, fidèle à l'univers actuel (rouge, noir, blanc, scène), avec des animations **discrètes**. Décisions validées par l'association : pas de rideau qui s'ouvre à l'accueil ; animations sobres.

Placée après Eleventy : l'en-tête et le pied de page ne se modifient plus qu'à un seul endroit.

### Tâche 3.1 : Critique et direction artistique

**Fichiers :**
- Créer : `docs/design/critique.md`, `docs/design/direction-artistique.md`

- [ ] **Étape 1 :** critique de chaque page en mobile (375 px) et ordinateur (1280 px) avec le skill `design:design-critique` : hiérarchie, espacements, cohérence, lisibilité, impression générale de l'accueil. Résultat : `critique.md`, problèmes classés par priorité.
- [ ] **Étape 2 :** proposer 2 ou 3 variantes de la première section de l'accueil (prototypes publiés en artefacts privés), dans l'univers actuel.
- [ ] **Étape 3 :** l'association choisit. `direction-artistique.md` fixe : variante retenue, ambiance, références, règles photo (cadrage, lumière, droits à l'image).
- [ ] **Étape 4 :** ajouter un résumé « Direction artistique » dans `claude.md`. Commit `docs(design): critique et direction artistique`.

### Tâche 3.2 : Polices locales et captures de référence

Les polices chargées depuis Google transmettent l'adresse IP des visiteurs à Google (RGPD) et rendent les captures d'écran instables. Les captures de référence doivent exister **avant** toute retouche visuelle.

**Fichiers :**
- Créer : `scenes-arts-site/fonts/*.woff2`, `tests/visuel.spec.js`, `tests/visuel.spec.js-snapshots/`
- Modifier : `css/style.css` (`@font-face`, suppression de l'`@import` Google)

- [ ] **Étape 1 : test qui échoue** `aucune requête externe` : pour chaque page de `PAGES`, aucune requête vers un domaine autre que `localhost`.
- [ ] **Étape 2 :** télécharger Fraunces et Manrope en `woff2` (licence OFL) dans `fonts/`, déclarer les `@font-face` avec `font-display: swap`, supprimer l'`@import`. Test → passe.
- [ ] **Étape 3 :** `tests/visuel.spec.js` : pour chaque page et chaque projet, `await expect(page).toHaveScreenshot({ fullPage: true, maxDiffPixelRatio: 0.01, animations: "disabled" })`, après `await page.clock.install({ time: new Date("2026-12-01T12:00:00+01:00") })` pour figer les comptes à rebours.
- [ ] **Étape 4 :** `npx playwright test tests/visuel.spec.js --update-snapshots`, vérifier les images à l'œil, les committer. Règle : toute retouche visuelle volontaire met à jour les captures **dans le même commit**.
- [ ] **Étape 5 :** commit `test(visuel): polices locales et captures de référence`.

### Tâche 3.3 : Système visuel cohérent

**Fichiers :** `css/style.css`, `claude.md`

**Interfaces :**
- Produit, dans `:root` : espacements `--espace-1` à `--espace-6` (0.25, 0.5, 1, 1.5, 2.5, 4 rem) ; rayons `--rayon-petit: 3px`, `--rayon: 6px`, `--rayon-grand: 14px` ; ombres `--ombre-legere`, `--ombre-elevee` ; échelle de titres `--titre-1` à `--titre-3` (valeurs `clamp()` actuelles). Utilisés par les Tâches 3.4 et 3.5.

- [ ] **Étape 1 :** remplacer les valeurs répétées (marges, rayons, ombres, tailles de titres) par ces variables, **sans changement visuel** : captures de 3.2 inchangées.
- [ ] **Étape 2 :** appliquer les corrections prioritaires de `critique.md` (espacements, alignements, états survol / focus / actif homogènes sur boutons, liens, onglets, cartes). Mettre à jour les captures.
- [ ] **Étape 3 :** pied de page enrichi : logo, navigation secondaire, adresse, liens réseaux sociaux (icônes SVG avec nom accessible), lien vers les mentions légales (pages créées en Tâche 4.1).
- [ ] **Étape 4 :** `npm run lint && npm test` → passe (axe, contrastes inclus). Commit `style: système visuel (espacements, rayons, ombres) et pied de page`.

### Tâche 3.4 : Images, logo et favicon

**Fichiers :** `scenes-arts-site/images/`, `favicon.svg`, `apple-touch-icon.png`, pages concernées

- [ ] **Étape 1 : test qui échoue** `images optimisées` : pour chaque `<img>` de chaque page, `width` et `height` présents, `alt` présent, `loading="lazy"` sauf pour la première image visible.
- [ ] **Étape 2 :** logo en SVG (en-tête, pied, favicon) ; photos de spectacles en `.webp`, 3 tailles (`srcset` 480 / 960 / 1600 px, `sizes`), moins de 200 Ko chacune ; elles remplacent les vignettes dégradées de la page Créations.
- [ ] **Étape 3 :** `npm test` → passe ; captures mises à jour. Commit `feat(design): logo, favicon et photos optimisées`.

### Tâche 3.5 : Animations discrètes

Principe : des transitions courtes et sobres qui accompagnent l'action, jamais décoratives en boucle. **Pas de rideau qui s'ouvre à l'accueil.**

**Interfaces :**
- Produit, dans `:root` : `--duree-rapide: 150ms`, `--duree: 250ms`, `--duree-lente: 500ms`, `--courbe: cubic-bezier(.2, .7, .2, 1)`.
- Toutes les animations sont déclarées dans `@media (prefers-reduced-motion: no-preference) { … }`. Sans cette préférence, rien ne bouge.
- Les apparitions au défilement ne s'appliquent qu'avec la classe `html.js` : sans JavaScript, tout le contenu est visible tout de suite.

Animations retenues :
1. **Survol des cartes** : légère élévation (`translateY(-3px)` + `--ombre-elevee`), `--duree`.
2. **Liens de navigation** : soulignement rouge qui se trace de gauche à droite, `--duree`.
3. **Boutons** : changement de fond en douceur, `--duree-rapide`.
4. **Onglets « Choisissez votre scène »** : fondu du contenu du panneau, `--duree`.
5. **Apparition des sections au défilement** : fondu + montée de 12 px, `--duree-lente`, une seule fois par section (`IntersectionObserver` dans `main.js`, fonction `revelerAuDefilement()`).
6. **Carte à jouer (Entre Deux)** : vrai retournement 3D, `--duree-lente`.
7. **Panneau « Ouvert / Fermé » du bar** : léger halo néon quand c'est ouvert, sans clignotement.
8. **Menu mobile** : ouverture en glissé vertical, `--duree`.

- [ ] **Étape 1 : tests qui échouent** (`tests/animations.spec.js`) :
  - `mouvement réduit` : avec `reducedMotion: "reduce"`, `transition-duration` de `.carte`, `.bouton` et `.navigation a` vaut `0s`, et les sections sont visibles (`opacity` = `1`) dès le chargement ;
  - `sans JS, rien de caché` : avec `javaScriptEnabled: false`, toutes les sections ont `opacity` = `1` ;
  - `apparition au défilement` : avec JS, une section hors écran devient `opacity` = `1` après `scrollIntoViewIfNeeded()` ;
  - `carte à jouer` : `transition-duration` du retournement = `0.5s` hors mouvement réduit.
- [ ] **Étape 2 :** `npm test` → ÉCHEC sur ces tests.
- [ ] **Étape 3 :** implémenter les 8 animations (CSS d'abord ; JS seulement pour l'apparition au défilement). Mettre à jour le commentaire « sans animations » en tête de `main.js`.
- [ ] **Étape 4 :** `npm test` → passe, axe inclus ; captures mises à jour (elles sont prises avec `animations: "disabled"`). Vérifier à l'œil sur un vrai téléphone : fluidité, aucune saccade.
- [ ] **Étape 5 :** commit `feat(design): animations discrètes, respect de prefers-reduced-motion`.

### Tâche 3.6 : Mode sombre automatique

Le site suit le réglage clair / sombre de l'appareil (`prefers-color-scheme`), sans bouton à gérer.

**Fichiers :** `css/style.css`, `claude.md`, `tests/mode-sombre.spec.js`, captures de `tests/visuel.spec.js`

**Interfaces :**
- Produit, dans `:root`, des variables **de rôle** utilisées partout à la place des couleurs brutes : `--fond`, `--texte`, `--texte-secondaire`, `--fond-carte`, `--bordure`, `--accent` (rouge des liens et titres), `--accent-fort` (survol). Les variables de couleur brutes (`--rouge`, `--noir`…) ne servent plus qu'à définir ces rôles.
- `@media (prefers-color-scheme: dark) { :root { … } }` redéfinit uniquement les rôles. `color-scheme: light dark` sur `:root` (barres de défilement et champs natifs suivent le thème).
- En sombre, le rouge `#c8102e` n'a que 3,2:1 sur `#111111` : `--accent` passe à une teinte plus claire qui atteint **au moins 4,5:1** (valeur choisie avec `contrast.py` ou l'outil `a11y-enforcer:contrast`, ajoutée à `claude.md`).

- [ ] **Étape 1 : tests qui échouent** (`tests/mode-sombre.spec.js`, `page.emulateMedia({ colorScheme: "dark" })`) :
  - `fond sombre` : la couleur de fond calculée de `body` est `rgb(17, 17, 17)` ;
  - `aucune violation axe en sombre` : boucle sur `PAGES`, mêmes règles que `accessibilite.spec.js` (contrastes inclus) ;
  - `clair par défaut` : avec `colorScheme: "light"`, fond de `body` = `rgb(255, 255, 255)`.
- [ ] **Étape 2 :** `npm test` → ÉCHEC sur ces tests.
- [ ] **Étape 3 :** passer le CSS aux variables de rôle (captures claires **inchangées**), puis écrire le bloc sombre. Adapter le script `verifier-couleurs.mjs` pour qu'il accepte aussi les couleurs dans le `:root` du bloc `prefers-color-scheme`.
- [ ] **Étape 4 :** ajouter des captures de référence en sombre (projet Playwright `sombre`, `colorScheme: "dark"`). Vérifier à l'œil sur un vrai téléphone en mode sombre.
- [ ] **Étape 5 :** `npm run lint && npm test` → passe. Commit `feat(design): mode sombre automatique`.

---

## Phase 4 — Conformité légale et RGPD

### Tâche 4.1 : Mentions légales et confidentialité

- [ ] **Étape 1 :** pages `mentions-legales` et `confidentialite`, ajoutées à `PAGES`. Mentions obligatoires (LCEN) : nom de l'association, siège, n° RNA, directeur·rice de publication, hébergeur (nom, adresse, téléphone). Confidentialité : données du formulaire, finalité, durée de conservation, droits RGPD, contact.
- [ ] **Étape 2 :** liens vers ces pages dans le pied de page.
- [ ] **Étape 3 :** `npm test` → tout passe (axe inclus). Commit `feat: mentions légales et politique de confidentialité`.

Polices hébergées localement (exigence RGPD) : traitées en Tâche 3.2.

---

## Phase 5 — Référencement (SEO)

### Tâche 5.1 : Bases SEO

- [ ] **Étape 1 :** tests : chaque page a un `<title>` unique, une meta description unique de 50 à 160 caractères, un seul `h1`, des balises `og:title`, `og:description`, `og:image`.
- [ ] **Étape 2 :** ajouter Open Graph (image de partage 1200×630 issue de la Tâche 3.4), `robots.txt`, `sitemap.xml`, page `404.html`.
- [ ] **Étape 3 :** JSON-LD : `Organization` (accueil), `Event` pour chaque soirée (`name`, `startDate`, `endDate`, `location`). Test : le JSON se lit avec `JSON.parse` et `@type` vaut la valeur attendue.
- [ ] **Étape 4 :** `npm test` → passe. Commit `feat(seo): métadonnées, sitemap, données structurées`.

---

## Phase 6 — Formulaire de contact réel (selon D2)

### Tâche 6.1 : Envoi réel et protection

**Fichiers :** `contact.html`, `js/main.js`, `contact.php` (validation, champ piège, limite d'envois par adresse IP, envoi avec `mail()` depuis `ne-pas-repondre@scenes-arts.fr` vers `scenes.arts@gmail.com`, réponse JSON), `tests/formulaire.spec.js`

- [ ] **Étape 1 : tests qui échouent** (requête réseau simulée avec `page.route`) :
  - réponse 200 → message de succès dans `.message-ok` (`role="status"`) et formulaire vidé ;
  - réponse 500 ou réseau coupé → message d'erreur dans un élément `role="alert"`, **champs conservés** ;
  - champ piège (honeypot) `name="site_web"`, caché visuellement et à `tabindex="-1"`, présent et vide.
- [ ] **Étape 2 :** brancher le formulaire sur le service choisi (D2) avec `fetch`. Sans JS, le formulaire s'envoie normalement (attribut `action`).
- [ ] **Étape 3 :** côté service : validation serveur, anti-spam activé, notification par e-mail à l'adresse de l'association.
- [ ] **Étape 4 :** `npm test` → passe. Test manuel d'un envoi réel. Commit `feat: envoi réel du formulaire de contact`.

---

## Phase 7 — Événements, agenda et accès

### Tâche 7.1 : Données des soirées centralisées

Aujourd'hui la soirée poker est écrite deux fois (accueil et Entre Deux).

**Interfaces :**
- Produit : `src/_data/evenements.json`, un tableau d'objets `{ id, titre, type, debut, fin, lieu, description, recurrence?, billetterie? }`.
  - `id` : identifiant court sans accent (`soiree-poker-2026-12-10`), sert au nom du fichier `.ics` ;
  - `type` : `"soiree"`, `"atelier"`, `"stage"` ou `"spectacle"` ;
  - `debut` / `fin` : ISO 8601 avec fuseau (`2026-12-10T18:00:00+01:00`) ;
  - `lieu` : `"entre-deux"` ou texte libre ;
  - `recurrence` (facultatif) : `"hebdomadaire-lundi"` pour l'atelier théâtre ;
  - `billetterie` (facultatif) : URL HelloAsso (Phase 10).
- Utilisé par les Tâches 7.2, 7.3, 5.1 (JSON-LD `Event`) et 10.2.

- [ ] **Étape 1 : tests** :
  - une soirée dont la date de fin est passée affiche `Cette soirée est passée : la prochaine sera bientôt annoncée.` (horloge simulée avec `page.clock`) ;
  - pendant la soirée : `C'est en ce moment !`.
- [ ] **Étape 2 :** avec Eleventy : `evenements.json` alimente l'accueil, Entre Deux et le JSON-LD `Event`. Sans Eleventy : dates avec fuseau explicite dans `data-debut` / `data-fin`.
- [ ] **Étape 3 :** `npm test` → passe. Commit `feat: événements centralisés`.

### Tâche 7.2 : Page « Agenda »

**Fichiers :** `src/agenda.njk`, entrée « Agenda » dans la navigation, `tests/pages.js` (ajout de `agenda.html`), `tests/agenda.spec.js`

- [ ] **Étape 1 : tests qui échouent** (horloge figée au `2026-12-01T12:00:00+01:00`) :
  - les événements à venir sont listés du plus proche au plus lointain ;
  - un événement passé n'apparaît pas ; s'il n'y a plus rien, le texte `Aucun événement annoncé pour le moment.` s'affiche ;
  - chaque événement est un `<article>` avec un titre `h2`, une date dans un `<time datetime="…">` et son lieu ;
  - l'atelier hebdomadaire apparaît une seule fois, avec la mention « chaque lundi ».
- [ ] **Étape 2 :** générer la page depuis `evenements.json`, triée et filtrée **à la construction**, puis masquage en JavaScript des événements devenus passés depuis (le site n'est pas reconstruit chaque jour). Filtres par type (soirées, ateliers, stages, spectacles) en boutons accessibles (`aria-pressed`).
- [ ] **Étape 3 :** `npm test` → passe (axe inclus, nouvelle page). Commit `feat: page Agenda`.

### Tâche 7.3 : « Ajouter à mon agenda »

Un fichier `.ics` par événement : il s'ouvre sur iPhone, Android, Outlook et Google Agenda.

**Interfaces :**
- Produit : `/agenda/<id>.ics` (généré par Eleventy pour chaque entrée de `evenements.json`) et un lien `Ajouter à mon agenda` à côté de chaque événement (accueil, Entre Deux, page Agenda).

- [ ] **Étape 1 : tests qui échouent** (`tests/agenda.spec.js`) :
  - la réponse de `/agenda/soiree-poker-2026-12-10.ics` a le type `text/calendar` ;
  - le contenu commence par `BEGIN:VCALENDAR`, contient `DTSTART;TZID=Europe/Paris:20261210T180000`, `SUMMARY:Soirée poker`, un `UID` unique et une `LOCATION` ;
  - l'atelier théâtre contient `RRULE:FREQ=WEEKLY;BYDAY=MO` ;
  - le lien a un nom accessible qui précise l'événement (ex. « Ajouter la soirée poker à mon agenda »).
- [ ] **Étape 2 :** gabarit `ics.njk` (lignes de 75 caractères maximum, fins de ligne `CRLF` comme l'exige la norme iCalendar), en-tête `Content-Type: text/calendar; charset=utf-8` côté hébergeur (Tâche 8.1).
- [ ] **Étape 3 :** test manuel : import réel sur un iPhone et un Android. Commit `feat: ajouter un événement à son agenda (.ics)`.

### Tâche 7.4 : Plan d'accès au bar Entre Deux

Aucune carte interactive chargée depuis un autre site : pas de traceur, pas de cookie, rien à déclarer en RGPD.

**Fichiers :** `entre-deux` (section « Venir au bar »), `images/plan-entre-deux.webp`, `tests/entre-deux.spec.js`

- [ ] **Étape 1 : tests qui échouent** :
  - l'adresse est écrite en texte dans un élément `<address>` (lisible sans l'image) ;
  - l'image du plan a un `alt` qui décrit l'emplacement (rue, repère proche) ;
  - trois liens « Ouvrir dans OpenStreetMap », « Google Maps », « Plans (Apple) » existent ;
  - aucune requête vers un autre domaine au chargement (test `aucune requête externe` de la Tâche 3.2).
- [ ] **Étape 2 :** image statique du plan exportée depuis OpenStreetMap (licence ODbL : mention « © les contributeurs d'OpenStreetMap » sous l'image), accès en transports, horaires d'ouverture, accessibilité du lieu (fauteuil roulant).
- [ ] **Étape 3 :** `npm test` → passe. Commit `feat: plan d'accès au bar Entre Deux`.

---

## Phase 8 — Mise en ligne (V1) et exploitation

### Tâche 8.1 : Déploiement (selon D1)

- [ ] **Étape 1 :** workflow GitHub Actions `deploiement.yml` : à chaque fusion dans `main`, lint + tests puis envoi des fichiers sur OVH en SFTP (identifiants dans les secrets GitHub). Pas de préversion automatique des PR chez OVH : la CI et les captures de référence en tiennent lieu.
- [ ] **Étape 2 :** domaine `scenes-arts.fr` (D4) relié à l'hébergement OVH, certificat HTTPS gratuit activé, redirection `http` → `https` et `www` → domaine nu dans `.htaccess`.
- [ ] **Étape 3 :** en-têtes de sécurité (dans `.htaccess`, `mod_headers`) : `Content-Security-Policy: default-src 'self'` (+ le service de formulaire), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. Le script inline `document.documentElement.classList.add("js")` doit être autorisé par une empreinte (`sha256-…`) ou déplacé. Type `text/calendar; charset=utf-8` pour les fichiers `/agenda/*.ics` (Tâche 7.3).
- [ ] **Étape 4 :** Lighthouse sur chaque page : **≥ 90** en Performance, **100** en Accessibilité, Bonnes pratiques et SEO.

### Tâche 8.3 : Comptes, accès, domaine et e-mails

**Fichiers :** `docs/comptes-et-acces.md` (**aucun mot de passe** dedans)

- [ ] **Étape 1 :** adresse de l'association `scenes.arts@gmail.com` (D4), double vérification activée et deux personnes ayant les moyens de récupération ; **tous** les comptes du projet créés avec elle ; **au moins deux administrateurs** par compte ; gestionnaire de mots de passe partagé (Bitwarden, offre associations) ; double vérification activée partout où c'est possible.
- [ ] **Étape 2 :** `docs/comptes-et-acces.md` : pour chaque service, à quoi il sert, qui est administrateur, où est le mot de passe (nom de l'entrée dans le gestionnaire), coût, date de renouvellement (domaine).
- [ ] **Étape 3 :** enregistrements DNS **SPF**, **DKIM** et **DMARC** pour le domaine, qui sert d'expéditeur (`ne-pas-repondre@scenes-arts.fr` pour le formulaire PHP, Brevo, Supabase Auth) ; les réponses vont à `scenes.arts@gmail.com`. Gmail interdit d'envoyer « au nom de » `@gmail.com` depuis un autre service. Vérification : un e-mail de test obtient **10/10** sur mail-tester.com et arrive en boîte de réception chez Gmail, Outlook et Orange.
- [ ] **Étape 4 :** renouvellement automatique du domaine activé ; rappel dans l'agenda de l'association.

### Tâche 8.4 : Surveillance et mesure d'audience (selon D11)

- [ ] **Étape 1 :** surveillance de disponibilité (UptimeRobot, gratuit) sur l'accueil et la page contact ; alerte par e-mail aux deux administrateurs.
- [ ] **Étape 2 :** mesure d'audience sans cookie (D11) : script ajouté au gabarit, autorisé dans la CSP ; test `aucun cookie déposé` (Playwright : `context.cookies()` vide après visite de chaque page).
- [ ] **Étape 3 :** objectifs suivis chaque mois et notés dans `docs/indicateurs.md` : visites, messages de contact, clics « Ajouter à mon agenda », demandes pour l'atelier, inscriptions aux stages (à partir des V2 et V3).
- [ ] **Étape 4 :** mentionner la mesure d'audience dans la politique de confidentialité. Commit `feat: surveillance et mesure d'audience sans cookie`.

### Tâche 8.2 : Recette avant lancement

- [ ] Test au lecteur d'écran NVDA (Windows) sur les 6 pages et le formulaire.
- [ ] Test sur un vrai téléphone Android et un iPhone.
- [ ] Navigation au clavier seul sur tout le site.
- [ ] Envoi réel du formulaire reçu par l'association.
- [ ] Liens morts : 0.
- [ ] Validation finale par l'association, puis annonce.

---

## Phase 9 — Maintenance

- Méthode de travail : une branche par changement → Pull Request → CI verte → fusion → déploiement automatique.
- `docs/guide-mise-a-jour.md` : comment un membre de l'association modifie une soirée, un horaire ou un texte, sans connaissances techniques.
- Dépendances : relire et fusionner chaque mois la Pull Request Dependabot (Tâche 0.5).
- Chaque mise en ligne notable : une entrée dans `CHANGELOG.md` (Tâche 0.6).
- Une fois par an : vérifier `docs/comptes-et-acces.md` (administrateurs toujours présents dans l'association), tester une restauration de sauvegarde (Tâche 11.9).
- Re-audit d'accessibilité et Lighthouse à chaque nouvelle page.

---

## Phase 10 — Après le lancement (V2)

Ces fonctions dépendent de comptes ou de contenus que l'association doit d'abord fournir (D6 à D8). Le site est mis en ligne sans elles (Phase 8), puis elles arrivent une par une, chacune par sa Pull Request.

### Tâche 10.1 : Lettre d'information (selon D7)

**Fichiers :** formulaire d'inscription dans le pied de page, `confidentialite` (mise à jour), `tests/lettre.spec.js`

- [ ] **Étape 1 : tests qui échouent** (envoi simulé avec `page.route`) :
  - la case de consentement existe, a un label explicite (« J'accepte de recevoir la lettre d'information de Scènes Arts… ») et n'est **pas cochée** par défaut ;
  - envoi sans consentement → erreur annoncée (`role="alert"`) et aucune requête envoyée ;
  - envoi valide → message `Presque fini : confirmez votre inscription dans l'e-mail que nous venons d'envoyer.` (`role="status"`) ;
  - le texte sous le formulaire renvoie vers la politique de confidentialité et indique qu'on peut se désinscrire à tout moment.
- [ ] **Étape 2 :** brancher sur le service choisi (D7) en **double confirmation** (double opt-in). Champ piège anti-spam comme en Tâche 6.1. Sans JavaScript, le formulaire s'envoie normalement.
- [ ] **Étape 3 :** mettre à jour la politique de confidentialité (finalité, prestataire, durée, désinscription). Mettre à jour la CSP (Tâche 8.1) pour le domaine du service.
- [ ] **Étape 4 :** `npm test` → passe ; test manuel d'une vraie inscription et d'une désinscription. Commit `feat: lettre d'information avec consentement RGPD`.

### Tâche 10.2 : Adhésion, inscriptions et billetterie HelloAsso (selon D6)

Choix : **liens vers les pages HelloAsso** plutôt que des formulaires intégrés en iframe. Plus léger, aucun contenu tiers chargé sur le site, et le paiement se fait sur la page sécurisée de HelloAsso.

**Fichiers :** page `adherer` (ajoutée à `PAGES` et à la navigation), champ `billetterie` de `evenements.json` (Tâche 7.1), `tests/helloasso.spec.js`

- [ ] **Étape 1 : tests qui échouent** :
  - la page `adherer` présente les formules (tarifs, ce qui est inclus) et un bouton « Adhérer sur HelloAsso » ;
  - chaque événement qui a un champ `billetterie` affiche un bouton « Réserver » dont le nom accessible précise l'événement ;
  - tous les liens HelloAsso pointent vers `https://www.helloasso.com/associations/…` et annoncent la sortie du site (texte « (site HelloAsso) ») ;
  - aucune requête vers HelloAsso au chargement des pages.
- [ ] **Étape 2 :** créer la page et les boutons ; ajouter un bouton « Adhérer » dans l'en-tête ou l'accueil selon la direction artistique (Tâche 3.1).
- [ ] **Étape 3 :** `npm test` → passe ; test manuel d'un parcours complet en mode test HelloAsso. Commit `feat: adhésion et billetterie HelloAsso`.

### Tâche 10.3 : Galerie photos et vidéos (selon D8)

**Fichiers :** page `galerie` (ajoutée à `PAGES` et à la navigation), `src/_data/galerie.json`, `js/galerie.js`, `tests/galerie.spec.js`

**Interfaces :**
- `galerie.json` : tableau `{ spectacle, annee, photos: [{ fichier, alt, credit }], videos: [{ id, titre, sousTitres }] }`.
- Visionneuse = élément natif `<dialog>` ; fonction `ouvrirVisionneuse(index)` dans `galerie.js`.

- [ ] **Étape 1 : tests qui échouent** :
  - les vignettes sont des boutons ; `Entrée` ouvre la visionneuse, le focus va dans la visionneuse ;
  - flèches gauche / droite → photo précédente / suivante ; position annoncée (« Photo 3 sur 12 ») ;
  - `Échap` ferme et rend le focus à la vignette d'origine ;
  - chaque photo a un `alt` et un crédit photo visible ;
  - vidéos : **aucune requête vers le service vidéo avant le clic** (façade : image + bouton « Lire la vidéo ») ; pas de lecture automatique ; sous-titres disponibles (WCAG 1.2.2).
- [ ] **Étape 2 :** galerie classée par spectacle et par année ; photos aux formats de la Tâche 3.4 ; vidéos derrière une façade, puis lecteur du service choisi (D8) en mode sans cookie.
- [ ] **Étape 3 :** `npm test` → passe (axe inclus) ; vérification des droits à l'image de chaque personne visible. Commit `feat: galerie photos et vidéos`.

---

## Phase 11 — Espace adhérents et administration (V3)

**Spécification :** `docs/superpowers/specs/2026-12-10-espace-adherents-design.md` (validée le 2026-12-10). Elle fait foi : schéma de données (§6), droits d'accès (§7), parcours (§8), RGPD (§9) et décisions (§13).

**Architecture :** Supabase (région UE : comptes, PostgreSQL, règles d'accès RLS, fonctions serveur) + site Eleventy hébergé chez OVH, construit et envoyé par GitHub Actions. Le site public reste statique ; `/espace/` et `/admin/` utilisent `supabase-js`.

**Prérequis :** Phases 2 (Eleventy), 7 (événements), 8 (mise en ligne) et 10.2 (HelloAsso) terminées ; décision D9 ; **complément de la spécification sur les mineurs (§14) validé par l'association**.

**Avant de commencer :** cette phase est découpée ici en tâches ; chaque tâche recevra un plan détaillé (étapes RED/GREEN) au moment de la commencer, car l'état du projet aura changé d'ici là.

**Points de vigilance de la phase :**
1. **Deux personnes prennent la dernière place en même temps** → une seule est `confirmee` ou `en_attente_paiement`, l'autre passe en `liste_attente` (Tâche 11.2).
2. **HelloAsso envoie deux fois la même notification** → une seule inscription créée (`helloasso_commande_id` + participant uniques) (Tâche 11.7).
3. **Adhérent dont la saison est échue qui ouvre directement l'adresse d'une information réservée** → refus par la base, pas seulement par la page (Tâche 11.2).
4. **Notification HelloAsso falsifiée** (envoyée par quelqu'un d'autre) → rejetée car la commande est revérifiée auprès de l'API HelloAsso (Tâche 11.7).
5. **Même e-mail inscrit deux fois au même stage** (une fois en ligne, une fois en main propre) → refus de la seconde, message clair (Tâche 11.2).
6. **Participant mineur inscrit sans responsable légal** → inscription refusée (Tâche 11.9).
7. **Test lancé par erreur sur les vraies données** → impossible : les tests ne connaissent que le projet Supabase d'essai (Tâche 11.9).

### Tâche 11.1 : Projet Supabase, schéma et tests de base de données

**Fichiers :** `supabase/config.toml`, `supabase/migrations/*.sql`, `supabase/tests/*.sql` (pgTAP), `.github/workflows/qualite.yml` (job `base-de-donnees`), `README.md`

**Interfaces :**
- Produit les tables `profils`, `evenements`, `inscriptions`, `paiements_a_rattacher` (champs du §6 de la spécification) et les types énumérés `role_profil`, `type_evenement`, `mode_inscription`, `statut_inscription`, `mode_paiement`.
- Produit la commande `npm run test:bdd` (= `supabase test db`).

- [ ] Créer le projet Supabase en **région UE** (D9), désactiver la création de compte libre, brancher le SMTP Brevo.
- [ ] Tests pgTAP qui échouent : les 4 tables existent avec leurs colonnes ; une inscription sans `profil_id` **et** sans `email` est refusée ; statut hors liste refusé.
- [ ] Migrations jusqu'au vert ; job CI qui lance `supabase start` puis `supabase test db`.
- [ ] Commit `feat(bdd): schéma Supabase et tests pgTAP`.

### Tâche 11.2 : Règles d'accès et gestion des places

**Fichiers :** `supabase/migrations/*_rls.sql`, `supabase/tests/rls_*.sql`

**Interfaces :**
- `est_adherent_actif(profil uuid) returns boolean` : vrai si `saison_adhesion` couvre aujourd'hui (saison du 1er septembre au 31 août).
- `est_responsable() returns boolean`.
- `places_restantes(evenement uuid) returns integer` : `places` − inscriptions `confirmee` − `en_attente_paiement`.
- `inscrire(evenement uuid, …) returns statut_inscription` : choisit `en_attente_paiement` ou `liste_attente` **sous verrou** (pas de surréservation).

- [ ] Tests qui échouent, **un test « autorisé » et un test « refusé » pour chaque ligne du tableau §7**, plus : vigilance 1 (deux inscriptions simultanées sur la dernière place), 3 (saison échue au 1er septembre), 5 (même e-mail deux fois).
- [ ] Écrire les politiques RLS et les fonctions jusqu'au vert.
- [ ] Commit `feat(bdd): règles d'accès et gestion des places`.

### Tâche 11.3 : Comptes, connexion et « Mon espace »

**Fichiers :** `supabase/functions/inviter-adherent/`, `src/espace/*.njk`, `src/js/espace.js`, `tests/espace.spec.js`

- [ ] Tests qui échouent (Playwright contre la base locale) : un responsable invite un adhérent → e-mail reçu (boîte de test locale Inbucket) → choix du mot de passe → connexion ; « Mot de passe oublié » ; un adhérent ne peut pas appeler `inviter-adherent` (403) ; « Mon espace » liste ses inscriptions et seulement les siennes ; sans JavaScript, message `<noscript>` clair ; axe sans violation.
- [ ] Implémenter ; double vérification (TOTP) **obligatoire** pour le rôle `responsable` ; CSP mise à jour (domaine Supabase uniquement).
- [ ] Commit `feat: comptes adhérents et Mon espace`.

### Tâche 11.4 : Admin des événements et publication

**Fichiers :** `src/admin/*.njk`, `src/js/admin.js`, `supabase/functions/publier/`, `src/_data/evenements.js` (remplace `evenements.json`), tâche planifiée nocturne, `tests/admin.spec.js`

**Interfaces :**
- `src/_data/evenements.js` renvoie, à la construction, le **même format** que `evenements.json` (Tâche 7.1) : Agenda, `.ics` et JSON-LD ne changent pas.

- [ ] Tests qui échouent : un responsable crée un événement avec `public_le` futur → invisible du public, visible des adhérents actifs ; « Publier » déclenche le workflow de déploiement GitHub Actions (`repository_dispatch`, appel simulé) ; un adhérent n'accède pas à `/admin/` ; formulaire d'événement accessible (axe, clavier).
- [ ] Implémenter ; reconstruction nocturne (rend publiques les informations arrivées à date et empêche la mise en pause de Supabase gratuit).
- [ ] Commit `feat(admin): événements et publication`.

### Tâche 11.5 : Inscriptions des adhérents

**Fichiers :** `src/js/espace.js`, `src/js/admin.js`, `supabase/functions/notifier/`, tâche planifiée d'expiration, `tests/inscriptions.spec.js`

- [ ] Tests qui échouent :
  - **atelier** : demande avec message → `demande` (possible même si la saison est échue, §13) ; Accepter → `acceptee` + e-mail ; Accepter impossible quand l'atelier est complet ;
  - **stage** : « M'inscrire » → `en_attente_paiement` ; « Paiement reçu » → `confirmee` ; complet → `liste_attente` ; **au 8e jour** sans paiement → `annulee` et la première personne en attente passe en `en_attente_paiement` avec e-mail ; un responsable peut prolonger ;
  - **chant / éloquence** : « Demander un cours » + disponibilités → e-mail à `contact_intervenant` ; « Traitée » par un responsable.
- [ ] Implémenter.
- [ ] Commit `feat: inscriptions des adhérents (atelier, stages, cours)`.

### Tâche 11.6 : Inscription aux stages sans compte

**Fichiers :** `supabase/functions/inscription-publique/`, formulaire sur la page de chaque stage, `tests/inscription-publique.spec.js`

- [ ] Tests qui échouent : formulaire public valide → e-mail avec lien de confirmation → clic → `en_attente_paiement` ; lien non cliqué en 48 h → inscription supprimée ; champ piège rempli → rejet silencieux ; plus de 5 envois par heure depuis la même adresse IP → refus ; données invalides refusées **côté serveur** même si la page est contournée ; sans JavaScript, le formulaire fonctionne (envoi classique).
- [ ] Implémenter.
- [ ] Commit `feat: inscription publique aux stages`.

### Tâche 11.7 : Notifications HelloAsso

**Fichiers :** `supabase/functions/helloasso-notification/`, `supabase/functions/helloasso-notification/exemples/*.json`, tests de la fonction

**Interfaces :**
- Consomme : le champ `helloasso_url` de `evenements` (Tâche 11.4) pour relier un formulaire HelloAsso à un événement ; `inscrire()` (Tâche 11.2).

- [ ] Tests qui échouent (exemples de notifications de la documentation HelloAsso) :
  - commande d'adhésion → profil créé ou saison prolongée + invitation ;
  - commande de stage à **2 participants** → 2 inscriptions `confirmee`, rattachées à un compte quand l'e-mail du participant correspond ;
  - stage déjà complet → `liste_attente` + alerte e-mail aux responsables ;
  - vigilance 2 (notification reçue deux fois) et 4 (notification falsifiée : la vérification auprès de l'API HelloAsso échoue → rien n'est enregistré) ;
  - formulaire inconnu → `paiements_a_rattacher`.
- [ ] Implémenter ; secrets HelloAsso (`client_id`, `client_secret`) **uniquement** dans les secrets Supabase.
- [ ] Test réel en mode test (sandbox) HelloAsso. Commit `feat: inscriptions automatiques depuis HelloAsso`.

### Tâche 11.8 : RGPD et guide des responsables

**Fichiers :** `src/espace/mes-donnees.njk`, file « Demandes RGPD » dans `/admin/`, tâche planifiée de conservation, `confidentialite` (mise à jour), `docs/guide-admin.md`, `tests/rgpd.spec.js`

- [ ] Tests qui échouent : « Télécharger mes données » renvoie un fichier JSON avec son profil et **ses** inscriptions uniquement ; « Supprimer mon compte » crée une demande dans la file admin ; confirmation par un responsable → compte supprimé, inscriptions **anonymisées** (nom et e-mail effacés, montant et date gardés) ; compte sans adhésion depuis **3 ans** → anonymisé par la tâche planifiée.
- [ ] Implémenter ; mettre à jour la politique de confidentialité (Supabase et Brevo comme sous-traitants, durées) et le registre des traitements.
- [ ] `docs/guide-admin.md` : inviter un adhérent, publier un événement, valider une demande, marquer un paiement, traiter une demande RGPD, réinitialiser la double vérification d'un autre responsable.
- [ ] Revue de sécurité de toute la phase (skill `security-review`) avant la mise en ligne. Commit `feat: RGPD de l'espace adhérents et guide admin`.

### Tâche 11.9 : Mineurs, sauvegardes et environnements

**Fichiers :** `supabase/migrations/*_mineurs.sql`, formulaires d'inscription, `.github/workflows/sauvegarde.yml`, `docs/guide-admin.md`

**Mineurs** (spécification §14) :
- [ ] **Tests qui échouent** : un participant né il y a moins de 18 ans exige `responsable_legal_nom`, `responsable_legal_email` et `responsable_legal_telephone`, sinon refus (côté base) ; la case « autorisation de photographier et de publier l'image » est **décochée par défaut** et enregistrée séparément ; les e-mails concernant un mineur partent au responsable légal ; la galerie (Tâche 10.3) ne montre pas un mineur sans autorisation enregistrée.
- [ ] Implémenter.

**Sauvegardes :**
- [ ] `sauvegarde.yml` : chaque semaine, `pg_dump` du projet Supabase de production, **chiffré** (clé dans les secrets GitHub), conservé 12 semaines dans un stockage de l'association.
- [ ] **Test de restauration** : restaurer la dernière sauvegarde dans le projet d'essai et vérifier le nombre de profils et d'inscriptions ; procédure écrite dans `docs/guide-admin.md` ; à refaire une fois par an (Phase 9).

**Environnements :**
- [ ] Deux projets Supabase : **essai** (aperçus des Pull Requests, tests) et **production** (site en ligne). Les clés de production n'existent que dans les secrets GitHub de l'environnement `production` et dans les secrets Supabase de production.
- [ ] Commit `feat: mineurs, sauvegardes chiffrées et environnements séparés`.

---

## Idées proposées

| Idée | Statut |
|---|---|
| Mode sombre automatique | ✅ Retenue → Tâche 3.6 |
| « Ajouter à mon agenda » (`.ics`) | ✅ Retenue → Tâche 7.3 |
| Page « Agenda » | ✅ Retenue → Tâche 7.2 |
| Plan d'accès au bar Entre Deux | ✅ Retenue → Tâche 7.4 |
| Lettre d'information (consentement RGPD) | ✅ Retenue → Tâche 10.1 |
| Adhésion, inscriptions et billetterie HelloAsso | ✅ Retenue → Tâche 10.2 |
| Galerie photos et vidéos | ✅ Retenue → Tâche 10.3 |
| Témoignages d'adhérents | ⏸ Non retenue pour l'instant |
| Bandeau d'annonce du prochain spectacle | ⏸ Non retenue pour l'instant |

## Jalons (ordre de travail)

| Jalon | Tâches | Résultat | Effort |
|---|---|---|---|
| **V1 — En ligne vite** | 0.4, 0.5, 0.6 · 1.1, 1.2, 1.3 · 3.2 · 4.1 · 6.1 · 8.1, 8.3, 8.4, 8.2 | Site actuel en ligne, propre, légal, formulaire réel, comptes sécurisés | 5 à 6 séances + contenus |
| **V1.x — Améliorations continues** | 2.1, 2.2 · 3.1, 3.3 à 3.6 · 5.1 · 7.1 à 7.4 | Design final, mode sombre, agenda, référencement ; chaque tâche part en ligne dès qu'elle est fusionnée | 8 à 10 séances + photos |
| **V2** | 10.1, 10.2, 10.3 | Lettre d'information, HelloAsso, galerie | 3 à 4 séances |
| **V3** | 11.1 à 11.9 | Espace adhérents et administration | 7 à 9 séances |

**Décisions nécessaires par jalon :** V1 → D1, D2, D4, D5, D11 · V1.x → D3, D10 · V2 → D6, D7, D8 · V3 → D9 et complément mineurs.

**Dépendances à respecter dans la V1 :** 1.3 avant toute mise en ligne ; 4.1 et 3.2 (polices locales) avant 8.1 ; 6.1 avant 8.2.
