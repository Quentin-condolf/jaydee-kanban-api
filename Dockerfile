# 1. Utiliser l'image Node.js version 20 (version LTS allégée) recommandée
FROM node:20-alpine

# 2. Définir le répertoire de travail dans le conteneur
WORKDIR /app

# 3. Copier les fichiers de dépendances (package.json et package-lock.json)
COPY package*.json ./

# 4. Installer les dépendances
RUN npm install

# 5. Copier tout le reste du code source
COPY . .

# 6. Compiler le code TypeScript en JavaScript (génère le dossier dist/)
RUN npm run build

# 7. Exposer le port par défaut de l'application
EXPOSE 3000

# 8. Commande de démarrage en production
CMD ["npm", "start"]