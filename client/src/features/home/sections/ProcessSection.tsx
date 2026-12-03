import type { RefObject } from "react";
import { motion } from "framer-motion";
import { steps } from "../../../content/process";
import { useNearestStep } from "../../../hooks/useNearestStep";

const ACTIVE = "#BBABEB";
const IDLE_TITLE = "#C8C1C1";
const IDLE_BORDER = "#101820"; // page colour, so the border is invisible

const titleStyle = (active: boolean) => ({ color: active ? ACTIVE : IDLE_TITLE, transition: "color 0.4s ease" });

// The active step colours the border on the side facing away from the centre line.
const boxStyle = (active: boolean, index: number) => ({
  borderTopColor: IDLE_BORDER,
  borderBottomColor: IDLE_BORDER,
  borderLeftColor: active && index % 2 === 1 ? ACTIVE : IDLE_BORDER,
  borderRightColor: active && index % 2 === 0 ? ACTIVE : IDLE_BORDER,
  transition: "border-color 0.4s ease",
});

type Props = {
  sectionRef: RefObject<HTMLElement>;
  isMobile: boolean;
};

const ProcessSection = ({ sectionRef, isMobile }: Props) => {
  const activeStep = useNearestStep(sectionRef, ".process-step", isMobile);

  return isMobile ? (
        <section
          id="process"
          ref={sectionRef}
          className="w-full flex justify-center py-10 px-4 flex-col "
        >
          <div className="w-full flex flex-col gap-10 mx-auto overflow-x-hidden">
            <motion.p
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              className="relative my-[60px] text-center text-[clamp(1.3rem,4vw,2rem)] font-semibold
  bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185]
  bg-clip-text text-transparent inline-block"
            >
              Our Process
              <motion.span
                className="absolute  left-1/2 -translate-x-1/2 bottom-[-5px] h-[2px] w-[35%]
   bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185] rounded-full"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: false, amount: 0.4 }}
              />
            </motion.p>
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className={`process-step flex flex-col gap-2 border border-[#2b2b2b] p-4 rounded-xl bg-[#101820]/40 backdrop-blur-md transition-all duration-500 `}
              >
                <p
                  className="process-title text-[1.4rem] font-semibold"
                  style={titleStyle(index === activeStep)}
                >
                  {step.id}. {step.title}
                </p>
                <p className="text-[#F8F9FA] text-[0.95rem] leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      ) : (
        <section
          id="process"
          ref={sectionRef}
          className="w-full    text-white py-10 sm:py-16  flex flex-col items-end lg:mt-[7vw] overflow-hidden"
        >
          <div className="relative   w-2/3">
            {/* center vertical line */}
            <div className="absolute left-1/2  transform -translate-x-1/2 bg-[#6A6185] w-[1.5px] sm:w-[2px] h-full"></div>

            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`process-step  relative  flex flex-col md:flex-row items-center    ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <div
                  style={boxStyle(index === activeStep, index)}
                  className={`flex border-2 border-white w-full md:w-1/2 ${
                    index % 2 === 0
                      ? "md:justify-end md:pr-3 sm:md:pr-4 lg:pr-12 text-right"
                      : "md:justify-start md:pl-3 sm:md:pl-4 lg:pl-12 text-left"
                  }`}
                >
                  <div className=" rounded-2xl p-3 sm:p-4 md:p-6 w-full md:w-[100%] transition-all duration-500">
                    <motion.h3
                      style={titleStyle(index === activeStep)}
                      className="process-title tracking-[1px] text-nowrap font-garotaSans [@media(min-width:2000px)]:text-[3rem]   text-[#C8C1C1] text-[1.1rem] sm:text-[1.3rem] md:text-[1.5rem] lg:text-[1.7rem] xl:text-[2rem] font-normal mb-2"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      viewport={{ once: false, amount: 0.4 }}
                    >
                      {step.title}
                    </motion.h3>

                    {/* Description hidden on mobile */}
                    <motion.p
                      className="hidden [@media(min-width:2000px)]:text-[1.8rem] font-garotaSans font-normal md:block text-gray-200 text-[1rem] md:text-[1.1rem] lg:text-[1.3rem]
                       leading-tight transition-colors duration-300"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.7,
                        ease: "easeOut",
                        delay: 0.1,
                      }}
                      viewport={{ once: false, amount: 0.4 }}
                    >
                      {step.desc}
                    </motion.p>
                  </div>
                </div>

                {/* Step number */}
                <div
                  className={`absolute about-card-desc transform -translate-y-[110%] w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 flex items-center justify-center rounded-full text-[#C8C1C1] text-[2rem] sm:text-[2.5rem] md:text-[3rem] ${
                    index % 2 === 0
                      ? "md:left-[calc(50%+8px)]"
                      : "md:right-[calc(50%+8px)]"
                  }`}
                >
                  {step.id}.
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      );
};

export default ProcessSection;
