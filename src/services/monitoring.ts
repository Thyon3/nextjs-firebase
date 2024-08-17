// Monitoring utilities
export interface Metric {
  name: string;
  value: number;
  timestamp: Date;
}

export class MonitoringService {
  recordMetric(name: string, value: number) {
    const metric: Metric = { name, value, timestamp: new Date() };
    console.log('Metric recorded:', metric);
  }
}

export const monitoring = new MonitoringService();