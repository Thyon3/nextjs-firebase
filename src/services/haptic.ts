// Haptic utilities 
export class HapticService { 
  provideFeedback(pattern: string) { 
    console.log('Haptic feedback pattern:', pattern); 
  } 
} 
 
export const haptic = new HapticService(); 
