import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Page-width wrapper with the site's responsive horizontal padding. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full px-4 md:px-15 xl:px-30 2xl:px-40", className)} {...props} />;
}
