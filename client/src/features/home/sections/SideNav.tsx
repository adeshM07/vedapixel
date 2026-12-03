import { motion } from "framer-motion";

const ITEMS = [
  ["about", "Our Aim"],
  ["services", "Our Services"],
  ["process", "Our Process"],
  ["team", "Ready to Begin?"],
];

type Props = {
  activeSection: string;
  onSelect: (id: string) => void;
  top: string;
};

const SideNav = ({ activeSection, onSelect, top }: Props) => {
  const renderItem = ([id, label]: string[]) => {
    const isActive = activeSection === id;
    return (
      <motion.p
        key={id}
        onClick={() => onSelect(id)}
        className="font-poppins   relative cursor-pointer pl-3 lg:pl-1 md:text-[18px] lg:text-[24px] 2xl:text-[24px] flex items-center transition-all duration-300"
        animate={{
          color: isActive ? "#b19cd9" : "#d1d5db",
          x: isActive ? 4 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <motion.span
          className="absolute border-2 -left-1 top-1/2 -translate-y-1/2 bg-[#b19cd9] rounded-full"
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isActive ? "100%" : 0,
            width: isActive ? "3px" : 0,
            opacity: isActive ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
        {label}
      </motion.p>
    );
  };

  return (
    <motion.nav
      className="text-white flex     flex-col  gap-[15px] [@media(min-width:2000px)]:gap-[32px] 2xl:gap-[15px]"
      style={{
        position: "fixed",
        top,
        zIndex: 50,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {ITEMS.map(renderItem)}
    </motion.nav>
  );
};

export default SideNav;
