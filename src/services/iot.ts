// IoT utilities 
export interface IoTDevice { 
  id: string; 
  type: string; 
  status: 'online' | 'offline'; 
  data: any; 
} 
 
export class IoTService { 
  private devices: IoTDevice[] = []; 
 
  connectDevice(device: IoTDevice) { 
    this.devices.push(device); 
    console.log('Device connected:', device.id); 
  } 
} 
 
export const iot = new IoTService(); 
