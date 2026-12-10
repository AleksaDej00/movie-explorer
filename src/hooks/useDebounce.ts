import { useEffect, useState } from "react";

/** Returns `value`, but only after it has stopped changing for `delay` milliseconds. */
export function useDebounce<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // typing again cancels the previous timer
  }, [value, delay]);

  return debounced;
}
