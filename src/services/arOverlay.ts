// AR overlay utilities 
export class AROverlayService { 
  renderOverlay(elementId: string, content: string) { 
    console.log('Rendering AR overlay:', elementId, content); 
  } 
} 
 
export const arOverlay = new AROverlayService(); 
