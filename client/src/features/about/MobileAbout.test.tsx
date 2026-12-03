import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MobileAbout from "./MobileAbout";

describe("MobileAbout", () => {
  it("reveals the rest of the company intro on request and shows all three cards", () => {
    const { container } = render(<MobileAbout />);
    const more = container.querySelector<HTMLElement>("#about-more")!;
    expect(more.hidden).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Read more" }));
    expect(more.hidden).toBe(false);
    for (const title of ["Our Mission", "Our Vision", "Our Story"]) expect(screen.getByText(title)).toBeTruthy();
  });
});
