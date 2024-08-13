import { useState, useCallback } from 'react'; 
import { ValidationResult, validateEmail, validatePassword } from '@/utils/validation'; 
 
export function useFormValidation(initialValues: Record<string, string>) { 
  const [values, setValues] = useState(initialValues); 
  const [errors, setErrors] = useState<Record<string, string[]>>({}); 
  const [touched, setTouched] = useState<Record<string, boolean>>({}); 
 
  const setValue = useCallback((name: string, value: string) => { 
    setValues(prev => ({ ...prev, [name]: value })); 
    setTouched(prev => ({ ...prev, [name]: true })); 
  }, []); 
 
  const validateField = useCallback((name: string, value: string) => { 
    let result: ValidationResult = { isValid: true, errors: [] }; 
    if (name === 'email') result = validateEmail(value); 
    if (name === 'password') result = validatePassword(value); 
    setErrors(prev => ({ ...prev, [name]: result.errors })); 
    return result.isValid; 
  }, []); 
 
  return { values, errors, touched, setValue, validateField }; 
} 
