import { useState, useCallback } from 'react'; 
 
interface UsePaginationProps { 
  totalItems: number; 
  itemsPerPage?: number; 
  initialPage?: number; 
} 
 
export function usePagination({ totalItems, itemsPerPage = 10, initialPage = 1 }: UsePaginationProps) { 
  const [currentPage, setCurrentPage] = useState(initialPage); 
 
  const totalPages = Math.ceil(totalItems / itemsPerPage); 
  const startIndex = (currentPage - 1) * itemsPerPage; 
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems); 
 
  const goToPage = useCallback((page: number) => { 
    const pageNumber = Math.max(1, Math.min(page, totalPages)); 
    setCurrentPage(pageNumber); 
  }, [totalPages]); 
 
  const nextPage = () => goToPage(currentPage + 1); 
  const prevPage = () => goToPage(currentPage - 1); 
  const firstPage = () => goToPage(1); 
  const lastPage = () => goToPage(totalPages); 
 
  return { 
    currentPage, 
    totalPages, 
    startIndex, 
    endIndex, 
    itemsPerPage, 
    goToPage, 
    nextPage, 
    prevPage, 
    firstPage, 
    lastPage, 
    canGoNext: currentPage < totalPages, 
    canGoPrev: currentPage > 1 
  }; 
} 
