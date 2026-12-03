import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { Marquee } from "../../../components/mobile/Marquee";
import { Heading } from "../../../components/mobile/parts";
import { mobileServiceRows } from "../../../content/marquee";

// Seconds per loop, alternating so neighbouring rows never move in step.
const DURATIONS = [42, 50, 38, 48];

const chip = ({ title, link }: (typeof mobileServiceRows)[number][number], copy: boolean) => (
  <Link
    to={`/services/${link}`}
    tabIndex={copy ? -1 : undefined}
    className="mr-2.5 flex h-[50px] items-center justify-center whitespace-nowrap rounded-lg border border-fg/16 bg-surface px-[18px] text-sm text-fg"
  >
    {title}
  </Link>
);

const MobileServices = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => (
  <section id="services" ref={sectionRef} className="flex flex-col gap-2.5">
    <div className="flex items-end justify-between px-5">
      <Heading>Our Services</Heading>
      <Link to="/services" className="flex min-h-11 items-center text-sm text-accent-strong underline">
        View all
      </Link>
    </div>
    {mobileServiceRows.map((items, i) => (
      <Marquee key={i} items={items} reverse={i % 2 === 1} duration={DURATIONS[i]} renderItem={chip} />
    ))}
  </section>
);

export default MobileServices;
