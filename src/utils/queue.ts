import Queue from 'bull';

const queue = new Queue('processing queue', { redis: { host: process.env.REDIS_HOST, port: Number(process.env.REDIS_PORT) } });

export const addJobToQueue = (data: any) => queue.add(data);

export const processQueue = (processor: Queue.ProcessCallbackFunction<any>) => queue.process(processor);