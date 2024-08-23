// Smart city utilities 
export class SmartCityService { 
    console.log('Getting smart city traffic data'); 
    return { traffic: 'light', congestion: 0.2 }; 
  } 
} 
 
export const smartCity = new SmartCityService(); 
