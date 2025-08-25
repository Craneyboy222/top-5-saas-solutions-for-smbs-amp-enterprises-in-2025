import { getUserById, updateUser } from '../services/user';
import { testUser } from '../test-utils/tests';
describe('User Unit Tests', () => {
  test('should get user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toEqual(expect.objectContaining({ id: 1 }));
  });
  test('should update user information', async () => {
    const updatedUser = await updateUser(1, { email: 'newemail@example.com' });
    expect(updatedUser.email).toBe('newemail@example.com');
  });
});