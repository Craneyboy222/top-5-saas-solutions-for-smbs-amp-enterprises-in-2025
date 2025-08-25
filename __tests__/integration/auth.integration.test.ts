import request from 'supertest';
import app from '../app';
describe('Authentication Integration Tests', () => {
  test('should register and login a user', async () => {
    const user = { username: 'testuser', password: 'testpassword', email: 'test@example.com' };
    await request(app).post('/api/auth/register').send(user);
    const response = await request(app).post('/api/auth/login').send({ username: user.username, password: user.password });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});