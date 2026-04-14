"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item) as T);
      } else {
        window.localStorage.setItem(key, JSON.stringify(initialValue));
      }
    } catch (error) {
      console.error(`Gagal membaca localStorage ${key}`, error);
    } finally {
      setIsLoaded(true);
    }
  }, [initialValue, key]);

  const setValue = (value: T | ((current: T) => T)) => {
    setStoredValue((current) => {
      const nextValue = value instanceof Function ? value(current) : value;
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(nextValue));
      }
      return nextValue;
    });
  };

  return { value: storedValue, setValue, isLoaded };
}
