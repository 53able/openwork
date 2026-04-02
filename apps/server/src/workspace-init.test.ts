import { describe, expect, test } from "bun:test";

import { applyLegacyOpencodeModelReplacements } from "./workspace-init.js";

describe("applyLegacyOpencodeModelReplacements", () => {
  test("rewrites removed opencode/big-pickle slug", () => {
    const next: Record<string, unknown> = { model: "opencode/big-pickle" };
    expect(applyLegacyOpencodeModelReplacements(next)).toBe(true);
    expect(next.model).toBe("openai/gpt-5.4");
  });

  test("trims whitespace before lookup", () => {
    const next: Record<string, unknown> = { model: "  opencode/big-pickle  " };
    expect(applyLegacyOpencodeModelReplacements(next)).toBe(true);
    expect(next.model).toBe("openai/gpt-5.4");
  });

  test("no-op for current models", () => {
    const next: Record<string, unknown> = { model: "openai/gpt-5.4" };
    expect(applyLegacyOpencodeModelReplacements(next)).toBe(false);
    expect(next.model).toBe("openai/gpt-5.4");
  });
});
