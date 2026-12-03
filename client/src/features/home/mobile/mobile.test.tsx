import { beforeAll, describe, expect, it } from "vitest";
import { createRef, type ReactElement } from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { steps } from "../../../content/process";
import { industries } from "../../../content/industries";
import { marqueeRowB, mobileServiceRows } from "../../../content/marquee";
import MobileEngagement from "./MobileEngagement";
import MobileIndustries from "./MobileIndustries";
import MobileProcess from "./MobileProcess";
import MobileServices from "./MobileServices";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

const show = (ui: ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("mobile home", () => {
  it("moves four rows that cover every service", () => {
    const { container } = show(<MobileServices sectionRef={createRef<HTMLElement>()} />);
    expect(container.querySelectorAll(".m-marquee")).toHaveLength(4);
    const shown = new Set(mobileServiceRows.flat().map((s) => s.title.toLowerCase()));
    for (const { title } of marqueeRowB) expect(shown.has(title.toLowerCase())).toBe(true);
  });

  it("offers each service link only once to keyboard and screen reader users", () => {
    show(<MobileServices sectionRef={createRef<HTMLElement>()} />);
    // 16 chips plus "View all"; the looping copies are hidden.
    expect(screen.getAllByRole("link")).toHaveLength(mobileServiceRows.flat().length + 1);
  });

  it("lists all process steps, industries and engagement points", () => {
    const { container } = show(
      <>
        <MobileProcess sectionRef={createRef<HTMLElement>()} />
        <MobileIndustries />
        <MobileEngagement />
      </>
    );
    expect(container.querySelectorAll(".process-step")).toHaveLength(steps.length);
    expect(screen.getAllByRole("listitem")).toHaveLength(steps.length + industries.length + 6);
  });
});
