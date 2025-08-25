import { Request } from 'express';

export const auditLog = (req: Request) => {
  console.log(`Audit - Method: ${req.method}, URL: ${req.url}, User: ${req.user ? req.user.id : 'Anonymous'}`);
  // Implementation to log this information to a database or logging service
};