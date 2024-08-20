// Neural network utilities 
export class NeuralNetworkService { 
  private layers: number[] = []; 
 
  createNetwork(layers: number[]) { 
    this.layers = layers; 
    console.log('Neural network created with layers:', layers); 
  } 
} 
 
export const neural = new NeuralNetworkService(); 
