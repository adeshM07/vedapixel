import { useEffect } from "react";
import "../CSS/ServiceInfoPage.css";
import { Link, Navigate, useParams } from "react-router-dom";
import { serviceInfo } from "../content/serviceInfo";
import { motion, useAnimation } from "framer-motion";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import "../CSS/Body.css";
import up from "../assets/upwards.png";
import down from "../assets/downwards.png";
import { ChevronUp, ChevronDown } from "lucide-react";

const ServiceInfoPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      x: ["0%", "-50%"],
      transition: {
        ease: "linear",
        duration: 20,
        repeat: Infinity,
      },
    });
  }, [controls]);

  useEffect(() => {
    const checkScreenSize = () => setIsMobile(window.innerWidth < 1024);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleToggle = (index) => {
    if (isMobile) {
      setActiveIndex(activeIndex === index ? null : index);
    }
  };
  const location = useLocation();
  // The URL is the source of truth (/services/:slug); router state is kept only so the
  // legacy /serviceInfo links keep working.
  const { slug } = useParams();
  const service = (slug || location.state?.askedService)?.toLowerCase();

  const [openIndex, setOpenIndex] = useState(null);

  if (!service || !Object.hasOwn(serviceInfo, service)) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      {/* {service && ( */}
      <div className=" w-full pt-[20px] flex flex-col place-items-center px-4 md:px-15 lg:px-15 xl:px-30 2xl:px-40">
        <div className="w-full text-start   mt-[100px] flex flex-col gap-[1.2rem]">
          <p className="text-[2rem] md:text-[2.5rem] lg:text-[3rem]  text-[#F8F9FA] font-garotaSans font-normal ">
            {serviceInfo[service]?.title}
          </p>
          <p className="text-[1rem] md:text-[1.5rem] text-[#C8C1C1] font-poppins font-normal">
            {serviceInfo[service]?.intro}
          </p>
        </div>
        <div className="w-full  mt-[80px] md:mt-[40px] overflow-hidden">
          <p className="  text-[1.5rem] md:text-[1.8rem] text-start  text-[#C8C1C1] mb-4 font-poppins font-normal">
            Technologies We Use
          </p>

          <div className="relative w-full flex overflow-hidden">
            <motion.div
              className="flex gap-[20px]"
              animate={controls}
              initial={{ x: "0%" }}
              onHoverStart={() => controls.stop()}
              onHoverEnd={() =>
                controls.start({
                  x: ["0%", "-50%"],
                  transition: {
                    ease: "linear",
                    duration: 20,
                    repeat: Infinity,
                  },
                })
              }
            >
              {[
                ...(serviceInfo[service].technologies || []),
                ...(serviceInfo[service].technologies || []),
              ].map((value, index) => (
                <div
                  key={index}
                  className="py-3 px-4 h-fit w-fit rounded-md border border-[#C8C1C1]
                       font-poppins font-normal text-[1rem] md:text-[1.5rem] text-[#C8C1C1]
                       whitespace-nowrap hover:bg-gradient-to-r hover:from-[#BBABEB] hover:to-[#6A6185]
              transition-all duration-300 ease-in-out"
                >
                  {value}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        {/* <div className="h-[20vh] w-[90vw]  md:w-[73vw] relative inline-block"> */}
        {/* <button
            className="rotating-btn w-[90vw] md:w-[73vw] mt-[60px] md:mt-[40px]  font-garota  text-[1.5rem] text-[#C8C1C1] 
             py-3 rounded-md transition-all duration-300 hover:scale-[1.02]"
            style={{
              border: "1.5px solid transparent",
              background:
                "linear-gradient(#101820, #101820) padding-box, linear-gradient(90deg, #BBABEB, #6A6185) border-box",
              borderRadius: "8px",
            }}
          >
            {serviceInfo[service]?.buttonText}
          </button> */}
        <Link to="/contactus" className="w-full">
          <button
            className=" rotating-btn
     relative font-poppins font-normal text-[1rem] md:text-[1.5rem] text-[#C8C1C1]
    w-full mt-[60px] md:mt-[40px]
    rounded-xl px-3  md:px-6 
    overflow-hidden

     border border-[#6A6185]

    transition-all duration-500 ease-in-out
    hover:bg-[linear-gradient(90deg,#bbabeb,#6a6185)]
    hover:text-white
    hover:shadow-[0_0_15px_rgba(177,156,217,0.4)]
    hover:-translate-y-1 h-[55px] md:h-[60px] lg:h-[70px] xl:h-[88px]
  "
          >
            {serviceInfo[service]?.buttonText}
          </button>
        </Link>

        {/* </div> */}
        <div className=" w-full mt-[100px]   flex flex-col gap-[0.8rem]">
          <p className="font-garotaSans font-normal  text-nowrap text-start text-[2.5rem] md:text-[3rem] lg:text-[3rem] xl:text-[3rem] w-full lg:w-full xl:w-full  text-white">
            Our Expertise
          </p>
          <div className="">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-6 md:gap-4 lg:gap-6">
              {serviceInfo[service]?.expertise.map((item, index) => (
                <motion.div
                  key={index}
                  className="
                  
        w-[90vw] sm:w-[42vw] md:w-[30vw] lg:w-[360px] 
        h-[260px] sm:h-[280px] md:h-[160px] 
        flex flex-col justify-center gap-[0.8rem] 
        border border-white rounded-md 
        px-5 py-4  
        transition-all duration-300 
      "
                  style={{
                    transform: "translateZ(0)",
                    background:
                      "linear-gradient(139.47deg, rgba(16, 24, 32, 0.85) -45.69%, rgba(16, 24, 32, 0.95) 54.7%)",
                  }}
                >
                  <p className="text-[1.5rem]  md:text-[1.5rem]  xl:text-[1.5rem] service-desc text-[#F8F9FA] ">
                    {item.title}
                  </p>
                  <p className="text-[#C8C1C1] service-desc text-[1rem] md:text-[1rem] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        {/* <div className="relative mt-[150px] md:mt-[100px] w-full">
          <p className="text-[2rem] md:text-[4rem] font-garotaSans  bg-gradient-to-b font-bold  from-[#C7B9F6] to-[#6A6185] bg-clip-text text-transparent leading-[1] absolute -top-5 md:-top-11 left-0 z-20 ">
            Why choose VedaPixel ?
          </p>
          <div
            className=" [@media(min-width:300px)_and_(max-width:450px)]:min-h-[22vh] min-h-[23.5vh]  flex place-items-center px-2 md:px-14 md:max-h-[42vh] lg:min-h-[21vh] xl:min-h-[40vh] [@media(min-width:2550px)]:min-h-[20vh] border-2 rounded-b-[50px] rounded-tr-[50px] md:rounded-b-[80px] md:rounded-tr-[80px]"
            style={{
              background:
                "linear-gradient(139.47deg, rgba(47, 54, 64, 0.8) -45.69%, rgba(16, 24, 32, 0.8) 54.7%)",
              backdropFilter: "blur(12px) saturate(180%)",
              WebkitBackdropFilter: "blur(12px) saturate(180%)",
              border: "2px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
            }}
          >
            <ul className="list-disc md:mt-5 list-inside space-y-2">
              {serviceInfo[service]?.whyUs.map((value, index) => (
                <li
                  key={index}
                  className=" font-poppins font-normal [@media(min-width:300px)_and_(max-width:450px)]:text-[11px] text-[0.6rem] md:text-[1rem] lg:text-[1.2rem] xl:text-[1.3rem] 2xl:text-[1.5rem] text-[#C8C1C1] "
                >
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div> */}
        {/* <div className="relative mt-[150px] md:mt-[100px] w-full">

          <div
            id="whyVedapixel"
            className="relative isolate overflow-hidden
    [@media(min-width:300px)_and_(max-width:450px)]:min-h-[22vh]
    min-h-[23.5vh] flex place-items-center px-2 md:px-14
    md:max-h-[42vh] lg:min-h-[21vh] xl:min-h-[336px] 2xl:min-h-[386px]
    [@media(min-width:2550px)]:min-h-[20vh]
    rounded-b-[50px] rounded-tr-[50px]
    md:rounded-b-[80px] md:rounded-tr-[80px]"
          >

            <div
              className="absolute inset-0 pointer-events-none z-30
      rounded-b-[50px] rounded-tr-[50px]
      md:rounded-b-[80px] md:rounded-tr-[80px]
       border-white/40"
            />

          
            <ul className="relative z-20 list-disc md:mt-5 list-inside space-y-2">
              {serviceInfo[service]?.whyUs.map((value, index) => (
                <li
                  key={index}
                  className="font-poppins font-normal
          [@media(min-width:300px)_and_(max-width:450px)]:text-[11px]
          text-[0.6rem] md:text-[1rem] lg:text-[1.2rem]
          xl:text-[1.3rem] 2xl:text-[1.5rem]
          text-[#C8C1C1]"
                >
                  {value}
                </li>
              ))}
            </ul>

          </div>
        </div> */}

        <div className="flex flex-col mt-[100px] w-full gap-[0.8rem]">
          <p className="text-[2rem] md:text-[3rem] text-[#F8F9FA] font-garotaSans font-normal">
            Our Process
          </p>

          <div>
            {serviceInfo[service]?.process.map((item, index) => (
              <div
                key={index}
                className="flex flex-row items-center md:items-center gap-3 md:gap-1 "
              >
                {/* Step number */}
                <p className="text-[#C8C1C1] w-[8vw] sm:w-[6vw] md:w-[3vw]  text-[20px] md:text-[30px] lg:text-[40px] xl:text-[30px]">
                  {index + 1}.
                </p>

                {/* Step content */}
                <div
                  onClick={() => handleToggle(index)}
                  className="group relative flex flex-col border border-gray-800 border-l-white rounded-lg pl-4 md:pl-4 cursor-pointer text-[#F8F9FA] text-[1rem] md:text-[1.4rem] w-full  gap-1 py-2 md:py-3 transition-all duration-300 ease-in-out hover:border-[#BBABEB]/40"
                >
                  {/* Title */}
                  <p
                    className={`  ${activeIndex === index
                        ? "border-[#BBABEB]/40 text-[#BBABEB]"
                        : "text-[#F8F9FA] hover:border-[#BBABEB]/40"
                      } text-left font-garotaSans font-normal text-[20px] md:text-[30px] lg:text-[40px] xl:text-[30px]  hover:text-[#BBABEB] z-10`}
                  >
                    {item.title}
                  </p>

                  {/* Description */}
                  <div
                    className={`
              text-[0.8rem] md:text-[1.2rem] transition-all duration-500 ease-in-out overflow-hidden
              ${isMobile
                        ? activeIndex === index
                          ? "max-h-[500px] opacity-100 mt-2"
                          : "max-h-0 opacity-0 mt-0"
                        : "opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-[500px] group-hover:mt-2"
                      }
            `}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex mt-[100px] flex-col gap-[1.3rem]">
          <p className="text-[2.3rem] md:text-[2.7rem] gap-2 service-title text-[#F8F9FA] flex place-items-center">
            FAQs
            <span>
              <ChevronDown
                onClick={() => setShowFAQ(!showFAQ)}
                size={44}
                color="#BBABEB"
                className={`${showFAQ ? "hidden" : "block"} cursor-pointer`}
              />
              <ChevronUp
                onClick={() => setShowFAQ(!showFAQ)}
                size={44}
                color="#BBABEB"
                className={`${showFAQ ? "block" : "hidden"} cursor-pointer`}
              />
            </span>
          </p>
          <div
            className={`bg-[#0e141d]/50 backdrop-blur-lg  border rounded-lg border-[#F8F9FA] ${showFAQ ? "block" : "hidden"
              }`}
          >
            {serviceInfo[service]?.faq.map((faq, index) => (
              <div key={index} className="border-b border-[#2a2f37] ">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center px-6 py-5 text-left text-[#F8F9FA] hover:text-[#BBABEB] transition-all duration-200"
                >
                  <span
                    className={`  ${openIndex === index
                        ? "text-[#BBABEB]"
                        : "text-[#F8F9FA] hover:text-[#BBABEB]"
                      } text-[1rem] cursor-pointer w-[90%] md:text-[1.2rem] lg:text-[1.5rem] xl:text-[20px] font-poppins font-normal `}
                  >
                    {faq.question}
                  </span>
                  <span className="text-[#BBABEB] cursor-pointer text-[1rem] md:text-2xl">
                    {openIndex === index ? (
                      <img src={up} className="h-[25px] w-[25px]"></img>
                    ) : (
                      <img className="h-[25px] w-[25px]" src={down}></img>
                    )}
                  </span>
                </button>

                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40 py-0" : "max-h-0"
                    }`}
                >
                  <p className="text-[#C8C1C1] service-desc text-[0.8rem] md:text-[1rem] leading-relaxed pb-3">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* )} */}
    </>
  );
};

export default ServiceInfoPage;
