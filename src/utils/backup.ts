import { exec } from 'child_process';
import { config } from 'dotenv';

config();

export const backupDatabase = () => {
  const dbName = process.env.DATABASE_NAME;
  const backupFile = `/path/to/backup/${dbName}-backup.sql`;
  const command = `pg_dump ${dbName} > ${backupFile}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Backup error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Backup stderr: ${stderr}`);
      return;
    }
    console.log(`Backup stdout: ${stdout}`);
    console.log('Database backup completed successfully.');
  });
};
