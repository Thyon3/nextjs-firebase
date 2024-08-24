// Time series utilities 
export class TimeSeriesService { 
  storeData(metric: string, value: number, timestamp: number) { 
    console.log('Storing time series data:', metric, value, timestamp); 
  } 
} 
 
export const timeSeries = new TimeSeriesService(); 
