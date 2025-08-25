export interface SecurityEvent {
  type: string;
  message: string;
  user?: number;
  timestamp: Date;
}