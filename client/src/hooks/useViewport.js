import { useSyncExternalStore } from "react";

const subscribe = (onChange) => {
  window.addEventListener("resize", onChange);
  window.addEventListener("orientationchange", onChange);
  return () => {
    window.removeEventListener("resize", onChange);
    window.removeEventListener("orientationchange", onChange);
  };
};

/**
 * Derive a value from the viewport width, e.g. `useViewport((w) => w < 768)`.
 * The component re-renders only when the derived value changes, so `select`
 * must return a primitive.
 */
export const useViewport = (select) =>
  useSyncExternalStore(subscribe, () => select(window.innerWidth));
