/**
 * Local Storage Management Hook for BJT Company Website
 * Provides error handling, data validation, and graceful fallbacks
 */

import { useState, useEffect, useCallback } from 'react';

/**
 * Data validation schemas for different storage keys
 */
const validationSchemas = {
  theme: {
    validate: (value) => ['light', 'dark'].includes(value),
    sanitize: (value) => ['light', 'dark'].includes(value) ? value : 'light',
    default: 'light'
  },
  lastVisitedSection: {
    validate: (value) => typeof value === 'string' && value.length > 0,
    sanitize: (value) => typeof value === 'string' ? value.trim() : 'home',
    default: 'home'
  },
  hasVisitedBefore: {
    validate: (value) => typeof value === 'boolean',
    sanitize: (value) => Boolean(value),
    default: false
  },
  preferredLanguage: {
    validate: (value) => typeof value === 'string' && /^[a-z]{2}(-[A-Z]{2})?$/.test(value),
    sanitize: (value) => typeof value === 'string' ? value.toLowerCase() : 'id',
    default: 'id'
  },
  userPreferences: {
    validate: (value) => typeof value === 'object' && value !== null,
    sanitize: (value) => {
      if (typeof value !== 'object' || value === null) {
        return {};
      }
      // Remove any potentially dangerous properties
      const safe = {};
      const allowedKeys = ['theme', 'lastVisitedSection', 'hasVisitedBefore', 'preferredLanguage'];
      allowedKeys.forEach(key => {
        if (value.hasOwnProperty(key)) {
          safe[key] = value[key];
        }
      });
      return safe;
    },
    default: {}
  }
};

/**
 * Sanitizes input data to prevent XSS and ensure data integrity
 * @param {any} data - Data to sanitize
 * @param {string} key - Storage key for context-specific sanitization
 * @returns {any} - Sanitized data
 */
const sanitizeData = (data, key) => {
  try {
    // Handle null/undefined
    if (data === null || data === undefined) {
      return validationSchemas[key]?.default || null;
    }

    // Handle strings - remove potential XSS
    if (typeof data === 'string') {
      const sanitized = data
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<[^>]*>/g, '')
        .trim();
      
      // Apply key-specific sanitization
      if (validationSchemas[key]?.sanitize) {
        return validationSchemas[key].sanitize(sanitized);
      }
      
      return sanitized;
    }

    // Handle objects - recursive sanitization
    if (typeof data === 'object' && data !== null) {
      if (Array.isArray(data)) {
        return data.map((item, index) => sanitizeData(item, `${key}[${index}]`));
      }
      
      const sanitizedObj = {};
      Object.keys(data).forEach(objKey => {
        // Sanitize key names
        const cleanKey = objKey.replace(/[<>]/g, '');
        sanitizedObj[cleanKey] = sanitizeData(data[objKey], `${key}.${cleanKey}`);
      });
      
      // Apply key-specific sanitization
      if (validationSchemas[key]?.sanitize) {
        return validationSchemas[key].sanitize(sanitizedObj);
      }
      
      return sanitizedObj;
    }

    // Handle primitives
    if (validationSchemas[key]?.sanitize) {
      return validationSchemas[key].sanitize(data);
    }

    return data;
  } catch (error) {
    console.warn(`Data sanitization error for key "${key}":`, error);
    return validationSchemas[key]?.default || null;
  }
};

/**
 * Validates data against schema rules
 * @param {any} data - Data to validate
 * @param {string} key - Storage key for validation rules
 * @returns {boolean} - Whether data is valid
 */
const validateData = (data, key) => {
  try {
    const schema = validationSchemas[key];
    if (!schema || !schema.validate) {
      return true; // No validation rules, assume valid
    }
    
    return schema.validate(data);
  } catch (error) {
    console.warn(`Data validation error for key "${key}":`, error);
    return false;
  }
};

/**
 * Checks if localStorage is available and functional
 * @returns {boolean} - Whether localStorage is available
 */
const isLocalStorageAvailable = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    
    // Test localStorage functionality
    const testKey = '__localStorage_test__';
    window.localStorage.setItem(testKey, 'test');
    window.localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    console.warn('localStorage is not available:', error);
    return false;
  }
};

/**
 * Custom hook for managing localStorage with error handling and validation
 * @param {string} key - Storage key
 * @param {any} initialValue - Default value if no stored value exists
 * @returns {[any, function, object]} - [value, setValue, { error, isLoading, clear, isAvailable }]
 */
export const useLocalStorage = (key, initialValue) => {
  // State for the stored value
  const [storedValue, setStoredValue] = useState(initialValue);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAvailable, setIsAvailable] = useState(false);

  // Check localStorage availability on mount
  useEffect(() => {
    const available = isLocalStorageAvailable();
    setIsAvailable(available);
    
    if (available) {
      try {
        const item = window.localStorage.getItem(key);
        if (item !== null) {
          const parsedItem = JSON.parse(item);
          const sanitizedItem = sanitizeData(parsedItem, key);
          
          if (validateData(sanitizedItem, key)) {
            setStoredValue(sanitizedItem);
          } else {
            console.warn(`Invalid data for key "${key}", using initial value`);
            setStoredValue(initialValue);
          }
        } else {
          setStoredValue(initialValue);
        }
        setError(null);
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        setError(error);
        setStoredValue(initialValue);
      }
    } else {
      // localStorage not available, use in-memory storage
      setStoredValue(initialValue);
      setError(new Error('localStorage not available'));
    }
    
    setIsLoading(false);
  }, [key, initialValue]);

  // Function to update the stored value
  const setValue = useCallback((value) => {
    try {
      setIsLoading(true);
      
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Sanitize the data
      const sanitizedValue = sanitizeData(valueToStore, key);
      
      // Validate the data
      if (!validateData(sanitizedValue, key)) {
        throw new Error(`Invalid data for key "${key}"`);
      }
      
      // Update state
      setStoredValue(sanitizedValue);
      setError(null);
      
      // Save to localStorage if available
      if (isAvailable) {
        window.localStorage.setItem(key, JSON.stringify(sanitizedValue));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
      setError(error);
      // Continue with in-memory state only
      const fallbackValue = value instanceof Function ? value(storedValue) : value;
      setStoredValue(fallbackValue);
    } finally {
      setIsLoading(false);
    }
  }, [key, storedValue, isAvailable]);

  // Function to clear the stored value
  const clear = useCallback(() => {
    try {
      setStoredValue(initialValue);
      setError(null);
      
      if (isAvailable) {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn(`Error clearing localStorage key "${key}":`, error);
      setError(error);
    }
  }, [key, initialValue, isAvailable]);

  return [
    storedValue,
    setValue,
    {
      error,
      isLoading,
      clear,
      isAvailable
    }
  ];
};

/**
 * Hook for managing user preferences with predefined schema
 * @returns {[object, function, object]} - [preferences, setPreferences, { error, isLoading, clear, isAvailable }]
 */
export const useUserPreferences = () => {
  const defaultPreferences = {
    theme: 'light',
    lastVisitedSection: 'home',
    hasVisitedBefore: false,
    preferredLanguage: 'id'
  };

  const [preferences, setPreferences, controls] = useLocalStorage('userPreferences', defaultPreferences);

  // Helper function to update individual preference
  const updatePreference = useCallback((key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  }, [setPreferences]);

  return [
    preferences,
    {
      setPreferences,
      updatePreference,
      setTheme: (theme) => updatePreference('theme', theme),
      setLastVisitedSection: (section) => updatePreference('lastVisitedSection', section),
      setHasVisitedBefore: (visited) => updatePreference('hasVisitedBefore', visited),
      setPreferredLanguage: (lang) => updatePreference('preferredLanguage', lang)
    },
    controls
  ];
};

/**
 * Hook for managing theme with localStorage persistence
 * @returns {[string, function, object]} - [theme, setTheme, { error, isLoading, clear, isAvailable }]
 */
export const useTheme = () => {
  const [theme, setTheme, controls] = useLocalStorage('theme', 'light');

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  }, [setTheme]);

  return [theme, { setTheme, toggleTheme }, controls];
};

/**
 * Hook for managing last visited section
 * @returns {[string, function, object]} - [section, setSection, { error, isLoading, clear, isAvailable }]
 */
export const useLastVisitedSection = () => {
  return useLocalStorage('lastVisitedSection', 'home');
};

/**
 * Utility function to clear all BJT-related localStorage data
 */
export const clearAllBJTData = () => {
  const bjtKeys = ['theme', 'lastVisitedSection', 'hasVisitedBefore', 'preferredLanguage', 'userPreferences'];
  
  if (isLocalStorageAvailable()) {
    bjtKeys.forEach(key => {
      try {
        window.localStorage.removeItem(key);
      } catch (error) {
        console.warn(`Error clearing localStorage key "${key}":`, error);
      }
    });
  }
};

export default useLocalStorage;