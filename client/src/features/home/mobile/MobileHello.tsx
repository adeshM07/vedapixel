import type { RefObject } from "react";
import { OutlineLink } from "../../../components/mobile/parts";
import { CARD } from "../../../components/mobile/styles";

const MobileHello = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => (
  <section id="team" ref={sectionRef} className="px-5">
    <div className={`${CARD} flex flex-col gap-3.5 rounded-3xl p-6`}>
      <p className="font-garotaSans text-[32px] font-bold leading-9 text-accent">Hello!</p>
      <p className="font-garotaSans text-xl leading-7 text-fg">
        we are experienced innovators building scalable digital platforms
      </p>
      <p className="text-sm leading-[23px] text-fg-muted">Driving enterprise &amp; consumer innovation</p>
      <OutlineLink to="/about">Our Team</OutlineLink>
    </div>
  </section>
);

export default MobileHello;
