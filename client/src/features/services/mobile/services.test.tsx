import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { serviceInfo } from "../../../content/serviceInfo";
import { services } from "../../../content/services";
import MobileServiceDetail from "./MobileServiceDetail";
import MobileServicesPage from "./MobileServicesPage";

const show = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("services on phones", () => {
  it("links every service card to its page", () => {
    show(<MobileServicesPage />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([...services.map((s) => `/services/${s.link}`), "/faqs"]);
  });

  it.each(Object.entries(serviceInfo))("shows every titled section for %s", (_, service) => {
    const { container, unmount } = show(<MobileServiceDetail service={service} />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Technologies We Use", "Our Expertise", "Why Us", "Our Process", "FAQs",
    ]);
    expect(container.querySelectorAll(".m-marquee")).toHaveLength(2);
    expect(container.querySelectorAll(".process-step")).toHaveLength(service.process.length);
    // each technology is read once; the looping copies are hidden
    const readable = container.querySelectorAll(".m-marquee-track > :not([aria-hidden])");
    expect(readable).toHaveLength(service.technologies.length);
    unmount();
  });

  it("opens one answer at a time", () => {
    show(<MobileServiceDetail service={serviceInfo.web} />);
    const [first, second] = serviceInfo.web.faq;
    const button = (q: string) => screen.getByRole("button", { name: q });
    expect(button(first.question).getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(button(second.question));
    expect(button(first.question).getAttribute("aria-expanded")).toBe("false");
    expect(button(second.question).getAttribute("aria-expanded")).toBe("true");
  });
});
