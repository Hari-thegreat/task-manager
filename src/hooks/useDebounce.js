import { useState, useEffect } from "react";

export default function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Start a timer every time the value changes
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Clear previous timer when value changes before delay completes
    return () => clearTimeout(timer);

  }, [value, delay]);

  return debouncedValue;
}
