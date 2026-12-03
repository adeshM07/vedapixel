import type { RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { heroWords } from "../../../content/home";
import { useRotatingWord } from "../../../hooks/useRotatingWord";
import { useSmoothVisibility } from "../../../hooks/useSmoothVisibility";
import SectionTitle from "./SectionTitle";

type Props = {
  sectionRef: RefObject<HTMLElement>;
  isMobile: boolean;
};

const AimSection = ({ sectionRef, isMobile }: Props) => {
  const [titleRef, titleVisible] = useSmoothVisibility(120, 600);
  const currentWord = useRotatingWord(heroWords, 1400);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="flex flex-col  gap-[16px] mt-[7vw]"
    >
      {isMobile && (
        <SectionTitle ref={titleRef} visible={titleVisible}>
          Our Aim
        </SectionTitle>
      )}
      <p className="text-white font-garotaSans font-normal   [@media(min-width:300px)_and_(max-width:410px)]:text-[19px]  text-[24px]   md:text-[28px] lg:text-[2.2rem] xl:text-[2.7rem] 2xl:text-[3rem] leading-tight">
        Building Scalable Digital Products That
        <br className="hidden sm:block" /> Solve real Business Problems
        systems that <br className="hidden sm:block" />
        <span
          id="tag"
          className=" relative  inline-block align-baseline text-[#b19cd9]  overflow-hidden"
          style={{
            display: "inline-flex",
            verticalAlign: "baseline",
            height: "1.3em",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={currentWord}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "-0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeIn" }}
              className="inline-block"
              style={{
                whiteSpace: "nowrap",
              }}
            >
              {currentWord}
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
      <p className="about-card-desc [@media(min-width:300px)_and_(max-width:410px)]:text-[10px] text-[#C8C1C1] text-[15px] md:text-[16px] lg:text-[0.9rem]  2xl:text-[1.5rem]">
        Vedapixel Tech Solutions is a product-focused technology
        <br className="hidden sm:block" />
        studio delivering web platforms, mobile apps , and intelligent
        systems for
        <br className="hidden sm:block" />
        startups and enterprises
      </p>
      <div className="relative inline-block">
        <Link to="/contactus">
          <button
            className="rotating-btn relative text-[#b19cd9] font-garota text-[0.7rem] md:text-[1.5rem] rounded-md px-3 py-2 md:px-6 md:py-3 overflow-hidden hover:from-[#6A6185] hover:to-[#B19CD9]
       hover:text-white hover:shadow-[0_0_15px_rgba(177,156,217,0.4)]
       hover:-translate-y-1"
          >
            Start Project
          </button>
        </Link>
      </div>
    </section>
  );
};

export default AimSection;
