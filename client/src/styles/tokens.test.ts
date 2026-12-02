import { describe, expect, it } from "vitest";
import { contrastRatio } from "@/lib/contrast";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const css = readFileSync(resolve(process.cwd(), "src/styles/tokens.css"), "utf8");

/** Resolve a --color-* token (following var() aliases) to a hex value. */
function color(name: string): string {
  const m = css.match(new RegExp(`--color-${name}: *([^;]+);`));
  if (!m) throw new Error(`token --color-${name} not found`);
  const v = m[1].trim();
  const alias = v.match(/^var\(--color-([\w-]+)\)$/);
  return alias ? color(alias[1]) : v;
}

describe("design tokens", () => {
  const bg = () => color("bg");

  it.each(["fg", "fg-muted", "fg-subtle", "accent", "accent-strong"])(
    "text role %s meets WCAG AA (4.5:1) on the page background",
    (role) => {
      expect(contrastRatio(color(role), bg())).toBeGreaterThanOrEqual(4.5);
    }
  );

  it("focus ring and UI lines meet the 3:1 non-text minimum", () => {
    expect(contrastRatio(color("focus"), bg())).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(color("line"), bg())).toBeGreaterThanOrEqual(3);
  });

  it("documents accent-deep as decorative: it must NOT be used for body text", () => {
    expect(contrastRatio(color("accent-deep"), bg())).toBeLessThan(4.5);
  });

  it("does not redefine Tailwind built-in radius/shadow names", () => {
    expect(css).not.toMatch(/--radius-(sm|md|lg|xl|2xl):/);
    expect(css).not.toMatch(/--shadow-(sm|md|lg|xl|2xl):/);
  });
});
