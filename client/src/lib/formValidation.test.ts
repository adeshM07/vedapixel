import { describe, expect, it } from "vitest";
import {
  isCareerFormFilled, isContactFormFilled, missingCareerFields, missingContactFields,
} from "./formValidation";

const ok = { name: "A", email: "e", contact: "+911234", idea: "I", message: "m", resume: {} as File };

describe("form validation", () => {
  it("accepts a complete contact form", () => {
    expect(missingContactFields(ok)).toEqual([]);
  });
  it("reports missing contact fields in display order; bare '+91' is not a number", () => {
    expect(missingContactFields({ name: " ", email: "", contact: "+91", idea: "" })).toEqual([
      "Name", "Email", "Contact Number", "Project Idea",
    ]);
  });
  it("career requires a message and a resume", () => {
    expect(missingCareerFields({ ...ok, message: "", resume: null })).toEqual(["Message", "Resume"]);
    expect(missingCareerFields(ok)).toEqual([]);
  });
  it("filled flags ignore the optional company field", () => {
    expect(isContactFormFilled({ ...ok, company: "" })).toBe(true);
    expect(isContactFormFilled({ ...ok, idea: " " })).toBe(false);
    expect(isCareerFormFilled({ name: "a", email: "b", contact: "+91", message: "m", resume: null })).toBe(false);
    expect(isCareerFormFilled({ name: "a", email: "b", contact: "+91", message: "m", resume: {} as File })).toBe(true);
  });
});
