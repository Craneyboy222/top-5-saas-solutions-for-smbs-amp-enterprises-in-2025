import { exec } from 'child_process';

class MigrationService {
  public async runMigrations(): Promise<void> {
    return new Promise((resolve, reject) => {
      exec('npx sequelize-cli db:migrate', (error, stdout, stderr) => {
        if (error) {
          console.error('Migration error:', stderr);
          return reject(error);
        }
        console.log('Migration output:', stdout);
        resolve();
      });
    });
  }
}

export default new MigrationService();