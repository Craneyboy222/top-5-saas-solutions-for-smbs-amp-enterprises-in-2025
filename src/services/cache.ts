import Redis from 'ioredis';

const redisClient = new Redis();

export const cacheMiddleware = (req, res, next) => {
  const key = `__express__${req.originalUrl}` || req.url;
  redisClient.get(key, (err, reply) => {
    if (reply) {
      res.send(JSON.parse(reply));
    } else {
      res.sendResponse = res.send;
      res.send = (body) => {
        redisClient.setex(key, 3600, JSON.stringify(body));
        res.sendResponse(body);
      }
      next();
    }
  });
};

export default redisClient;