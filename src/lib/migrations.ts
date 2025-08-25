import { exec } from 'child_process';

export const runMigrations = async (): Promise<void> => {
  return new Promise((resolve, reject) => {
    exec('npx sequelize-cli db:migrate', (error, stdout, stderr) => {
      if (error) {
        console.error('Migration error:', stderr);
        return reject(error);
      }
      console.log('Migration success:', stdout);
      resolve();
    });
  });
};

export const undoMigrations = async (): Promise<void> => {
  return new Promise((resolve, reject) => {
    exec('npx sequelize-cli db:migrate:undo:all', (error, stdout, stderr) => {
      if (error) {
        console.error('Undo migration error:', stderr);
        return reject(error);
      }
      console.log('Undo migration success:', stdout);
      resolve();
    });
  });
};