import { useRef } from "react";
import { useNearestStep } from "../../hooks/useNearestStep";

type Step = { title: string; desc: string };

/** Numbered vertical timeline; the step nearest the middle of the screen is highlighted. */
const Timeline = ({ steps }: { steps: readonly Step[] }) => {
  const ref = useRef<HTMLOListElement>(null);
  const active = useNearestStep(ref, ".process-step", steps) ?? 0;

  return (
    <ol ref={ref} className="flex flex-col">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className="process-step flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300 ${
                  i === active
                    ? "bg-linear-to-r from-accent-strong to-lavender-600 text-ink-900"
                    : "border border-accent-deep text-accent-strong"
                }`}
              >
                {i + 1}
              </span>
              {!last && <span aria-hidden="true" className="w-0.5 flex-1 bg-accent-deep" />}
            </div>
            <div className={`flex flex-1 flex-col gap-1 pt-1 ${last ? "" : "pb-6"}`}>
              <h3
                className={`process-title font-garotaSans text-xl font-normal leading-[26px] transition-colors duration-300 ${
                  i === active ? "text-accent" : "text-fg"
                }`}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-[23px] text-fg-muted">{step.desc}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Timeline;
