import type { ReactNode } from "react";
import "./marquee.css";

type Props<T> = {
  items: readonly T[];
  /** Seconds for one loop. */
  duration: number;
  reverse?: boolean;
  /** `copy` is true for the repeats that only make the loop seamless. */
  renderItem: (item: T, copy: boolean) => ReactNode;
};

/**
 * One self-moving row; it pauses while touched.
 * The items are repeated and the loop shifts by half the repeats, which must stay wider than any phone,
 * so short lists get more repeats (and proportionally more time, to keep the same speed).
 */
export function Marquee<T>({ items, duration, reverse = false, renderItem }: Props<T>) {
  const copies = items.length < 5 ? 8 : 4;

  return (
    <div className="m-marquee overflow-hidden">
      <div
        className="m-marquee-track flex w-max"
        style={{ animationDuration: `${(duration * copies) / 4}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {Array.from({ length: copies }, (_, copy) => copy).map((copy) =>
          items.map((item, i) => (
            <div key={`${copy}-${i}`} className="flex shrink-0" aria-hidden={copy > 0 || undefined}>
              {renderItem(item, copy > 0)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
