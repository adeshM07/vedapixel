import type { RefObject } from "react";
import { steps } from "../../../content/process";
import { useNearestStep } from "../../../hooks/useNearestStep";
import { Heading } from "./parts";

const MobileProcess = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => {
  // The step nearest the middle of the screen is highlighted.
  const active = useNearestStep(sectionRef, ".process-step", true) ?? 0;

  return (
    <section id="process" ref={sectionRef} className="flex flex-col gap-6 px-5">
      <Heading>Our Process</Heading>
      <ol className="flex flex-col">
        {steps.map((step, i) => (
          <li key={step.id} className="process-step flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300 ${
                  i === active
                    ? "bg-linear-to-r from-accent-strong to-lavender-600 text-ink-900"
                    : "border border-accent-deep text-accent-strong"
                }`}
              >
                {step.id}
              </span>
              {i < steps.length - 1 && <span aria-hidden="true" className="w-0.5 flex-1 bg-accent-deep" />}
            </div>
            <div className={`flex flex-1 flex-col gap-1 pt-1 ${i < steps.length - 1 ? "pb-6" : ""}`}>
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
        ))}
      </ol>
    </section>
  );
};

export default MobileProcess;
