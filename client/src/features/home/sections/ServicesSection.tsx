import type { RefObject } from "react";
import { marqueeRowA, marqueeRowB, marqueeRowC } from "../../../content/marquee";
import MarqueeRow from "../MarqueeRow";

type Props = {
  sectionRef: RefObject<HTMLElement>;
};

const ServicesSection = ({ sectionRef }: Props) => {

  return (
    <section
      id="services"
      ref={sectionRef}
      className="flex flex-col gap-[12px] mt-[min(7vw,112px)] [@media(min-width:300px)_and_(max-width:767px)]:w-full "
    >
      <div className="flex flex-col md:w-[60vw]  lg:w-[min(60vw,960px)]  gap-3  lg:gap-4">
        <MarqueeRow items={marqueeRowA} variant="linkSlow" reversed direction="left" duration={85} />
        <MarqueeRow items={marqueeRowA} variant="linkSlow" reversed direction="right" duration={95} />
        <MarqueeRow items={marqueeRowB} direction="left" duration={85} />
        <MarqueeRow items={marqueeRowB} direction="right" duration={95} />
        <MarqueeRow items={marqueeRowC} direction="left" duration={95} />
      </div>
    </section>
  );
};

export default ServicesSection;
