/* Authentication types */

/**
 * Authentication tokens
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/**
 * JWT Payload
 */
export interface JWTPayload {
  userId: number;
  role: UserRole;
  exp: number;
}
