import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Accordion from "../../../components/mobile/Accordion";
import { Marquee } from "../../../components/mobile/Marquee";
import { Heading, PrimaryLink } from "../../../components/mobile/parts";
import Timeline from "../../../components/mobile/Timeline";
import type { serviceInfo } from "../../../content/serviceInfo";

type Service = (typeof serviceInfo)[keyof typeof serviceInfo];

const chip = (name: string) => (
  <span className="mr-2.5 flex h-[46px] items-center whitespace-nowrap rounded-lg border border-fg/16 bg-surface px-[18px] text-sm text-fg">
    {name}
  </span>
);

/** /services/:slug on phones. Give it `key={slug}` so open answers reset between services. */
const MobileServiceDetail = ({ service }: { service: Service }) => {
  const half = Math.ceil(service.technologies.length / 2);
  const rows = [service.technologies.slice(0, half), service.technologies.slice(half)];

  return (
    // Top padding clears the 64px header; sections are 72px apart.
    <div className="flex flex-col gap-[72px] pb-8 pt-[88px] font-poppins">
      <section className="flex flex-col gap-4 px-5">
        <Link to="/services" className="flex min-h-11 items-center self-start text-sm text-accent-strong underline">
          Services / {service.title}
        </Link>
        <h1 className="font-garotaSans text-[34px] font-normal leading-[42px] text-fg">{service.title}</h1>
        <p className="text-[15px] leading-6 text-fg-muted">{service.intro}</p>
        <PrimaryLink to="/contactus">{service.buttonText}</PrimaryLink>
      </section>

      <section className="flex flex-col gap-4">
        <div className="px-5">
          <Heading>Technologies We Use</Heading>
        </div>
        <div className="flex flex-col gap-2.5">
          {rows.map((row, i) => (
            // Longer rows get more time, so every row moves at about the same speed.
            <Marquee key={i} items={row} reverse={i === 1} duration={row.length * 7} renderItem={chip} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3 px-5">
        <Heading>Our Expertise</Heading>
        {service.expertise.map(({ title, desc }) => (
          <div
            key={title}
            className="flex flex-col gap-1.5 rounded-xl border border-fg/16 bg-linear-140 from-surface-raised to-bg p-4"
          >
            <h3 className="text-base font-medium leading-[22px] text-fg">{title}</h3>
            <p className="text-sm leading-[23px] text-fg-muted">{desc}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4 px-5">
        <Heading>Why Us</Heading>
        <ul className="flex flex-col gap-3">
          {service.whyUs.map((reason) => (
            <li key={reason} className="flex items-start gap-2.5 text-sm leading-[22px] text-fg">
              <Check size={20} strokeWidth={1.8} className="shrink-0 text-accent" aria-hidden="true" />
              <span className="flex-1">{reason}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6 px-5">
        <Heading>Our Process</Heading>
        <Timeline steps={service.process} />
      </section>

      <section className="flex flex-col gap-4 px-5">
        <Heading>FAQs</Heading>
        <Accordion items={service.faq} />
      </section>
    </div>
  );
};

export default MobileServiceDetail;
