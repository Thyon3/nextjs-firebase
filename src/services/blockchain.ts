// Blockchain utilities 
export interface Block { 
  index: number; 
  timestamp: number; 
  data: string; 
  hash: string; 
} 
 
export class BlockchainService { 
  private chain: Block[] = []; 
 
  addBlock(data: string) { 
    const block: Block = { 
      index: this.chain.length, 
      timestamp: Date.now(), 
      data, 
      hash: Math.random().toString(36) 
    }; 
    this.chain.push(block); 
  } 
} 
 
export const blockchain = new BlockchainService(); 
