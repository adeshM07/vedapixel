import { beforeAll, expect, it } from "vitest";
import { createRef, type ReactElement } from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { steps } from "../../../content/process";
import AimSection from "./AimSection";
import ProcessSection from "./ProcessSection";
import ServicesSection from "./ServicesSection";
import SideNav from "./SideNav";

// framer-motion's whileInView needs this; jsdom does not provide it.
beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

const show = (ui: ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

it.each([true, false])("every home section renders its content (mobile: %s)", (isMobile) => {
  const { container } = show(
    <>
      <AimSection sectionRef={createRef<HTMLElement>()} isMobile={isMobile} />
      <ServicesSection sectionRef={createRef<HTMLElement>()} isMobile={isMobile} />
      <ProcessSection sectionRef={createRef<HTMLElement>()} isMobile={isMobile} />
    </>
  );
  expect(container.querySelector("#about")).toBeTruthy();
  expect(container.querySelector("#services .scroll-track")).toBeTruthy();
  expect(container.querySelectorAll("#process .process-step")).toHaveLength(steps.length);
});

it("side navigation reports the chosen section", () => {
  const chosen: string[] = [];
  show(<SideNav activeSection="about" onSelect={(id) => chosen.push(id)} top="180px" />);
  screen.getByText("Our Process").click();
  expect(chosen).toEqual(["process"]);
});

it("highlights exactly one process step", () => {
  const ref = createRef<HTMLElement>();
  const { container } = show(<ProcessSection sectionRef={ref} isMobile={false} />);
  const titles = [...container.querySelectorAll<HTMLElement>("h3.process-title")];
  const highlighted = titles.filter((t) => t.style.color === "rgb(187, 171, 235)");
  expect(highlighted).toHaveLength(1);
});
