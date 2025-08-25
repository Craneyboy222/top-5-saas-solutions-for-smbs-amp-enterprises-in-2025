import { logger } from '../utils/logger';

export class NotificationService {
  async sendNotification(userId: number, message: string): Promise<void> {
    try {
      // Simulate sending a notification
      logger.info(`Notification sent to user ${userId}: ${message}`);
    } catch (error) {
      logger.error('Error sending notification:', error);
      throw new Error('Notification sending failed');
    }
  }
}