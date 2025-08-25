import Redis from 'ioredis';

const redis = new Redis();

// Cache service with Redis integration
export const cacheService = {
  set: async (key: string, value: any, ttl: number) => {
    try {
      await redis.set(key, JSON.stringify(value), 'EX', ttl);
      console.log(`Cache set for key: ${key}`);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  },
  get: async (key: string) => {
    try {
      const data = await redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
};