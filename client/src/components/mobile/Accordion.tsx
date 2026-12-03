import { useId, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type Item = { question: string; answer: string };

/** Question list where one answer is open at a time; starts with the first. */
const Accordion = ({ items }: { items: readonly Item[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <div className="overflow-hidden rounded-xl border border-fg/16 bg-surface">
      {items.map(({ question, answer }, i) => {
        const expanded = open === i;
        return (
          <div key={question} className="border-b border-fg/16 last:border-b-0">
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={expanded}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex min-h-15 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-[15px] leading-[22px] text-fg"
              >
                {question}
                {expanded ? (
                  <ChevronUp size={20} strokeWidth={1.8} className="shrink-0 text-accent" aria-hidden="true" />
                ) : (
                  <ChevronDown size={20} strokeWidth={1.8} className="shrink-0 text-fg-subtle" aria-hidden="true" />
                )}
              </button>
            </h3>
            <p
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              hidden={!expanded}
              className="px-4 pb-4 text-sm leading-[22px] text-fg-muted"
            >
              {answer}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
