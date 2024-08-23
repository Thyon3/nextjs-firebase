// Digital twin utilities 
export class DigitalTwinService { 
  createTwin(objectId: string): string { 
    const twinId = objectId + '_twin_' + Math.random().toString(36).substr(2, 9); 
    console.log('Digital twin created:', twinId); 
    return twinId; 
  } 
} 
 
export const digitalTwin = new DigitalTwinService(); 
