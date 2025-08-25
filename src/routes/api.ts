import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "Top 5 SaaS solutions for SMBs &amp; enterprises in 2025", description: "Modern Top 5 SaaS solutions for SMBs &amp; enterprises in 2025 app with enterprise quality.", quality: 'enterprise' });
});
export default api;
