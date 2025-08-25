import { login, logout, register } from '../services/auth';
import { testUser } from '../test-utils/tests';
describe('Authentication Unit Tests', () => {
  test('should register a new user', async () => {
    const result = await register(testUser);
    expect(result).toEqual(expect.objectContaining({ username: testUser.username }));
  });
  test('should login an existing user', async () => {
    const result = await login(testUser.username, testUser.password);
    expect(result).toHaveProperty('token');
  });
  test('should logout a user', async () => {
    const result = await logout();
    expect(result).toBeTruthy();
  });
});