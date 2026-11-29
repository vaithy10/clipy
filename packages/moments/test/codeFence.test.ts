import { describe, expect, it } from "vitest";
import cases from "./fixtures/code-fences.json" with { type: "json" };
import { stripCodeFence } from "../src/llm.js";

// The same list runs against the desktop app's Rust planner
// (strip_code_fence in clipy-local-moments), so the two stay in step.
describe("stripCodeFence", () => {
  it.each(cases)("$name", ({ answer, json }) => {
    expect(stripCodeFence(answer)).toBe(json);
  });

  it("leaves every plain JSON answer in the list unchanged", () => {
    for (const { answer } of cases) {
      let plain = true;
      try {
        JSON.parse(answer);
      } catch {
        plain = false;
      }
      if (plain) expect(stripCodeFence(answer)).toBe(answer);
    }
  });
});
