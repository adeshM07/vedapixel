import { Check } from "lucide-react";
import { marqueeRowD } from "../../../content/marquee";

// The desktop marquee repeats these; a grid shows each once.
const POINTS = [...new Set(marqueeRowD)];

const MobileEngagement = () => (
  <section className="flex flex-col gap-5 px-5 pb-8">
    <h2 className="font-garotaSans text-[28px] font-bold leading-9 text-accent">Want to explore the possibilities?</h2>
    <ul className="grid grid-cols-2 gap-3">
      {POINTS.map((point) => (
        <li key={point} className="flex min-h-12 items-center gap-2 rounded-lg border border-fg/16 px-2.5 py-2">
          <Check size={16} strokeWidth={1.8} className="shrink-0 text-accent" aria-hidden="true" />
          <span className="flex-1 text-[13px] leading-[18px] text-fg">{point}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default MobileEngagement;
