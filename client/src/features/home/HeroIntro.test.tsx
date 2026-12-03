import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import HeroIntro from "./HeroIntro";

// The background draws on a canvas, which jsdom does not implement.
vi.mock("./HeroBackground", () => ({ default: () => null }));

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const setWidth = (width: number) => {
  window.innerWidth = width;
};

it("plays the video on desktop and signals the end only once", () => {
  setWidth(1440);
  const onEnd = vi.fn();
  const { container } = render(<HeroIntro onEnd={onEnd} />);
  const video = container.querySelector("video")!;

  act(() => {
    video.dispatchEvent(new Event("ended"));
    vi.advanceTimersByTime(20000);
  });
  expect(onEnd).toHaveBeenCalledTimes(1);
});

it("shows the light clip below 1024px and signals after 9 seconds", () => {
  setWidth(390);
  const onEnd = vi.fn();
  const { container } = render(<HeroIntro onEnd={onEnd} />);
  expect(container.querySelector("img")!.getAttribute("src")).toBe("/heroMobile.webp");

  act(() => vi.advanceTimersByTime(8999));
  expect(onEnd).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1));
  expect(onEnd).toHaveBeenCalledTimes(1);
});
