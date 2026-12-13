
# Description du projet — KeyForge

## Contexte

La création de mots de passe suffisamment robustes constitue une pratique essentielle pour protéger les comptes et les données personnelles.

KeyForge répond à ce besoin en proposant un outil simple, accessible et utilisable directement depuis un navigateur web.

## Objectifs

- Générer des mots de passe personnalisables.
- Proposer une alternative sous forme de phrases secrètes.
- Utiliser une source aléatoire cryptographiquement sécurisée.
- Fournir une interface simple et responsive.
- Limiter l'exposition des mots de passe générés.
- Développer une application sans backend ni dépendances externes.

## Public cible

L'application s'adresse aux utilisateurs souhaitant créer rapidement des mots de passe personnalisés sans devoir installer de logiciel.

## Choix techniques

### HTML5

Structure sémantique de l'application et organisation des différents composants.

### CSS3

Gestion du design, des thèmes, des animations légères et de l'adaptation aux différentes tailles d'écran.

### JavaScript

Gestion de la génération, de la validation des paramètres, des interactions et de l'affichage dynamique.

### Web Crypto API

Utilisation de `crypto.getRandomValues()` pour obtenir des valeurs aléatoires adaptées à la génération de mots de passe.

### Node.js Test Runner

Exécution de tests automatisés sur les fonctions principales.

## Sécurité et confidentialité

L'application réalise les opérations directement dans le navigateur.

Aucun compte utilisateur n'est nécessaire. Aucun backend ne reçoit les résultats générés.

L'historique est temporaire et n'est pas sauvegardé dans le stockage persistant du navigateur.

## Évolutions possibles

- Personnalisation avancée des caractères autorisés.
- Liste de mots plus complète pour les phrases secrètes.
- Export des paramètres de génération.
- Tests automatisés supplémentaires.
- Amélioration de l'accessibilité.
- Internationalisation de l'interface.
