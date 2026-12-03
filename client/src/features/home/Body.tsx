// Home page body: composes the sections. The team popup and team section live here.
import { useState, useRef, useMemo } from "react";
import "../../CSS/Body.css";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import profileImg from "../../assets/profileImg.png";
import adesh from "../../assets/adesh.png";
import susmita from "../../assets/adesh.png";
import shruti from "../../assets/adesh.png";
import { Link } from "react-router-dom";
import SectionWrapper from "../../components/common/SectionWrapper";
import { useSmoothVisibility } from "../../hooks/useSmoothVisibility";
import { useViewport } from "../../hooks/useViewport";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useSideNavVisibility } from "../../hooks/useSideNavVisibility";
import SideNav from "./sections/SideNav";
import AimSection from "./sections/AimSection";
import ServicesSection from "./sections/ServicesSection";
import ProcessSection from "./sections/ProcessSection";
import { Container } from "../../components/ui/Container";

const Body = () => {
  const [showTeamPopup, setShowTeamPopup] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const isMobile = useViewport((w) => w < 768);
  const navTop = useViewport((w) => (w >= 1024 ? "180px" : "280px"));

  const bodyRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);
  const sections = useMemo(
    () => ({ about: aboutRef, services: servicesRef, process: processRef, team: teamRef }),
    []
  );

  const [teamTitleRef, teamVisible] = useSmoothVisibility(120, 600);
  const activeSection = useActiveSection(sections, "about");
  const showSideNav = useSideNavVisibility(bodyRef);
  const scrollToSection = (id: string) =>
    sections[id as keyof typeof sections].current?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <>
      <Helmet>
        <title>Vedapixel – Web, App & Digital Solutions Company</title>
        <meta
          name="description"
          content="Vedapixel is a digital solutions company offering web development, mobile app development, SEO and branding services to help businesses grow online."
        />
        {/* <link rel="canonical" href="https://vedapixel.com/" /> */}
      </Helmet>
      {/* ✅ Team Popup */}
      {/* <Helmet>
        <title>  
          Creative Digital Agency | Web Design & Branding – VedaPixel
        </title>
        <meta
          name="description"
          content="VedaPixel is a creative digital agency offering web design, branding, UI/UX design, SEO, and digital marketing services to grow your business."
        />
        <link rel="canonical" href="https://vedapixel.com" />
      </Helmet> */}
      {/* Empty on purpose: it takes one flex gap, which sets the space above the content. */}
      <SectionWrapper></SectionWrapper>
      <AnimatePresence>
        {showTeamPopup && (
          <motion.div
            className=" fixed mt-20 inset-0 bg-black/50 backdrop-blur-[8px] flex justify-center items-center  px-4 sm:px-6 z-999"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ zIndex: 9999 }}
          >
            <motion.div
              className="relative  w-full max-w-[95vw] md:w-[700px] overflow-y-scroll md:overflow-x-scroll no-scrollbar h-[85vh] lg:w-[80vw]  md:h-[85vh]
                   flex flex-col gap-6 sm:gap-8 md:gap-10
                   rounded-[30px] sm:rounded-[40px]
                   border border-white/20 bg-white/10 backdrop-blur-[20px]
                   shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
                    p-4 sm:p-6 md:p-8 pt-10 "
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <button
                className="absolute md:top-4 right-6 text-white text-[24px] hover:text-[#b19cd9] transition-all"
                onClick={() => setShowTeamPopup(false)}
              >
                ✕
              </button>

              <p className="popup-teamCard-title text-white text-center md:text-left text-[2rem] lg:text-[39px] pb-14 font-semibold">
                Meet Our Team
              </p>

              <div className="flex flex-col  sm:flex-row sm:flex-wrap justify-center gap-16 sm:gap-8 lg:gap-24 px-2 sm:px-4 pb-10">
                {[
                  {
                    name: "Sunil MB",
                    role: "Co-Founder - MD / CEO",
                    img: "adesh",
                  },
                  { name: "Nithin MB", role: "Co-Founder - MD" },
                  { name: "Nisarga M", role: "Head of Operations" },
                  { name: "Abhishek", role: "HR" },
                ].map((member, i) => (
                  <div
                    key={i}
                    className="relative flex justify-start w-full sm:w-[45%] md:w-[46%] lg:w-[32vw]
                h-[100px] sm:h-[130px] md:h-[150px]  lg:h-[20vh]
                rounded-t-[50px] rounded-br-[50px]
                bg-[#9C90BD]/90 border border-white/20 
                shadow-[0_8px_25px_rgba(156,144,189,0.4)]
                backdrop-blur-[6px]
                hover:shadow-[0_12px_30px_rgba(156,144,189,0.7)]
                transition-all duration-500"
                  >
                    <img
                      src={profileImg}
                      alt="Profile"
                      className="absolute bottom-0 left-0 object-cover h-[150px] md:h-[200px] -translate-y-[10px]"
                    />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[60%] flex flex-col justify-center items-start pl-7 md:pl-5">
                      <p className="text-white font-bold text-[1rem] lg:text-[22px]">
                        {member.name}
                      </p>
                      <p className="text-[#E4E3E3] text-[0.85rem] lg:text-[14px]">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✅ Main Body */}
      <Container ref={bodyRef} className="body-content relative min-h-screen flex flex-col  transition-all duration-700 ease-out w-full pt-[6vw]">
        {/* Sidebar Nav */}
        <AnimatePresence>
          {!isMobile && showSideNav && (
            <SideNav activeSection={activeSection} onSelect={scrollToSection} top={navTop} />
          )}
        </AnimatePresence>

        {/* ✅ Content */}
        <div className="flex   flex-col gap-[3rem] w-full place-items-end">
          <AimSection sectionRef={aboutRef} isMobile={isMobile} />
          <ServicesSection sectionRef={servicesRef} isMobile={isMobile} />
          <ProcessSection sectionRef={processRef} isMobile={isMobile} />
          {/* --- Our Team --- */}
          <section
            id="team"
            ref={teamRef}
            className="flex  flex-col gap-[12px] mt-[2vw] [@media(min-width:300px)_and_(max-width:470px)]:w-full"
          >
            {isMobile && (
              <motion.p
                ref={teamTitleRef}
                animate={{
                  opacity: teamVisible ? 1 : 0,
                  y: teamVisible ? 0 : 25,
                  scale: teamVisible ? 1 : 0.97,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative my-[30px] text-center text-[clamp(1.3rem,4vw,2rem)] font-semibold
                  bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185]
                  bg-clip-text text-transparent inline-block"
              >
                Ready to Begin
                <motion.span
                  className="absolute left-1/2 -translate-x-1/2 bottom-[-5px] h-[2px] w-[35%]
                 bg-gradient-to-r from-[#C7B9F6] via-[#A699D9] to-[#6A6185] rounded-full"
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                  viewport={{ once: false, amount: 0.4 }}
                />
              </motion.p>
            )}

            {/* <div className="relative mb-[30px] w-full  md:w-[50vw]  mx-auto">
              <p className="begin-title text-[9vw] md:text-[clamp(1.8rem,4vw,4rem)] font-extrabold bg-gradient-to-b from-[#C7B9F6] to-[#6A6185] bg-clip-text text-transparent leading-[1] absolute top-0 left-0 z-20">
                Hello!
              </p>
              <div
              id="helloSection"
                className=" relative  p-[clamp(1.5rem,3vw,2.3rem)] mt-[clamp(20px,3vw,30px)] rounded-tr-[60px] rounded-b-[60px] sm:rounded-tr-[70px] sm:rounded-b-[70px] md:rounded-tr-[80px] md:rounded-b-[80px] shadow-xl transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(139.47deg, rgba(47, 54, 64, 0.8) -45.69%, rgba(16, 24, 32, 0.8) 54.7%)",
                  backdropFilter: "blur(12px) saturate(180%)",
                  WebkitBackdropFilter: "blur(12px) saturate(180%)",
                  border: "2px solid rgba(255, 255, 255, 0.15)",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                }}
              >
                <div className="flex flex-col justify-center items-start h-full space-y-3">
                  <p className="begin-card-title text-[clamp(1.3rem,2.5vw,3rem)] text-white font-semibold leading-tight">
                    we are experienced innovators building scalable digital platforms
                  </p>

                  <p className="begin-card-desc text-[#C8C1C1] text-[clamp(0.9rem,1.8vw,1.5rem)]">
                    Driving enterprise & consumer innovation
                  </p>

                  <div className="relative inline-block">
                   <button
  disabled={isDisabled}
  onClick={isDisabled ? () => setShowTeamPopup(true) : undefined}
  className={`
    rotating-btn relative font-garota
    text-[12px] md:text-[16px]
    rounded-md w-[25vw] h-[4vh]
    md:h-[clamp(50px,6vh,55px)]
    md:w-[clamp(110px,10vw,160px)]
    overflow-hidden transition-all

    ${isDisabled
      ? "bg-gray-400 text-gray-600 cursor-not-allowed opacity-60"
      : "text-[#b19cd9] cursor-pointer hover:from-[#6A6185] hover:to-[#B19CD9] hover:text-white hover:shadow-[0_0_15px_rgba(177,156,217,0.4)] hover:-translate-y-1"}
  `}
>
  Our Team
</button>
                  </div>
                </div>
              </div>
            </div> */}

            <div
              id="helloSections"
              className="relative pt-5 w-[95%] [@media(min-width:300px)_and_(max-width:410px)]:h-[155px] h-[180px] md:w-[490px] md:-[200px] lg:w-[620px] lg:h-[300px] xl:w-[763px] xl:h-[347px]"
            >
              <div className=" [@media(min-width:300px)_and_(max-width:400px)]:py-2 py-4 px-[clamp(1.5rem,3vw,2.3rem)]  sm:p-[clamp(1.5rem,3vw,2.3rem)] sm:mt-[clamp(20px,3vw,30px)]   transition-all duration-300">
                <div className=" flex flex-col justify-center sm:pl-5  h-full space-y-[10px] sm:space-y-3 ">
                  <p className="font-garotaSans sm:text-[clamp(1.3rem,2.5vw,3rem)] xl:text-[48px] text-white font-normal leading-tight">
                    we are experienced innovators building scalable digital
                    platforms
                  </p>

                  <p className="begin-card-desc text-[#C8C1C1] text-[0.7rem] sm:text-[clamp(0.9rem,1.8vw,1.5rem)]">
                    Driving enterprise & consumer innovation
                  </p>

                  <div className="relative inline-block">
                    <Link to="/about">
                      <button
                        // disabled={isDisabled}
                        // onClick={
                        //   isDisabled ? () => setShowTeamPopup(true) : undefined
                        // }
                        className={`
    rotating-btn relative font-garota
    text-[12px] md:text-[16px]
    rounded-md w-[25vw] h-[4.5vh]
    md:w-[14vw] md:h-[4vh]
    lg:h-[clamp(50px,6vh,55px)]
    lg:w-[clamp(110px,10vw,160px)]
    overflow-hidden transition-all

    ${
      isDisabled
        ? "bg-gray-400 text-gray-600 cursor-not-allowed opacity-60"
        : "text-[#b19cd9] cursor-pointer hover:from-[#6A6185] hover:to-[#B19CD9] hover:text-white hover:shadow-[0_0_15px_rgba(177,156,217,0.4)] hover:-translate-y-1"
    }
  `}
                      >
                        Our Team
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
};

export default Body;
