import { SITE } from "../config/site";
import logo from "../assets/vedaPixelLogo.png";
import "../CSS/Footer.css";
import icon from "../assets/send.png";
import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import sent from "../assets/sent.png";
import { useState } from "react";
import {
  Phone,
  Mail,
  Copyright,
  Instagram,
  Linkedin,
} from "lucide-react";
import { PAGE_GUTTER } from "../components/ui/Container";

const Footer = ({ className = "" }: { className?: string }) => {
  const [email, setEmail] = useState("");
  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );
  // Animation variants
  const container: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 25 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <>
      <motion.footer
        className={`w-full ${PAGE_GUTTER} py-10 mt-20 sm:mt-32 bg-transparent ${className}`}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.1 }}
      >
        <motion.div
          className="flex  flex-col md:flex-row justify-between items-start gap-10 md:gap-0  2xl:gap-0"
          variants={container}
        >
          <motion.div
            className="footer-company-info  w-full md:w-5/6 2xl:w-3/6 flex flex-col items-start gap-4"
            variants={item}
          >
            {/* go throw this at last */}
            <Link to="/">
              <img
                src={logo}
                alt="VedaPixel Logo"
                className="w-[60px] md:w-[50px] sm:w-[80px] 2xl:w-[min(5vw,80px)]"
              />
            </Link>
            {/* this too  */}
            <div className="">
              <p className="footer-company-name text-white text-[clamp(1.4rem,4vw,2.3rem)] md:text-[clamp(1.4rem,2vw,2.3rem)] 2xl:text-[clamp(1.4rem,4vw,2.3rem)] font-semibold leading-tight ">
                VedaPixel
              </p>
              <p className="font-poppins text-white text-[clamp(0.6rem,2vw,1rem)] md:text-[clamp(0.7rem,1.2vw,1rem)] xl:text-[0.8rem]">
                Innovation in every Pixel
              </p>
            </div>
            {isMobile ? (
              false
            ) : (
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="flex items-center gap-2 cursor-pointer">
                    <Mail size={18} className="text-[#BBABEB]" />
                    <a
                      href={SITE.emailHref}
                      className="text-[#E4E3E3] text-[clamp(0.8rem,2vw,1rem)] md:text-[clamp(0.8rem,1.2vw,1rem)] 2xl:text-[clamp(0.8rem,2vw,1rem)]"
                    >
                      {SITE.email}
                    </a>
                  </div>
                  <div className="hidden sm:block text-white">|</div>
                  <div className="flex items-center gap-2 cursor-pointer">

                  {/* for gat */}
                    <Phone size={18} className="text-[#BBABEB]" />
                    <a
                      href={SITE.phoneHref}
                      onClick={() => {
                        window.gtag?.("event", "click_call", {
                          event_category: "Contact",
                          event_label: "Phone Click",
                        });
                      }}
                      className="text-[#E4E3E3] text-[clamp(0.8rem,2vw,1rem)] no-underline md:text-[clamp(0.8rem,1.2vw,1rem)] 2xl:text-[clamp(0.8rem,2vw,1rem)]"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <p className="text-[#F8F9FA] flex gap-3 place-items-center text-[clamp(0.6rem,2vw,0.9rem)] md:text-[clamp(0.6rem,1.2vw,0.9rem)] 2xl:text-[clamp(0.6rem,2vw,0.9rem)]">
                  <Copyright size={12} className="text-[#BBABEB]" />
                  2026 VedaPixel Tech Solution Pvt. Ltd. All Rights Reserved.
                </p>
              </div>
            )}
          </motion.div>

          {/* ✅ Middle + Right Sections */}
          <motion.div
            className="flex  flex-col md:flex-row justify-between w-full 2xl:w-4/6 gap-10 sm:gap-0"
            variants={container}
          >
            {/* Footer Navigation */}
            <motion.div
              className="footer-nav  w-full sm:w-1/2 2xl:w-1/3 md:pl-[10%] flex flex-col items-start gap-3"
              variants={item}
            >
              <Link to="/about">
                <p className="footer-nav-links text-[#C8C1C1] text-[clamp(0.9rem,2vw,1.1rem)] md:text-[14px] 2xl:text-[clamp(0.9rem,2vw,1.1rem)] font-semibold mb-1 hover:text-[#b19cd9] transition">
                  About Us
                </p>
              </Link>
              <Link to="/services">
                <p className="footer-nav-links text-[#C8C1C1] text-[clamp(0.9rem,2vw,1.1rem)] md:text-[14px] 2xl:text-[clamp(0.9rem,2vw,1.1rem)] hover:text-[#b19cd9] transition">
                  Our Services
                </p>
              </Link>
              <Link to="/faqs">
                <p className="footer-nav-links text-[#C8C1C1] text-[clamp(0.9rem,2vw,1.1rem)] md:text-[14px] 2xl:text-[clamp(0.9rem,2vw,1.1rem)] hover:text-[#b19cd9] transition">
                  FAQs
                </p>
              </Link>
              <Link
                to="/contactus"
                state={{
                  status: true,
                }}
              >
                <p className="footer-nav-links text-[#C8C1C1] text-[clamp(0.9rem,2vw,1.1rem)] md:text-[14px] 2xl:text-[clamp(0.9rem,2vw,1.1rem)] hover:text-[#b19cd9] transition">
                  Career
                </p>
              </Link>
            </motion.div>

            {/* Contact / Social Section */}
            <motion.div
              className="h-fit w-full sm:w-1/2 2xl:w-fit flex flex-col gap-5"
              variants={item}
            >
              {isMobile ? (
                <div className=" flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                    <div className="flex items-center gap-2 cursor-pointer">
                      <Mail size={18} className="text-[#BBABEB]" />

                      <a
                        href={SITE.emailHref}
                        className="text-[#E4E3E3] text-[clamp(0.8rem,2vw,1rem)] md:text-[clamp(0.8rem,1.2vw,1rem)] 2xl:text-[clamp(0.8rem,2vw,1rem)]"
                      >
                        {SITE.email}
                      </a>
                    </div>
                    <div className="hidden sm:block text-white">|</div>
                    <div className="flex items-center gap-2 cursor-pointer">
                      <Phone size={18} className="text-[#BBABEB]" />
                      <a
                        href={SITE.phoneHref}
                        className="text-[#E4E3E3] text-[clamp(0.8rem,2vw,1rem)] no-underline md:text-[clamp(0.8rem,1.2vw,1rem)] 2xl:text-[clamp(0.8rem,2vw,1rem)]"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                false
              )}

              <div className="">
                <p className="text-[#C8C1C1] text-[clamp(1rem,2vw,1.2rem)] mb-2 font-medium">
                  Let's Get in Touch
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email Id"
                    className="text-[#818181] w-[70vw] sm:w-[250px] md:w-[140px] lg:w-[170px] xl:w-[min(18vw,288px)]
                               h-[36px] sm:h-[38px] md:h-[30px] lg:h-[35px] xl:h-[42px] text-[clamp(0.8rem,2vw,1rem)]
                               rounded-[10px] border border-[#F2F2F7] px-3 focus:outline-none"
                  />
                  <motion.img
                    src={email.trim() ? sent : icon}
                    alt="send"
                    className="w-[30px] sm:w-[35px] md:w-[3vw] lg:w-[min(2vw,32px)] 2xl:w-[min(2vw,32px)] rotate-45 cursor-pointer"
                    whileHover={{ scale: 1.2, rotate: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              {isMobile ? (
                <p className="flex gap-2 place-items-center text-[#F8F9FA] text-[clamp(0.6rem,2vw,0.9rem)] md:text-[clamp(0.6rem,1.2vw,0.9rem)] 2xl:text-[clamp(0.6rem,2vw,0.9rem)]">
                  <Copyright size={14} className="text-[#BBABEB]" />
                  2026 VedaPixel Tech Solution Pvt. Ltd. All Rights Reserved.
                </p>
              ) : (
                false
              )}

              {/* Social Links */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <p className="text-[#C8C1C1] text-[clamp(1rem,2vw,1.2rem)]">
                  Follow us on
                </p>
                <div className="flex gap-4">
                  <a
                    target="_blank"
                    href={SITE.social.linkedin}
                  >
                    <Linkedin size={30} className="text-[#BBABEB]" />
                  </a>
                  <a
                    target="_blank"
                    href={SITE.social.instagram}
                  >
                    <Instagram size={30} className="text-[#BBABEB]" />
                  </a>

                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.footer>
    </>
  );
};

export default Footer;
