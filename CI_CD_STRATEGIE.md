# Stratégie CI/CD - Jaydee Kanban

## 1. Objectifs de la CI/CD
La mise en place d'un pipeline d'Intégration Continue (CI) et de Déploiement Continu (CD) pour l'API Jaydee Kanban répond à trois objectifs majeurs :
*   **Automatisation :** Supprimer les tâches manuelles répétitives (installation, tests, build) pour faire gagner du temps à l'équipe de développement.
*   **Fiabilité et Qualité :** S'assurer qu'aucun code défectueux n'est fusionné sur la branche principale en exécutant automatiquement les tests Vitest à chaque modification.
*   **Déploiement fluide :** Garantir des mises en production rapides, régulières et reproductibles via l'utilisation d'images Docker.

## 2. Les déclencheurs du pipeline (Triggers)
Le pipeline s'activera automatiquement selon les événements suivants sur le dépôt Git :
*   **Pull Request (vers `main`) :** Déclenche uniquement la partie **CI** (Installation et Tests). Cela permet de valider la qualité du code avant qu'il ne soit intégré.
*   **Push sur la branche `main` (ou création d'une Release) :** Déclenche la **CI** complète suivie de la **CD**. Si les tests passent, l'application est "buildée" (création de l'image Docker) puis déployée sur le serveur de production.

## 3. Les étapes principales du pipeline
1.  **Checkout :** Le serveur CI/CD récupère la dernière version du code source.
2.  **Configuration (Setup) :** Installation de l'environnement Node.js (version 20)[cite: 1].
3.  **Installation :** Téléchargement des dépendances via la commande `npm install`[cite: 1].
4.  **Test :** Exécution de la suite de tests automatisés via `npm test`[cite: 1].
5.  **Build (CD) :** Création de l'image Docker de production[cite: 1].
6.  **Déploiement (CD) :** Connexion au serveur de production et redémarrage des conteneurs via Docker Compose avec la nouvelle image[cite: 1].

## 4. Extrait YAML simplifié (GitHub Actions)
Voici un exemple de configuration YAML (partie Intégration Continue) permettant d'automatiser l'installation et les tests sur les environnements virtuels GitHub[cite: 1, 33] :

```yaml
name: Node.js CI

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
    - name: Récupération du code
      uses: actions/checkout@v4
      
    - name: Configuration de Node.js 20
      uses: actions/setup-node@v4
      with:
        node-version: '20'
        
    - name: Installation des dépendances
      run: npm install
      
    - name: Exécution des tests automatisés
      run: npm test