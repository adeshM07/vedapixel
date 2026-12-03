import { useEffect, useState } from "react";

/**
 * Index of the element matching `selector` inside `containerRef` whose centre is
 * closest to the middle of the screen. `layoutKey` re-reads the elements when
 * the markup changes (e.g. mobile and desktop layouts).
 */
export function useNearestStep(containerRef, selector, layoutKey) {
  const [nearest, setNearest] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const steps = containerRef.current?.querySelectorAll(selector) ?? [];
      let index = null;
      let smallest = Infinity;
      steps.forEach((step, i) => {
        const rect = step.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
        if (distance < smallest) {
          smallest = distance;
          index = i;
        }
      });
      setNearest(index);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [containerRef, selector, layoutKey]);

  return nearest;
}
