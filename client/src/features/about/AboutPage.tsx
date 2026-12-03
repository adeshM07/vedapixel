import "../../CSS/About.css";
import { motion, type Variants } from "framer-motion";
import aboutImg from "../../assets/aboutEntireSectionImg.webp";
import SectionWrapper from "../../components/common/SectionWrapper";
import { Helmet } from "react-helmet-async";
import { useViewport } from "../../hooks/useViewport";
import MobileAbout from "./MobileAbout";

const AboutPage = () => {
  const isPhone = useViewport((w) => w < 768);






  const headingVariant: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const paragraphVariant: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut", delay: 0.4 },
    },
  };

  const glowTextVariant: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut", delay: 0.8 },
    },
  };

  return (
    <>
      <Helmet>
        <title>About Vedapixel – Digital Growth & Technology Experts</title>
        <meta
          name="description"
          content="Learn about Vedapixel, our mission, vision and expertise in delivering scalable web, app and digital solutions for modern businesses."
        />
      </Helmet>
      {isPhone ? (
        <MobileAbout />
      ) : (
      <SectionWrapper>
        <div
          id="about"
          className="  flex mt-[192px] flex-col gap-20 relative overflow-hidden"
        >
          {/* --- Top Text Section --- */}
          <div className="w-full  h-[auto] md:h-[40vh] lg:h-auto flex flex-col   gap-[20px] ">
            <motion.h1
              className="font-garotaSans font-normal  text-[2rem] md:text-[3rem] text-white "
              variants={headingVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              Our Company
            </motion.h1>

            <motion.p
              className="font-poppins font-normal text-[1rem] md:text-[1.5rem] text-[#C8C1C1] text-left"
              variants={paragraphVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              Vedapixel Tech Solutions Pvt. Ltd. is a technology company focused
              on building reliable, scalable, and user-centric digital products.
              We help businesses transform complex requirements into structured,
              high-performance platforms. Our approach combines strong product
              thinking, clean system architecture, and disciplined execution.
              From early-stage startups to established enterprises, we work as a
              long-term technology partner-not just a development vendor.{" "}
            </motion.p>

            <motion.p
              className="font-garotaSans font-normal  mt-4 md:mt-1  text-[1.4rem] md:text-[3rem] text-[#BBABEB] text-end"
              variants={glowTextVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              We deliver Impact
            </motion.p>
          </div>

          <img src={aboutImg} alt="" className="" />

          {/* --- Background + Boxes Section --- */}
        </div>
      </SectionWrapper>
      )}
    </>
  );
};

export default AboutPage;
