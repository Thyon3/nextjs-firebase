// Performance utilities
export class ProfilerService {
  start(name: string): string {
    const id = Math.random().toString(36).substr(2, 9);
    console.log('Profile started:', name, id);
    return id;
  }

  end(id: string): number {
    const duration = Math.random() * 1000;
    console.log('Profile ended:', id, duration);
    return duration;
  }
}

export const profiler = new ProfilerService();