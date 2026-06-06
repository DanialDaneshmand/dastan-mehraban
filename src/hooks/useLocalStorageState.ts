import { useEffect, useState } from "react";

export default function useLocalStorageState<T>(key: string, initialState: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialState;

    try {
      const storedValue = window.localStorage.getItem(key);
      return storedValue ? (JSON.parse(storedValue) as T) : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [value, key]);

  return [value, setValue] as const; // tuple type
}
