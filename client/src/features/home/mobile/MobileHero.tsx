import type { CSSProperties, RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { heroWords } from "../../../content/home";
import { useRotatingWord } from "../../../hooks/useRotatingWord";
import { OutlineLink, PrimaryLink } from "./parts";

// The grid and the two soft glows behind the hero.
const BACKDROP: CSSProperties = {
  backgroundImage: [
    "radial-gradient(260px 220px at 85% 20%, rgba(79,49,107,0.55), rgba(16,24,32,0) 70%)",
    "radial-gradient(240px 220px at 5% 85%, rgba(84,68,20,0.45), rgba(16,24,32,0) 70%)",
    "linear-gradient(rgba(248,249,250,0.07) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(248,249,250,0.07) 1px, transparent 1px)",
  ].join(", "),
  backgroundSize: "100% 100%, 100% 100%, 98px 98px, 98px 98px",
};

const MobileHero = ({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) => {
  const word = useRotatingWord(heroWords, 1400);

  return (
    // 664px = the 600px hero plus the 64px header that overlays its top.
    <section
      id="about"
      ref={sectionRef}
      style={BACKDROP}
      className="flex min-h-[664px] flex-col justify-end gap-5 px-5 pb-8 pt-[104px]"
    >
      <h1 className="font-garotaSans text-[34px] font-normal leading-[42px] text-fg">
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
      </h1>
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
