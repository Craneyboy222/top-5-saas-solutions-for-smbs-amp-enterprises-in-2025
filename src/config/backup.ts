/* Backup configuration */
export const BACKUP_CONFIG = {
  interval: '24h', // Backup every 24 hours
  location: 's3://your-bucket-name/backups/', // S3 bucket for backups
  retentionPeriod: '30d', // Retain backups for 30 days
  encryption: true, // Enable encryption for backups
  notificationEmail: 'admin@example.com' // Email notifications for backup status
};