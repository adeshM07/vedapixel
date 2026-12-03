import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { OutlineLink } from "../../../components/mobile/parts";
import { CARD } from "../../../components/mobile/styles";
import { services } from "../../../content/services";

/** /services on phones: intro, one tappable card per service, then the FAQ prompt. */
const MobileServicesPage = () => (
  // Top padding clears the 64px header and leaves 48px; sections are 72px apart.
  <div className="flex flex-col gap-[72px] px-5 pb-8 pt-28 font-poppins">
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="font-garotaSans text-[34px] font-normal leading-[42px] text-fg">Our Services</h1>
        <p className="text-[15px] leading-6 text-fg-muted">
          Vedapixel Tech Solutions Pvt. Ltd. builds powerful digital solutions that help businesses work smarter and
          grow faster. From mobile and web applications to advanced technologies like AI, cloud, and automation, we
          design and develop reliable systems that are easy to use, scalable, and built for real business needs.
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {services.map(({ title, desc, img, link }) => (
          <li key={link}>
            <Link
              to={`/services/${link}`}
              className="flex min-h-28 items-center gap-3.5 rounded-xl border border-fg/16 bg-surface py-4 pl-4 pr-3 text-fg"
            >
              <img src={img} alt="" className="size-12 shrink-0 object-contain" />
              <span className="flex flex-1 flex-col gap-1">
                <span className="font-garotaSans text-[19px] leading-6">{title}</span>
                <span className="text-[13px] leading-5 text-fg-muted">{desc.trim()}</span>
              </span>
              <ChevronRight size={20} strokeWidth={1.8} className="shrink-0 text-accent" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className={`${CARD} flex flex-col gap-3.5 rounded-2xl p-5`}>
      <h2 className="font-garotaSans text-xl font-normal leading-[26px] text-accent">Have any questions?</h2>
      <OutlineLink to="/faqs">FAQs</OutlineLink>
    </section>
  </div>
);

export default MobileServicesPage;
