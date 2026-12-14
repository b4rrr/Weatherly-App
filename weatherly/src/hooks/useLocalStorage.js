import { useEffect, useState } from 'react';

/**
 * useState that is automatically saved to LocalStorage.
 *
 * - `validate` (optional) cleans up stored values, so corrupted or
 *   outdated data can never break the app.
 * - Changes made in another browser tab are picked up automatically.
 * - Falls back to in-memory state if storage is unavailable.
 *
 * @param {string} key
 * @param {*} initialValue
 * @param {Function} [validate] – (storedValue) => cleanValue
 */
export default function useLocalStorage(key, initialValue, validate = (value) => value) {
  const read = () => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? validate(JSON.parse(stored)) : initialValue;
    } catch {
      return initialValue;
    }
  };

  const [value, setValue] = useState(read);

  // Save every change
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked – keep working in memory */
    }
  }, [key, value]);

  // Sync with other tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== key) return;
      try {
        setValue(event.newValue !== null ? validate(JSON.parse(event.newValue)) : initialValue);
      } catch {
        setValue(initialValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
    // validate/initialValue are constants for each key
  }, [key]);

  return [value, setValue];
}
