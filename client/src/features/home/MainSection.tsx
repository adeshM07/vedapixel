import Body from "./Body";
import Contact from "./Contact";
import { motion } from "framer-motion";
import Industries from "./Industries";
import MarqueeRow from "./MarqueeRow";
import { marqueeRowD } from "../../content/marquee";
import { Container } from "../../components/ui/Container";
import { useViewport } from "../../hooks/useViewport";
import MobileIndustries from "./mobile/MobileIndustries";
import MobileEngagement from "./mobile/MobileEngagement";

const MainSection = () => {
  const isMobile = useViewport((w) => w < 768);

  return (
    <>
      {/* Phones: this gap and the one in Body set the space between sections. */}
      <div className={`flex flex-col w-full ${isMobile ? "gap-[72px] font-poppins" : "gap-4"}`}>
        <Body></Body>
        {isMobile ? (
          <>
            <MobileIndustries />
            <MobileEngagement />
          </>
        ) : (
          <>
        <Industries></Industries>
        <Container className="w-full  mt-[70px]    md:mt-[70px] lg:mt-[100px] 2xl:mt-[140px] [@media(min-width:2000px)]:mt-[150px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="   flex flex-col [@media(min-width:300px)_and_(max-width:410px)]:gap-0 gap-7"
          >
            <p
              className=" md:pl-0 text-[2.4rem] leading-12 md:text-[4rem]  font-bold font-garotaSans text-transparent bg-gradient-to-b from-[#BBABEB] md:leading-16 to-[#6A6185] bg-clip-text inline-block"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Want to explore the possibilities?
            </p>
            <MarqueeRow items={marqueeRowD} variant="plain" duration={75} />
          </motion.div>
        </Container>
          </>
        )}
        <Contact></Contact>
      </div>
    </>
  );
};

export default MainSection;
