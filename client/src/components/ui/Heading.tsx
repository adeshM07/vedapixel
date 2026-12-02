import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Level = 1 | 2 | 3 | 4;
const sizes: Record<Level, string> = {
  1: "text-4xl md:text-5xl font-semibold",
  2: "text-3xl md:text-4xl font-semibold",
  3: "text-2xl font-medium",
  4: "text-xl font-medium",
};

/** Semantic heading: `level` sets the tag (document outline), styling follows the level. */
export function Heading({
  level = 2,
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & { level?: Level }) {
  const Tag = `h${level}` as const;
  return <Tag className={cn("text-fg", sizes[level], className)} {...props} />;
}
