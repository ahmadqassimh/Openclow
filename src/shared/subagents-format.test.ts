import { describe, expect, it } from "vitest";
import { formatDurationCompact } from "./subagents-format.js";

describe("subagents-format formatDurationCompact", () => {
  it("returns seconds-level granularity (not minutes-only)", () => {
    // Regression: the old implementation jumped straight to minutes,
    // showing "1m" for anything under 60 seconds.
    expect(formatDurationCompact(5_000)).toBe("5s");
    expect(formatDurationCompact(45_000)).toBe("45s");
  });

  it("correctly formats minute-range durations", () => {
    expect(formatDurationCompact(60_000)).toBe("1m");
    expect(formatDurationCompact(600_000)).toBe("10m");
    expect(formatDurationCompact(125_000)).toBe("2m5s");
  });

  it("correctly formats hour-range durations", () => {
    expect(formatDurationCompact(3_600_000)).toBe("1h");
    expect(formatDurationCompact(5_400_000)).toBe("1h30m");
  });

  it("returns undefined for invalid input", () => {
    expect(formatDurationCompact(undefined)).toBeUndefined();
    expect(formatDurationCompact(null)).toBeUndefined();
    expect(formatDurationCompact(0)).toBeUndefined();
    expect(formatDurationCompact(-1)).toBeUndefined();
  });
});
