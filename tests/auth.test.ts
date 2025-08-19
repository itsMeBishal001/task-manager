import request from 'supertest';
import express from 'express';
import { setupAuth } from '../server/auth';

describe('Authentication', () => {
  let app: express.Express;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    setupAuth(app);
  });

  describe('POST /api/register', () => {
    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/register')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Validation failed');
    });

    it('should validate email format', async () => {
      const response = await request(app)
        .post('/api/register')
        .send({
          username: 'testuser',
          email: 'invalid-email',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toContainEqual(
        expect.objectContaining({
          field: 'email',
          message: 'Invalid email format'
        })
      );
    });

    it('should validate password length', async () => {
      const response = await request(app)
        .post('/api/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: '123'
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toContainEqual(
        expect.objectContaining({
          field: 'password',
          message: 'Password must be at least 6 characters'
        })
      );
    });
  });

  describe('POST /api/login', () => {
    it('should validate email format', async () => {
      const response = await request(app)
        .post('/api/login')
        .send({
          email: 'invalid-email',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Validation failed');
    });
  });
});