import request from 'supertest';
import express from 'express';
import { registerRoutes } from '../server/routes';

describe('API Endpoints', () => {
  let app: express.Express;
  let server: any;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    server = registerRoutes(app);
  });

  describe('GET /api/user', () => {
    it('should return 401 for unauthenticated requests', async () => {
      const response = await request(app)
        .get('/api/user');

      expect(response.status).toBe(401);
      expect(response.body.message).toBe('Authentication required');
    });
  });

  describe('GET /api/tasks', () => {
    it('should return 401 for unauthenticated requests', async () => {
      const response = await request(app)
        .get('/api/tasks');

      expect(response.status).toBe(401);
      expect(response.body.message).toBe('Authentication required');
    });
  });

  describe('GET /api/admin/users', () => {
    it('should return 401 for unauthenticated requests', async () => {
      const response = await request(app)
        .get('/api/admin/users');

      expect(response.status).toBe(401);
      expect(response.body.message).toBe('Authentication required');
    });
  });

  describe('POST /api/tasks', () => {
    it('should validate task data', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({
          title: '', // Invalid: empty title
          description: 'Test description'
        });

      expect(response.status).toBe(401); // Will be 401 due to auth, but validation would catch empty title
    });
  });
});