import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

// The observer remembers each section's last ratio on the element itself.
type Observed = HTMLElement & { _lastRatio?: number };

/** Scroll behaviour of the contact page: side nav, active section, banner and mobile titles. */
export function useContactSections(isMobile: boolean) {
  const [showNav, setShowNav] = useState(false);
  const [activeSection, setActiveSection] = useState("banner");

  const location = useLocation();
  const [service, setService] = useState();
  useEffect(() => {
    if (location.state && location.state.status) {
      const { status } = location.state;
      setService(status);
    }
  }, [location.state]);

  useEffect(() => {
    if (service) {
      const careerSection = document.getElementById("career");
      if (careerSection) {
        const yOffset = -120; // 👈 adjust this value as needed (e.g., -100 or -150)
        const y =
          careerSection.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }, [service]);

  const bannerRef = useRef<HTMLDivElement>(null);
  const collaborateRef = useRef<HTMLDivElement>(null);
  const careerRef = useRef<HTMLDivElement>(null);

  // Refs for mobile headings
  const collabTitleRef = useRef<HTMLParagraphElement>(null);
  const careerTitleRef = useRef<HTMLParagraphElement>(null);
  const [collabTitleVisible, setCollabTitleVisible] = useState(false);
  const [careerTitleVisible, setCareerTitleVisible] = useState(false);

  const [bannerVisible, setBannerVisible] = useState(true);

  // ✅ Smooth nav visibility logic
  // ✅ Smooth nav visibility logic — FINAL VERSION (stays visible slightly into Career)
  useEffect(() => {
    if (!collaborateRef.current || !careerRef.current) return;

    const handleScroll = () => {
      if (isMobile) {
        setShowNav(false);
        return;
      }

      const collabRect = collaborateRef.current!.getBoundingClientRect();
      const careerRect = careerRef.current!.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // ✅ Conditions:
      // 1️⃣ Nav appears once Collaborate enters viewport
      // 2️⃣ Nav remains visible while Collaborate is still around
      // 3️⃣ Nav stays slightly into Career (15–20% of its height visible)
      const collabInView =
        collabRect.top < windowHeight * 0.8 && collabRect.bottom > 100;

      const careerOverlap =
        careerRect.top < windowHeight * 0.85 &&
        careerRect.top > -windowHeight * 0.2;
      // 👆 keeps nav visible until 20% of Career passes top

      const shouldShow = collabInView || careerOverlap;

      setShowNav(shouldShow);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  // ✅ Active section observer
  useEffect(() => {
    const elements = [
      { id: "banner", ref: bannerRef },
      { id: "collaborate", ref: collaborateRef },
      { id: "career", ref: careerRef },
    ];

    let debounceTimer: ReturnType<typeof setTimeout> | undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          (entry.target as Observed)._lastRatio = entry.intersectionRatio;
        });

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          let best = { id: "banner", ratio: 0 };
          elements.forEach((el) => {
            const node: Observed | null = el.ref.current;
            const ratio =
              node && typeof node._lastRatio === "number" ? node._lastRatio : 0;
            if (ratio > best.ratio) best = { id: el.id, ratio };
          });
          if (best.ratio > 0) setActiveSection(best.id);
        }, 120);
      },
      {
        threshold: isMobile
          ? [0.1, 0.25, 0.5]
          : [0, 0.1, 0.25, 0.4, 0.6, 0.8, 1],
      },
    );

    elements.forEach((el) => {
      if (el.ref.current) obs.observe(el.ref.current);
    });

    return () => {
      clearTimeout(debounceTimer);
      obs.disconnect();
    };
  }, [isMobile]);

  // ✅ Banner fade-out observer
  useEffect(() => {
    if (!bannerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setBannerVisible(entry.intersectionRatio > 0.05),
      { threshold: [0, 0.05, 0.15, 0.3] },
    );
    obs.observe(bannerRef.current);
    return () => obs.disconnect();
  }, []);

  // ✅ Mobile heading visibility observer
  useEffect(() => {
    if (!isMobile) {
      setCollabTitleVisible(false);
      setCareerTitleVisible(false);
      return;
    }

    const titleEls = [
      { ref: collabTitleRef, setVisible: setCollabTitleVisible },
      { ref: careerTitleRef, setVisible: setCareerTitleVisible },
    ];

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === collabTitleRef.current)
            setCollabTitleVisible(entry.intersectionRatio > 0.2);
          if (entry.target === careerTitleRef.current)
            setCareerTitleVisible(entry.intersectionRatio > 0.2);
        });
      },
      { threshold: [0, 0.15, 0.25, 0.5] },
    );

    titleEls.forEach((t) => {
      if (t.ref.current) obs.observe(t.ref.current);
    });

    return () => obs.disconnect();
  }, [isMobile]);

  return {
    bannerRef,
    collaborateRef,
    careerRef,
    collabTitleRef,
    careerTitleRef,
    showNav,
    activeSection,
    bannerVisible,
    collabTitleVisible,
    careerTitleVisible,
  };
}
