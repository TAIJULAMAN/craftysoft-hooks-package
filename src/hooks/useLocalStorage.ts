import { useState, useEffect, Dispatch, SetStateAction } from "react";

/**
 * Store and sync data with localStorage.
 * 
 * @param key - The localStorage key to store the value under
 * @param initialValue - The initial value to use if no stored value exists
 * @returns A tuple containing the current value and a setter function
 * 
 * @example
 * ```tsx
 * const [theme, setTheme] = useLocalStorage("theme", "light");
 * 
 * return (
 *   <button onClick={() => setTheme("dark")}>
 *     Current: {theme}
 *   </button>
 * );
 * ```
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // ignore write errors (e.g., storage full, sandboxed iframe)
    }
  }, [key, value]);

  return [value, setValue];
}
