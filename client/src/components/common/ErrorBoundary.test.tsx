import { afterEach, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ErrorBoundary from "./ErrorBoundary";

const Boom = () => {
  throw new Error("boom");
};

afterEach(() => vi.restoreAllMocks());

it("shows a fallback, then recovers when the reset key changes", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const { rerender } = render(
    <ErrorBoundary resetKey="/a">
      <Boom />
    </ErrorBoundary>
  );
  expect(screen.getByRole("alert")).toBeTruthy();

  rerender(
    <ErrorBoundary resetKey="/b">
      <p>fine</p>
    </ErrorBoundary>
  );
  expect(screen.getByText("fine")).toBeTruthy();
});
