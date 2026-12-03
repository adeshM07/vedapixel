import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { mobileServiceRows } from "../../../content/marquee";
import { Heading } from "./parts";
import "./marquee.css";

// Seconds per loop, alternating so neighbouring rows never move in step.
const DURATIONS = [42, 50, 38, 48];

const CHIP =
  "mr-2.5 flex h-[50px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-fg/16 bg-surface px-[18px] text-sm text-fg";

const Row = ({ items, reverse, duration }: { items: (typeof mobileServiceRows)[number]; reverse: boolean; duration: number }) => (
  <div className="m-marquee overflow-hidden">
    <div
      className="m-marquee-track flex w-max"
      style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
    >
      {/* Four copies: the loop shifts by two, which stays wider than any phone. Only the first is real. */}
      {[0, 1, 2, 3].map((copy) =>
        items.map(({ title, link }) => (
          <Link
            key={`${copy}-${title}`}
            to={`/services/${link}`}
            className={CHIP}
            aria-hidden={copy > 0 || undefined}
            tabIndex={copy > 0 ? -1 : undefined}
          >
            {title}
          </Link>
        ))
      )}
    </div>
  </div>
);

const MobileServices = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => (
  <section id="services" ref={sectionRef} className="flex flex-col gap-2.5 py-12">
    <div className="flex items-end justify-between px-5">
      <Heading>Our Services</Heading>
      <Link to="/services" className="flex min-h-11 items-center text-sm text-accent-strong underline">
        View all
      </Link>
    </div>
    {mobileServiceRows.map((items, i) => (
      <Row key={i} items={items} reverse={i % 2 === 1} duration={DURATIONS[i]} />
    ))}
  </section>
);

export default MobileServices;
