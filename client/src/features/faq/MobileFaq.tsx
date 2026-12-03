import Accordion from "../../components/mobile/Accordion";
import { PrimaryLink } from "../../components/mobile/parts";
import { faqs } from "../../content/faqs";

/** /faqs on phones. */
const MobileFaq = () => (
  // Top padding clears the 64px header and leaves 48px; sections are 72px apart.
  <div className="flex flex-col gap-[72px] px-5 pb-8 pt-28 font-poppins">
    <section className="flex flex-col gap-5">
      <h1 className="font-garotaSans text-[40px] font-normal leading-[48px] text-accent">FAQs</h1>
      <Accordion items={faqs} headingLevel="h2" />
    </section>
    <section>
      <PrimaryLink to="/contactus">Contact Us</PrimaryLink>
    </section>
  </div>
);

export default MobileFaq;
