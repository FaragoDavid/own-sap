import { useEffect, useState } from "react";

const NARROW_BREAKPOINT = 640;

export function useNarrow(): boolean {
  const [isNarrow, setIsNarrow] = useState(
    () => window.innerWidth < NARROW_BREAKPOINT,
  );

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setIsNarrow(window.innerWidth < NARROW_BREAKPOINT);
    });
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  return isNarrow;
}
