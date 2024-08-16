// Date formatting utilities 
 
export function formatDate(date: Date | string, format: 'short' | 'long' | 'time' | 'datetime' = 'short'): string { 
  const dateObj = typeof date === 'string' ? new Date(date) : date; 
 
  switch (format) { 
    case 'short': 
      return dateObj.toLocaleDateString(); 
    case 'long': 
      return dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); 
    case 'time': 
      return dateObj.toLocaleTimeString(); 
    case 'datetime': 
      return dateObj.toLocaleString(); 
    default: 
      return dateObj.toISOString(); 
  } 
} 
 
export function timeAgo(date: Date | string): string { 
  const dateObj = typeof date === 'string' ? new Date(date) : date; 
  const now = new Date(); 
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000); 
 
  if (diffInSeconds < 60) return 'just now'; 
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`; 
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`; 
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`; 
  return formatDate(dateObj, 'short'); 
} 
