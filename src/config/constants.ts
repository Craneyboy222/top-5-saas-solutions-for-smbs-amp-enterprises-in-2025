/* Constants configuration */
export const APP_NAME = 'Enterprise SaaS Platform';
export const API_VERSION = 'v1';
export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
export const JWT_EXPIRATION = '1h';
export const SALT_ROUNDS = 10;
export const PAGINATION_LIMIT = 10;
export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr'];
export const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP'];