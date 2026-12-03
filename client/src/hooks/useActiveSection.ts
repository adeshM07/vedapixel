import { useEffect, useState, type RefObject } from "react";

/**
 * The id of the section that fills the most of the screen (at least 15% of it).
 * `sections` maps id to ref and must keep the same identity between renders.
 */
export function useActiveSection(
  sections: Record<string, RefObject<HTMLElement | null>>,
  initial: string
) {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const handleScroll = () => {
      const viewportHeight = window.innerHeight;
      let maxVisibleHeight = 0;
      let current = initial;

      Object.entries(sections).forEach(([id, ref]) => {
        const element = ref.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
        if (visibleHeight > maxVisibleHeight && visibleHeight > viewportHeight * 0.15) {
          maxVisibleHeight = visibleHeight;
          current = id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on load
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections, initial]);

  return active;
}
