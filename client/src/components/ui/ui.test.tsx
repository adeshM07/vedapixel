import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { Card } from "./Card";
import { Container } from "./Container";
import { Heading } from "./Heading";

describe("ui primitives", () => {
  it("Button defaults to type=button and fires onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    const btn = screen.getByRole("button", { name: "Go" });
    expect(btn).toHaveAttribute("type", "button");
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("Button does not fire when disabled and merges custom classes", async () => {
    const onClick = vi.fn();
    render(<Button disabled className="w-full" onClick={onClick}>Go</Button>);
    const btn = screen.getByRole("button");
    await userEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
    expect(btn).toHaveClass("w-full");
  });

  it("Heading renders the requested semantic level", () => {
    render(<Heading level={1}>Title</Heading>);
    expect(screen.getByRole("heading", { level: 1, name: "Title" })).toBeInTheDocument();
  });

  it("Card and Container render children", () => {
    render(<Container><Card>hello</Card></Container>);
    expect(screen.getByText("hello")).toBeInTheDocument();
  });
});
