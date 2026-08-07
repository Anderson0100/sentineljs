// Tipos base para o SentinelJS

export enum UserRole {
  ADMIN = 'ADMIN',
  ANALYST = 'ANALYST',
}

export enum AlertStatus {
  OPEN = 'OPEN',
  INVESTIGATING = 'INVESTIGATING',
  RESOLVED = 'RESOLVED',
}

export enum AlertSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export interface SecurityEventInput {
  type: string;
  username?: string;
  ip: string;
  timestamp: string;
  metadata?: Record<string, any>;
}
