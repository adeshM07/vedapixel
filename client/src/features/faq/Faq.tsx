import "../../CSS/ServiceInfoPage.css";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import down from "../../assets/downwards.png";
import up from "../../assets/upwards.png";
import { faqs } from "../../content/faqs";
import { Container } from "../../components/ui/Container";
import { useViewport } from "../../hooks/useViewport";
import MobileFaq from "./MobileFaq";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isPhone = useViewport((w) => w < 768);

  return (
    <>
      <Helmet>
        <title>Vedapixel FAQs – Services, Pricing & Process</title>
        <meta
          name="description"
          content="Find answers to common questions about Vedapixel’s services, pricing, timelines and development process."
        />
      </Helmet>
      {isPhone ? (
        <MobileFaq />
      ) : (
      <Container className="flex  justify-center mt-[60px] w-full h-fit">
        <div className="w-[90vw] md:w-[90vw] lg::w-[73vw] flex mt-[60px] flex-col gap-[1.3rem]">
          <h1 className="text-[3rem] service-title text-[#BBABEB]">FAQs</h1>
          <div className="bg-[#0e141d]/50 backdrop-blur-lg border rounded-lg border-[#F8F9FA]">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b  border-[#2a2f37]">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full  flex justify-between items-center px-6 py-5 text-left text-[#F8F9FA] hover:text-[#BBABEB] transition-all duration-200"
                >
                  <span
                    className={`${
                      openIndex === index ? "text-[#BBABEB]" : "text-[#F8F9FA]"
                    } text-[1.2rem] cursor-pointer  w-[90%] md:text-[20px] font-poppins font-normal `}
                  >
                    {faq.question}
                  </span>
                  <span className="text-[#BBABEB] cursor-pointer text-[0.8rem] md:text-2xl">
                    {openIndex === index ? (
                      <img
                        src={up}
                        className=" h-[2vh] w-[5vw] md:h-[25px] md:w-[25px]"
                      ></img>
                    ) : (
                      <img
                        className="h-[2vh] w-[5vw] md:h-[25px] md:w-[25px]"
                        src={down}
                      ></img>
                    )}
                  </span>
                </button>

                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-40 py-3" : "max-h-0"
                  }`}
                >
                  <p className="text-[#C8C1C1] font-poppins font-normal text-[1rem] md:text-[0.9rem] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
      )}
    </>
  );
};

export default Faq;
