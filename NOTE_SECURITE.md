# Note de Sécurité - Jaydee Kanban

Ce document synthétise l'analyse des vulnérabilités de l'API et détaille les contre-mesures techniques appliquées avant la mise en production.

## 1. Risques techniques identifiés

Lors de l'analyse de l'existant, deux risques majeurs ont été isolés :

*   **Risque 1 : Attaques par force brute et Déni de Service (DoS).** L'API expose des routes sensibles, notamment l'authentification (`POST /api/auth/login`). Sans limitation, un attaquant pourrait multiplier les requêtes automatisées pour deviner les mots de passe des utilisateurs ou surcharger le serveur jusqu'à le rendre indisponible.
*   **Risque 2 : Exploitation via les en-têtes HTTP (XSS, Clickjacking).** Express ne sécurise pas nativement les en-têtes HTTP de ses réponses. Un attaquant pourrait exploiter l'absence de ces protections pour mener des attaques de type Cross-Site Scripting (XSS) ou "renifler" les types MIME pour piéger le navigateur client.

## 2. Mesures de sécurité implémentées

Pour mitiger ces vulnérabilités, deux middlewares ont été intégrés dans la configuration principale du serveur (`src/app.ts`) :

*   **`express-rate-limit` :** Ce middleware limite le nombre de requêtes autorisées pour une même adresse IP. Il a été configuré pour n'autoriser que 100 requêtes toutes les 15 minutes sur le préfixe `/api`. Cela bloque efficacement les attaques par force brute et réduit fortement l'impact d'une attaque DoS ciblée.
*   **`helmet` :** Ce middleware a été activé de manière globale. Il configure automatiquement une quinzaine d'en-têtes HTTP de sécurité (comme `Strict-Transport-Security`, `X-Content-Type-Options`, et `X-Frame-Options`) empêchant ainsi les attaques de type XSS ou Clickjacking.

*Note : La vérification de la protection des routes privées par JWT a été validée via les tests d'intégration automatisés (retour d'une erreur HTTP 401 en l'absence de token valide).*

## 3. Limites des mesures actuelles

Bien que ces mesures améliorent drastiquement la sécurité, elles présentent certaines limites architecturales :

*   **Limite du Rate Limiting en mémoire :** Actuellement, `express-rate-limit` stocke le compteur d'IP dans la mémoire RAM du processus Node.js. Si l'application doit "scaler" (être déployée sur plusieurs conteneurs derrière un répartiteur de charge), chaque instance aura son propre compteur. La solution serait d'utiliser un store externe comme **Redis**.
*   **Protection réseau manquante (WAF) :** `helmet`. Il ne remplace pas l'utilisation d'un Web Application Firewall ou d'un reverse-proxy configuré pour bloquer le trafic malveillant en amont du conteneur Node.js.