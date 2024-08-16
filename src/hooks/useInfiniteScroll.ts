import { useState, useEffect, useCallback } from 'react'; 
 
interface UseInfiniteScrollProps { 
  fetchMore: (page: number) => Promise<any[]>; 
  hasMore: boolean; 
  threshold?: number; 
} 
 
export function useInfiniteScroll({ fetchMore, hasMore, threshold = 100 }: UseInfiniteScrollProps) { 
  const [data, setData] = useState<any[]>([]); 
  const [page, setPage] = useState(1); 
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(''); 
 
  const loadMore = useCallback(async () => { 
    if (loading || hasMore) return; 
 
    setLoading(true); 
    setError(''); 
 
    try { 
      const newItems = await fetchMore(page); 
      setData(prev => [...prev, ...newItems]); 
      setPage(prev => prev + 1); 
    } catch (err) { 
      setError(err instanceof Error ? err.message : 'Failed to load more data'); 
    } finally { 
      setLoading(false); 
    } 
  }, [page, loading, hasMore, fetchMore]); 
 
  useEffect(() => { 
    const handleScroll = () => { 
      if (window.innerHeight + document.documentElement.scrollTop  - threshold) { 
        loadMore(); 
      } 
    }; 
 
    window.addEventListener('scroll', handleScroll); 
    return () => window.removeEventListener('scroll', handleScroll); 
  }, [loadMore, threshold]); 
 
  return { data, loading, error, loadMore }; 
} 
