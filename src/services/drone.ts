// Drone utilities 
export interface DroneFlight { 
  id: string; 
  coordinates: [number, number]; 
  altitude: number; 
  status: 'flying' | 'landed'; 
} 
 
export class DroneService { 
  async startFlight(flight: DroneFlight) { 
    console.log('Starting drone flight:', flight.id); 
    return true; 
  } 
} 
 
export const drone = new DroneService(); 
