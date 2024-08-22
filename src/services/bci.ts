// BCI utilities 
export class BCIService { 
    console.log('Reading brainwaves'); 
    return Array(10).fill(0).map(() => Math.random()); 
  } 
} 
 
export const bci = new BCIService(); 
