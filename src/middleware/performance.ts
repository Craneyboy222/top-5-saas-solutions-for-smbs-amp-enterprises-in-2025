import express from 'express';
import responseTime from 'response-time';
import compression from 'compression';

const app = express();

// Use response-time middleware to measure request durations
app.use(responseTime((req, res, time) => {
  console.log(`Response time for ${req.method} ${req.url}: ${time}ms`);
}));

// Use compression middleware to gzip responses
app.use(compression());

export default app;