# Espace adhérents et administration — Conception

**Date :** 2026-12-10 · **Statut :** validée le 2026-12-10 · **Projet :** site Scènes Arts
**Contexte :** site statique HTML/CSS/JS vanilla (`scenes-arts-site/`), passage prévu à Eleventy (Phase 2), hébergement OVH (D1), construit et déployé par GitHub Actions, HelloAsso (D6), Brevo (D7). Règles du projet : `scenes-arts-site/claude.md`.

## 1. Intention

L'association veut :
- que ses **adhérents** aient un compte pour **s'inscrire aux cours** et voir **certaines informations avant le public** ;
- que ses **responsables** puissent **ajouter les événements eux-mêmes** et **gérer les inscriptions**, sans toucher au code.

Les inscriptions arrivent par deux chemins : **HelloAsso** (paiement en ligne) et **hors HelloAsso** (gratuit, espèces, chèque). Le site doit donc tenir **sa propre liste d'inscrits** ; HelloAsso n'est qu'une des sources.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- **Saison d'adhésion : du 1er septembre au 31 août** (décision de l'utilisateur). Après le 31 août, sans réadhésion, le compte **reste ouvert** mais la personne **ne voit plus les informations réservées aux adhérents**.
- Comptes adhérents créés **uniquement par l'association** (décision de l'utilisateur) : invitation par e-mail, la personne choisit son mot de passe.
- Trois sortes d'inscription (décisions de l'utilisateur) :
  1. **Atelier à l'année, sélectif** : l'adhérent envoie une **demande**, l'association l'**accepte ou la refuse** ; nombre de places fixé par l'admin.
  2. **Stages datés** (ex. janvier), **ouverts à tout le monde, adhérent ou non** (décision de l'utilisateur) : inscription directe tant qu'il reste des places ; paiement HelloAsso ou en main propre ; liste d'attente quand c'est complet.
  3. **Cours de chant et d'éloquence, à la demande** : simple demande avec disponibilités ; l'intervenant recontacte.
- Espace admin : créer les comptes, publier les événements, gérer les inscriptions, marquer un paiement reçu en main propre, régler la visibilité « adhérents d'abord, public à partir du… ».
- Paiements HelloAsso enregistrés **automatiquement**.

**Non-objectifs (volontairement exclus)**
- Paiement sur le site lui-même (toujours via HelloAsso).
- Agenda de réservation de créneaux pour le chant et l'éloquence.
- Messagerie entre adhérents, forum, annuaire des membres.
- Création de compte libre par les visiteurs.

**Anti-objectifs (échec même si « ça marche »)**
- Un adhérent peut voir les données ou inscriptions d'un autre adhérent.
- Une clé secrète se retrouve dans le dépôt ou dans le navigateur.
- Le site public devient dépendant de JavaScript ou plus lent.
- Les responsables doivent recopier à la main les paiements HelloAsso.
- Les règles d'accessibilité (WCAG 2.2 AA) ne s'appliquent plus aux nouveaux espaces.

## 3. Contraintes

- Toutes les contraintes globales de la feuille de route (couleurs en variables, WCAG 2.2 AA, mobile d'abord, aucun secret dans le dépôt, validation côté serveur).
- Données personnelles hébergées **dans l'Union européenne**.
- Coût de départ : **0 €** ; l'association est gérée par des bénévoles, donc **rien à maintenir côté serveur**.
- Le **site public** continue de fonctionner sans JavaScript. Les espaces connectés (« Mon espace », « Admin ») peuvent exiger JavaScript ; sans JS ils affichent un message clair (`<noscript>`).

## 4. Approches envisagées

| Approche | Pour | Contre | Décision |
|---|---|---|---|
| **A. Supabase (comptes + base de données hébergés en UE) + site statique (OVH)** | Rien à maintenir ; invitation par e-mail native ; droits d'accès appliqués par la base elle-même ; gratuit au départ | Règles d'accès à écrire avec soin ; dépendance à un prestataire ; pause du projet gratuit après 7 jours sans activité ; espaces connectés en JS | ✅ **Choisie par l'utilisateur** |
| B. Serveur maison (Node.js + PostgreSQL) chez un hébergeur français | Contrôle total ; marche sans JS | Sécurité, mises à jour, sauvegardes et e-mails à la charge de bénévoles ; payant | Écartée |
| C. Logiciel associatif (AssoConnect) ou WordPress + extensions | Fonctions déjà faites | Refaire tout le site ; perte de l'accessibilité et des tests ; payant ; trois sortes d'inscription difficiles à reproduire | Écartée |

## 5. Architecture

```
Site OVH (Eleventy)                     Supabase (région UE)
├── pages publiques (statiques)  ◄────  lecture des événements publics à la construction
├── /espace/  (adhérent, JS)     ────►  Auth (comptes, invitations, mots de passe)
└── /admin/   (responsable, JS)  ────►  Base PostgreSQL + règles d'accès (RLS)
                                        Fonctions serveur (Edge Functions) :
HelloAsso ── notification ────────────►   • helloasso-notification
                                          • inviter-adherent
GitHub ◄── « reconstruire » ─────────────  • publier (déclenche la reconstruction)
Brevo ◄── e-mails (SMTP) ─────────────────  invitations, réponses aux demandes
```

- **Site public** : Eleventy lit, **au moment de la construction**, les événements publics depuis Supabase (remplace le fichier `evenements.json` de la Tâche 7.1, qui reste la forme du jeu de données). Pages, Agenda, `.ics` et JSON-LD restent statiques.
- **Reconstruction** : déclenchée (1) par le bouton « Publier » de l'admin, (2) **chaque nuit** par une tâche planifiée — ce qui rend publiques les informations dont la date « public à partir du » est atteinte **et** évite la mise en pause du projet Supabase gratuit.
- **Espaces connectés** : pages statiques + `supabase-js` (dans `js/espace.js` et `js/admin.js`) ; lecture/écriture directe dans la base, **limitée par les règles d'accès**.
- **E-mails** : SMTP Brevo branché sur Supabase Auth (invitations, mot de passe oublié) et sur les fonctions serveur (demande acceptée / refusée, place libérée).

## 6. Données

| Table | Champs principaux | Remarques |
|---|---|---|
| `profils` | `id` (= compte), `prenom`, `nom`, `email`, `telephone?`, `role` (`adherent` / `responsable`), `saison_adhesion` (ex. `2026-2027`), `cree_le` | Une ligne par compte. « Adhérent actif » = `saison_adhesion` couvre la date du jour (saison du 1er septembre au 31 août), calculé par une fonction SQL `est_adherent_actif()` utilisée par les règles d'accès |
| `evenements` | `id`, `slug`, `titre`, `type` (`atelier`, `stage`, `cours`, `soiree`, `spectacle`), `debut`, `fin`, `recurrence?`, `lieu`, `description`, `places?`, `mode_inscription` (`aucune`, `directe`, `candidature`, `demande`), `prix?`, `helloasso_url?`, `visible_adherents_le?`, `public_le?`, `publie` | `public_le` vide = réservé aux adhérents |
| `inscriptions` | `id`, `evenement_id`, `profil_id?`, `prenom`, `nom`, `email`, `telephone?`, `paye_par_email?`, `statut`, `paiement` (`helloasso`, `main_propre`, `gratuit`), `message?`, `disponibilites?`, `helloasso_commande_id?` (unique), `cree_le`, `traite_par?`, `traite_le?` | Une ligne **par participant**. `profil_id` vide = participant sans compte (stage ouvert au public). Une seule inscription active par e-mail et par événement |
| `paiements_a_rattacher` | commande HelloAsso qui ne correspond à aucun événement ni formulaire connu | Un responsable la traite à la main |

**Statuts d'inscription :**
- candidature (atelier) : `demande` → `acceptee` ou `refusee` ;
- directe (stage) : `en_attente_paiement` → `confirmee` ; `liste_attente` quand complet ; `annulee` ;
- demande (chant, éloquence) : `demande` → `traitee`.

Un stage complet n'accepte plus de `confirmee` : la vérification du nombre de places se fait **dans la base** (fonction ou contrainte), pas seulement dans la page, pour qu'il n'y ait jamais plus d'inscrits que de places, même si deux personnes cliquent en même temps.

## 7. Droits d'accès (appliqués par la base, RLS)

| Données | Visiteur | Adhérent | Responsable |
|---|---|---|---|
| Événements publiés avec `public_le` atteint | lire | lire | tout |
| Événements avec `visible_adherents_le` atteint | — | lire **si adhérent actif** | tout |
| Son profil | — | lire ; modifier téléphone | tout |
| Ses inscriptions | — | lire ; créer ; annuler les siennes | tout |
| S'inscrire à un stage sans compte | via la fonction `inscription-publique` | — (ou depuis son espace) | tout |
| Inscriptions des autres, profils des autres | — | **jamais** | tout |
| Créer un compte | — | — | via `inviter-adherent` |

- Création de compte libre **désactivée** dans Supabase.
- Clé publique (`anon`) dans le site : sans danger grâce aux règles d'accès. Clé secrète (`service_role`) **uniquement** dans les secrets des fonctions serveur.
- Comptes responsables : **double vérification (TOTP) obligatoire**.
- Politique de sécurité du contenu (CSP) stricte : la session est gardée dans le navigateur, une faille XSS serait grave.

## 8. Parcours clés

1. **Adhésion HelloAsso** → notification → `helloasso-notification` **vérifie la commande auprès de l'API HelloAsso** (on ne fait pas confiance au contenu reçu) → crée le profil et envoie l'invitation ; si le compte existe, met à jour la saison.
2. **Adhésion en main propre** → responsable : « Ajouter un adhérent » → `inviter-adherent` → invitation.
3. **Atelier** : adhérent « Demander à rejoindre » (+ message) → responsable Accepter / Refuser → e-mail à l'adhérent. Accepter est impossible quand les places sont pleines.
4. **Stage (ouvert à tous)** :
   - **Payé sur HelloAsso** : chaque participant de la commande (HelloAsso donne le nom de chaque participant) devient une ligne `inscriptions` ; si son e-mail correspond à un compte, l'inscription y est rattachée, sinon elle reste sans compte. Une commande peut donc couvrir **plusieurs personnes** (un parent pour son enfant, deux places).
   - **En main propre, sans compte** : formulaire public sur la page du stage → fonction `inscription-publique` (validation serveur, champ piège anti-spam, limite de fréquence) → e-mail de **confirmation par lien** (évite les fausses inscriptions) → `en_attente_paiement`.
   - **Adhérent connecté** : un clic depuis « Mon espace », coordonnées déjà remplies.
   - Puis `en_attente_paiement` jusqu'au clic « Paiement reçu » (règle des 7 jours, §13). Complet → liste d'attente ; une annulation prévient la première personne en attente par e-mail.
5. **Chant / éloquence** : « Demander un cours » (+ disponibilités) → e-mail à l'intervenant → il marque la demande `traitee`.
6. **Publication** : responsable crée l'événement, règle `visible_adherents_le` et `public_le`, clique « Publier » → reconstruction du site.

## 9. RGPD

- Supabase en région UE, contrat de traitement (DPA) signé ; Brevo (France) pour les e-mails.
- Données minimales (nom, e-mail, téléphone facultatif, inscriptions).
- « Mon espace » : **télécharger mes données** et **demander la suppression** du compte.
- Durée de conservation : compte supprimé **3 ans après la dernière adhésion** (tâche planifiée) ; inscriptions anonymisées après la même durée.
- Registre des traitements et politique de confidentialité (Tâche 4.1) mis à jour.

## 10. Qualité et tests

- Les nouvelles pages entrent dans `PAGES` : axe (WCAG 2.2 AA), 320 px, clavier.
- **Tests des droits d'accès** : base Supabase locale (Supabase CLI, Docker) dans la CI GitHub ; pour chaque ligne du tableau §7, un test qui prouve l'accès autorisé **et** un test qui prouve le refus.
- Tests des fonctions serveur avec notifications HelloAsso d'exemple (dont une commande falsifiée → rejetée).
- Tests Playwright des parcours §8 contre la base locale.

## 11. Place dans la feuille de route

Nouvelle **Phase 11 — Espace adhérents et administration (V3)**, après la mise en ligne (Phase 8) et l'intégration HelloAsso (10.2). Elle remplace l'édition manuelle de `evenements.json` (Tâche 7.1) par l'admin.

## 12. Laissé au constructeur

- Structure exacte des pages `/espace/` et `/admin/` (dans le respect de la direction artistique, Tâche 3.1).
- Noms SQL exacts, index, fonctions de vérification des places.
- Bibliothèque de tests des règles d'accès (pgTAP ou tests JS contre la base locale).
- Mécanisme de la reconstruction nocturne (workflow planifié GitHub Actions).

## 13. Décisions prises par Claude (à vérifier par l'association)

- Lien HelloAsso → une inscription par participant ; rattachement à un compte par **e-mail du participant** ; les commandes inconnues vont dans « paiements à rattacher ».
- **Demande pour l'atelier à l'année** : possible pour tout titulaire d'un compte, même si son adhésion est échue (on postule souvent avant de réadhérer) ; le responsable vérifie l'adhésion en acceptant.
- **Pas de délai de grâce** après le 31 août (choix de l'utilisateur) : l'accès aux informations réservées s'arrête le 1er septembre jusqu'à la réadhésion.
- Reconstruction **nocturne** du site public.
- Double vérification **obligatoire** pour les responsables.
- Conservation **3 ans** après la dernière adhésion.
- Liste d'attente **seulement** pour les stages (pas pour l'atelier, qui fonctionne par demande).
- **Places des stages** : la base du site fait foi. Le formulaire HelloAsso du stage est réglé sur le même nombre de places. Si un paiement HelloAsso arrive pour un stage déjà complet, l'inscription passe en `liste_attente` et les responsables reçoivent une alerte (remboursement éventuel fait à la main dans HelloAsso).
- **Places réservées sans paiement** : une inscription `en_attente_paiement` **compte dans les places** pendant **7 jours** ; passé ce délai sans « Paiement reçu », elle passe en `annulee` (tâche planifiée nocturne) et la première personne en liste d'attente est prévenue par e-mail. Le responsable peut prolonger le délai.
- **Liste d'attente** : quand une place se libère, la première personne passe automatiquement en `en_attente_paiement` (même délai de 7 jours) et reçoit un e-mail.
- **Intervenants (chant, éloquence)** : pas de compte. Chaque événement de type `cours` a un champ `contact_intervenant` (e-mail) ; la demande lui est envoyée par e-mail ; un responsable la marque `traitee`.
- **Dépendance** : la phase suppose la migration Eleventy (Phase 2, décision D3) **terminée**.
- **Double vérification des responsables** : au moins **deux responsables** ; si l'un perd son téléphone, un autre réinitialise sa double vérification depuis la console Supabase (procédure écrite dans `docs/guide-admin.md`).
- **Demande de suppression de compte** : va dans une file « Demandes RGPD » de l'admin ; un responsable la confirme **sous 30 jours** (délai légal : un mois). Les traces de paiement exigées par la comptabilité sont **anonymisées**, pas supprimées.

## 14. Complément : participants mineurs (ajouté le 2026-12-10 — **à valider par l'association**)

Les stages étant ouverts à tous, des mineurs peuvent être inscrits (souvent par un parent, éventuellement dans une commande HelloAsso de plusieurs places). Proposition de Claude :

- `inscriptions` gagne `date_naissance`, `responsable_legal_nom`, `responsable_legal_email`, `responsable_legal_telephone` et `autorisation_image` (booléen, `false` par défaut, avec la date de l'accord).
- Participant de **moins de 18 ans** le jour du stage → les champs du responsable légal sont **obligatoires** (contrôle dans la base) ; tous les e-mails le concernant partent au responsable légal.
- **Droit à l'image** : case séparée, **décochée par défaut**, pour photographier et publier ; sans elle, l'enfant n'apparaît ni dans la galerie (Tâche 10.3) ni sur les réseaux de l'association.
- Pas de compte adhérent pour un mineur de moins de 15 ans : c'est le compte du responsable légal qui porte ses inscriptions (âge du consentement numérique en France).
- Données d'un mineur supprimées ou anonymisées **1 an après le stage** si aucun lien d'adhésion.
- Politique de confidentialité : paragraphe dédié aux mineurs.

## 15. Complément : sauvegardes et environnements (ajouté le 2026-12-10)

- Deux projets Supabase : **essai** (aperçus des Pull Requests, tests) et **production**.
- Sauvegarde **hebdomadaire chiffrée** de la production, conservée 12 semaines ; **restauration testée** une fois par an.
