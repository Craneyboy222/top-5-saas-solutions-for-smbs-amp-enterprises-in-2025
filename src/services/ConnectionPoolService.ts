import { Pool } from 'pg';
import { config } from '../config';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: config.databaseUrl,
      ssl: config.databaseSsl,
      max: 20, // maximum number of clients in the pool
      idleTimeoutMillis: 30000, // close idle clients after 30 seconds
      connectionTimeoutMillis: 2000 // return an error after 2 seconds if connection could not be established
    });
  }

  public getPool(): Pool {
    return this.pool;
  }
}

export default new ConnectionPoolService();