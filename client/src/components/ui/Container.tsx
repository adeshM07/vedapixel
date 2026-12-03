import { forwardRef, type HTMLAttributes } from "react";

/** The site's responsive horizontal page padding. Use this instead of repeating the classes. */
export const PAGE_GUTTER = "px-4 md:px-15 lg:px-15 xl:px-30 2xl:px-40";

/** A `div` with the page gutter. Classes are only appended, never rewritten. */
export const Container = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => (
    <div ref={ref} className={`${PAGE_GUTTER} ${className}`} {...props} />
  )
);
Container.displayName = "Container";
