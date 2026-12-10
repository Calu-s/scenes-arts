
# Projet : Site web associatif

## Objectif
Créer un site associatif moderne, responsive,
accessible et facile à maintenir.

## Technologies
- HTML5 sémantique
- CSS3
- JavaScript vanilla
- Backend et base de données à définir

## Couleurs (css/style.css, variables dans :root)
Ne jamais coder une couleur en dur : utiliser la variable.
- --blanc : #ffffff
- --noir : #111111
- --rouge : #c8102e (couleur principale, liens, accents)
- --rouge-fonce : #9e0c24 (survol des boutons, rideaux)
- --gris-clair : #e6e6e6 (séparateurs, bordures)
- --gris : #555555 (texte secondaire)
- --fond-carte : #f6f6f6 (fond des cartes)
- Nuances sur fond noir : --noir-profond #000000, --gris-sur-noir #dddddd,
  --gris-attenue #cccccc, --gris-ferme #aaaaaa, --separateur-sombre #333333,
  --survol-sombre rgba(255, 255, 255, .08), --ombre rgba(0, 0, 0, .5)
- Vérification automatique : `npm run lint:couleurs`

## Règles de développement
- Code propre, lisible et commenté si nécessaire.
- Ne pas dupliquer du code inutilement.
- Respecter la structure existante.
- Ne pas supprimer de fonctionnalités sans autorisation.
- Vérifier le fonctionnement après chaque modification.
- Prioriser la compatibilité mobile.
- Respecter les bonnes pratiques d'accessibilité.

## Sécurité
- Ne jamais exposer de mots de passe ou clés secrètes.
- Valider les données côté serveur.
- Protéger les formulaires.
- Ne jamais faire confiance aux données envoyées par le navigateur.

## Méthode de travail
1. Analyser avant de modifier.
2. Expliquer les changements proposés.
3. Éviter les modifications inutiles.
4. Tester les fonctionnalités.
5. Signaler les problèmes non résolus.
6. Demander confirmation avant les changements
   importants de structure ou de sécurité.
