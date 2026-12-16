import { describe, it, expect } from "vitest";
import { profile, experience, samples, awards } from "./content";
describe("portfolio content", () => {
  it("contains verified career and awards", () => {
    expect(profile.name).toBe("Faith Okobia");
    expect(experience).toHaveLength(3);
    expect(awards).toHaveLength(2);
  });
  it("does not invent recording URLs", () => {
    expect(samples.every((s) => !s.src || s.src.startsWith("/"))).toBe(true);
  });
});
