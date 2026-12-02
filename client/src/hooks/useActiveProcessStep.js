import { useEffect, useState } from "react";

/** On mobile, tracks which ".process-step" is closest to the viewport centre. */
export function useActiveProcessStep(isMobile) {
  const [activeStep, setActiveStep] = useState(null);

  useEffect(() => {
    if (!isMobile) return;

    const stepElements = document.querySelectorAll(".process-step");

    const handleScroll = () => {
      let closestIndex = null;
      let closestDistance = Infinity;

      stepElements.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const distanceToCenter = Math.abs(
          rect.top + rect.height / 2 - window.innerHeight / 2,
        );
        if (distanceToCenter < closestDistance) {
          closestDistance = distanceToCenter;
          closestIndex = i;
        }
      });

      setActiveStep(closestIndex);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  return activeStep;
}
