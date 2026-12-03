import type { RefObject } from "react";
import { marqueeRowA, marqueeRowB, marqueeRowC } from "../../../content/marquee";
import { useSmoothVisibility } from "../../../hooks/useSmoothVisibility";
import MarqueeRow from "../MarqueeRow";
import SectionTitle from "./SectionTitle";

type Props = {
  sectionRef: RefObject<HTMLElement>;
  isMobile: boolean;
};

const ServicesSection = ({ sectionRef, isMobile }: Props) => {
  const [titleRef, titleVisible] = useSmoothVisibility(120, 600);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="flex flex-col gap-[12px] mt-[7vw] [@media(min-width:300px)_and_(max-width:767px)]:w-full "
    >
      {isMobile && (
        <SectionTitle ref={titleRef} visible={titleVisible}>
          Our Services
        </SectionTitle>
      )}
      <div className="flex flex-col md:w-[60vw]  lg:w-[60vw]  gap-3  lg:gap-4">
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
