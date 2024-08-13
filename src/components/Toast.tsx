export interface ToastMessage { 
  id: string; 
  type: 'success' | 'error' | 'warning' | 'info'; 
  title: string; 
  message?: string; 
  duration?: number; 
} 
 
interface ToastProps { 
  toast: ToastMessage; 
  onClose: (id: string) => void; 
} 
 
export function Toast({ toast, onClose }: ToastProps) { 
  const [isVisible, setIsVisible] = useState(true); 
 
  useEffect(() => { 
    const timer = setTimeout(() => { 
      setIsVisible(false); 
      setTimeout(() => onClose(toast.id), 300); 
    }, toast.duration || 5000); 
    return () => clearTimeout(timer); 
  }, [toast.id, toast.duration, onClose]); 
 
  const typeStyles = { 
    success: 'bg-green-50 border-green-200 text-green-800', 
    error: 'bg-red-50 border-red-200 text-red-800', 
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800', 
    info: 'bg-blue-50 border-blue-200 text-blue-800' 
  }; 
 
  return ( 
    <div className={`max-w-sm w-full p-4 rounded-lg border shadow-lg transition-all duration-300 transform ${typeStyles[toast.type]} ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}> 
      <div className="flex items-start"> 
        <div className="flex-shrink-0"><span className="text-lg">✓</span></div> 
        <div className="ml-3 flex-1"> 
          <h4 className="text-sm font-medium">{toast.title}</h4> 
          {toast.message && <p className="mt-1 text-sm opacity-90">{toast.message}</p>} 
        </div> 
      </div> 
    </div> 
  ); 
} 
