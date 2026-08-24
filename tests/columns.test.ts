import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { Column } from '../src/models/Column.js';
import { createTestUser, getAuthToken, createTestColumn } from './helpers.js';
import './setup.js'; // Initialise et nettoie la base de données en mémoire

const app = createApp();

describe('Routes API : Gestion des colonnes (/api/columns)', () => {
  let authToken: string;

  // Avant chaque test, on génère un utilisateur de test et son token d'authentification
  beforeEach(async () => {
    const user = await createTestUser();
    authToken = getAuthToken(user);
  });

  describe('POST /api/columns', () => {
    it('devrait créer une nouvelle colonne, retourner un code 201 et sauvegarder en base', async () => {
      // 1. Requête POST avec le token d'authentification
      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'À faire' });

      // 2. Vérification du code HTTP
      expect(response.status).toBe(201);

      // 3. Vérification de la structure de la réponse JSON
      expect(response.body).toHaveProperty('message', 'Column created successfully');
      expect(response.body.data).toHaveProperty('name', 'À faire');
      expect(response.body.data).toHaveProperty('_id');

      // 4. Vérification de la persistance en base de données
      const columnInDb = await Column.findById(response.body.data._id);
      expect(columnInDb).not.toBeNull();
      expect(columnInDb?.name).toBe('À faire');
    });

    it('devrait refuser la création sans authentification et retourner un code 401', async () => {
      const response = await request(app)
        .post('/api/columns')
        .send({ name: 'En cours' });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error', 'No token provided');
    });
  });

  describe('GET /api/columns', () => {
    it('devrait lister toutes les colonnes et retourner un code 200', async () => {
      // Préparation : ajout de données fictives en base
      await createTestColumn('Col 1', 0);
      await createTestColumn('Col 2', 1);

      // Requête GET avec le token
      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${authToken}`);

      // Vérification du code HTTP et du contenu JSON
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.data[0]).toHaveProperty('name', 'Col 1');
      expect(response.body.data[1]).toHaveProperty('name', 'Col 2');
    });

    it('devrait refuser la lecture sans authentification et retourner un code 401', async () => {
      const response = await request(app).get('/api/columns');

      expect(response.status).toBe(401);
    });
  });
});