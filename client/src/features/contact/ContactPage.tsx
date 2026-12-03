import "../../CSS/Body.css";
import "../../CSS/Contact.css";
import banner from "../../assets/contact-banner.webp";
import "react-phone-input-2/lib/style.css";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useViewport } from "../../hooks/useViewport";
import CollaborateForm from "./CollaborateForm";
import CareerForm from "./CareerForm";
import ContactSideNav from "./ContactSideNav";
import { useContactSections } from "./useContactSections";
import { Container } from "../../components/ui/Container";
import MobileContactPage from "./mobile/MobileContactPage";

const ContactPage = () => {
  const isMobile = useViewport((w) => w < 768);
  const {
    bannerRef,
    collaborateRef,
    careerRef,
    showNav,
    activeSection,
    bannerVisible,
  } = useContactSections(isMobile);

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
      {isMobile ? (
        <MobileContactPage />
      ) : (

      <Container
        className="contact-page-content  relative h-fit w-full pb-[40px] flex"
      >
        <AnimatePresence>
          {showNav && (
            <ContactSideNav activeSection={activeSection} />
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
          <div className="flex flex-col gap-50 pl-0 sm:pl-[25vw] lg:pl-[min(30vw,480px)] 2xl:gap-[200px]  items-center sm:items-start">
            {/* === COLLABORATE SECTION === */}
            <section
              id="collaborate"
              ref={collaborateRef}
              className="flex flex-col w-full items-center"
            >

              {/* Prevent layout shift */}
              <div className="relative flex justify-center items-start w-full">
                <motion.div
                  data-card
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

              <div className="relative flex justify-center items-start w-full">
                <motion.div
                  data-card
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
      </Container>
      )}
    </>
  );
};

export default ContactPage;
