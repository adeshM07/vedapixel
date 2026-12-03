import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import MobileHeader from "./MobileHeader";
import { SITE } from "../config/site";

const setup = (path = "/about") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <MobileHeader />
    </MemoryRouter>
  );

const openMenu = () => {
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  return screen.getByRole("dialog", { name: "Menu" });
};

describe("MobileHeader", () => {
  it("opens a menu with every page and marks the current one", () => {
    setup("/about");
    const nav = within(openMenu()).getByRole("navigation", { name: "Primary" });
    const links = within(nav).getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "/", "/about", "/services", "/faqs", "/blogs", "/contactus",
    ]);
    expect(within(nav).getByRole("link", { name: "About Us" }).getAttribute("aria-current")).toBe("page");
  });

  it("uses the phone and WhatsApp links from the site config", () => {
    setup();
    const menu = within(openMenu());
    expect(menu.getByRole("link", { name: "Call" }).getAttribute("href")).toBe(SITE.phoneHref);
    expect(menu.getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toBe(SITE.whatsappUrl);
  });

  it("locks scrolling while open and restores it on Escape", () => {
    setup();
    openMenu();
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("closes after choosing a page", () => {
    setup();
    fireEvent.click(within(openMenu()).getByRole("link", { name: "Services" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
