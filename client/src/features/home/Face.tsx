import type { MotionValue } from "framer-motion";
import "../../CSS/Face.css";
import { motion, useTransform } from "framer-motion";
import HeroIntro from "./HeroIntro";
import { useViewport } from "../../hooks/useViewport";

const Face = ({
  scrollProgress,
  onIntroEnd,
}: {
  scrollProgress: MotionValue<number>;
  onIntroEnd: () => void;
}) => {
  const deviceType = useViewport((w) =>
    w < 768 ? "mobile" : w < 1024 ? "tablet" : "desktop"
  );

  let fadeRange;
  if (deviceType === "mobile") fadeRange = [0.0, 0.1];
  else if (deviceType === "tablet") fadeRange = [0.03, 0.1];
  else fadeRange = [0.05, 0.1];

  const opacity = useTransform(scrollProgress, fadeRange, [1, 0]);

  return (
    <motion.div
      className="relative   w-full h-screen overflow-hidden bg-[#101820] flex justify-center items-center"
      style={{ opacity }}
    >
      <h1 className="sr-only">VedaPixel: Innovation in every Pixel</h1>
      {/* ✅ Responsive Framer design embed */}
      <div className="relative  w-full h-full flex justify-center items-center">
        <div
          className="absolute"
          style={{
            width: "100%",
            height: "100%",
            transformOrigin: "center center",
            transform:
              deviceType === "mobile"
                ? "scale(1.1)"
                : deviceType === "tablet"
                ? "scale(1.2)"
                : "scale(1)",
          }}
        >
          <HeroIntro onEnd={onIntroEnd} />
        </div>
      </div>
    </motion.div>
  );
};

export default Face;
