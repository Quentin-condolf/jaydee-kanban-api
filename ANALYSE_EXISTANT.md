# Analyse de l'existant - Projet Jaydee Kanban

## 1. Structure technique et éléments clés

L'application repose sur une architecture modulaire standard Node.js et Express[cite: 3, 6]. 

**Fichiers et dossiers clés :**
* `src/main.ts` et `src/server.ts` : Points d'entrée de l'application gérant l'instanciation et le démarrage du serveur[cite: 3, 24, 25].
* `src/app.ts` : Configuration de l'application Express et de ses middlewares de base[cite: 3, 23].
* `src/config/env.ts` : Validation stricte des variables d'environnement au démarrage via la librairie Zod[cite: 3, 8].
* `src/routes/` et `src/controllers/` : Séparation logique entre la définition des points d'accès (API endpoints) et la logique métier[cite: 3].

**Dépendances principales :**
* **Framework et BDD :** Express (v5.1.0) pour le routage et Mongoose (v8.19.2) pour l'interaction avec MongoDB[cite: 6].
* **Sécurité et Validation :** Zod pour la validation des schémas de données, `bcryptjs` pour le hachage des mots de passe, et `jsonwebtoken` pour l'authentification[cite: 6, 8, 19].
* **Outils de développement :** Vitest et Supertest pour les tests automatisés, avec `mongodb-memory-server` pour mocker la base de données[cite: 6, 26].

**Variables d'environnement :**
L'application requiert la configuration de plusieurs variables pour fonctionner : `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, et `CORS_ORIGIN`[cite: 3, 8].

## 2. Risques et anomalies constatés

L'analyse du code source révèle plusieurs points de vulnérabilité à traiter avant tout déploiement en production :

1.  **Configuration CORS permissive :** La documentation suggère d'utiliser `CORS_ORIGIN=*` dans le fichier `.env`[cite: 3]. Cette configuration par défaut autorise n'importe quel domaine externe à interroger l'API, ce qui représente une faille de sécurité majeure.
2.  **Absence de protection active des en-têtes et des requêtes :** Bien que les paquets de sécurité `helmet` et `express-rate-limit` soient installés dans les dépendances du projet[cite: 6], ils ne sont pas activés dans la configuration principale du serveur (`src/app.ts`)[cite: 23]. L'API est donc exposée aux attaques par force brute et à l'exploitation d'en-têtes HTTP vulnérables.
3.  **Couverture de tests incomplète :** Le fichier de test pour les colonnes (`tests/columns.test.ts`) est actuellement vide, ce qui signifie que les routes de création et de lecture des colonnes ne sont pas vérifiées automatiquement[cite: 29].

## 3. Priorités avant mise en production

Afin de garantir un déploiement sécurisé et fiable, les actions suivantes sont prioritaires :

*   **Finaliser les tests d'intégration :** Rédiger les tests manquants (GET et POST `/api/columns`) avec Vitest et Supertest pour assurer la testabilité et la non-régression de l'API[cite: 1, 2].
*   **Activer les mesures de sécurité :** Implémenter et activer `helmet` (pour sécuriser les en-têtes HTTP) et `express-rate-limit` (pour prévenir les abus) dans le fichier `src/app.ts`[cite: 1, 2].
*   **Sécuriser l'environnement :** Restreindre la variable d'environnement `CORS_ORIGIN` au domaine strict de l'application cliente front-end.
*   **Conteneurisation :** Créer un `Dockerfile` optimisé pour figer l'environnement d'exécution de production et garantir la reproductibilité du déploiement[cite: 1].