import request from 'supertest';
import app from '../app';
describe('User Integration Tests', () => {
  test('should get user details after registration', async () => {
    const user = { username: 'integrationUser', password: 'password', email: 'integration@example.com' };
    await request(app).post('/api/auth/register').send(user);
    const loginResponse = await request(app).post('/api/auth/login').send({ username: user.username, password: user.password });
    const token = loginResponse.body.token;
    const userResponse = await request(app).get('/api/users/me').set('Authorization', `Bearer ${token}`);
    expect(userResponse.status).toBe(200);
    expect(userResponse.body).toHaveProperty('username', user.username);
  });
});