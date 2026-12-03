import { useEffect, useRef, useState } from "react";

/** Returns [ref, visible]: visible while the element's top is within [min, max] px of the viewport top. */
export function useSmoothVisibility(min = 100, max = 500, buffer = 60) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      if (ticking.current) return;

      ticking.current = true;
      requestAnimationFrame(() => {
        // The element may have unmounted since the scroll event.
        if (!ref.current) {
          ticking.current = false;
          return;
        }
        const top = ref.current.getBoundingClientRect().top;

        // Add a small buffer to prevent flicker
        if (top >= min - buffer && top <= max + buffer) {
          if (!visible) setVisible(true);
        } else {
          if (visible) setVisible(false);
        }

        ticking.current = false;
      });
    };

    // Debounce listener for performance
    const handleDebouncedScroll = () => {
      clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(handleScroll, 5);
    };

    window.addEventListener("scroll", handleDebouncedScroll);
    handleScroll(); // initial call
    return () => window.removeEventListener("scroll", handleDebouncedScroll);
  }, [min, max, buffer, visible]);

  return [ref, visible] as const;
}
