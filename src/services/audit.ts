// Audit logging utilities
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  timestamp: Date;
}

export class AuditService {
  private logs: AuditLog[] = [];

  log(userId: string, action: string, resource: string) {
    const log: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      action,
      resource,
      timestamp: new Date()
    };
    this.logs.push(log);
    console.log('Audit Log:', log);
  }

  getLogs(): AuditLog[] {
    return this.logs;
  }
}

export const audit = new AuditService();