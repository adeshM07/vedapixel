import { expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useViewport } from "./useViewport";

const resize = (width: number) =>
  act(() => {
    window.innerWidth = width;
    window.dispatchEvent(new Event("resize"));
  });

it("returns the derived value and updates only when it changes", () => {
  resize(1200);
  let renders = 0;
  const { result } = renderHook(() => {
    renders += 1;
    return useViewport((w) => w < 768);
  });
  expect(result.current).toBe(false);

  const before = renders;
  resize(1100); // same side of the breakpoint
  expect(renders).toBe(before);

  resize(500);
  expect(result.current).toBe(true);
});
