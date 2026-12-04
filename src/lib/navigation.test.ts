import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { sections } from "./navigation";

describe("primary navigation", () => {
  it("links each first milestone page to a real route", () => {
    expect(sections.map((section) => section.href)).toEqual([
      "/", "/library", "/import", "/analytics", "/settings",
    ]);
    expect(new Set(sections.map((section) => section.href)).size).toBe(sections.length);
    for (const { href } of sections) {
      expect(href.startsWith("/")).toBe(true);
      const segments = href === "/" ? [] : href.slice(1).split("/");
      expect(existsSync(join(process.cwd(), "src", "app", ...segments, "page.tsx"))).toBe(true);
    }
  });
});
