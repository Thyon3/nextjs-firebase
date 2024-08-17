// AI service utilities
export interface AIResponse {
  text: string;
  confidence: number;
}

export class AIService {
  async generateText(prompt: string): Promise<AIResponse> {
    return {
      text: AI response to: ,
      confidence: 0.9
    };
  }
}

export const ai = new AIService();