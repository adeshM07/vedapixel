import { useEffect, useState, type RefObject } from "react";

/** Whether the home side navigation should show, based on how much of `ref` is on screen. */
export function useSideNavVisibility(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleUpdate = ([entry]: IntersectionObserverEntry[]) => {
      const width = window.innerWidth;
      const rect = entry.target.getBoundingClientRect();
      const isInView = rect.top < window.innerHeight - 110 && rect.bottom > 450;
      // Desktop keeps the nav a little longer than tablet; hidden on mobile.
      const minRatio = width >= 1024 ? 0.05 : width >= 768 ? 0.1 : Infinity;
      setVisible(entry.isIntersecting && isInView && entry.intersectionRatio > minRatio);
    };

    const observer = new IntersectionObserver(handleUpdate, {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: Array.from({ length: 21 }, (_, i) => i * 0.05),
    });
    observer.observe(element);

    // immediate check on mount
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) setVisible(true);

    return () => observer.disconnect();
  }, [ref]);

  return visible;
}
