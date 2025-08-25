import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

export const logger = morgan('combined', {
  stream: {
    write: (message: string) => {
      console.log(message.trim());
    },
  },
});