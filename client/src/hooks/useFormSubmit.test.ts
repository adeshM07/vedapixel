import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import toast from "react-hot-toast";
import type { ChangeEvent } from "react";
import { useFormSubmit } from "./useFormSubmit";

type Form = ReturnType<typeof useFormSubmit<{ name: string }>>;

vi.mock("react-hot-toast", () => ({ default: { success: vi.fn(), error: vi.fn() } }));

const EMPTY = { name: "" };
const setup = (send: () => Promise<void>) =>
  renderHook(() =>
    useFormSubmit({
      initialValues: EMPTY,
      getMissingFields: (v) => (v.name ? [] : ["Name"]),
      send,
      successMessage: "ok",
      errorMessage: "bad",
    })
  );
const type = (result: { current: Form }, value: string) =>
  act(() => result.current.handleChange({ target: { name: "name", value } } as ChangeEvent<HTMLInputElement>));

beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.restoreAllMocks());

it("does not send while fields are missing", async () => {
  const send = vi.fn();
  const { result } = setup(send);
  await act(() => result.current.submit());
  expect(send).not.toHaveBeenCalled();
  expect(toast.error).toHaveBeenCalledWith("Please fill: Name", undefined);
});

it("sends once even when submitted twice, then clears", async () => {
  let finish = () => {};
  const send = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
  const { result } = setup(send);
  type(result, "Asha");
  await act(async () => {
    const first = result.current.submit();
    result.current.submit();
    finish();
    await first;
  });
  expect(send).toHaveBeenCalledTimes(1);
  expect(toast.success).toHaveBeenCalledWith("ok");
  expect(result.current.values).toEqual(EMPTY);
});

it("keeps what was typed when sending fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const { result } = setup(() => Promise.reject(new Error("down")));
  type(result, "Asha");
  await act(() => result.current.submit());
  expect(toast.error).toHaveBeenCalledWith("bad");
  expect(result.current.values.name).toBe("Asha");
});
