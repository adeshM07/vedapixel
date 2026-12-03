import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { SITE } from "../../../config/site";
import CareerForm from "../CareerForm";
import CollaborateForm from "../CollaborateForm";

const TABS = [
  { id: "collaborate", label: "Collaborate", Form: CollaborateForm },
  { id: "career", label: "Career", Form: CareerForm },
] as const;

const TILE = "flex h-22 flex-col items-center justify-center gap-2 rounded-xl border border-fg/16 text-sm text-fg";

/** /contactus on phones: one form at a time, then direct call and WhatsApp. */
const MobileContactPage = () => {
  const location = useLocation();
  // The footer and menu "Career" links arrive with this state.
  const wantsCareer = Boolean(location.state?.status);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>(wantsCareer ? "career" : "collaborate");
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wantsCareer) return;
    setTab("career");
    // Only scroll if the tabs are already above the screen (link tapped lower down this page).
    const tabs = tabsRef.current;
    if (tabs && tabs.getBoundingClientRect().top < 64) tabs.scrollIntoView?.({ behavior: "smooth" });
  }, [location.key, wantsCareer]);

  return (
    // Top padding clears the 64px header and leaves 48px; sections are 72px apart.
    <div className="flex flex-col gap-[72px] px-5 pb-8 pt-28 font-poppins">
      <section className="flex flex-col gap-6">
        <p className="flex flex-col">
          <span className="text-xl text-fg-muted">We Believe</span>
          <span className="text-[min(60px,17vw)] font-bold leading-[70px] text-lavender-600">GROWING</span>
          <span className="text-right text-xl text-fg-muted">with you</span>
        </p>

        <div ref={tabsRef} role="tablist" aria-label="Form" className="flex scroll-mt-20 gap-1 rounded-xl border border-fg/16 bg-surface p-1">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              onClick={() => setTab(id)}
              className={`h-11 flex-1 cursor-pointer rounded-lg text-[15px] font-semibold ${
                tab === id ? "bg-linear-to-r from-accent-strong to-lavender-600 text-ink-900" : "text-fg-muted"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Both forms stay mounted, so switching tabs keeps what was typed. */}
        {TABS.map(({ id, Form }) => (
          <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={tab !== id}>
            <Form />
          </div>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-3">
        <a href={SITE.phoneHref} className={TILE}>
          <Phone size={24} strokeWidth={1.8} className="text-accent" aria-hidden="true" />
          Call us
        </a>
        <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className={TILE}>
          <i className="fa-brands fa-whatsapp text-2xl text-[#25D366]" aria-hidden="true"></i>
          WhatsApp
        </a>
      </section>
    </div>
  );
};

export default MobileContactPage;
