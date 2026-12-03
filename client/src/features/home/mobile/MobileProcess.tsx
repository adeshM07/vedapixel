import type { RefObject } from "react";
import { Heading } from "../../../components/mobile/parts";
import Timeline from "../../../components/mobile/Timeline";
import { steps } from "../../../content/process";

const MobileProcess = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => (
  <section id="process" ref={sectionRef} className="flex flex-col gap-6 px-5">
    <Heading>Our Process</Heading>
    <Timeline steps={steps} />
  </section>
);

export default MobileProcess;
