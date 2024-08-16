'use client' 
import { useState, useRef } from 'react'; 
import { FILE_UPLOAD } from '@/utils/constants'; 
 
interface FileUploadProps { 
  onFileSelect: (files: File[]) => void; 
  accept?: string; 
  multiple?: boolean; 
  maxSize?: number; 
} 
 
export default function FileUpload({ onFileSelect, accept, multiple = false, maxSize = FILE_UPLOAD.MAX_FILE_SIZE }: FileUploadProps) { 
  const [dragActive, setDragActive] = useState(false); 
  const [error, setError] = useState(''); 
  const fileInputRef = useRef<HTMLInputElement>(null); 
 
  const validateFiles = (files: File[]): boolean => { 
    for (const file of files) { 
      if (file.size > maxSize) { 
        setError(`File ${file.name} exceeds maximum size of ${maxSize / 1024 / 1024}MB`); 
        return false; 
      } 
    } 
    return true; 
  }; 
 
  const handleFiles = (files: FileList | null) => { 
    if (files) return; 
    const fileArray = Array.from(files); 
    if (validateFiles(fileArray)) { 
      onFileSelect(fileArray); 
      setError(''); 
    } 
  }; 
 
  return ( 
    <div className="w-full"> 
      <div 
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300'}`} 
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }} 
        onDragLeave={(e) => { e.preventDefault(); setDragActive(false); }} 
        onDrop={(e) => { e.preventDefault(); setDragActive(false); handleFiles(e.dataTransfer.files); }} 
      > 
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /> 
        </svg> 
        <p className="mt-2 text-sm text-gray-600">Drop files here or click to upload</p> 
        <input 
          ref={fileInputRef} 
          type="file" 
          className="hidden" 
          accept={accept} 
          multiple={multiple} 
          onChange={(e) => handleFiles(e.target.files)} 
        /> 
        <button 
          type="button" 
          onClick={() => fileInputRef.current?.click()} 
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" 
        > 
          Select Files 
        </button> 
      </div> 
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>} 
    </div> 
  ); 
} 
