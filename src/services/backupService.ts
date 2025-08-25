import schedule from 'node-schedule';

// Backup service for automated scheduling
export const backupService = {
  scheduleBackup: () => {
    // Schedule a backup job every day at 2 AM
    schedule.scheduleJob('0 2 * * *', () => {
      console.log('Running scheduled backup...');
      // Logic for backing up database
      // ...
    });
  }
};

backupService.scheduleBackup();