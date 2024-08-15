// Application constants
export const APP_NAME = 'Firebase Next App';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_ENDPOINTS = {
  USERS: '/api/users',
  PROFILES: '/api/profiles',
  SETTINGS: '/api/settings'
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100
} as const;

// File upload limits
export const FILE_UPLOAD = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf']
} as const;

// Theme
export const THEME = {
  COLORS: {
    PRIMARY: '#3B82F6',
    SECONDARY: '#10B981',
    DANGER: '#EF4444',
    WARNING: '#F59E0B',
    INFO: '#06B6D4'
  },
  BREAKPOINTS: {
    SM: '640px',
    MD: '768px',
    LG: '1024px',
    XL: '1280px'
  }
} as const;

// Validation patterns
export const PATTERNS = {
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  URL: /^https?:\/\/.+/,
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/
} as const;
