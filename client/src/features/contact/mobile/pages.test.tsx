import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SITE } from "../../../config/site";
import { posts } from "../../../content/blogs";
import { faqs } from "../../../content/faqs";
import MobileBlogs from "../../blogs/MobileBlogs";
import MobileFaq from "../../faq/MobileFaq";
import MobileContactPage from "./MobileContactPage";

const show = (ui: React.ReactElement, state?: unknown) =>
  render(<MemoryRouter initialEntries={[{ pathname: "/", state }]}>{ui}</MemoryRouter>);

const selected = () => screen.getByRole("tab", { selected: true }).textContent;

describe("phone pages", () => {
  it("opens the Collaborate form, or Career when arriving from a Career link", () => {
    const first = show(<MobileContactPage />);
    expect(selected()).toBe("Collaborate");
    first.unmount();
    show(<MobileContactPage />, { status: true });
    expect(selected()).toBe("Career");
  });

  it("uses the phone and WhatsApp links from the site config", () => {
    show(<MobileContactPage />);
    expect(screen.getByRole("link", { name: "Call us" }).getAttribute("href")).toBe(SITE.phoneHref);
    expect(screen.getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toBe(SITE.whatsappUrl);
  });

  it("lists every question and every post", () => {
    const faq = show(<MobileFaq />);
    expect(screen.getAllByRole("button")).toHaveLength(faqs.length);
    faq.unmount();
    show(<MobileBlogs />);
    expect(screen.getAllByRole("article")).toHaveLength(posts.length);
  });
});
