import { useEffect } from "react";

/** Desktop: highlights the ".process-step" nearest the viewport centre (title + inner border colour). */
export function useProcessStepHighlight() {
  useEffect(() => {
    const stepElements = document.querySelectorAll(".process-step");

    const handleScroll = () => {
      let closestStep = null;
      let closestDistance = Infinity;

      // Step 1: find the step closest to viewport center
      stepElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const distanceToCenter = Math.abs(
          rect.top + rect.height / 2 - window.innerHeight / 2,
        );
        if (distanceToCenter < closestDistance) {
          closestDistance = distanceToCenter;
          closestStep = el;
        }
      });

      // Step 2: reset all titles & borders
      stepElements.forEach((el) => {
        const title = el.querySelector(".process-title");
        const box = el.querySelector("div.flex.border-2");
        if (title) {
          title.style.color = "#C8C1C1";
          title.style.transition = "color 0.4s ease";
        }
        if (box) {
          // reset all sides to white
          box.style.borderTopColor = "#101820";
          box.style.borderBottomColor = "#101820";
          box.style.borderLeftColor = "#101820";
          box.style.borderRightColor = "#101820";
          box.style.transition = "border-color 0.4s ease";
        }
      });

      // Step 3: highlight the active one (title + inner border)
      if (closestStep) {
        const activeTitle = closestStep.querySelector(".process-title");
        const activeBox = closestStep.querySelector("div.flex.border-2");

        // detect if this step is on left or right
        const isLeft = closestStep.classList.contains("md:justify-end");

        if (activeTitle) {
          activeTitle.style.color = "#BBABEB";
          activeTitle.style.transition = "color 0.4s ease";
        }

        if (activeBox) {
          // Keep all sides white but color only the center side purple
          activeBox.style.borderTopColor = "#101820";
          activeBox.style.borderBottomColor = "#101820";

          if (isLeft) {
            // box is on left → right border is the inner side
            activeBox.style.borderRightColor = "#101820";
            activeBox.style.borderLeftColor = "#BBABEB";
          } else {
            // box is on right → left border is the inner side
            activeBox.style.borderLeftColor = "#101820";
            activeBox.style.borderRightColor = "#BBABEB";
          }

          activeBox.style.transition = "border-color 0.4s ease";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
}
