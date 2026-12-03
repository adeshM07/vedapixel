import { afterEach, describe, expect, it, vi } from "vitest";
import { FORM_ENDPOINTS } from "../config/site";
import { submitCareer, submitCollaborate, submitHomeContact } from "./forms";

const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);
afterEach(() => fetchMock.mockReset());

const entries = (body: FormData) => Object.fromEntries(body.entries());

describe("form services", () => {
  it("home contact posts the 5 fields with no-cors to the contact endpoint", async () => {
    fetchMock.mockResolvedValue({ type: "opaque" });
    await submitHomeContact({ name: "A", company: "C", email: "a@b.c", contact: "+911", idea: "I" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(FORM_ENDPOINTS.contact);
    expect(init.mode).toBe("no-cors");
    expect(entries(init.body)).toEqual({ name: "A", company: "C", email: "a@b.c", contact: "+911", idea: "I" });
  });

  it("collaborate adds formType and rejects on an HTTP error", async () => {
    fetchMock.mockResolvedValue({ ok: true });
    await submitCollaborate({ name: "A", company: "", email: "e", contact: "+911", idea: "I" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(FORM_ENDPOINTS.contact);
    expect(init.mode).toBeUndefined();
    expect(entries(init.body).formType).toBe("collaborate");

    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    await expect(
      submitCollaborate({ name: "A", company: "", email: "e", contact: "+911", idea: "I" }),
    ).rejects.toThrow("HTTP 500");
  });

  it("collaborate rejects when the network fails", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(
      submitCollaborate({ name: "A", company: "", email: "e", contact: "+911", idea: "I" }),
    ).rejects.toThrow("Failed to fetch");
  });

  it("career sends the resume as base64 with its name and type", async () => {
    fetchMock.mockResolvedValue({ ok: true });
    const resume = new File(["hello"], "cv.pdf", { type: "application/pdf" });
    await submitCareer({ name: "A", email: "e", contact: "+911", message: "m", resume });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(FORM_ENDPOINTS.career);
    expect(entries(init.body)).toEqual({
      name: "A", email: "e", contact: "+911", message: "m",
      resume: btoa("hello"), resumeName: "cv.pdf", resumeType: "application/pdf",
    });
  });
});
