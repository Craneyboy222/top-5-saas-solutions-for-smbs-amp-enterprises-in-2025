import request from 'supertest';
import app from '../src/app';
import { describe, it, expect } from '@jest/globals';

// Integration tests for API endpoints interacting with the database

describe('Database Integration Tests', () => {
  it('should retrieve a list of SaaS solutions', async () => {
    const response = await request(app).get('/api/saas');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should add a new SaaS solution', async () => {
    const response = await request(app)
      .post('/api/saas')
      .send({
        name: 'New SaaS',
        description: 'A new SaaS solution',
        category: 'Productivity',
        enterprise: true,
        smb: false
      })
      .set('Authorization', 'Bearer admin-token');
    expect(response.status).toBe(201);
  });

  // More integration tests...
});