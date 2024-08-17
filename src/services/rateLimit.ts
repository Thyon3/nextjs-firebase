// Rate limiting utilities
export class RateLimitService {
  private requests = new Map<string, number[]>();

  isAllowed(id: string, max: number = 100): boolean {
    const now = Date.now();
    const userRequests = this.requests.get(id) || [];
    const recent = userRequests.filter(time => now - time < 60000); // 1 minute
    
    if (recent.length < max) {
      recent.push(now);
      this.requests.set(id, recent);
      return true;
    }
    return false;
  }
}

export const rateLimit = new RateLimitService();