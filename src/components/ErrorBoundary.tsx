'use client' 
import React, { Component, ErrorInfo, ReactNode } from 'react'; 
 
interface Props { 
  children: ReactNode; 
  fallback?: ReactNode; 
} 
 
interface State { 
  hasError: boolean; 
  error?: Error; 
} 
 
  public state: State = { hasError: false }; 
 
  public static getDerivedStateFromError(error: Error): State { 
    return { hasError: true, error }; 
  } 
 
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) { 
    console.error('Uncaught error:', error, errorInfo); 
  } 
 
  public render() { 
    if (this.state.hasError) { 
      return ( 
        <div className="min-h-screen flex items-center justify-center bg-gray-100"> 
          <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6"> 
            <h1 className="text-xl font-semibold text-center text-gray-900 mb-2">Something went wrong</h1> 
            <p className="text-gray-600 text-center mb-4">Please try refreshing the page.</p> 
            <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-4 py-2 rounded">Refresh</button> 
          </div> 
        </div> 
      ); 
    } 
    return this.props.children; 
  } 
} 
