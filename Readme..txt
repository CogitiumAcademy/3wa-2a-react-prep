New project :
npm create vite@latest

Lancer le serveur : (scripts dans packages.json)

npm run dev : lance le serveur avec vite

npm run build : compile le code (et vérifie les types si tsc est inclus) puis génère la version optimisée pour la production (souvent dans un dossier dist/).

npm run preview : démarre un serveur local pour prévisualiser le résultat de npm run build dans des conditions proches de la production.

npm run lint : exécute un outil d'analyse statique (comme ESLint) pour repérer les erreurs de syntaxe, mauvaises pratiques ou règles non respectées.

npm run test : lance la suite de tests unitaires ou d'intégration (par exemple avec Vitest ou Jest).

npm run (sans nom de script) : affiche la liste exacte de tous les scripts configurés dans le package.json courant.

npm audit : analyse les dépendances du projet déclarées dans package.json et celles installées dans node_modules/package-lock.json

npm audit fix : idem avec tentative de corrections automatiques

npm audit fix --force : tente de corriger les vulnérabilités en autorisant npm à appliquer des mises à jour majeures, même si elles peuvent casser ton projet

npm outdated : voir les paquets obsolètes

npm install paquet@latest : mettre à jour un paquet

npm update : dernières versions autorisées par package.json

npx npm-check-updates -u
npm install                 : Pour ignorer les contraintes semver et mettre réellement tous les paquets vers leur dernière version