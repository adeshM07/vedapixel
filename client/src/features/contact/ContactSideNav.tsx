import { motion } from "framer-motion";

const ITEMS = [
  ["collaborate", "Collaborate"],
  ["career", "Career"],
];

/** Centres the section's card on screen; a tall one starts just below the navigation bar instead. */
const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (!section) return;
  const target = section.querySelector("[data-card]") ?? section;
  const { top, height } = target.getBoundingClientRect();
  const navBottom = document.querySelector(".menu-sticky")?.getBoundingClientRect().bottom ?? 0;
  const offset = Math.max(navBottom, (window.innerHeight - height) / 2);
  window.scrollTo({ top: window.scrollY + top - offset, behavior: "smooth" });
};

const ContactSideNav = ({ activeSection }: { activeSection: string }) => {
  const renderItem = ([id, label]: string[]) => {
    const isActive = activeSection === id;
    return (
      <motion.p
        key={id}
        onClick={() => scrollToSection(id)}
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
    <motion.nav
      className="text-white w-[min(15vw,240px)]  flex flex-col gap-[10px]"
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
      {ITEMS.map(renderItem)}
    </motion.nav>
  );
};

export default ContactSideNav;
