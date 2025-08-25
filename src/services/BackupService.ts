import { exec } from 'child_process';

class BackupService {
  public async backupDatabase(): Promise<void> {
    return new Promise((resolve, reject) => {
      exec('pg_dump -U postgres -F c mydatabase > backup.sql', (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', stderr);
          return reject(error);
        }
        console.log('Backup successful:', stdout);
        resolve();
      });
    });
  }
}

export default new BackupService();