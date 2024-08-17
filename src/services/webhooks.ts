// Webhook utilities
export interface WebhookPayload {
  event: string;
  data: any;
  timestamp: number;
}

export class WebhookService {
  async trigger(event: string, data: any) {
    console.log('Webhook triggered:', { event, data, timestamp: Date.now() });
    return true;
  }
}

export const webhooks = new WebhookService();