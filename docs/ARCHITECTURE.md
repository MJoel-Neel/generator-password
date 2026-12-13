
# Architecture technique — KeyForge

## 1. Vue d'ensemble

KeyForge adopte une architecture front-end modulaire.

Chaque fichier JavaScript possède une responsabilité précise. Les modules communiquent via des objets exposés dans `window`.

Aucun framework ni système de bundling n'est utilisé.

## 2. Organisation

### index.html

Point d'entrée de l'application.

Il définit :
- La structure de l'interface.
- Les éléments interactifs.
- Le chargement des feuilles CSS.
- Le chargement des modules JavaScript.

### css/

Contient les styles de l'application.

- `themes.css` : variables de couleurs et thèmes.
- `style.css` : styles principaux.
- `responsive.css` : adaptation aux écrans.

### js/

Contient la logique de l'application.

- `main.js` : orchestration des interactions.
- `generator.js` : génération cryptographique des mots de passe.
- `passphrase.js` : génération des phrases secrètes.
- `password-strength.js` : estimation de robustesse.
- `clipboard.js` : gestion du presse-papiers.
- `history.js` : historique temporaire.
- `settings.js` : thèmes et paramètres d'interface.

### data/

Contient les données locales utilisées par l'application.

- `wordlist.js` : vocabulaire des phrases secrètes.

### tests/

Contient les tests automatisés exécutés avec Node.js.

## 3. Flux de génération

1. L'utilisateur sélectionne un mode de génération.
2. Il définit les paramètres.
3. `main.js` récupère et transmet les options au module concerné.
4. Le module génère un résultat.
5. `main.js` actualise l'interface.
6. L'indicateur de robustesse est recalculé.
7. Le résultat est ajouté à l'historique temporaire.

## 4. Génération aléatoire

Le module `generator.js` utilise `crypto.getRandomValues()`.

Une méthode de rejet est utilisée pour éviter le biais introduit par une simple opération modulo.

Les caractères requis sont sélectionnés avant le remplissage du reste du mot de passe.

Le résultat final est mélangé afin de ne pas imposer de position fixe aux catégories.

## 5. Gestion des données

Les résultats et l'historique restent en mémoire.

Aucun mot de passe n'est enregistré dans :
- `localStorage`
- `sessionStorage`
- Une base de données
- Un serveur distant

## 6. Tests

Les tests utilisent le module `node:test`.

Ils couvrent notamment :
- La longueur des mots de passe.
- La sélection des catégories.
- Les validations.
- L'exclusion des caractères ambigus.
- La génération des phrases secrètes.
- L'estimation de robustesse.
