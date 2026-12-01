import { describe, expect, it } from "vitest";
import { GREETING_AT, timeLeft } from "./new-year";

describe("new year greeting", () => {
  it("opens at 12 Dec 2026 23:59 Samara time (UTC+4)", () => {
    expect(GREETING_AT).toBe(Date.UTC(2026, 11, 12, 19, 59));
  });
  it("stays locked one second before", () => {
    expect(timeLeft(GREETING_AT - 1000).done).toBe(false);
  });
  it("splits remaining time into days/hours/minutes/seconds", () => {
    const t = timeLeft(GREETING_AT - (2 * 86_400_000 + 3 * 3_600_000 + 4 * 60_000 + 5000));
    expect([t.days, t.hours, t.minutes, t.seconds]).toEqual([2, 3, 4, 5]);
  });
});
