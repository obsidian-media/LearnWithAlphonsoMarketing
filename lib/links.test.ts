import { describe, expect, it } from "vitest";
import { START_LEARNING_URL, startLearningUrl } from "./links";

describe("startLearningUrl", () => {
  it("keeps the campaign tags and names the button in utm_content", () => {
    expect(startLearningUrl("home-hero")).toBe(`${START_LEARNING_URL}&utm_content=home-hero`);
    expect(startLearningUrl("pricing")).toContain(
      "utm_source=site&utm_medium=button&utm_campaign=beta1",
    );
  });

  it("rejects a slot that would need escaping", () => {
    expect(() => startLearningUrl("Home Hero")).toThrow();
    expect(() => startLearningUrl("a&b")).toThrow();
  });
});
