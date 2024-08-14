'use client' 
import { useAuthContext } from '@/context/AuthContext'; 
import { useRouter } from 'next/navigation'; 
import { useEffect } from 'react'; 
 
interface ProtectedRouteProps { 
  children: React.ReactNode; 
  redirectTo?: string; 
} 
 
export default function ProtectedRoute({ children, redirectTo = '/' }: ProtectedRouteProps) { 
  const { user, loading } = useAuthContext(); 
  const router = useRouter(); 
 
  useEffect(() => { 
      router.push(redirectTo); 
    } 
  }, [user, loading, router, redirectTo]); 
 
  if (loading) { 
    return <div>Loading...</div>; 
  } 
 
  if (user) { 
    return null; 
  } 
 
  return <>{children}</>; 
} 
