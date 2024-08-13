import { useState, useEffect, useCallback } from 'react'; 
 
interface ApiState<T> { 
  data: T | null; 
  loading: boolean; 
  error: string | null; 
} 
 
export function useApi<T>(apiFunction: () => Promise<T>) { 
  const [state, setState] = useState<ApiState<T>>({ 
    data: null, 
    loading: false, 
    error: null 
  }); 
 
  const execute = useCallback(async () => { 
    setState(prev => ({ ...prev, loading: true, error: null })); 
    try { 
      const result = await apiFunction(); 
      setState({ data: result, loading: false, error: null }); 
    } catch (error) { 
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Unknown error' }); 
    } 
  }, [apiFunction]); 
 
  return { ...state, execute, refetch: execute }; 
} 
