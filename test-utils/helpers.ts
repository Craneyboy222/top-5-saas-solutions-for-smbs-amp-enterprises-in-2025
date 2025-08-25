import bcrypt from 'bcrypt';

// Helper functions for tests

export const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

export const validateJWT = (token) => {
  // Validate JSON Web Token
  // Logic to validate token
};