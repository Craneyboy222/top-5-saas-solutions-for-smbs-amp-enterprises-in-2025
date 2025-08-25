import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your_email@example.com',
    pass: 'your_email_password'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await transporter.sendMail({
        from: 'your_email@example.com',
        to,
        subject,
        text
      });
      logger.info(`Email sent to ${to}`);
    } catch (error) {
      logger.error('Error sending email:', error);
      throw new Error('Email sending failed');
    }
  }
}