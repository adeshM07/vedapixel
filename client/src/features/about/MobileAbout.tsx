import { useState } from "react";

const CARDS = [
  {
    title: "Our Mission",
    text: "Vedapixel uses tech to bring clarity, speed, and reliability to outdated sectors, building ecosystems where innovation can thrive.",
    place: "col-start-2 col-span-2 row-start-1",
  },
  {
    title: "Our Vision",
    text: "We redefine how businesses use tech by creating integrated platforms that simplify workflows and unlock new growth.",
    place: "col-start-2 row-start-2",
  },
  {
    title: "Our Story",
    text: "Vedapixel Tech Solutions Pvt. Ltd. builds intelligent, scalable digital platforms that solve real-world business challenges.",
    place: "col-start-1 col-span-2 row-start-3",
  },
];

const WORD = "font-poppins text-[52px] font-bold leading-[52px] tracking-[0.02em] text-accent-deep";

/** A large decorative word standing beside the cards. */
const SideWord = ({ word, place, flip = false }: { word: string; place: string; flip?: boolean }) => (
  <div aria-hidden="true" className={`${place} flex min-w-0 items-center justify-center`}>
    <span className={`${WORD} [writing-mode:vertical-rl] ${flip ? "rotate-180" : ""}`}>{word}</span>
  </div>
);

/** /about on phones: short intro, then the three cards stepping left to right inside the four words. */
const MobileAbout = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    // Top padding clears the 64px header and leaves 48px; sections are 72px apart.
    <div className="flex flex-col gap-[72px] pb-8 pt-28 font-poppins">
      <section className="flex flex-col gap-3.5 px-5">
        <h1 className="font-garotaSans text-[34px] font-normal leading-[42px] text-fg">Our Company</h1>
        <p className="text-[15px] leading-6 text-fg-muted">
          Vedapixel Tech Solutions Pvt. Ltd. is a technology company focused on building reliable, scalable, and
          user-centric digital products. We help businesses transform complex requirements into structured,
          high-performance platforms.
        </p>
        <p id="about-more" hidden={!expanded} className="text-[15px] leading-6 text-fg-muted">
          Our approach combines strong product thinking, clean system architecture, and disciplined execution. From
          early-stage startups to established enterprises, we work as a long-term technology partner-not just a
          development vendor.
        </p>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="about-more"
          onClick={() => setExpanded((value) => !value)}
          className="min-h-11 cursor-pointer self-start text-sm font-medium text-accent-strong underline"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
        <p className="text-right font-garotaSans text-[26px] leading-8 text-accent">We deliver Impact</p>
      </section>

      <section className="flex flex-col gap-3 px-4">
        <h2 className="font-garotaSans text-[17px] font-normal leading-6 text-fg">Our solutions are designed to</h2>
        <span aria-hidden="true" className={WORD}>
          GROWTH
        </span>
        <div className="grid grid-cols-[52px_minmax(0,1fr)_52px] gap-x-2 gap-y-4">
          <SideWord word="PUSH" place="col-start-1 row-start-1 row-span-2" flip />
          {CARDS.map(({ title, text, place }) => (
            <article
              key={title}
              className={`${place} flex flex-col gap-2 rounded-xl border border-fg/16 bg-linear-140 from-[#2A313B] to-surface-raised to-60% p-4`}
            >
              <h3 className="text-[17px] font-medium leading-6 text-accent">{title}</h3>
              <p className="text-sm leading-[23px] text-fg-muted">{text}</p>
            </article>
          ))}
          <SideWord word="GOALS" place="col-start-3 row-start-2 row-span-2" />
        </div>
        <span aria-hidden="true" className={`${WORD} self-end`}>
          DEFINE
        </span>
        <p className="text-right font-garotaSans text-[17px] leading-6 text-fg">We provide the tools to help you</p>
      </section>
    </div>
  );
};

export default MobileAbout;
