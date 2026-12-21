import { describe, expect, it } from "vitest";

import { getProgressLabel, getTimestamp } from "../timestampFormat";

describe("getTimestamp", () => {
  it("uses 1-based indexing for raw slices", () => {
    expect(getTimestamp(3, 50, 1, "")).toBe("4 / 50");
    expect(getTimestamp(0, 50, 1, "")).toBe("1 / 50");
    expect(getTimestamp(49, 50, 1, "")).toBe("50 / 50");
  });

  it("shows only milliseconds if total time units < 1000 ms", () => {
    expect(getTimestamp(0, 1000, 1, "ms")).to.equal("0 / 999 ms");
    expect(getTimestamp(41, 1000, 1, "ms")).to.equal("41 / 999 ms");
    expect(getTimestamp(-50, 1000, 1, "ms")).to.equal("-50 / 999 ms");
    expect(getTimestamp(999, 1000, 1, "ms")).to.equal("999 / 999 ms");
  });

  it("ignores decimal places in milliseconds", () => {
    expect(getTimestamp(0.4, 100, 1, "ms")).to.equal("0 / 99 ms");
    expect(getTimestamp(9.9, 100, 1, "ms")).to.equal("9 / 99 ms");
  });

  it("does not convert unrecognized time units", () => {
    expect(getTimestamp(0, 1000, 1, "foo")).to.equal("0 / 999 foo");
    expect(getTimestamp(41, 1000, 1, "bar")).to.equal("41 / 999 bar");
    expect(getTimestamp(999, 1000, 1, "baz")).to.equal("999 / 999 baz");
  });

  it("shows seconds if total time is > 1000 ms", () => {
    expect(getTimestamp(0, 1001, 1, "ms")).to.equal("0.000 / 1.000 s");
    expect(getTimestamp(999, 1001, 1, "ms")).to.equal("0.999 / 1.000 s");
    expect(getTimestamp(1000, 1001, 1, "ms")).to.equal("1.000 / 1.000 s");
    expect(getTimestamp(1, 4501, 1, "ms")).to.equal("0.001 / 4.500 s");
  });

  it("applies scaling to time and total", () => {
    expect(getTimestamp(40, 500, 2, "ms")).to.equal("80 / 998 ms");
    expect(getTimestamp(100, 251, 4, "ms")).to.equal("0.400 / 1.000 s");
  });

  it("shows 1-based slice index when no units or scale are given", () => {
    expect(getTimestamp(0, 10, 1, "")).to.equal("1 / 10");
    expect(getTimestamp(5, 10, 1, "")).to.equal("6 / 10");
    expect(getTimestamp(9, 10, 1, "")).to.equal("10 / 10");
  });

  it("does not show slice indexing when time scale is given", () => {
    expect(getTimestamp(0, 10, 2, "")).to.equal("0 / 18");
  });

  it("does not show past three decimals for seconds", () => {
    expect(getTimestamp(99, 10001, 0.1, "ms")).to.equal("0.009 / 1.000 s");
  });

  it("ignores milliseconds when unit is seconds", () => {
    expect(getTimestamp(0, 60, 1, "s")).to.equal("0 / 59 s");
    expect(getTimestamp(0.54, 60, 1, "s")).to.equal("0 / 59 s");
    expect(getTimestamp(12, 60, 1, "s")).to.equal("12 / 59 s");
  });

  it("converts from seconds to minutes", () => {
    expect(getTimestamp(0, 60, 1, "s")).to.equal("0 / 59 s");
    expect(getTimestamp(0, 61, 1, "s")).to.equal("0:00 / 1:00 m:s");
    expect(getTimestamp(30, 61, 1, "s")).to.equal("0:30 / 1:00 m:s");
    expect(getTimestamp(60, 61, 1, "s")).to.equal("1:00 / 1:00 m:s");
  });

  it("converts from seconds to other units", () => {
    const minutesInSec = 60;
    const hoursInSec = 60 * minutesInSec;
    const daysInSec = 24 * hoursInSec;

    let time = 1 * hoursInSec + 23 * minutesInSec + 45;
    let total = 2 * hoursInSec + 30 * minutesInSec + 1;
    expect(getTimestamp(time, total, 1, "s")).to.equal("1:23:45 / 2:30:00 h:m:s");

    time = 15 * hoursInSec + 0 * minutesInSec + 1;
    total = 17 * hoursInSec + 0 * minutesInSec + 1;
    expect(getTimestamp(time, total, 1, "s")).to.equal("15:00:01 / 17:00:00 h:m:s");

    time = 0;
    total = 23 * hoursInSec + 59 * minutesInSec + 59;
    expect(getTimestamp(time, total, 1, "s")).to.equal("0:00:00 / 23:59:58 h:m:s");

    time = 1 * daysInSec + 0 * hoursInSec + 0 * minutesInSec + 0;
    total = 2 * daysInSec + 0 * hoursInSec + 0 * minutesInSec + 1;
    expect(getTimestamp(time, total, 1, "s")).to.equal("1:00:00:00 / 2:00:00:00 d:h:m:s");

    time = 1 * daysInSec + 23 * hoursInSec + 59 * minutesInSec + 59;
    total = 2 * daysInSec + 0 * hoursInSec + 0 * minutesInSec + 1;
    expect(getTimestamp(time, total, 1, "s")).to.equal("1:23:59:59 / 2:00:00:00 d:h:m:s");
  });

  it("can show full d:hh:mm:ss.sss timestamps", () => {
    const secondsInMs = 1000;
    const minutesInMs = 60 * secondsInMs;
    const hoursInMs = 60 * minutesInMs;
    const daysInMs = 24 * hoursInMs;

    const time = 1 * daysInMs + 17 * hoursInMs + 23 * minutesInMs + 45 * secondsInMs + 678;
    const total = 2 * daysInMs + 1;
    expect(getTimestamp(time, total, 1, "ms")).to.equal("1:17:23:45.678 / 2:00:00:00.000 d:h:m:s");
  });

  it("ignores smaller units when time defined in hours", () => {
    expect(getTimestamp(0, 123 * 24 + 1, 1, "h")).to.equal("0:00 / 123:00 d:h");
    expect(getTimestamp(23, 123 * 24 + 1, 1, "h")).to.equal("0:23 / 123:00 d:h");
    expect(getTimestamp(24 + 5, 123 * 24 + 1, 1, "h")).to.equal("1:05 / 123:00 d:h");
  });
});

describe("getProgressLabel", () => {
  it("uses 1-based indexing for raw slices", () => {
    expect(getProgressLabel(3, 50, 1, "")).toBe("4 / 50");
    expect(getProgressLabel(0, 50, 1, "")).toBe("1 / 50");
    expect(getProgressLabel(49, 50, 1, "")).toBe("50 / 50");
  });

  it("handles integer increments", () => {
    expect(getProgressLabel(0, 1001, 1, "um")).toBe("0 / 1000 um");
    expect(getProgressLabel(250, 1001, 1, "um")).toBe("250 / 1000 um");

    expect(getProgressLabel(0, 1001, 10, "um")).toBe("0 / 10000 um");
    expect(getProgressLabel(250, 1001, 10, "um")).toBe("2500 / 10000 um");

    expect(getProgressLabel(0, 1001, 100, "um")).toBe("0 / 100000 um");
    expect(getProgressLabel(250, 1001, 100, "um")).toBe("25000 / 100000 um");
  });

  it("handles 0 total", () => {
    expect(getProgressLabel(0, 0, 0, "")).toBe("0 / 0");
    expect(getProgressLabel(0, 1, 0, "")).toBe("0 / 0");
    expect(getProgressLabel(0, 100, 0, "")).toBe("0 / 0");

    expect(getProgressLabel(0, 0, 0, "um")).toBe("0 / 0 um");
    expect(getProgressLabel(0, 1, 0, "um")).toBe("0 / 0 um");
    expect(getProgressLabel(0, 100, 0, "um")).toBe("0 / 0 um");
  });

  it("uses unit scale to determine decimal places", () => {
    expect(getProgressLabel(0, 1001, 0.1, "um")).toBe("0.0 / 100.0 um");
    expect(getProgressLabel(251, 1001, 0.1, "um")).toBe("25.1 / 100.0 um");
    expect(getProgressLabel(250, 1001, 0.1, "um")).toBe("25.0 / 100.0 um");

    expect(getProgressLabel(250, 1001, 0.001, "um")).toBe("0.250 / 1.000 um");
    expect(getProgressLabel(254, 1001, 0.001, "um")).toBe("0.254 / 1.000 um");
    expect(getProgressLabel(0, 1001, 0.001, "um")).toBe("0.000 / 1.000 um");

    expect(getProgressLabel(0, 501, 0.001, "um")).toBe("0.000 / 0.500 um");
    expect(getProgressLabel(1, 501, 0.001, "um")).toBe("0.001 / 0.500 um");
    expect(getProgressLabel(10, 501, 0.001, "um")).toBe("0.010 / 0.500 um");
  });

  it("shows additional decimal places when rounded unit scale has two significant digits", () => {
    // additional decimal not shown
    expect(getProgressLabel(0, 1001, 1, "um")).toBe("0 / 1000 um");
    expect(getProgressLabel(1, 1001, 1, "um")).toBe("1 / 1000 um");
    expect(getProgressLabel(250, 1001, 1, "um")).toBe("250 / 1000 um");
    expect(getProgressLabel(251, 1001, 1, "um")).toBe("251 / 1000 um");

    expect(getProgressLabel(0, 1001, 1.009, "um")).toBe("0 / 1009 um");
    expect(getProgressLabel(1, 1001, 1.009, "um")).toBe("1 / 1009 um");
    expect(getProgressLabel(250, 1001, 1.009, "um")).toBe("252 / 1009 um");
    expect(getProgressLabel(251, 1001, 1.009, "um")).toBe("253 / 1009 um");

    expect(getProgressLabel(0, 1001, 2.0, "um")).toBe("0 / 2000 um");
    expect(getProgressLabel(1, 1001, 2.0, "um")).toBe("2 / 2000 um");
    expect(getProgressLabel(250, 1001, 2.0, "um")).toBe("500 / 2000 um");
    expect(getProgressLabel(251, 1001, 2.0, "um")).toBe("502 / 2000 um");

    // additional decimal shown
    expect(getProgressLabel(0, 1001, 1.1, "um")).toBe("0.0 / 1100.0 um");
    expect(getProgressLabel(1, 1001, 1.1, "um")).toBe("1.1 / 1100.0 um");
    expect(getProgressLabel(250, 1001, 1.1, "um")).toBe("275.0 / 1100.0 um");
    expect(getProgressLabel(251, 1001, 1.1, "um")).toBe("276.1 / 1100.0 um");

    expect(getProgressLabel(0, 1001, 1.5, "um")).toBe("0.0 / 1500.0 um");
    expect(getProgressLabel(1, 1001, 1.5, "um")).toBe("1.5 / 1500.0 um");
    expect(getProgressLabel(250, 1001, 1.5, "um")).toBe("375.0 / 1500.0 um");
    expect(getProgressLabel(251, 1001, 1.5, "um")).toBe("376.5 / 1500.0 um");

    expect(getProgressLabel(0, 1001, 2.1, "um")).toBe("0.0 / 2100.0 um");
    expect(getProgressLabel(1, 1001, 2.1, "um")).toBe("2.1 / 2100.0 um");
    expect(getProgressLabel(250, 1001, 2.1, "um")).toBe("525.0 / 2100.0 um");
    expect(getProgressLabel(251, 1001, 2.1, "um")).toBe("527.1 / 2100.0 um");
  });

  it("shows additional decimal places for scientific notation when rounded unit scale has two significant digits", () => {
    // additional decimal not shown
    expect(getProgressLabel(0, 1001, 100.00000001, "um")).toBe("0.000 / 1.000 ×10⁵ um");
    expect(getProgressLabel(1, 1001, 100.00000001, "um")).toBe("0.001 / 1.000 ×10⁵ um");
    expect(getProgressLabel(250, 1001, 100.00000001, "um")).toBe("0.250 / 1.000 ×10⁵ um");
    expect(getProgressLabel(251, 1001, 100.00000001, "um")).toBe("0.251 / 1.000 ×10⁵ um");

    expect(getProgressLabel(0, 1001, 100.9, "um")).toBe("0.000 / 1.009 ×10⁵ um");
    expect(getProgressLabel(1, 1001, 100.9, "um")).toBe("0.001 / 1.009 ×10⁵ um");
    expect(getProgressLabel(250, 1001, 100.9, "um")).toBe("0.252 / 1.009 ×10⁵ um");
    expect(getProgressLabel(251, 1001, 100.9, "um")).toBe("0.253 / 1.009 ×10⁵ um");

    // additional decimal shown
    expect(getProgressLabel(0, 1001, 109.9, "um")).toBe("0.0000 / 1.0990 ×10⁵ um");
    expect(getProgressLabel(1, 1001, 109.9, "um")).toBe("0.0011 / 1.0990 ×10⁵ um");
    expect(getProgressLabel(250, 1001, 109.9, "um")).toBe("0.2747 / 1.0990 ×10⁵ um");
    expect(getProgressLabel(251, 1001, 109.9, "um")).toBe("0.2758 / 1.0990 ×10⁵ um");

    expect(getProgressLabel(0, 1001, 110.00000001, "um")).toBe("0.0000 / 1.1000 ×10⁵ um");
    expect(getProgressLabel(1, 1001, 110.00000001, "um")).toBe("0.0011 / 1.1000 ×10⁵ um");
    expect(getProgressLabel(250, 1001, 110.00000001, "um")).toBe("0.2750 / 1.1000 ×10⁵ um");
    expect(getProgressLabel(251, 1001, 110.00000001, "um")).toBe("0.2761 / 1.1000 ×10⁵ um");
  });

  it("has consistent decimal places when using scientific notation", () => {
    expect(getProgressLabel(0, 1001, 0.000_001, "um")).toBe("0.000 / 1.000 ×10⁻³ um");
    expect(getProgressLabel(1, 1001, 0.000_001, "um")).toBe("0.001 / 1.000 ×10⁻³ um");
    expect(getProgressLabel(250, 1001, 0.000_001, "um")).toBe("0.250 / 1.000 ×10⁻³ um");

    expect(getProgressLabel(25, 101, 0.000_01, "um")).toBe("0.25 / 1.00 ×10⁻³ um");
  });
});
