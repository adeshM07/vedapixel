import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";

/** Gradient section heading shown above a home section on mobile; fades with `visible`. */
const SectionTitle = forwardRef<
  HTMLParagraphElement,
  { visible: boolean; children: ReactNode }
>(function SectionTitle({ visible, children }, ref) {
  return (
    <motion.p
      ref={ref}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 25, scale: visible ? 1 : 0.97 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative my-[30px] text-center text-[clamp(1.3rem,4vw,2rem)] font-semibold bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185] bg-clip-text text-transparent inline-block"
    >
      {children}
      <motion.span
        className="absolute left-1/2 -translate-x-1/2 bottom-[-5px] h-[2px] w-[25%] bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185] rounded-full"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        viewport={{ once: false, amount: 0.4 }}
      />
    </motion.p>
  );
});

export default SectionTitle;
