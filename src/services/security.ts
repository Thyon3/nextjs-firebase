// Security utilities
export interface SecurityIssue {
  type: string;
  severity: string;
  title: string;
}

export class SecurityService {
  async scan(): Promise<SecurityIssue[]> {
    return [
      {
        type: 'vulnerability',
        severity: 'medium',
        title: 'Update dependencies'
      }
    ];
  }
}

export const security = new SecurityService();