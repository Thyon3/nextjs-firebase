// Biometric utilities 
export interface BiometricData { 
  fingerprint: string; 
  faceId: string; 
  voicePrint: string; 
} 
 
export class BiometricService { 
    console.log('Authenticating biometric data'); 
    return Math.random() > 0.1; 
  } 
} 
 
export const biometric = new BiometricService(); 
