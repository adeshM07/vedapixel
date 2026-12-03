import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Container, PAGE_GUTTER } from "./Container";
import { Heading } from "./Heading";
import { SubmitButton } from "./SubmitButton";

describe("ui primitives", () => {
  it("Heading renders the requested semantic level", () => {
    render(<Heading level={1}>Title</Heading>);
    expect(screen.getByRole("heading", { level: 1, name: "Title" })).toBeInTheDocument();
  });

  it("Container keeps the page gutter and the extra classes", () => {
    render(<Container className="mt-4">hello</Container>);
    expect(screen.getByText("hello").className).toBe(`${PAGE_GUTTER} mt-4`);
  });

  it("SubmitButton switches style once the form is filled and never submits by default", () => {
    const { rerender } = render(<SubmitButton filled={false}>Go</SubmitButton>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("rotating-btn");
    expect(button).toHaveAttribute("type", "button");
    rerender(<SubmitButton filled>Go</SubmitButton>);
    expect(button).toHaveClass("active-btn");
  });
});
