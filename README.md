# Jaydee Kanban - API Node.js Sécurisée

## 1. Présentation et Contexte
L'entreprise Jaydee, spécialisée dans l'injection plastique, utilise l'application "Jaydee Kanban" pour gérer le suivi de sa production[cite: 1]. Ce projet contient l'API back-end de l'application, développée avec Node.js, Express et MongoDB[cite: 1]. 

Ce dépôt représente la version finalisée et sécurisée de l'API, optimisée pour une mise en production fiable (Intégration Continue, Conteneurisation Docker, Sécurisation HTTP et Tests automatisés), réalisée dans le cadre de la validation du Bloc 3 du Bachelor Concepteur Développeur d'Applications (CDA) à L'ISCOD.

## 2. Choix techniques et mesures de sécurité

### Stack Technique
*   **Serveur :** Node.js (v20 LTS) & Express (v5.1.0)[cite: 1, 6]
*   **Base de données :** MongoDB via l'ODM Mongoose (v8.19.2)[cite: 1, 6]
*   **Validation des données :** Zod pour une vérification stricte des schémas d'entrée[cite: 3, 6].
*   **Tests :** Vitest et Supertest, couplés à `mongodb-memory-server` pour des tests d'intégration isolés et fiables[cite: 1, 6].
*   **Déploiement :** Conteneurisation complète avec Docker et Docker Compose[cite: 1].

### Mesures de Sécurité Appliquées
Pour répondre aux exigences de production, plusieurs couches de sécurité ont été ajoutées :
*   **Protection contre la force brute :** Implémentation du middleware `express-rate-limit` (limité à 100 requêtes / 15 minutes) pour empêcher les abus et les attaques DoS sur l'API[cite: 1, 6].
*   **Sécurisation des en-têtes HTTP :** Déploiement de `helmet` pour bloquer les vulnérabilités courantes (XSS, Clickjacking, etc.)[cite: 1, 6].
*   **Authentification et Autorisation :** Utilisation de JSON Web Tokens (JWT) et hachage des mots de passe via `bcryptjs`[cite: 1, 6].
*   **Restriction CORS :** La configuration exige la définition stricte de la variable `CORS_ORIGIN` en production pour n'autoriser que l'interface front-end légitime[cite: 3, 8].

## 3. Installation et exécution

### Prérequis
*   Node.js (version 20+)
*   Docker et Docker Desktop (recommandé)[cite: 1]
*   Git

### Configuration
1. Cloner le dépôt.
2. Créer un fichier `.env` à la racine (voir modèle ci-dessous) :
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://mongo:27017/visiplus
JWT_SECRET=remplacer_par_une_cle_secrete_longue_de_plus_de_32_caracteres
JWT_EXPIRES_IN=7d
CORS_ORIGIN=[http://votre-domaine-frontend.com](http://votre-domaine-frontend.com)