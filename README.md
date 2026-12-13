
# KeyForge — Générateur de mots de passe

KeyForge est une application web permettant de générer des mots de passe sécurisés et des phrases secrètes personnalisées directement depuis le navigateur.

Le projet repose sur HTML, CSS et JavaScript natifs. Il ne nécessite aucun backend, aucune base de données et aucune dépendance externe à l'exécution.

## Fonctionnalités

### Génération de mots de passe
- Longueur personnalisable de 4 à 128 caractères.
- Lettres minuscules et majuscules.
- Chiffres et symboles.
- Exclusion des caractères ambigus.
- Possibilité d'exiger au moins un caractère de chaque catégorie sélectionnée.
- Génération de plusieurs résultats en une seule opération.

### Phrases secrètes
- Assemblage de plusieurs mots issus d'une liste locale.
- Nombre de mots personnalisable.
- Séparateur configurable.
- Option d'ajout d'un nombre aléatoire.

### Expérience utilisateur
- Interface responsive.
- Thème sombre et thème clair.
- Indicateur estimatif de robustesse.
- Copie dans le presse-papiers.
- Historique temporaire des résultats.
- Masquage des valeurs dans l'historique.

### Confidentialité
- Génération directement dans le navigateur.
- Utilisation de l'API Web Crypto.
- Aucun envoi de mot de passe vers un serveur.
- Aucun stockage persistant des mots de passe.
- Historique conservé uniquement en mémoire pendant la session.

## Technologies

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| CSS3 | Interface et responsive design |
| JavaScript | Logique et interactions |
| Web Crypto API | Génération aléatoire cryptographique |
| Node.js | Exécution des tests automatisés |

## Installation

Aucune installation de dépendance n'est nécessaire pour utiliser l'application.

1. Clonez le dépôt :

```bash
git clone https://github.com/MJoel-Neel/generator-password.git
```

2. Ouvrez le dossier :

```bash
cd generator-password
```

3. Lancez `index.html` dans un navigateur moderne.

Pour un environnement de développement local, vous pouvez également utiliser un serveur HTTP local, par exemple l'extension Live Server de VS Code.

## Tests

Le projet utilise le moteur de test natif de Node.js.

Version recommandée : Node.js 20 ou supérieure.

Exécutez :

```bash
npm test
```

## Structure du projet

```text
generator-password/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── themes.css
├── js/
│   ├── main.js
│   ├── generator.js
│   ├── passphrase.js
│   ├── password-strength.js
│   ├── clipboard.js
│   ├── history.js
│   └── settings.js
├── data/
│   └── wordlist.js
├── assets/
│   └── favicon.svg
├── tests/
│   ├── generator.test.js
│   └── validation.test.js
├── docs/
│   ├── GUIDE_UTILISATION.md
│   ├── DESCRIPTION_PROJET.md
│   └── ARCHITECTURE.md
├── package.json
└── README.md
```

## Limites connues

- L'indicateur de robustesse est une estimation pédagogique et ne constitue pas un audit cryptographique.
- La liste de mots des phrases secrètes est locale et de taille limitée.
- L'historique est temporaire et disparaît au rechargement de la page.
- La génération dépend de la disponibilité de l'API Web Crypto du navigateur.

## Confidentialité et sécurité

KeyForge ne transmet pas les mots de passe générés à un serveur. Les résultats restent dans la mémoire de la page et ne sont pas enregistrés dans `localStorage` ou `sessionStorage`.

La sécurité d'un mot de passe dépend également de son utilisation, de son stockage et des pratiques de sécurité du service auquel il est destiné.

## Licence

Ce projet est un projet personnel à vocation pédagogique.
