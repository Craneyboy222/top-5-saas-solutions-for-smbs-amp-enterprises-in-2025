import request from 'supertest';
import app from '../app';
describe('API Unit Tests', () => {
  test('GET /api/saas should return list of SaaS solutions', async () => {
    const response = await request(app).get('/api/saas');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
  test('POST /api/saas should add a new SaaS solution', async () => {
    const newSaaS = { name: 'Test SaaS', description: 'Description', category: 'Category' };
    const response = await request(app).post('/api/saas').send(newSaaS);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});