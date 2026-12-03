import { useState } from "react";
import { Link } from "react-router-dom";
import "../../CSS/Body.css";

const LINKED_NODE = `infinite-scroll-node flex items-center justify-center text-white font-medium select-none
  border border-white rounded-md px-2 sm:px-3 md:px-4
  [@media(min-width:300px)_and_(max-width:410px)]:w-[42vw]
  h-[6vh] sm:h-[6vh] md:h-[40px] lg:h-[68px]
  w-[40vw] sm:w-[60vw] md:w-[220px] lg:w-[287px]
  text-[14px] sm:text-[16px] md:text-[18px] lg:text-[24px]
  hover:bg-gradient-to-r hover:from-[#BBABEB] hover:to-[#6A6185]
  transition-all ease-in-out`;

type Props = {
  items: readonly (string | { title: string; link: string })[];
  direction?: "left" | "right";
  /** Seconds for one full loop. */
  duration: number;
  variant?: keyof typeof NODE_STYLES;
  reversed?: boolean;
};

const NODE_STYLES = {
  link: `${LINKED_NODE} duration-300`,
  // The first services row fades more slowly and also reacts to touch.
  linkSlow: `${LINKED_NODE} duration-1000 active:bg-gradient-to-r active:from-[#BBABEB] active:to-[#6A6185]`,
  plain: `infinite-scroll-node flex items-center justify-center text-white font-medium select-none
    border border-white rounded-[10px]
    [@media(min-width:300px)_and_(max-width:410px)]:rounded-[8px]
    [@media(min-width:300px)_and_(max-width:410px))]:h-[40px]
    [@media(min-width:2000px)]:text-[1.5rem]
    [@media(min-width:2000px)]:w-[20vw]
    px-2 sm:px-3 md:px-4
    h-[6vh] sm:h-[6vh] md:h-[60px] lg:h-[68px]
    w-[40vw] sm:w-[60vw] md:w-[220px] lg:w-[287px]
    text-[14px] sm:text-[16px] md:text-[20px] lg:text-[24px]
    hover:bg-gradient-to-r hover:from-[#BBABEB] hover:to-[#6A6185]
    transition-all duration-300 ease-in-out`,
};

/**
 * One endlessly scrolling row; it pauses while hovered.
 * Items are either strings, or `{ title, link }` objects that open a service page.
 */
const MarqueeRow = ({ items, direction = "left", duration, variant = "link", reversed = false }: Props) => {
  const [paused, setPaused] = useState(false);
  const ordered = reversed ? [...items].reverse() : items;
  // Duplicated so the loop has no visible seam.
  const loop = [...ordered, ...ordered];
  const linked = variant !== "plain";

  return (
    <div
      className={`relative ${linked ? "[@media(min-width:300px)_and_(max-width:430px)]:h-fit " : ""}w-full h-[70px] overflow-hidden flex items-center justify-center`}
    >
      <div
        className={`scroll-track flex gap-[14px] whitespace-nowrap ${direction === "left" ? "scroll-left" : "scroll-right"}`}
        style={{
          animationDuration: `${duration}s`,
          animationPlayState: paused ? "paused" : "running",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {loop.map((item, index) =>
          linked && typeof item !== "string" ? (
            <Link key={index} to={`/services/${item.link}`}>
              <div className={NODE_STYLES[variant]}>{item.title}</div>
            </Link>
          ) : (
            <div key={index} className={NODE_STYLES[variant]}>
              {typeof item === "string" ? item : item.title}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default MarqueeRow;
