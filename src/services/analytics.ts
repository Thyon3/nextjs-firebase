// Analytics utilities
export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

class AnalyticsService {
  private events: AnalyticsEvent[] = [];

  track(event: string, properties?: Record<string, any>) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      properties,
      timestamp: Date.now()
    };
    this.events.push(analyticsEvent);
    console.log('Analytics Event:', analyticsEvent);
  }

  getEvents(): AnalyticsEvent[] {
    return this.events;
  }
}

export const analytics = new AnalyticsService();
