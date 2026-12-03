import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronRight, Menu as MenuIcon, Phone, X } from "lucide-react";
import mark from "../assets/vedaPixelMark.png";
import { SITE } from "../config/site";

const NAV_ITEMS = [
  { label: "Home", to: "/", isActive: (path: string) => path === "/" },
  { label: "About Us", to: "/about", isActive: (path: string) => path.startsWith("/about") },
  { label: "Services", to: "/services", isActive: (path: string) => path.startsWith("/service") },
  { label: "FAQs", to: "/faqs", isActive: (path: string) => path.startsWith("/faqs") },
  { label: "Blogs", to: "/blogs", isActive: (path: string) => path.startsWith("/blogs") },
  // Same state the footer's Career link sends.
  { label: "Career", to: "/contactus", state: { status: true }, isActive: () => false },
];

const BAR = "flex h-16 shrink-0 items-center justify-between border-b border-fg/16 bg-surface pl-5 pr-3 max-[360px]:pl-4 max-[360px]:pr-2";
const ICON_BUTTON = "flex size-11 shrink-0 items-center justify-center text-fg cursor-pointer";
const GRADIENT = "bg-linear-to-r from-accent-strong to-lavender-600 text-ink-900 font-semibold";
const OUTLINE = "flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-fg/16 text-[15px]";

const Brand = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} aria-label="VedaPixel home" className="flex min-h-11 items-center gap-2">
    <img src={mark} alt="" className="size-8 object-contain" />
    <span className="company-name text-xl text-fg">VedaPixel</span>
  </Link>
);

const MobileHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Closes the menu on browser back/forward too.
  useEffect(() => setOpen(false), [pathname]);

  // While open: no background scroll, no focus behind the menu, Escape closes.
  useEffect(() => {
    if (!open) return;
    const root = document.getElementById("root");
    const opener = openRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    root?.setAttribute("inert", "");
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      root?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className={`${BAR} font-poppins`}>
        <Brand />
        <div className="flex items-center gap-1">
          <Link to="/contactus" className={`${GRADIENT} flex h-10 items-center rounded-lg px-3.5 text-sm`}>
            Contact Us
          </Link>
          <button
            ref={openRef}
            type="button"
            className={ICON_BUTTON}
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuIcon size={26} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Portal: the header's animated wrapper would otherwise trap a fixed child. */}
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[10000] overflow-y-auto overscroll-contain bg-surface font-poppins text-fg"
          >
            <div className="flex min-h-full flex-col">
              <div className={BAR}>
                <Brand onClick={close} />
                <button ref={closeRef} type="button" className={ICON_BUTTON} aria-label="Close menu" onClick={close}>
                  <X size={26} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Primary" className="flex flex-col px-5 py-3">
                {NAV_ITEMS.map(({ label, to, state, isActive }) => (
                  <Link
                    key={label}
                    to={to}
                    state={state}
                    onClick={close}
                    aria-current={isActive(pathname) ? "page" : undefined}
                    className={`font-garotaSans flex min-h-16 shrink-0 items-center justify-between border-b border-fg/16 text-[26px] ${
                      isActive(pathname) ? "text-accent" : "text-fg"
                    }`}
                  >
                    {label}
                    <ChevronRight size={20} strokeWidth={1.8} className="text-fg-subtle" aria-hidden="true" />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <Link
                  to="/contactus"
                  onClick={close}
                  className={`${GRADIENT} flex h-13 items-center justify-center gap-2 rounded-lg text-base`}
                >
                  Contact Us
                  <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </Link>
                <div className="flex gap-3">
                  <a href={SITE.phoneHref} className={OUTLINE}>
                    <Phone size={18} strokeWidth={1.8} className="text-accent" aria-hidden="true" />
                    Call
                  </a>
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className={OUTLINE}>
                    <i className="fa-brands fa-whatsapp text-lg text-[#25D366]" aria-hidden="true"></i>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default MobileHeader;
