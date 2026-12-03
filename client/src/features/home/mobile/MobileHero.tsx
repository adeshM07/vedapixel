import type { RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { heroWords } from "../../../content/home";
import { useRotatingWord } from "../../../hooks/useRotatingWord";
import { Heading, OutlineLink, PrimaryLink } from "../../../components/mobile/parts";

const MobileHero = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => {
  const word = useRotatingWord(heroWords, 1400);

  return (
    // The top padding clears the 64px header and leaves 48px above the title.
    <section id="about" ref={sectionRef} className="flex flex-col gap-5 px-5 pt-28">
      <Heading>Our Aim</Heading>
      <p className="font-garotaSans text-[34px] font-normal leading-[42px] text-fg">
        Building Scalable Digital Products That Solve real Business Problems systems that
        {/* Height is reserved (two lines on narrow phones) so a changing word never moves the page. */}
        <span className="block min-h-[42px] overflow-hidden font-bold text-accent max-[374px]:min-h-[84px]">
          <AnimatePresence mode="wait">
            <motion.span
              key={word}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeIn" }}
              className="block"
            >
              {word}
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
      <p className="text-[15px] leading-6 text-fg-muted">
        Vedapixel Tech Solutions is a product-focused technology studio delivering web platforms, mobile apps, and
        intelligent systems for startups and enterprises
      </p>
      <div className="flex flex-col gap-3">
        <PrimaryLink to="/contactus">Start Project</PrimaryLink>
        <OutlineLink to="/services">Our Services</OutlineLink>
      </div>
    </section>
  );
};

export default MobileHero;
