import { useEffect } from "react";
import logo from "../assets/vedaPixelLogo.png";
import { Link, useLocation } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import "../CSS/Menu.css";
import { useViewport } from "../hooks/useViewport";
import { PAGE_GUTTER } from "../components/ui/Container";
import MobileHeader from "./MobileHeader";


const Menu = () => {
  const controls = useAnimation();
  const isMobile = useViewport((w) => w < 768);

  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/service");
  const isAboutActive = location.pathname.startsWith("/about");
  const isHomeActive = location.pathname === "/";

  useEffect(() => {
    let lastVisible: boolean | null = null;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const shouldBeVisible = scrollY > 20; // start animation only after 20px scroll

      // ✅ only trigger if visibility actually changes
      if (shouldBeVisible !== lastVisible) {
        lastVisible = shouldBeVisible;
        controls.start({
          opacity: shouldBeVisible ? 0.98 : 1, // smooth fade, no flicker
          y: 0,
          transition: { duration: 0.4, ease: "easeOut" },
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);

  if (isMobile) return <MobileHeader />;

  return (
    <>
        <div
          className={`${PAGE_GUTTER} min-[1600px]:px-[calc((100vw-1600px)/2+10rem)]! menu-sticky py-10  place-items-center sticky top-0 z-10 
        flex justify-between items-center 
         h-[min(9vh,97px)]
        w-full backdrop-blur-[6px]`}
        >
          {/* --- Logo + Company Name --- */}
          <Link to="/">
            <div className="flex gap-0.5 md:gap-1 mt-5 md:mt-0 place-items-end">
              <img
                src={logo}
                alt="VedaPixel Logo"
                className="w-[10vw] md:w-[clamp(40px,5vw,65px)] md:h-[clamp(40px,5vw,65px)] object-contain"
              />
              <p
                className="company-name text-white text-xl 
              md:text-[clamp(16px,2vw,26px)] lg:text-[25px] xl:text-[clamp(16px,2vw,26px)]
              tracking-tight"
              >
                VedaPixel
              </p>
            </div>
          </Link>

          {/* --- Navigation Links --- */}
            <nav aria-label="Primary"
              className="nav-links 
            flex flex-wrap place-items-end justify-end 
            gap-[clamp(10px,3vw,3rem)] 
            "
            >
              <Link to="/">
                <p
                  className={`${
                    isHomeActive ? "text-purple-300" : "text-white"
                  } font-poppins  md:px-[clamp(4px,0.6vw,8px)] md:py-[6px] text-[12px]
              md:text-[clamp(14px,1.4vw,22px)] lg:text-[22px] xl:text-[24px] cursor-pointer
              `}
                >
                  Home
                </p>
              </Link>

              <Link to="/about">
                <p
                  className={`${
                    isAboutActive ? "text-purple-300" : "text-white"
                  }  font-poppins  md:px-[clamp(4px,0.6vw,8px)] md:py-[6px] text-[12px]
              md:text-[clamp(14px,1.4vw,22px)] lg:text-[22px] xl:text-[24px] cursor-pointer
              `}
                >
                  About Us
                </p>
              </Link>
              <Link to="/services">
                <p
                  className={`${
                    isServicesActive ? "text-purple-300" : "text-white"
                  } font-poppins  md:px-[clamp(4px,0.6vw,8px)] md:py-[6px] text-[12px]
              md:text-[clamp(14px,1.4vw,22px)] lg:text-[22px] xl:text-[24px] cursor-pointer
              `}
                >
                  Services
                </p>
              </Link>

              <Link to="/contactus">
                <motion.p
                  className="contact-button 
                  text-[clamp(10px,2.5vw,14px)] 
                  px-[clamp(6px,2vw,10px)] 
                  py-[clamp(4px,1.5vw,6px)]
                  sm:text-[clamp(11px,2vw,15px)] sm:px-[clamp(8px,2vw,12px)] sm:py-[clamp(5px,1.5vw,7px)]
                  md:text-[clamp(13px,1.3vw,20px)] md:px-[clamp(10px,2vw,18px)] md:py-[clamp(6px,1vw,10px)]
                  lg:text-[24px] xl:text-[clamp(14px,1.4vw,22px)]
                  rounded-md cursor-pointer 
                  font-normal tracking-wide 
                  text-[#1a1c22] font-poppins
                  flex items-center justify-center"
                >
                  Contact&nbsp;Us
                </motion.p>
              </Link>
            </nav>
        </div>
    </>
  );
};

export default Menu;
