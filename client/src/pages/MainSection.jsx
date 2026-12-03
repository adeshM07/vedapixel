import Body from "../features/home/Body";
import Contact from "../features/home/Contact";
import { motion } from "framer-motion";
import Industries from "../features/home/Industries";
import MarqueeRow from "../features/home/MarqueeRow";
import { marqueeRowD } from "../content/marquee";

const MainSection = () => {
  return (
    <>
      <div className="flex flex-col gap-4 w-full">
        <Body></Body>
        <Industries></Industries>
        <div className="w-full px-4 md:px-15 lg:px-15 xl:px-30 2xl:px-40  mt-[70px]    md:mt-[70px] lg:mt-[100px] 2xl:mt-[140px] [@media(min-width:2000px)]:mt-[150px]">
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
        </div>
        <Contact></Contact>
      </div>
    </>
  );
};

export default MainSection;
