import { useEffect, useRef, useState } from "react";
import "../CSS/Body.css";
import "../CSS/Contact.css";
import banner from "../assets/contact-banner.webp";
import { useLocation } from "react-router-dom";
import "react-phone-input-2/lib/style.css";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useViewport } from "../hooks/useViewport";
import CollaborateForm from "../features/contact/CollaborateForm";
import CareerForm from "../features/contact/CareerForm";

const ContactPage = () => {
  const [showNav, setShowNav] = useState(false);
  const [activeSection, setActiveSection] = useState("banner");
  const isMobile = useViewport((w) => w < 768);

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

  const pageRef = useRef(null);
  const bannerRef = useRef(null);
  const collaborateRef = useRef(null);
  const careerRef = useRef(null);

  // Refs for mobile headings
  const collabTitleRef = useRef(null);
  const careerTitleRef = useRef(null);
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

      const collabRect = collaborateRef.current.getBoundingClientRect();
      const careerRect = careerRef.current.getBoundingClientRect();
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

    let debounceTimer = null;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target._lastRatio = entry.intersectionRatio;
        });

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          let best = { id: "banner", ratio: 0 };
          elements.forEach((el) => {
            const node = el.ref.current;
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

  // ✅ Nav item
  const navItem = (id, label) => {
    const isActive = activeSection === id;
    return (
      <motion.p
        key={id}
        onClick={() =>
          document
            .getElementById(id)
            ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        className="relative cursor-pointer pl-2 pr-[12px] h-[42px] text-[18px] sm:text-[20px] md:text-[24px] flex items-center transition-all duration-300"
        animate={{
          color: isActive ? "#b19cd9" : "#d1d5db",
          x: isActive ? 6 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <motion.span
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#b19cd9] rounded-full"
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isActive ? "100%" : 0,
            width: isActive ? "3px" : 0,
            opacity: isActive ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        />
        {label}
      </motion.p>
    );
  };

  return (
    <>
      <Helmet>
        <title>Contact Vedapixel – Start Your Digital Project Today</title>
        <meta
          name="description"
          content="Get in touch with Vedapixel to discuss your web development, app development or digital solution requirements."
        />
      </Helmet>
      <h1 className="sr-only">Contact Us</h1>

      <div
        ref={pageRef}
        className="contact-page-content  relative h-fit w-full pb-[40px] flex px-4 md:px-15 lg:px-15 xl:px-30 2xl:px-40"
      >
        <AnimatePresence>
          {showNav && !isMobile && (
            <motion.nav
              className="text-white w-[15vw]  flex flex-col gap-[10px]"
              style={{
                position: "fixed",
                top: "180px",
                zIndex: 50,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              {navItem("collaborate", "Collaborate")}
              {navItem("career", "Career")}
            </motion.nav>
          )}
        </AnimatePresence>

        {/* ===== MAIN CONTENT ===== */}
        <div className="flex flex-col   pt-[119px] w-full">
          {/* Banner */}
          <div ref={bannerRef} className="   w-full  flex justify-end">
            <AnimatePresence>
              {bannerVisible && (
                <motion.img
                  key="banner"
                  src={banner}
                  alt="Banner"
                  id="banner"
                  className="w-full 
                             h-[22vh]  sm:h-[25vh] md:h-[28vh] lg:h-[32vh] xl:h-[239px]
                             mb-10 object-contain"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Sections */}
          <div className="flex flex-col gap-50 pl-0 sm:pl-[25vw] lg:pl-[30vw] 2xl:gap-[200px]  items-center sm:items-start">
            {/* === COLLABORATE SECTION === */}
            <section
              id="collaborate"
              ref={collaborateRef}
              className="flex flex-col w-full items-center"
            >
              {isMobile && (
                <motion.p
                  ref={collabTitleRef}
                  className="relative my-[18px] text-center text-[clamp(1.2rem,4vw,1.8rem)] font-semibold
                             bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185]
                             bg-clip-text text-transparent inline-block"
                  initial={{ opacity: 0, y: 18 }}
                  animate={
                    collabTitleVisible
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 18 }
                  }
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  Collaborate
                  <span
                    className="block mt-2 h-[2px] w-[115%] mx-auto rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg,#C7B9F6 0%, #A699D9 50%, #6A6185 100%)",
                    }}
                  />
                </motion.p>
              )}

              {/* Prevent layout shift */}
              <div className="relative flex justify-center items-start w-full">
                <motion.div
                  className="w-full
                             border-2 border-white
                             p-[clamp(20px,3vw,40px)]
                             rounded-xl
                             flex flex-col 
                             gap-[clamp(14px,2vw,22px)]
                             h-auto"
                  style={{
                    background:
                      "linear-gradient(139.47deg, rgba(50, 58, 68) -45.69%, rgba(16, 24, 32) 54.7%)",
                    backdropFilter: "blur(10px) saturate(180%)",
                    WebkitBackdropFilter: "blur(10px) saturate(180%)",
                    border: "2px solid rgba(255, 255, 255, 0.15)",
                    willChange: "opacity, box-shadow, filter",
                    transformOrigin: "center center",
                  }}
                  animate={{
                    opacity: activeSection === "collaborate" ? 1 : 0.5,
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <p className="contact-box-title text-[#BBABEB] text-[clamp(0.9rem,2vw,1.5rem)] md:text-[clamp(0.9rem,1vw,1.5rem)] lg:text-[clamp(0.9rem,2vw,1.5rem)] text-center lg:text-left">
                    Find Your Way Forward, we're here to support.
                  </p>

                  <CollaborateForm />
                </motion.div>
              </div>
            </section>

            {/* === CAREER SECTION === */}
            <section
              id="career"
              ref={careerRef}
              className="flex  flex-col w-full items-center"
            >
              {isMobile && (
                <motion.p
                  ref={careerTitleRef}
                  className="relative my-[18px] text-center text-[clamp(1.2rem,4vw,1.8rem)] font-semibold
                             bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185]
                             bg-clip-text text-transparent inline-block"
                  initial={{ opacity: 0, y: 18 }}
                  animate={
                    careerTitleVisible
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 18 }
                  }
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  Career
                  <span
                    className="block mt-2 h-[2px] w-[105%] mx-auto rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg,#C7B9F6 0%, #A699D9 50%, #6A6185 100%)",
                    }}
                  />
                </motion.p>
              )}

              <div className="relative flex justify-center items-start w-full">
                <motion.div
                  className="w-full
                             border-2 border-white
                             p-[clamp(20px,3vw,40px)]
                             rounded-xl
                             flex flex-col 
                             gap-[clamp(14px,2vw,22px)]
                             h-auto mb-36"
                  style={{
                    background:
                      "linear-gradient(139.47deg, rgba(50, 58, 68) -45.69%, rgba(16, 24, 32) 54.7%)",
                    backdropFilter: "blur(10px) saturate(180%)",
                    WebkitBackdropFilter: "blur(10px) saturate(180%)",
                    border: "2px solid rgba(255, 255, 255, 0.15)",
                    willChange: "opacity, box-shadow, filter",
                    transformOrigin: "center center",
                  }}
                  animate={{
                    opacity: activeSection === "career" ? 1 : 0.5,
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <p className="contact-box-title text-[#BBABEB] md:text-[clamp(0.9rem,1vw,1.5rem)] lg:text-[clamp(0.9rem,2vw,1.5rem)] text-center lg:text-left">
                    Tell us about yourself
                  </p>

                  <CareerForm />
                </motion.div>
              </div>
              <div style={{ height: 0, overflow: "hidden" }}>
                <iframe
                  src="https://www.google.com/maps?q=bangalore&output=embed"
                  width="1"
                  height="1"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
