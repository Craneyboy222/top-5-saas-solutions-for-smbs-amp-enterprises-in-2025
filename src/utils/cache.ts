import NodeCache from 'node-cache';

const cache = new NodeCache();

export const cacheGet = (key: string) => cache.get(key);

export const cacheSet = (key: string, value: any, ttl: number = 3600) => cache.set(key, value, ttl);

export const cacheDelete = (key: string) => cache.del(key);